/**
 * Numerological compatibility (Phase II module 07, 2026-12-01). No percentages, no verdicts: we list equal numbers,
 * the affinities Cheiro states in plain words, and the classical parity pairing.
 *
 * Cheiro, Cheiro's Book of Numbers (1926), chapters "The Number 1" … "The Number 9" (birth number = day of birth):
 *   1 ↔ 2, 4, 7 · 2 ↔ 1, 7 ("1 and 2 … make good combinations"; the 1-4 / 2-7 sympathy) · 3, 6, 9 among themselves
 *   · 4 ↔ 1, 2, 7, 8 · 5 "gets on with almost any number", best with 5 · 7 ↔ 2 (and the 1-4 / 2-7 sympathy).
 *   An affinity counts if either side's chapter names the other.
 * Parity: odd and even as the classical complementary pair (Macrobius' arithmology, already used on the site).
 */
import { lifePath, nameNumber, reduceToDigit } from "./georgian";
import { personalYearOf } from "./cycles";
import { nameNumbers, type WesternMethod } from "./western";

export const CHEIRO_AFFINITY: Record<number, number[]> = {
  1: [2, 4, 7], 2: [1, 4, 7], 3: [3, 6, 9], 4: [1, 2, 7, 8], 5: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  6: [3, 6, 9], 7: [1, 2, 4], 8: [4], 9: [3, 6, 9],
};
/** Where the affinity comes from: "own" (same number, Cheiro: people of a number get on with their own), "stated", or none. */
export function cheiroAffinity(a: number, b: number): "same" | "stated" | null {
  if (a === b) return "same";
  if (CHEIRO_AFFINITY[a]?.includes(b) || CHEIRO_AFFINITY[b]?.includes(a)) return "stated";
  return null;
}

export type NameMethod = WesternMethod | "georgian";
export interface PersonInput { name?: string; birth: { y: number; m: number; d: number } }
export interface Profile { birthNumber: number; lifePath: number; nameNumber: number | null; personalYear: number }

export function profileOf(p: PersonInput, method: NameMethod, year: number): Profile {
  const { y, m, d } = p.birth;
  const name = p.name?.trim();
  let nn: number | null = null;
  if (name) nn = method === "georgian" ? nameNumber(name).reduced : nameNumbers(name, method).reduced;
  return { birthNumber: reduceToDigit(d), lifePath: lifePath(y, m, d).lifePath, nameNumber: nn || null, personalYear: personalYearOf(m, d, year) };
}

export interface Pair { key: keyof Profile; a: number; b: number; equal: boolean; parity: "same" | "complementary"; cheiro: "same" | "stated" | null }
export function compare(a: Profile, b: Profile): Pair[] {
  const keys: (keyof Profile)[] = ["birthNumber", "lifePath", "nameNumber", "personalYear"];
  return keys.flatMap((key) => {
    const x = a[key], y = b[key];
    if (x == null || y == null) return [];
    return [{ key, a: x, b: y, equal: x === y, parity: x % 2 === y % 2 ? "same" : "complementary",
      // Cheiro's affinities are stated for birth numbers only.
      cheiro: key === "birthNumber" ? cheiroAffinity(x, y) : null } as Pair];
  });
}
