import "server-only";
import { currentUser } from "@/lib/auth/session";
import { q, dbKind } from "@/lib/db";
import type { User } from "@/lib/db/users";

/**
 * Admin access (owner 2026-11-29). Admins are listed by e-mail in ADMIN_EMAILS (web/.env.local, comma-separated),
 * so no database schema change is needed. Every admin route calls requireAdmin() on the server.
 */
const admins = () => (process.env.ADMIN_EMAILS ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
export const isAdmin = (u: Pick<User, "email"> | null) => !!u && admins().includes(u.email.toLowerCase());
export async function requireAdmin(): Promise<User | null> {
  const u = await currentUser();
  return isAdmin(u) ? u : null;
}

const n = (rows: { c: unknown }[]) => Number(rows[0]?.c ?? 0);

export async function adminStats() {
  const since = (days: number) => new Date(Date.now() - days * 86400_000).toISOString();
  const [users, profiles, readings, sessions, users7, users30, readings7] = await Promise.all([
    q<{ c: unknown }>("SELECT COUNT(*) AS c FROM users"),
    q<{ c: unknown }>("SELECT COUNT(*) AS c FROM birth_profiles"),
    q<{ c: unknown }>("SELECT COUNT(*) AS c FROM readings"),
    q<{ c: unknown }>("SELECT COUNT(*) AS c FROM sessions WHERE expires_at > $1", [new Date().toISOString()]),
    q<{ c: unknown }>("SELECT COUNT(*) AS c FROM users WHERE created_at > $1", [since(7)]),
    q<{ c: unknown }>("SELECT COUNT(*) AS c FROM users WHERE created_at > $1", [since(30)]),
    q<{ c: unknown }>("SELECT COUNT(*) AS c FROM readings WHERE created_at > $1", [since(7)]),
  ]);
  const byKind = await q<{ kind: string; c: unknown }>("SELECT kind, COUNT(*) AS c FROM readings GROUP BY kind ORDER BY COUNT(*) DESC");
  const byProvider = await q<{ provider: string; c: unknown }>("SELECT provider, COUNT(*) AS c FROM oauth_accounts GROUP BY provider");
  const signups = await q<{ created_at: string }>("SELECT created_at FROM users WHERE created_at > $1", [since(30)]);
  const perDay: Record<string, number> = {};
  for (let i = 29; i >= 0; i--) perDay[since(i).slice(0, 10)] = 0;
  for (const s of signups) { const d = s.created_at.slice(0, 10); if (d in perDay) perDay[d]++; }
  return {
    users: n(users), profiles: n(profiles), readings: n(readings), activeSessions: n(sessions),
    newUsers7: n(users7), newUsers30: n(users30), readings7: n(readings7),
    readingsByKind: byKind.map((r) => ({ kind: r.kind, count: Number(r.c) })),
    signInsByProvider: byProvider.map((r) => ({ provider: r.provider, count: Number(r.c) })),
    signupsPerDay: Object.entries(perDay).map(([day, count]) => ({ day, count })),
  };
}

export interface AdminUserRow { id: string; email: string; display_name: string; lang: string; created_at: string; profiles: number; readings: number; providers: string; admin: boolean }

export async function adminUsers(search: string, limit = 50, offset = 0): Promise<{ rows: AdminUserRow[]; total: number }> {
  const like = `%${search.toLowerCase()}%`;
  // Two placeholders (not $1 twice): the SQLite fallback binds placeholders positionally.
  const where = search ? "WHERE LOWER(u.email) LIKE $1 OR LOWER(u.display_name) LIKE $2" : "";
  const params = search ? [like, like] : [];
  const rows = await q<Omit<AdminUserRow, "admin" | "profiles" | "readings"> & { profiles: unknown; readings: unknown }>(
    `SELECT u.id, u.email, u.display_name, u.lang, u.created_at,
       (SELECT COUNT(*) FROM birth_profiles p WHERE p.user_id = u.id) AS profiles,
       (SELECT COUNT(*) FROM readings r WHERE r.user_id = u.id) AS readings,
       COALESCE((SELECT ${dbKind() === "postgres" ? "STRING_AGG(o.provider, ',')" : "GROUP_CONCAT(o.provider, ',')"} FROM oauth_accounts o WHERE o.user_id = u.id), '') AS providers
     FROM users u ${where} ORDER BY u.created_at DESC LIMIT ${Math.min(limit, 200)} OFFSET ${Math.max(offset, 0)}`, params);
  const total = n(await q<{ c: unknown }>(`SELECT COUNT(*) AS c FROM users u ${where}`, params));
  return { rows: rows.map((r) => ({ ...r, profiles: Number(r.profiles), readings: Number(r.readings), admin: isAdmin(r) })), total };
}

export async function adminUserDetail(id: string) {
  const [user] = await q<User>("SELECT id, email, display_name, lang, theme, default_deck, created_at FROM users WHERE id = $1", [id]);
  if (!user) return null;
  const readings = await q<{ id: string; kind: string; title: string; created_at: string }>(
    "SELECT id, kind, title, created_at FROM readings WHERE user_id = $1 ORDER BY created_at DESC LIMIT 100", [id]);
  const profiles = await q<{ id: string; label: string; created_at: string }>("SELECT id, label, created_at FROM birth_profiles WHERE user_id = $1", [id]);
  const providers = await q<{ provider: string }>("SELECT provider FROM oauth_accounts WHERE user_id = $1", [id]);
  const sessions = n(await q<{ c: unknown }>("SELECT COUNT(*) AS c FROM sessions WHERE user_id = $1 AND expires_at > $2", [id, new Date().toISOString()]));
  return { user, admin: isAdmin(user), readings, profiles, providers: providers.map((p) => p.provider), activeSessions: sessions };
}

export async function adminRecentReadings(limit = 50) {
  return q<{ id: string; kind: string; title: string; created_at: string; email: string }>(
    `SELECT r.id, r.kind, r.title, r.created_at, u.email FROM readings r JOIN users u ON u.id = r.user_id ORDER BY r.created_at DESC LIMIT ${Math.min(limit, 200)}`);
}

export const adminSignOutUser = (id: string) => q("DELETE FROM sessions WHERE user_id = $1", [id]);
export const adminDeleteReading = (id: string) => q("DELETE FROM readings WHERE id = $1", [id]);

/** Which integrations are configured — names only, never values. */
export function systemStatus() {
  const has = (k: string) => !!process.env[k]?.trim();
  return {
    database: dbKind(),
    keys: {
      ANTHROPIC_API_KEY: has("ANTHROPIC_API_KEY"), DATABASE_URL: has("DATABASE_URL"), APP_URL: has("APP_URL"),
      GOOGLE_CLIENT_ID: has("GOOGLE_CLIENT_ID"), GOOGLE_CLIENT_SECRET: has("GOOGLE_CLIENT_SECRET"),
      FACEBOOK_CLIENT_ID: has("FACEBOOK_CLIENT_ID"), FACEBOOK_CLIENT_SECRET: has("FACEBOOK_CLIENT_SECRET"), ADMIN_EMAILS: has("ADMIN_EMAILS"), FLITT_MERCHANT_ID: has("FLITT_MERCHANT_ID"), FLITT_SECRET_KEY: has("FLITT_SECRET_KEY"), RESEND_API_KEY: has("RESEND_API_KEY"), TELEGRAM_BOT_TOKEN: has("TELEGRAM_BOT_TOKEN"), TELEGRAM_CHANNEL: has("TELEGRAM_CHANNEL"), FREE_TRIAL_ENFORCED: process.env.FREE_TRIAL_ENFORCED === "1",
    },
    appUrl: process.env.APP_URL ?? null,
    node: process.version,
  };
}
