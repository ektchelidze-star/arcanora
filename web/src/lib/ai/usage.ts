import "server-only";
import { NextResponse } from "next/server";
import { q } from "@/lib/db";

/**
 * Per-user AI usage limit (audit 2026-11-29), checked BEFORE the paid provider call.
 * Every AI reading is stored in `readings`, so the count of a user's readings in the last 24 h is their usage.
 * Limit: AI_DAILY_LIMIT in .env.local (default 20); admins can raise it there.
 */
export const dailyLimit = () => Math.max(1, Number(process.env.AI_DAILY_LIMIT ?? 20) || 20);

const day = () => new Date().toISOString().slice(0, 10);
/**
 * Atomically reserves one AI reading for today (UTC) in ai_usage, independent of saved history (audit 2026-11-30).
 * Returns false when the daily limit is reached. Parallel requests can't both pass: the increment is conditional.
 */
export async function reserveQuota(userId: string): Promise<boolean> {
  const rows = await q<{ n: unknown }>(
    `INSERT INTO ai_usage (user_id, day, n) VALUES ($1, $2, 1)
     ON CONFLICT (user_id, day) DO UPDATE SET n = ai_usage.n + 1 WHERE ai_usage.n < $3 RETURNING n`,
    [userId, day(), dailyLimit()]);
  return rows.length > 0;
}
/** Gives the reservation back when the provider call failed, so errors don't cost the user a reading. */
export async function releaseQuota(userId: string) {
  try { await q("UPDATE ai_usage SET n = n - 1 WHERE user_id = $1 AND day = $2 AND n > 0", [userId, day()]); } catch { /* best effort */ }
}
export const quotaResponse = () => NextResponse.json({ error: "quota_exceeded", limit: dailyLimit() }, { status: 429 });

/** Saving to history must never cost the user a reading that was already generated (and paid for). */
export async function safeSave(fn: () => Promise<unknown>): Promise<boolean> {
  try { await fn(); return true; } catch { return false; }
}
