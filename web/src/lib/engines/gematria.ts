/**
 * Hebrew gematria (Phase II module 01, 2026-12-01). Deterministic; Hebrew letters only.
 * Values: the standard table of the 22 letters (א=1 … ת=400), as in Kaplan's Sefer Yetzirah commentary and
 * Crowley's 777 (books/Kabbalah&gematria). Methods:
 *   hechrechi (standard): final forms count as their base letter;
 *   gadol (large): final forms ך ם ן ף ץ = 500, 600, 700, 800, 900;
 *   siduri (ordinal): position 1–22; final forms take their base letter's position (documented choice —
 *     some modern tables number the finals 23–27);
 *   katan (small): the standard value without its zeros (י=1, ק=1, ת=4), i.e. reduced to one digit per letter.
 * Vowel points and cantillation marks are ignored. Georgian or Latin text is not gematria and is rejected, never
 * transliterated silently. Equal sums do not establish any factual or theological link between words.
 */
export type GematriaMethod = "hechrechi" | "gadol" | "siduri" | "katan";
export const METHODS: GematriaMethod[] = ["hechrechi", "gadol", "siduri", "katan"];

const LETTERS = "אבגדהוזחטיכלמנסעפצקרשת";
const STANDARD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 200, 300, 400];
const FINALS: Record<string, { base: string; gadol: number }> = {
  ך: { base: "כ", gadol: 500 }, ם: { base: "מ", gadol: 600 }, ן: { base: "נ", gadol: 700 }, ף: { base: "פ", gadol: 800 }, ץ: { base: "צ", gadol: 900 },
};
export const HEBREW_LETTERS = [...LETTERS, ...Object.keys(FINALS)];
export const LETTER_NAME: Record<string, string> = {
  א: "Aleph", ב: "Bet", ג: "Gimel", ד: "Dalet", ה: "He", ו: "Vav", ז: "Zayin", ח: "Chet", ט: "Tet", י: "Yod", כ: "Kaf",
  ל: "Lamed", מ: "Mem", נ: "Nun", ס: "Samekh", ע: "Ayin", פ: "Pe", צ: "Tsadi", ק: "Qof", ר: "Resh", ש: "Shin", ת: "Tav",
  ך: "Kaf sofit", ם: "Mem sofit", ן: "Nun sofit", ף: "Pe sofit", ץ: "Tsadi sofit",
};

export function letterValue(ch: string, m: GematriaMethod): number | null {
  const fin = FINALS[ch];
  const base = fin ? fin.base : ch;
  const i = LETTERS.indexOf(base);
  if (i < 0) return null;
  if (m === "gadol" && fin) return fin.gadol;
  if (m === "siduri") return i + 1;
  if (m === "katan") return Number(String(STANDARD[i]).replace(/0+$/, ""));
  return STANDARD[i];
}

export interface GematriaResult { input: string; letters: { char: string; values: Record<GematriaMethod, number> }[]; totals: Record<GematriaMethod, number>; foreign: boolean }

export function gematria(input: string): GematriaResult {
  const clean = input.normalize("NFC").replace(/[֑-ׇ]/g, ""); // strip niqqud and cantillation
  const letters: GematriaResult["letters"] = [];
  let foreign = false;
  for (const ch of clean) {
    if (/[\s\-־'"׳״.,]/.test(ch)) continue;
    if (letterValue(ch, "hechrechi") === null) { foreign = true; continue; }
    letters.push({ char: ch, values: Object.fromEntries(METHODS.map((m) => [m, letterValue(ch, m)!])) as Record<GematriaMethod, number> });
  }
  const totals = Object.fromEntries(METHODS.map((m) => [m, letters.reduce((s, l) => s + l.values[m], 0)])) as Record<GematriaMethod, number>;
  return { input, letters, totals, foreign };
}
