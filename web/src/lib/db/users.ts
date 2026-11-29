import "server-only";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { q } from "./index";

export interface User { id: string; email: string; display_name: string; lang: string; theme: string; default_deck: string; created_at: string }

const now = () => new Date().toISOString();
export const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");
const USER_COLS = "id, email, display_name, lang, theme, default_deck, created_at";

export async function createUser(email: string, passwordHash: string, displayName: string, lang: string): Promise<User> {
  const id = randomUUID();
  await q("INSERT INTO users (id, email, password_hash, display_name, lang, created_at) VALUES ($1, $2, $3, $4, $5, $6)",
    [id, email.toLowerCase(), passwordHash, displayName, lang, now()]);
  return (await getUser(id))!;
}

export async function getUser(id: string): Promise<User | null> {
  return (await q<User>(`SELECT ${USER_COLS} FROM users WHERE id = $1`, [id]))[0] ?? null;
}

export async function getUserWithHash(email: string): Promise<(User & { password_hash: string }) | null> {
  return (await q<User & { password_hash: string }>("SELECT * FROM users WHERE email = $1", [email.toLowerCase()]))[0] ?? null;
}

export async function updatePrefs(id: string, p: Partial<Pick<User, "display_name" | "lang" | "theme" | "default_deck">>) {
  const cur = await getUser(id);
  if (!cur) return null;
  // Only fields that were actually provided overwrite the stored values.
  const provided = Object.fromEntries(Object.entries(p).filter(([, v]) => v !== undefined));
  const next = { ...cur, ...provided };
  await q("UPDATE users SET display_name = $1, lang = $2, theme = $3, default_deck = $4 WHERE id = $5",
    [next.display_name, next.lang, next.theme, next.default_deck, id]);
  return getUser(id);
}

/** Deletes the account and, by cascade, sessions, birth profiles, readings and linked sign-ins (charter §9.1). */
export async function deleteUser(id: string) {
  await q("DELETE FROM users WHERE id = $1", [id]);
}

// ---------------- sessions ----------------
export const SESSION_DAYS = 30;

export async function createSession(userId: string): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 86400_000).toISOString();
  await q("INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES ($1, $2, $3, $4)", [hashToken(token), userId, expires, now()]);
  return token;
}

export async function userForSession(token: string): Promise<User | null> {
  const row = (await q<{ user_id: string; expires_at: string }>("SELECT user_id, expires_at FROM sessions WHERE token_hash = $1", [hashToken(token)]))[0];
  if (!row) return null;
  if (row.expires_at < now()) { await deleteSession(token); return null; }
  return getUser(row.user_id);
}

export async function deleteSession(token: string) {
  await q("DELETE FROM sessions WHERE token_hash = $1", [hashToken(token)]);
}

// ---------------- external sign-in (Google, Facebook) ----------------
export async function userForOAuth(provider: string, subject: string): Promise<User | null> {
  const row = (await q<{ user_id: string }>("SELECT user_id FROM oauth_accounts WHERE provider = $1 AND subject = $2", [provider, subject]))[0];
  return row ? getUser(row.user_id) : null;
}

export async function linkOAuth(provider: string, subject: string, userId: string) {
  await q("INSERT INTO oauth_accounts (provider, subject, user_id, created_at) VALUES ($1, $2, $3, $4)", [provider, subject, userId, now()]);
}
