import "server-only";
import { neon } from "@neondatabase/serverless";
import type { DatabaseSync as DatabaseSyncT } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

/**
 * Persistence layer (charter §12.1 layer 6).
 *  - Production / when DATABASE_URL is set: Neon Postgres via the serverless HTTP driver (suits Vercel functions).
 *  - Local fallback (no DATABASE_URL, and in tests): SQLite via Node's built-in node:sqlite.
 * One SQL dialect for both: `$1, $2 …` placeholders (converted to `?` for SQLite), portable DDL.
 *
 * Personal data stored: account email, display name, birth profiles and saved readings. Never coffee-cup photos.
 * Users can delete everything (charter §9.1, §12.3).
 */
type Row = Record<string, unknown>;

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, display_name TEXT NOT NULL,
    lang TEXT NOT NULL DEFAULT 'ka', theme TEXT NOT NULL DEFAULT 'dark', default_deck TEXT NOT NULL DEFAULT 'rws', created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at TEXT NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS birth_profiles (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, label TEXT NOT NULL, date TEXT NOT NULL, time TEXT,
    time_accuracy TEXT NOT NULL, latitude REAL NOT NULL, longitude REAL NOT NULL, time_zone TEXT NOT NULL, place_label TEXT, name TEXT,
    is_primary INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS readings (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, kind TEXT NOT NULL, title TEXT NOT NULL,
    input_json TEXT NOT NULL, result_text TEXT NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS oauth_accounts (
    provider TEXT NOT NULL, subject TEXT NOT NULL, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, created_at TEXT NOT NULL,
    PRIMARY KEY (provider, subject))`,
  // Admin (2026-11-30): additive tables only — existing tables and data are untouched.
  `CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL, updated_by TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS ai_usage (
    user_id TEXT NOT NULL, day TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (user_id, day))`,
  // Private dream journal (Phase II module 03, 2026-12-01): never part of any public knowledge base.
  `CREATE TABLE IF NOT EXISTS dreams (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL, dream_date TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL,
    symbols TEXT NOT NULL, emotions TEXT NOT NULL, recurring INTEGER NOT NULL, reading TEXT, created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_dreams_user ON dreams(user_id)`,
  // MAGIA — Personal Grimoire (2026-12-01): private study and practice notes, owner-only.
  `CREATE TABLE IF NOT EXISTS grimoire_entries (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL, entry_date TEXT NOT NULL, kind TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL,
    source_ref TEXT NOT NULL, ritual_id TEXT, sky TEXT NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_grimoire_user ON grimoire_entries(user_id)`,
  `CREATE TABLE IF NOT EXISTS admin_log (
    id TEXT PRIMARY KEY, at TEXT NOT NULL, admin_email TEXT NOT NULL, action TEXT NOT NULL, target TEXT)`,
  // Billing (2026-12-02, owner decisions): 3 free AI generations per account, then one-time 1/3/6-month subscriptions via Flitt.
  // Device/IP values are stored only as keyed hashes (lib/billing/device.ts), never raw.
  `CREATE TABLE IF NOT EXISTS ai_trial (
    user_id TEXT PRIMARY KEY, used INTEGER NOT NULL, device_hash TEXT, fp_hash TEXT, created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_trial_device ON ai_trial(device_hash)`,
  `CREATE INDEX IF NOT EXISTS idx_trial_fp ON ai_trial(fp_hash)`,
  `CREATE TABLE IF NOT EXISTS signup_log (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL, device_hash TEXT, ip_hash TEXT, created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_signup_device ON signup_log(device_hash)`,
  `CREATE INDEX IF NOT EXISTS idx_signup_ip ON signup_log(ip_hash, created_at)`,
  `CREATE TABLE IF NOT EXISTS payments (
    order_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, plan TEXT NOT NULL, amount INTEGER NOT NULL, currency TEXT NOT NULL,
    status TEXT NOT NULL, payment_id TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_payments_user ON payments(user_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS subscriptions (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL, plan TEXT NOT NULL, starts_at TEXT NOT NULL, ends_at TEXT NOT NULL,
    source TEXT NOT NULL, order_id TEXT UNIQUE, created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_subs_user ON subscriptions(user_id, ends_at)`,
  // Telegram channel (2026-12-02): one row per posted day, so the daily post is sent at most once.
  `CREATE TABLE IF NOT EXISTS tg_posts (day TEXT PRIMARY KEY, chat TEXT NOT NULL, message_id TEXT, created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id)`,
  `CREATE INDEX IF NOT EXISTS idx_profiles_user ON birth_profiles(user_id)`,
  `CREATE INDEX IF NOT EXISTS idx_readings_user ON readings(user_id, created_at)`,
];

interface Backend { query(text: string, params: unknown[]): Promise<Row[]>; kind: "postgres" | "sqlite" }

function postgres(url: string): Backend {
  const sql = neon(url);
  return { kind: "postgres", query: async (text, params) => (await sql.query(text, params)) as Row[] };
}

function sqlite(file: string): Backend {
  if (file !== ":memory:") fs.mkdirSync(path.dirname(file), { recursive: true });
  // Loaded lazily (deploy fix): production uses Neon, so node:sqlite is never required there.
  const { DatabaseSync } = process.getBuiltinModule("node:sqlite") as { DatabaseSync: typeof DatabaseSyncT };
  const db = new DatabaseSync(file);
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
  return {
    kind: "sqlite",
    query: async (text, params) => {
      const stmt = db.prepare(text.replace(/\$\d+/g, "?"));
      const bound = params.map((p) => (typeof p === "boolean" ? (p ? 1 : 0) : p)) as (string | number | null)[];
      // node:sqlite returns null-prototype rows: copy to plain objects (safe for React/JSON).
      return /^\s*(select|with)/i.test(text) || /\breturning\b/i.test(text) ? stmt.all(...bound).map((r) => ({ ...(r as Row) })) : (stmt.run(...bound), []);
    },
  };
}

let backend: Backend | null = null;
let ready: Promise<void> | null = null;

function getBackend(): Backend {
  if (backend) return backend;
  const url = process.env.DATABASE_URL;
  backend = url ? postgres(url) : sqlite(process.env.DATABASE_PATH ?? path.resolve(process.cwd(), ".data", "mystic.db"));
  return backend;
}

async function migrate() {
  const b = getBackend();
  for (const stmt of SCHEMA) await b.query(stmt, []);
}

/** Run a query (`$1…` placeholders). Migrations run once per process before the first query. */
export async function q<T = Row>(text: string, params: unknown[] = []): Promise<T[]> {
  ready ??= migrate();
  await ready;
  return (await getBackend().query(text, params)) as T[];
}

export const dbKind = () => getBackend().kind;

/** For tests: an isolated in-memory SQLite database. */
export function resetDbForTests() {
  backend = sqlite(":memory:");
  ready = null;
}
