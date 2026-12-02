import "server-only";
import { NextResponse } from "next/server";
import { q } from "@/lib/db";
import { activeSubscription } from "@/lib/billing/subscription";
import { deviceOf } from "@/lib/billing/device";
import { isAdmin } from "@/lib/admin";

/**
 * Who may spend an AI generation (owner decisions 2026-12-02), checked BEFORE the paid provider call:
 *  - every account gets FREE_AI generations in total, across all modules (old accounts too);
 *  - the free generations belong to the first account that claims them on a device: another account on the same
 *    browser (cookie id), or on the same fingerprint + network, gets none;
 *  - subscribers (and admins) get dailyLimit() per UTC day.
 */
export const FREE_AI = 3;
export const dailyLimit = () => Math.max(1, Number(process.env.AI_DAILY_LIMIT ?? 20) || 20);
const FP_WINDOW_DAYS = 180;

const day = () => new Date().toISOString().slice(0, 10);
const deny = (error: string, status: number, extra: Record<string, unknown> = {}) => NextResponse.json({ error, ...extra }, { status });
export const quotaResponse = () => deny("quota_exceeded", 429, { limit: dailyLimit() });

/**
 * The free-generation limit is switched on with FREE_TRIAL_ENFORCED=1 (server env), once payments are live —
 * so nobody hits a paywall they cannot pay. Until then everyone has the daily cap, as before.
 */
export const trialEnforced = () => process.env.FREE_TRIAL_ENFORCED === "1";

async function unlimitedPlan(userId: string): Promise<boolean> {
  if (!trialEnforced()) return true;
  if (await activeSubscription(userId)) return true;
  const u = (await q<{ email: string }>("SELECT email FROM users WHERE id = $1", [userId]))[0];
  return isAdmin(u ?? null);
}

/** Atomic daily reservation for subscribers: parallel requests can't both pass. */
async function reserveDaily(userId: string): Promise<boolean> {
  const rows = await q<{ n: unknown }>(
    `INSERT INTO ai_usage (user_id, day, n) VALUES ($1, $2, 1)
     ON CONFLICT (user_id, day) DO UPDATE SET n = ai_usage.n + 1 WHERE ai_usage.n < $3 RETURNING n`,
    [userId, day(), dailyLimit()]);
  return rows.length > 0;
}

async function reserveTrial(userId: string, req: Request): Promise<NextResponse | null> {
  const take = () => q("UPDATE ai_trial SET used = used + 1 WHERE user_id = $1 AND used < $2 RETURNING used", [userId, FREE_AI]);
  if ((await take()).length) return null;
  if ((await q("SELECT used FROM ai_trial WHERE user_id = $1", [userId])).length) return deny("trial_exhausted", 402, { free: FREE_AI });
  // First claim on this account: the device must be known and must not have given free generations to another account.
  const d = deviceOf(req);
  if (!d.device || !d.fp) return deny("device_unverified", 403);
  const since = new Date(Date.now() - FP_WINDOW_DAYS * 864e5).toISOString();
  const other = await q("SELECT 1 FROM ai_trial WHERE user_id <> $1 AND (device_hash = $2 OR (fp_hash = $3 AND created_at > $4)) LIMIT 1",
    [userId, d.device, d.fp, since]);
  const used = other.length ? FREE_AI : 1;
  const ins = await q("INSERT INTO ai_trial (user_id, used, device_hash, fp_hash, created_at) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (user_id) DO NOTHING RETURNING user_id",
    [userId, used, d.device, d.fp, new Date().toISOString()]);
  if (other.length) return deny("trial_device_used", 402, { free: FREE_AI });
  if (ins.length) return null;
  return (await take()).length ? null : deny("trial_exhausted", 402, { free: FREE_AI }); // lost a race with a parallel first claim
}

/** Reserve one AI generation. Returns null when allowed, or the response to send back. */
export async function reserveAi(userId: string, req: Request): Promise<NextResponse | null> {
  if (await unlimitedPlan(userId)) return (await reserveDaily(userId)) ? null : quotaResponse();
  return reserveTrial(userId, req);
}

/**
 * Photo recognition (identifying cards/runes/cup in a photo) is a helper step, not a reading: it does not use the
 * free generations, only the daily cap, for every signed-in account.
 */
export async function reserveHelper(userId: string): Promise<NextResponse | null> {
  return (await reserveDaily(userId)) ? null : quotaResponse();
}
export async function releaseHelper(userId: string) {
  try { await q("UPDATE ai_usage SET n = n - 1 WHERE user_id = $1 AND day = $2 AND n > 0", [userId, day()]); } catch { /* best effort */ }
}

/** Gives the reservation back when the provider call failed, so errors don't cost the user a generation. */
export async function releaseQuota(userId: string) {
  try {
    if (await unlimitedPlan(userId)) await q("UPDATE ai_usage SET n = n - 1 WHERE user_id = $1 AND day = $2 AND n > 0", [userId, day()]);
    else await q("UPDATE ai_trial SET used = used - 1 WHERE user_id = $1 AND used > 0", [userId]);
  } catch { /* best effort */ }
}

/** What the account page and /pricing show. */
export async function aiAllowance(userId: string) {
  const sub = await activeSubscription(userId);
  const trial = (await q<{ used: unknown }>("SELECT used FROM ai_trial WHERE user_id = $1", [userId]))[0];
  const today = (await q<{ n: unknown }>("SELECT n FROM ai_usage WHERE user_id = $1 AND day = $2", [userId, day()]))[0];
  return {
    subscription: sub,
    free: { limit: FREE_AI, used: Math.min(FREE_AI, Number(trial?.used ?? 0)) },
    daily: { limit: dailyLimit(), used: Number(today?.n ?? 0) },
  };
}

/** Saving to history must never cost the user a reading that was already generated (and paid for). */
export async function safeSave(fn: () => Promise<unknown>): Promise<boolean> {
  try { await fn(); return true; } catch { return false; }
}
