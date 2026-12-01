import "server-only";
import { randomUUID } from "node:crypto";
import { q } from "./index";

export type ReadingKind = "tarot" | "astrology" | "numerology" | "coffee" | "fengshui" | "matrix" | "palm";
export interface SavedReading { id: string; kind: ReadingKind; title: string; input_json: string; result_text: string; created_at: string }

/** Saves an AI reading to the client's history. Coffee photos are never stored — only the text. */
export async function saveReading(userId: string, kind: ReadingKind, title: string, input: unknown, text: string): Promise<string> {
  const id = randomUUID();
  await q("INSERT INTO readings (id, user_id, kind, title, input_json, result_text, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7)",
    [id, userId, kind, title || kind, JSON.stringify(input), text, new Date().toISOString()]);
  return id;
}

/** One saved reading, only for its owner. */
export async function getReading(userId: string, id: string): Promise<SavedReading | null> {
  return (await q<SavedReading>("SELECT id, kind, title, input_json, result_text, created_at FROM readings WHERE id = $1 AND user_id = $2", [id, userId]))[0] ?? null;
}

export async function listReadings(userId: string, limit = 50): Promise<SavedReading[]> {
  return q<SavedReading>("SELECT id, kind, title, input_json, result_text, created_at FROM readings WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2", [userId, limit]);
}

export async function deleteReading(userId: string, id: string) {
  await q("DELETE FROM readings WHERE id = $1 AND user_id = $2", [id, userId]);
}

// ---------------- birth profiles ----------------
export interface BirthProfile {
  id: string; label: string; date: string; time: string | null; time_accuracy: "exact" | "approximate" | "unknown";
  latitude: number; longitude: number; time_zone: string; place_label: string | null; name: string | null; is_primary: number; created_at: string;
}
const PROFILE_COLS = "id, label, date, time, time_accuracy, latitude, longitude, time_zone, place_label, name, is_primary, created_at";
const norm = (p: BirthProfile): BirthProfile => ({ ...p, latitude: Number(p.latitude), longitude: Number(p.longitude), is_primary: Number(p.is_primary) });

export async function listProfiles(userId: string): Promise<BirthProfile[]> {
  return (await q<BirthProfile>(`SELECT ${PROFILE_COLS} FROM birth_profiles WHERE user_id = $1 ORDER BY is_primary DESC, created_at ASC`, [userId])).map(norm);
}

export async function addProfile(userId: string, p: Omit<BirthProfile, "id" | "created_at" | "is_primary"> & { is_primary?: boolean }) {
  const id = randomUUID();
  const count = Number((await q<{ n: number | string }>("SELECT COUNT(*) AS n FROM birth_profiles WHERE user_id = $1", [userId]))[0]?.n ?? 0);
  const primary = p.is_primary || count === 0;
  if (primary) await q("UPDATE birth_profiles SET is_primary = 0 WHERE user_id = $1", [userId]);
  await q(`INSERT INTO birth_profiles (id, user_id, label, date, time, time_accuracy, latitude, longitude, time_zone, place_label, name, is_primary, created_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
    [id, userId, p.label, p.date, p.time, p.time_accuracy, p.latitude, p.longitude, p.time_zone, p.place_label, p.name, primary ? 1 : 0, new Date().toISOString()]);
  return id;
}

export async function setPrimaryProfile(userId: string, id: string) {
  await q("UPDATE birth_profiles SET is_primary = 0 WHERE user_id = $1", [userId]);
  await q("UPDATE birth_profiles SET is_primary = 1 WHERE user_id = $1 AND id = $2", [userId, id]);
}

export async function deleteProfile(userId: string, id: string) {
  await q("DELETE FROM birth_profiles WHERE id = $1 AND user_id = $2", [id, userId]);
}

export async function primaryProfile(userId: string): Promise<BirthProfile | null> {
  const row = (await q<BirthProfile>(`SELECT ${PROFILE_COLS} FROM birth_profiles WHERE user_id = $1 AND is_primary = 1`, [userId]))[0];
  return row ? norm(row) : null;
}
