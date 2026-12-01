/**
 * Pythagorean and Chaldean name numerology (Phase II module 05, 2026-12-01). Separate from the Georgian-alphabet
 * engine (georgian.ts): Georgian letter values are never substituted in here.
 *
 * Chaldean: Cheiro, *Cheiro's Book of Numbers* (1926), p. 64 of the edition in books/CHALDEAN NUMEROLOGY
 *   (cheiros-book-of-numbers_compress.pdf): A1 B2 C3 D4 E5 F8 G3 H5 I1 J1 K2 L3 M4 N5 O7 P8 Q1 R2 S3 T4 U6 V6 W6 X5 Y1 Z7.
 *   No letter carries 9. Cheiro adds the most-used first name and surname (p. 65); compound totals 10–52 are read
 *   before reduction (pp. 66–69). Modern table, not a document preserved from ancient Chaldea (see Weeden 2018).
 * Pythagorean: the modern sequential table (A–I = 1–9, J–R = 1–9, S–Z = 1–8); Russian Cyrillic uses the
 *   sequential 33-letter table common in Russian-language numerology (А=1 … Я=6).
 * Policy: totals reduced to 1–9 without master numbers, as everywhere on the site.
 */
import { reduceToDigit, reductionPath } from "./georgian";

export type WesternMethod = "pythagorean" | "chaldean";

export const CHALDEAN: Record<string, number> = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 8, G: 3, H: 5, I: 1, J: 1, K: 2, L: 3, M: 4,
  N: 5, O: 7, P: 8, Q: 1, R: 2, S: 3, T: 4, U: 6, V: 6, W: 6, X: 5, Y: 1, Z: 7,
};
const LATIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const CYRILLIC = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";
export const PYTHAGOREAN: Record<string, number> = Object.fromEntries([
  ...[...LATIN].map((c, i) => [c, (i % 9) + 1]),
  ...[...CYRILLIC].map((c, i) => [c, (i % 9) + 1]),
]);
const VOWELS = new Set([..."AEIOU", ..."АЕЁИОУЫЭЮЯ"]); // Y is treated as a consonant (documented choice)

/** Georgian → Latin by the national romanisation (2002), so a Georgian name can enter the Latin tables. */
const GE2LAT: Record<string, string> = {
  ა: "a", ბ: "b", გ: "g", დ: "d", ე: "e", ვ: "v", ზ: "z", თ: "t", ი: "i", კ: "k", ლ: "l", მ: "m", ნ: "n", ო: "o",
  პ: "p", ჟ: "zh", რ: "r", ს: "s", ტ: "t", უ: "u", ფ: "p", ქ: "k", ღ: "gh", ყ: "q", შ: "sh", ჩ: "ch", ც: "ts", ძ: "dz",
  წ: "ts", ჭ: "ch", ხ: "kh", ჯ: "j", ჰ: "h",
};
export const hasGeorgian = (s: string) => /[ა-ჿ]/.test(s);
export function transliterateGeorgian(s: string) {
  const out = [...s].map((c) => GE2LAT[c] ?? c).join("");
  return out.replace(/(^|\s)(\p{Ll})/gu, (_, sp, c) => sp + c.toUpperCase());
}

export interface LetterValue { char: string; value: number; vowel: boolean }
export interface WordResult { word: string; letters: LetterValue[]; total: number; reduced: number }
export interface WesternResult {
  method: WesternMethod; input: string; words: WordResult[]; ignored: string[];
  total: number; reductionPath: number[]; reduced: number;
  vowels: { total: number; reduced: number }; consonants: { total: number; reduced: number };
}

export function nameNumbers(input: string, method: WesternMethod): WesternResult {
  const table = method === "chaldean" ? CHALDEAN : PYTHAGOREAN;
  const ignored = new Set<string>();
  const words: WordResult[] = [];
  let v = 0, c = 0;
  for (const word of input.trim().split(/[\s-]+/).filter(Boolean)) {
    const letters: LetterValue[] = [];
    for (const raw of word.normalize("NFC").toUpperCase()) {
      // Й and Ё are letters of their own; other accents (é, ü …) fall back to the base Latin letter.
      const ch = raw in table ? raw : raw.normalize("NFD").replace(/[̀-ͯ]/g, "");
      const value = table[ch];
      if (value === undefined) { if (!/['’.]/.test(ch)) ignored.add(ch); continue; }
      const vowel = VOWELS.has(ch);
      letters.push({ char: ch, value, vowel });
      if (vowel) v += value; else c += value;
    }
    if (letters.length) {
      const total = letters.reduce((s, l) => s + l.value, 0);
      words.push({ word, letters, total, reduced: reduceToDigit(total) });
    }
  }
  const total = words.reduce((s, w) => s + w.total, 0);
  return {
    method, input, words, ignored: [...ignored], total, reductionPath: reductionPath(total), reduced: reduceToDigit(total),
    vowels: { total: v, reduced: reduceToDigit(v) }, consonants: { total: c, reduced: reduceToDigit(c) },
  };
}

/** Cheiro's compound numbers: own entries, and the numbers he says "have the same meaning" as another (pp. 66–69). */
export const CHEIRO_SAME_AS: Record<number, number> = {
  33: 24, 34: 25, 35: 26, 36: 27, 38: 29, 39: 30, 40: 31, 41: 32, 42: 24, 44: 26, 45: 27, 46: 37, 47: 29, 48: 30,
  49: 31, 50: 32, 52: 43,
};
export const CHEIRO_OWN = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 37, 43, 51];
/** The entry to read for a compound total, or null outside Cheiro's 10–52 range. */
export function cheiroEntry(total: number): number | null {
  if (total < 10 || total > 52) return null;
  return CHEIRO_SAME_AS[total] ?? total;
}
/** Cheiro's planetary rulers of the single numbers 1–9. */
export const CHEIRO_PLANET: Record<number, string> = { 1: "sun", 2: "moon", 3: "jupiter", 4: "uranus", 5: "mercury", 6: "venus", 7: "neptune", 8: "saturn", 9: "mars" };
