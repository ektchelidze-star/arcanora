import "server-only";
import { randomUUID } from "node:crypto";
import { q } from "@/lib/db";

/** One-time subscriptions (owner decision 2026-12-02): 1, 3 or 6 months, no auto-renewal. */
export const PLANS = { m1: { months: 1 }, m3: { months: 3 }, m6: { months: 6 } } as const;
export type PlanId = keyof typeof PLANS;
export const isPlan = (p: unknown): p is PlanId => typeof p === "string" && p in PLANS;

export interface ActiveSub { plan: string; endsAt: string }
export async function activeSubscription(userId: string, now = new Date()): Promise<ActiveSub | null> {
  const r = (await q<{ plan: string; ends_at: string }>(
    "SELECT plan, ends_at FROM subscriptions WHERE user_id = $1 AND ends_at > $2 ORDER BY ends_at DESC LIMIT 1", [userId, now.toISOString()]))[0];
  return r ? { plan: r.plan, endsAt: r.ends_at } : null;
}

/** Calendar months; a day that does not exist (31 Jan + 1 month) falls back to the month's last day. */
export function addMonths(from: Date, months: number): Date {
  const d = new Date(from.getTime());
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return d;
}

/**
 * Adds a period to the user's access: it starts when the current subscription ends (no lost days when renewing early).
 * Idempotent per order id: a repeated payment callback never adds a second period.
 */
export async function grantSubscription(userId: string, plan: PlanId, source: "flitt" | "admin" | "stars", orderId: string | null, now = new Date()) {
  const cur = await activeSubscription(userId, now);
  const start = cur ? new Date(cur.endsAt) : now;
  const end = addMonths(start, PLANS[plan].months);
  const rows = await q<{ id: string }>(
    `INSERT INTO subscriptions (id, user_id, plan, starts_at, ends_at, source, order_id, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (order_id) DO NOTHING RETURNING id`,
    [randomUUID(), userId, plan, start.toISOString(), end.toISOString(), source, orderId, now.toISOString()]);
  return { added: rows.length > 0, endsAt: end.toISOString() };
}
