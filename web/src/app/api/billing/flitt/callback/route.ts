import { NextResponse } from "next/server";
import { flittConfig, verifyFlitt } from "@/lib/billing/flitt";
import { applyCallback } from "@/lib/billing/payments";

export const runtime = "nodejs";

/** Flitt server-to-server callback. Trusted only after the signature and merchant id check; 200 stops Flitt's retries. */
export async function POST(req: Request) {
  const cfg = flittConfig();
  if (!cfg) return NextResponse.json({ error: "payments_disabled" }, { status: 503 });
  let body: Record<string, unknown>;
  const type = req.headers.get("content-type") ?? "";
  try {
    body = type.includes("application/json") ? await req.json() : Object.fromEntries(new URLSearchParams(await req.text()));
  } catch { return NextResponse.json({ error: "bad_body" }, { status: 400 }); }
  if (!verifyFlitt(cfg.secret, body) || Number(body.merchant_id) !== cfg.merchantId) return NextResponse.json({ error: "bad_signature" }, { status: 400 });
  const r = await applyCallback(body);
  if (r !== "ok") return NextResponse.json({ error: r }, { status: 400 });
  return NextResponse.json({ ok: true });
}
