import "server-only";
import { randomUUID } from "node:crypto";
import { q } from "@/lib/db";

/** Private dream journal rows — always scoped to their owner. */
export interface DreamRow { id: string; user_id: string; dream_date: string; title: string; body: string; symbols: string; emotions: string; recurring: number; reading: string | null; created_at: string }
export interface DreamInput { date: string; title: string; body: string; symbols: string[]; emotions: string[]; recurring: boolean }

export const listDreams = (userId: string) => q<DreamRow>("SELECT * FROM dreams WHERE user_id = $1 ORDER BY dream_date DESC, created_at DESC", [userId]);
export async function getDream(userId: string, id: string) { return (await q<DreamRow>("SELECT * FROM dreams WHERE user_id = $1 AND id = $2", [userId, id]))[0] ?? null; }
export async function saveDream(userId: string, d: DreamInput, id?: string) {
  if (id) {
    await q("UPDATE dreams SET dream_date = $1, title = $2, body = $3, symbols = $4, emotions = $5, recurring = $6 WHERE user_id = $7 AND id = $8",
      [d.date, d.title, d.body, JSON.stringify(d.symbols), JSON.stringify(d.emotions), d.recurring ? 1 : 0, userId, id]);
    return id;
  }
  const nid = randomUUID();
  await q("INSERT INTO dreams (id, user_id, dream_date, title, body, symbols, emotions, recurring, reading, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)",
    [nid, userId, d.date, d.title, d.body, JSON.stringify(d.symbols), JSON.stringify(d.emotions), d.recurring ? 1 : 0, null, new Date().toISOString()]);
  return nid;
}
export const setDreamReading = (userId: string, id: string, reading: string) => q("UPDATE dreams SET reading = $1 WHERE user_id = $2 AND id = $3", [reading, userId, id]);
export const deleteDream = (userId: string, id: string) => q("DELETE FROM dreams WHERE user_id = $1 AND id = $2", [userId, id]);
