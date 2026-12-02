import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { handleUpdate, tgToken, webhookSecret } from "@/lib/telegram";

export const runtime = "nodejs";

/** Telegram webhook for @Arcanora_bot. Telegram sends our secret in a header; anything else is refused. */
export async function POST(req: Request) {
  if (!tgToken()) return NextResponse.json({ error: "not_configured" }, { status: 404 });
  const got = Buffer.from(req.headers.get("x-telegram-bot-api-secret-token") ?? "");
  const want = Buffer.from(webhookSecret());
  if (got.length !== want.length || !timingSafeEqual(got, want)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  try {
    await handleUpdate(await req.json());
  } catch (e) {
    console.warn(`[telegram] update failed: ${e instanceof Error ? e.message.slice(0, 120) : "unknown"}`);
  }
  return NextResponse.json({ ok: true }); // always 200, or Telegram keeps re-sending the same update
}
