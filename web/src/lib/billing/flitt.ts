import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Flitt hosted checkout (docs.flitt.com, read 2026-12-02):
 *  - POST https://pay.flitt.com/api/checkout/url with { request: {...params, signature} } → { response: { checkout_url } }.
 *  - signature = sha1( secret | values of all non-empty params sorted by parameter name ), lowercase hex.
 *  - server callback: JSON POST with the order fields + signature; "approved" = paid. Answer 200 or Flitt retries.
 * Test merchant (docs "Testing"): merchant_id 1549901, secret "test".
 */
const ENDPOINT = "https://pay.flitt.com/api/checkout/url";
export const flittConfig = () => {
  const id = process.env.FLITT_MERCHANT_ID, secret = process.env.FLITT_SECRET_KEY;
  return id && secret ? { merchantId: Number(id), secret } : null;
};

export function flittSignature(secret: string, params: Record<string, unknown>): string {
  const values = Object.keys(params)
    .filter((k) => k !== "signature" && k !== "response_signature_string")
    .sort()
    .map((k) => params[k])
    .filter((v) => v !== undefined && v !== null && v !== "")
    .map((v) => (typeof v === "object" ? JSON.stringify(v) : String(v)));
  return createHash("sha1").update([secret, ...values].join("|"), "utf8").digest("hex");
}

export function verifyFlitt(secret: string, body: Record<string, unknown>): boolean {
  const got = String(body.signature ?? "").toLowerCase();
  const want = flittSignature(secret, body);
  return got.length === want.length && timingSafeEqual(Buffer.from(got), Buffer.from(want));
}

export interface CheckoutInput { orderId: string; amount: number; currency: string; description: string; lang: string; responseUrl: string; callbackUrl: string; email?: string }

/** Amount is in the smallest unit (tetri for GEL), as in the docs' examples. */
export async function createCheckout(i: CheckoutInput): Promise<string> {
  const cfg = flittConfig();
  if (!cfg) throw new Error("flitt_not_configured");
  const params: Record<string, unknown> = {
    version: "1.0.1", merchant_id: cfg.merchantId, order_id: i.orderId, order_desc: i.description, amount: i.amount, currency: i.currency,
    lang: i.lang, response_url: i.responseUrl, server_callback_url: i.callbackUrl, sender_email: i.email, lifetime: 3600,
  };
  params.signature = flittSignature(cfg.secret, params);
  const res = await fetch(ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ request: params }) });
  const data = (await res.json().catch(() => ({}))) as { response?: { checkout_url?: string; response_status?: string; error_message?: string; error_code?: unknown } };
  const r = data.response;
  if (!res.ok || r?.response_status !== "success" || !r.checkout_url) throw new Error(`flitt_error:${r?.error_code ?? res.status}:${r?.error_message ?? ""}`);
  return r.checkout_url;
}
