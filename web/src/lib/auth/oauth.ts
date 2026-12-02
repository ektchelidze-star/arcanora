import "server-only";
import { createHash, randomBytes } from "node:crypto";

/**
 * External sign-in (Google, Facebook) — OAuth 2.0 authorization-code flow, server side.
 * Google: OpenID Connect with state + PKCE (S256). Facebook: Login with state (+ PKCE, supported by the Graph API v19+).
 * Keys come only from environment variables; a provider is enabled only when both its id and secret are set.
 * Accounts are matched by provider subject first; an existing account is linked by email only when the provider
 * reports the email as verified.
 */
export type Provider = "google" | "facebook";

interface Conf { authUrl: string; tokenUrl: string; scope: string; id?: string; secret?: string }
const CONF: Record<Provider, Conf> = {
  google: {
    authUrl: "https://accounts.google.com/o/oauth2/v2/auth", tokenUrl: "https://oauth2.googleapis.com/token", scope: "openid email profile",
    id: process.env.GOOGLE_CLIENT_ID, secret: process.env.GOOGLE_CLIENT_SECRET,
  },
  facebook: {
    authUrl: "https://www.facebook.com/v19.0/dialog/oauth", tokenUrl: "https://graph.facebook.com/v19.0/oauth/access_token", scope: "email public_profile",
    id: process.env.FACEBOOK_CLIENT_ID, secret: process.env.FACEBOOK_CLIENT_SECRET,
  },
};

export const enabledProviders = (): Provider[] => (Object.keys(CONF) as Provider[]).filter((p) => CONF[p].id && CONF[p].secret);
export const isProvider = (p: string): p is Provider => p === "google" || p === "facebook";

const b64url = (b: Buffer) => b.toString("base64url");
export function newFlow() {
  const state = b64url(randomBytes(24));
  const verifier = b64url(randomBytes(32));
  const challenge = b64url(createHash("sha256").update(verifier).digest());
  return { state, verifier, challenge };
}

export function authorizeUrl(p: Provider, redirectUri: string, state: string, challenge: string) {
  const c = CONF[p];
  const u = new URL(c.authUrl);
  u.searchParams.set("client_id", c.id!);
  u.searchParams.set("redirect_uri", redirectUri);
  u.searchParams.set("response_type", "code");
  u.searchParams.set("scope", c.scope);
  u.searchParams.set("state", state);
  u.searchParams.set("code_challenge", challenge);
  u.searchParams.set("code_challenge_method", "S256");
  if (p === "google") u.searchParams.set("prompt", "select_account");
  return u.toString();
}

export interface ExternalProfile { subject: string; email: string | null; emailVerified: boolean; name: string }

export async function exchangeAndFetch(p: Provider, code: string, redirectUri: string, verifier: string): Promise<ExternalProfile> {
  const c = CONF[p];
  const body = new URLSearchParams({ client_id: c.id!, client_secret: c.secret!, code, redirect_uri: redirectUri, code_verifier: verifier, grant_type: "authorization_code" });
  const tokenRes = await fetch(c.tokenUrl, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body });
  if (!tokenRes.ok) {
    // The provider's error code (e.g. invalid_grant, redirect_uri_mismatch) — never contains secrets.
    const err = await tokenRes.json().catch(() => ({})) as { error?: unknown; error_description?: unknown };
    throw new Error(`token exchange failed (${tokenRes.status} ${String(err.error ?? "")} ${String(err.error_description ?? "").slice(0, 80)})`);
  }
  const token = (await tokenRes.json()) as { access_token?: string };
  if (!token.access_token) throw new Error("no access token");
  if (p === "google") {
    const r = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { authorization: `Bearer ${token.access_token}` } });
    if (!r.ok) throw new Error(`userinfo failed (${r.status})`);
    const u = (await r.json()) as { sub: string; email?: string; email_verified?: boolean; name?: string };
    return { subject: u.sub, email: u.email ?? null, emailVerified: u.email_verified === true, name: u.name ?? (u.email ?? "").split("@")[0] };
  }
  const r = await fetch(`https://graph.facebook.com/v19.0/me?fields=id,name,email&access_token=${encodeURIComponent(token.access_token)}`);
  if (!r.ok) throw new Error("profile fetch failed");
  const u = (await r.json()) as { id: string; name?: string; email?: string };
  // Facebook returns an email only when it is confirmed on the account.
  return { subject: u.id, email: u.email ?? null, emailVerified: !!u.email, name: u.name ?? "Facebook user" };
}
