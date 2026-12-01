import "server-only";
import { randomUUID } from "node:crypto";
import { q } from "@/lib/db";

/** MAGIA — Personal Grimoire rows. Private: every query is scoped to the owner. */
export interface GrimoireRow { id: string; user_id: string; entry_date: string; kind: string; title: string; body: string; source_ref: string; ritual_id: string | null; sky: string; created_at: string }
export interface GrimoireInput { date: string; kind: string; title: string; body: string; sourceRef: string; ritualId?: string | null; sky: Record<string, string | number> }

export const listGrimoire = (userId: string) => q<GrimoireRow>("SELECT * FROM grimoire_entries WHERE user_id = $1 ORDER BY entry_date DESC, created_at DESC", [userId]);
export async function saveGrimoire(userId: string, d: GrimoireInput, id?: string) {
  if (id) {
    await q("UPDATE grimoire_entries SET entry_date = $1, kind = $2, title = $3, body = $4, source_ref = $5, ritual_id = $6 WHERE user_id = $7 AND id = $8",
      [d.date, d.kind, d.title, d.body, d.sourceRef, d.ritualId ?? null, userId, id]);
    return id;
  }
  const nid = randomUUID();
  await q("INSERT INTO grimoire_entries (id, user_id, entry_date, kind, title, body, source_ref, ritual_id, sky, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)",
    [nid, userId, d.date, d.kind, d.title, d.body, d.sourceRef, d.ritualId ?? null, JSON.stringify(d.sky), new Date().toISOString()]);
  return nid;
}
export const deleteGrimoire = (userId: string, id: string) => q("DELETE FROM grimoire_entries WHERE user_id = $1 AND id = $2", [userId, id]);
