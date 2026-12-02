import { NextResponse } from "next/server";
import { z } from "zod";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { clearFailures, currentUser, endSession, recordFailure, startSession, tooManyAttempts } from "@/lib/auth/session";
import { createUser, getUserWithHash } from "@/lib/db/users";
import { errorResponse, sameOrigin } from "@/lib/http";
import { LangSchema } from "@/lib/validation";
import { enabledProviders } from "@/lib/auth/oauth";
import { logSignup, signupBlocked } from "@/lib/billing/signup";
import { notifyNewUser } from "@/lib/notify";

export const runtime = "nodejs";

const Register = z.object({
  email: z.string().trim().email().max(200),
  password: z.string().min(10).max(200),
  displayName: z.string().trim().min(1).max(60),
  language: LangSchema.default("ka"),
  consent: z.literal(true),
});
const Login = z.object({ email: z.string().trim().email().max(200), password: z.string().min(1).max(200) });

const publicUser = (u: { id: string; email: string; display_name: string; lang: string; theme: string; default_deck: string }) =>
  ({ id: u.id, email: u.email, displayName: u.display_name, lang: u.lang, theme: u.theme, defaultDeck: u.default_deck });

export async function POST(req: Request, { params }: { params: Promise<{ action: string }> }) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const { action } = await params;
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

    if (action === "register") {
      const b = Register.parse(await req.json());
      if (await getUserWithHash(b.email)) return NextResponse.json({ error: "email_taken" }, { status: 409 });
      const blocked = await signupBlocked(req);
      if (blocked) return NextResponse.json({ error: blocked }, { status: 429 });
      const user = await createUser(b.email, await hashPassword(b.password), b.displayName, b.language);
      await logSignup(req, user.id);
      notifyNewUser({ email: b.email, displayName: b.displayName, method: "email" });
      await startSession(user);
      return NextResponse.json({ user: publicUser(user) });
    }

    if (action === "login") {
      const b = Login.parse(await req.json());
      const key = `${b.email.toLowerCase()}|${ip}`;
      if (tooManyAttempts(key)) return NextResponse.json({ error: "too_many_attempts" }, { status: 429 });
      const row = await getUserWithHash(b.email);
      // Same response for unknown email and wrong password (no account enumeration).
      if (!row || !(await verifyPassword(b.password, row.password_hash))) {
        recordFailure(key);
        return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
      }
      clearFailures(key);
      await startSession(row);
      return NextResponse.json({ user: publicUser(row) });
    }

    if (action === "logout") {
      await endSession();
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  } catch (e) {
    return errorResponse(e);
  }
}

export async function GET(_req: Request, { params }: { params: Promise<{ action: string }> }) {
  const { action } = await params;
  if (action === "providers") return NextResponse.json({ providers: enabledProviders() });
  if (action !== "me") return NextResponse.json({ error: "not_found" }, { status: 404 });
  const u = await currentUser();
  return NextResponse.json({ user: u ? publicUser(u) : null });
}
