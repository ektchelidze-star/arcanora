import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth/session";
import { aiAllowance } from "@/lib/ai/usage";
import { flittConfig } from "@/lib/billing/flitt";
import { userPayments } from "@/lib/billing/payments";
import { getSettings } from "@/lib/settings";
import { errorResponse } from "@/lib/http";
import { tgToken } from "@/lib/telegram";

export const runtime = "nodejs";

/** Prices for everyone; the signed-in user's free generations, subscription and recent payments. */
export async function GET() {
  try {
    const { prices, starsPrices } = await getSettings();
    const u = await currentUser();
    const base = { prices, currency: "GEL", payments_enabled: !!flittConfig(), starsPrices, stars_enabled: !!tgToken() };
    if (!u) return NextResponse.json({ ...base, user: null });
    const payments = (await userPayments(u.id)).map((p) => ({ order: p.order_id, plan: p.plan, amount: p.currency === "XTR" ? p.amount : p.amount / 100, currency: p.currency, status: p.status, at: p.created_at }));
    return NextResponse.json({ ...base, user: { ...(await aiAllowance(u.id)), payments } });
  } catch (e) { return errorResponse(e); }
}
