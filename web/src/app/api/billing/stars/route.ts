import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { currentUser } from "@/lib/auth/session";
import { createPayment } from "@/lib/billing/payments";
import { getSettings } from "@/lib/settings";
import { starsInvoiceLink, tgToken } from "@/lib/telegram";
import { errorResponse, loginRequired, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";
const Body = z.object({ plan: z.enum(["m1", "m3", "m6"]) });

/** Creates a Telegram Stars invoice for a plan (price read server-side) and returns its link for WebApp.openInvoice. */
export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser(); if (!u) return loginRequired();
    const { plan } = Body.parse(await req.json());
    if (!tgToken()) return NextResponse.json({ error: "payments_disabled" }, { status: 503 });
    const stars = (await getSettings()).starsPrices[plan];
    if (!stars) return NextResponse.json({ error: "plan_unavailable" }, { status: 400 });
    const orderId = `arc_${randomUUID()}`;
    await createPayment(orderId, u.id, plan, stars, "XTR");
    const link = await starsInvoiceLink(orderId, plan, stars);
    if (!link) return NextResponse.json({ error: "payment_provider_error" }, { status: 502 });
    return NextResponse.json({ link, order: orderId });
  } catch (e) { return errorResponse(e); }
}
