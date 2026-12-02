import { NextResponse } from "next/server";
import { postDaily } from "@/lib/telegram";

export const runtime = "nodejs";

/**
 * Daily channel post, triggered by the GitHub Actions schedule (.github/workflows/telegram-daily.yml).
 * Needs no secret: it posts at most once per day and only after 09:00 Moscow time (06:00 UTC), so calling it
 * early or repeatedly does nothing.
 */
export async function POST() {
  if (new Date().getUTCHours() < 6) return NextResponse.json({ result: "too_early" });
  return NextResponse.json({ result: await postDaily() });
}
