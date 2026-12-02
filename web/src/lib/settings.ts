import "server-only";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { q } from "@/lib/db";

/** Site settings controlled from /admin (2026-11-30): announcement banner and module switches; plus the admin log. */
export const MODULES = ["astrology", "jyotish", "bazi", "numerology", "destiny-matrix", "tarot", "lenormand", "runes", "geomancy", "coffee", "library"] as const;
export type ModuleId = (typeof MODULES)[number];
export interface Announcement { enabled: boolean; ka: string; en: string; ru: string }
/** Subscription prices in GEL, set by the owner in /admin. null = that plan is not on sale yet. */
export interface Prices { m1: number | null; m3: number | null; m6: number | null }
export interface SiteSettings { announcement: Announcement; disabled: ModuleId[]; prices: Prices }

const DEFAULTS: SiteSettings = { announcement: { enabled: false, ka: "", en: "", ru: "" }, disabled: [], prices: { m1: null, m3: null, m6: null } };
let cache: { at: number; v: SiteSettings } | null = null;

export async function getSettings(): Promise<SiteSettings> {
  if (cache && Date.now() - cache.at < 15_000) return cache.v;
  const rows = await q<{ key: string; value: string }>("SELECT key, value FROM site_settings");
  const map = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  const parse = <T,>(k: string, d: T): T => { try { return map[k] ? (JSON.parse(map[k]) as T) : d; } catch { return d; } };
  const v: SiteSettings = {
    announcement: { ...DEFAULTS.announcement, ...parse("announcement", DEFAULTS.announcement) },
    disabled: parse<string[]>("disabled", []).filter((m): m is ModuleId => (MODULES as readonly string[]).includes(m)),
    prices: cleanPrices(parse<Partial<Prices>>("prices", DEFAULTS.prices)),
  };
  cache = { at: Date.now(), v };
  return v;
}

const okPrice = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v > 0 && v <= 10000 ? Math.round(v * 100) / 100 : null);
const cleanPrices = (p: Partial<Prices>): Prices => ({ m1: okPrice(p.m1), m3: okPrice(p.m3), m6: okPrice(p.m6) });

export async function saveSettings(next: Partial<SiteSettings>, adminEmail: string) {
  const now = new Date().toISOString();
  for (const [key, value] of Object.entries(next)) {
    if (value === undefined) continue;
    const json = JSON.stringify(value);
    await q(`INSERT INTO site_settings (key, value, updated_at, updated_by) VALUES ($1, $2, $3, $4)
      ON CONFLICT (key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at, updated_by = excluded.updated_by`, [key, json, now, adminEmail]);
  }
  cache = null;
  await logAdmin(adminEmail, "settings", Object.keys(next).join(","));
}

export async function logAdmin(adminEmail: string, action: string, target: string | null) {
  await q("INSERT INTO admin_log (id, at, admin_email, action, target) VALUES ($1, $2, $3, $4, $5)", [randomUUID(), new Date().toISOString(), adminEmail, action, target]);
}
export const adminLog = (limit = 200) =>
  q<{ id: string; at: string; admin_email: string; action: string; target: string | null }>(`SELECT id, at, admin_email, action, target FROM admin_log ORDER BY at DESC LIMIT ${Math.min(limit, 500)}`);

/** Which module a path belongs to (null = not switchable). */
export function moduleOf(pathname: string): ModuleId | null {
  const seg = pathname.split("/")[1] ?? "";
  return (MODULES as readonly string[]).includes(seg) ? (seg as ModuleId) : null;
}

/** Server-side module switch: API routes of a module the admin turned off answer 503. Fails open if settings can't be read. */
export async function moduleClosed(id: ModuleId): Promise<NextResponse | null> {
  try { return (await getSettings()).disabled.includes(id) ? NextResponse.json({ error: "module_disabled" }, { status: 503 }) : null; }
  catch { return null; }
}
