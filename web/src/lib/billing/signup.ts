import "server-only";
import { randomUUID } from "node:crypto";
import { q } from "@/lib/db";
import { deviceOf } from "./device";

/**
 * Account-creation limits (owner decision 2026-12-02: one phone must not open many accounts with different emails).
 * Counts only accounts created since this log started; the free generations are additionally tied to the device
 * (lib/ai/usage.ts), so extra accounts on one device never get extra free readings.
 */
export const MAX_ACCOUNTS_PER_DEVICE = 2;
export const MAX_SIGNUPS_PER_IP_DAY = 5;

export async function signupBlocked(req: Request): Promise<string | null> {
  const d = deviceOf(req);
  if (d.device) {
    const n = Number((await q<{ n: unknown }>("SELECT COUNT(*) AS n FROM signup_log WHERE device_hash = $1", [d.device]))[0]?.n ?? 0);
    if (n >= MAX_ACCOUNTS_PER_DEVICE) return "too_many_accounts_device";
  }
  if (d.ip) {
    const since = new Date(Date.now() - 864e5).toISOString();
    const n = Number((await q<{ n: unknown }>("SELECT COUNT(*) AS n FROM signup_log WHERE ip_hash = $1 AND created_at > $2", [d.ip, since]))[0]?.n ?? 0);
    if (n >= MAX_SIGNUPS_PER_IP_DAY) return "too_many_signups";
  }
  return null;
}

export async function logSignup(req: Request, userId: string) {
  const d = deviceOf(req);
  try {
    await q("INSERT INTO signup_log (id, user_id, device_hash, ip_hash, created_at) VALUES ($1, $2, $3, $4, $5)",
      [randomUUID(), userId, d.device, d.ip, new Date().toISOString()]);
  } catch { /* logging must not break sign-up */ }
}
