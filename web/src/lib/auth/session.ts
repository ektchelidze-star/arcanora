import "server-only";
import { cookies, headers } from "next/headers";
import { createSession, deleteSession, SESSION_DAYS, userForSession, type User } from "@/lib/db/users";

export const SESSION_COOKIE = "mm-session";

/** Current signed-in user (server components and route handlers), or null for guests. */
export async function currentUser(): Promise<User | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try { return await userForSession(token); } catch { return null; }
}

export async function startSession(user: User) {
  const token = await createSession(user.id);
  const jar = await cookies();
  // Secure exactly when the request came over HTTPS (Vercel/proxies set x-forwarded-proto).
  const h = await headers();
  const secure = (h.get("x-forwarded-proto") ?? "").split(",")[0].trim() === "https";
  jar.set(SESSION_COOKIE, token, { httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: SESSION_DAYS * 86400 });
  // Personalisation follows the account across devices.
  jar.set("mm-lang", user.lang, { path: "/", maxAge: 31536000, sameSite: "lax" });
  jar.set("mm-theme", user.theme, { path: "/", maxAge: 31536000, sameSite: "lax" });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await deleteSession(token);
  jar.delete(SESSION_COOKIE);
}

/** Simple in-memory brute-force brake per key (email / IP). Adequate for one instance; move to the DB/edge when scaled. */
const attempts = new Map<string, { n: number; until: number }>();
export function tooManyAttempts(key: string): boolean {
  const a = attempts.get(key);
  return !!a && a.n >= 8 && a.until > Date.now();
}
export function recordFailure(key: string) {
  const a = attempts.get(key);
  const until = Date.now() + 15 * 60_000;
  attempts.set(key, { n: a && a.until > Date.now() ? a.n + 1 : 1, until });
}
export function clearFailures(key: string) { attempts.delete(key); }
