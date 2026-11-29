import "server-only";
import { NextResponse } from "next/server";
import { q } from "@/lib/db";

/**
 * Per-user AI usage limit (audit 2026-11-29), checked BEFORE the paid provider call.
 * Every AI reading is stored in `readings`, so the count of a user's readings in the last 24 h is their usage.
 * Limit: AI_DAILY_LIMIT in .env.local (default 20); admins can raise it there.
 */
export const dailyLimit = () => Math.max(1, Number(process.env.AI_DAILY_LIMIT ?? 20) || 20);

export async function overQuota(userId: string) {
  const since = new Date(Date.now() - 86400_000).toISOString();
  const [r] = await q<{ c: unknown }>("SELECT COUNT(*) AS c FROM readings WHERE user_id = $1 AND created_at > $2", [userId, since]);
  return Number(r?.c ?? 0) >= dailyLimit();
}
export const quotaResponse = () => NextResponse.json({ error: "quota_exceeded", limit: dailyLimit() }, { status: 429 });

/** Saving to history must never cost the user a reading that was already generated (and paid for). */
export async function safeSave(fn: () => Promise<unknown>): Promise<boolean> {
  try { await fn(); return true; } catch { return false; }
}
