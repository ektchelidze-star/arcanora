import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { currentUser } from "@/lib/auth/session";
import { createCheckout, flittConfig } from "@/lib/billing/flitt";
import { createPayment, publicOrigin } from "@/lib/billing/payments";
import { PLANS } from "@/lib/billing/subscription";
import { getSettings } from "@/lib/settings";
import { errorResponse, loginRequired, sameOrigin } from "@/lib/http";
import { LangSchema } from "@/lib/validation";

export const runtime = "nodejs";
const Body = z.object({ plan: z.enum(["m1", "m3", "m6"]), language: LangSchema.default("ka") });
const DESC = { m1: "1", m3: "3", m6: "6" } as const;

/** Starts a one-time payment for a plan and returns Flitt's hosted checkout URL. The price is always read server-side. */
export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser(); if (!u) return loginRequired();
    const b = Body.parse(await req.json());
    if (!flittConfig()) return NextResponse.json({ error: "payments_disabled" }, { status: 503 });
    const price = (await getSettings()).prices[b.plan];
    if (!price) return NextResponse.json({ error: "plan_unavailable" }, { status: 400 });
    const amount = Math.round(price * 100), orderId = `arc_${randomUUID()}`, base = publicOrigin(req);
    await createPayment(orderId, u.id, b.plan, amount, "GEL");
    const url = await createCheckout({
      orderId, amount, currency: "GEL", lang: b.language, email: u.email,
      description: `ARCANORA — ${DESC[b.plan]} ${PLANS[b.plan].months === 1 ? "month" : "months"}`,
      responseUrl: `${base}/api/billing/flitt/return?order=${orderId}`,
      callbackUrl: `${base}/api/billing/flitt/callback`,
    });
    return NextResponse.json({ url });
  } catch (e) {
    if (e instanceof Error && e.message.startsWith("flitt_")) return NextResponse.json({ error: "payment_provider_error" }, { status: 502 });
    return errorResponse(e);
  }
}
