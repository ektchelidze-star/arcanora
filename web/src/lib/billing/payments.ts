import "server-only";
import { q } from "@/lib/db";
import { grantSubscription, isPlan } from "./subscription";

/** Public origin for links sent to Flitt: APP_URL in production, else the request's own origin (local dev). */
export const publicOrigin = (req: Request) => (process.env.APP_URL?.replace(/\/+$/, "") || new URL(req.url).origin);

export interface PaymentRow { order_id: string; user_id: string; plan: string; amount: number; currency: string; status: string; created_at: string }

export async function createPayment(orderId: string, userId: string, plan: string, amount: number, currency: string) {
  const now = new Date().toISOString();
  await q("INSERT INTO payments (order_id, user_id, plan, amount, currency, status, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, 'created', $6, $7)",
    [orderId, userId, plan, amount, currency, now, now]);
}
export async function getPayment(orderId: string): Promise<PaymentRow | null> {
  const r = (await q<PaymentRow>("SELECT order_id, user_id, plan, amount, currency, status, created_at FROM payments WHERE order_id = $1", [orderId]))[0];
  return r ? { ...r, amount: Number(r.amount) } : null;
}

/**
 * Applies a verified Flitt callback. The amount and currency must match what we asked for; only "approved" grants
 * access, and a repeated callback for the same order never grants a second period.
 */
export async function applyCallback(body: Record<string, unknown>, source: "flitt" | "stars" = "flitt"): Promise<"ok" | "unknown_order" | "mismatch"> {
  const orderId = String(body.order_id ?? "");
  const p = await getPayment(orderId);
  if (!p) return "unknown_order";
  if (Number(body.amount) !== p.amount || String(body.currency ?? "") !== p.currency) return "mismatch";
  const status = String(body.order_status ?? "unknown").slice(0, 20);
  if (p.status !== "approved") {
    // Placeholders in text order: the SQLite fallback binds them positionally.
    await q("UPDATE payments SET status = $1, payment_id = $2, updated_at = $3 WHERE order_id = $4",
      [status, String(body.payment_id ?? "").slice(0, 120) || null, new Date().toISOString(), orderId]);
  }
  if (status === "approved" && isPlan(p.plan)) await grantSubscription(p.user_id, p.plan, source, orderId);
  return "ok";
}

export const userPayments = (userId: string) =>
  q<PaymentRow>("SELECT order_id, user_id, plan, amount, currency, status, created_at FROM payments WHERE user_id = $1 ORDER BY created_at DESC LIMIT 20", [userId]);
