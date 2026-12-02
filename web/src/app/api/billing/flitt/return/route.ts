import { NextResponse } from "next/server";
import { publicOrigin } from "@/lib/billing/payments";

export const runtime = "nodejs";

/**
 * Where Flitt sends the customer's browser after paying (it may use GET or POST). Access is granted only by the
 * signed server callback, never here; this only brings the customer back to /pricing, which shows the order status.
 */
function back(req: Request) {
  const order = new URL(req.url).searchParams.get("order") ?? "";
  const safe = /^arc_[a-f0-9-]{36}$/.test(order) ? order : "";
  return NextResponse.redirect(`${publicOrigin(req)}/pricing${safe ? `?order=${safe}` : ""}`, 303);
}
export const GET = back;
export const POST = back;
