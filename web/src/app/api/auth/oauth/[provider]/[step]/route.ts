import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { randomBytes } from "node:crypto";
import { authorizeUrl, enabledProviders, exchangeAndFetch, isProvider, newFlow } from "@/lib/auth/oauth";
import { startSession } from "@/lib/auth/session";
import { logSignup, signupBlocked } from "@/lib/billing/signup";
import { notifyNewUser } from "@/lib/notify";
import { createUser, getUserWithHash, linkOAuth, userForOAuth } from "@/lib/db/users";

export const runtime = "nodejs";

const FLOW_COOKIE = "mm-oauth";
/** Public origin: APP_URL, else the proxy's forwarded host (Render/Cloud Run), else the request URL (local dev). */
const origin = (req: Request) => {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/+$/, "");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto")?.split(",")[0];
  return host && proto ? `${proto}://${host}` : new URL(req.url).origin;
};

/** /api/auth/oauth/<google|facebook>/start  and  /api/auth/oauth/<google|facebook>/callback */
export async function GET(req: Request, { params }: { params: Promise<{ provider: string; step: string }> }) {
  const { provider, step } = await params;
  const base = origin(req);
  const fail = (code: string, detail = "") => {
    // Diagnostic line for the server log: provider, step and reason only (no codes, tokens or personal data).
    console.warn(`[oauth] ${provider}/${step} failed: ${code}${detail ? ` (${detail})` : ""}`);
    return NextResponse.redirect(`${base}/login?error=${code}`);
  };
  if (!isProvider(provider) || !enabledProviders().includes(provider)) return fail("provider_unavailable");
  const redirectUri = `${base}/api/auth/oauth/${provider}/callback`;
  const jar = await cookies();
  const secure = base.startsWith("https://");

  if (step === "start") {
    const { state, verifier, challenge } = newFlow();
    const next = new URL(req.url).searchParams.get("next");
    jar.set(FLOW_COOKIE, JSON.stringify({ state, verifier, provider, next: next?.startsWith("/") && !next.startsWith("//") ? next : "/account" }),
      { httpOnly: true, secure, sameSite: "lax", path: "/api/auth/oauth", maxAge: 600 });
    return NextResponse.redirect(authorizeUrl(provider, redirectUri, state, challenge));
  }

  if (step === "callback") {
    const url = new URL(req.url);
    const raw = jar.get(FLOW_COOKIE)?.value;
    jar.delete(FLOW_COOKIE);
    if (!raw) return fail("expired");
    const flow = JSON.parse(raw) as { state: string; verifier: string; provider: string; next: string };
    if (flow.provider !== provider || url.searchParams.get("state") !== flow.state) return fail("state", flow.provider !== provider ? "provider" : "mismatch");
    const code = url.searchParams.get("code");
    if (!code) return fail("denied", url.searchParams.get("error")?.slice(0, 60) ?? "");
    try {
      const ext = await exchangeAndFetch(provider, code, redirectUri, flow.verifier);
      let user = await userForOAuth(provider, ext.subject);
      if (!user) {
        const existing = ext.email && ext.emailVerified ? await getUserWithHash(ext.email) : null;
        if (existing) user = existing;
        else {
          if (!ext.email) return fail("no_email");
          if (await signupBlocked(req)) return fail("too_many_accounts");
          // Accounts created through Google/Facebook have no password (unusable marker).
          user = await createUser(ext.email, `oauth$${randomBytes(16).toString("hex")}`, ext.name.slice(0, 60) || "ARCANORA", "ka");
          await logSignup(req, user.id);
          notifyNewUser({ email: ext.email, displayName: ext.name || "ARCANORA", method: provider });
        }
        await linkOAuth(provider, ext.subject, user.id);
      }
      await startSession(user);
      return NextResponse.redirect(`${base}${flow.next}`);
    } catch (e) {
      return fail("oauth_failed", e instanceof Error ? e.message.slice(0, 200) : "unknown");
    }
  }
  return NextResponse.json({ error: "not_found" }, { status: 404 });
}
