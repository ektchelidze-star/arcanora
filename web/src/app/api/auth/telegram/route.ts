import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { currentUser, startSession } from "@/lib/auth/session";
import { logSignup, signupBlocked } from "@/lib/billing/signup";
import { createUser, linkOAuth, userForOAuth } from "@/lib/db/users";
import { notifyNewUser } from "@/lib/notify";
import { verifyInitData } from "@/lib/telegram";
import { errorResponse, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";
const Body = z.object({ initData: z.string().min(1).max(4096) });

/**
 * Sign-in inside the ARCANORA Telegram mini app (2026-12-02). Telegram signs the user data with the bot token, so a
 * valid signature proves the Telegram account. The account is found by Telegram id; if someone is already signed in
 * in this webview, Telegram is linked to that account; otherwise a new account is created (no e-mail, no password).
 */
export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const { initData } = Body.parse(await req.json());
    const tg = verifyInitData(initData);
    if (!tg) return NextResponse.json({ error: "invalid_telegram_data" }, { status: 401 });
    const subject = String(tg.id);
    let user = await userForOAuth("telegram", subject);
    if (!user) {
      const here = await currentUser();
      if (here) user = here;
      else {
        const blocked = await signupBlocked(req);
        if (blocked) return NextResponse.json({ error: blocked }, { status: 429 });
        const name = [tg.first_name, tg.last_name].filter(Boolean).join(" ").slice(0, 60) || tg.username || "ARCANORA";
        const lang = tg.language_code === "ka" ? "ka" : tg.language_code === "en" ? "en" : "ru";
        // Placeholder address on our own domain (no mailbox): the users table needs a unique e-mail.
        const unusable = "oauth$" + randomBytes(16).toString("hex");
        user = await createUser(`tg${subject}@telegram.arcanora.online`, unusable, name, lang);
        await logSignup(req, user.id);
        notifyNewUser({ email: tg.username ? `@${tg.username} (Telegram)` : `Telegram id ${subject}`, displayName: name, method: "telegram" });
      }
      await linkOAuth("telegram", subject, user.id);
    }
    await startSession(user);
    const res = NextResponse.json({ ok: true, lang: user.lang });
    // Marks this browser as the Telegram mini app, so the layout loads Telegram's WebApp script (Stars payments).
    res.cookies.set("mm-tg", "1", { path: "/", maxAge: 31536000, sameSite: "lax" });
    return res;
  } catch (e) { return errorResponse(e); }
}
