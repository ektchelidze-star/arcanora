"use client";
import { useEffect, useState } from "react";

/** Academy progress, shared with /academy (same browser key). Tarot lesson ids are stored as "ta-<lesson id>". */
const KEY = "arc-academy-done";
export const tarotKey = (id: string) => `ta-${id}`;

export function useAcademyProgress() {
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => { try { setDone(new Set(JSON.parse(localStorage.getItem(KEY) ?? "[]"))); } catch { /* storage blocked */ } }, []);
  const set = (id: string, value: boolean) => setDone((d) => {
    const n = new Set(d); if (value) n.add(id); else n.delete(id);
    try { localStorage.setItem(KEY, JSON.stringify([...n])); } catch { /* storage blocked */ }
    return n;
  });
  return { done, set };
}
