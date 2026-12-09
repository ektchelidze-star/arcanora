/**
 * Sigil Studio — the Cabalists' "nine chambers" (later called Aiq Bekar), after Agrippa,
 * Three Books of Occult Philosophy III.30 (tr. J.F. 1651, Peterson transcription).
 *
 * Agrippa's rule:
 *  - the 27 Hebrew letters fall into three classes of nine: units, tens, hundreds;
 *  - they are redistributed into nine chambers: chamber n holds n, 10n and 100n;
 *  - the chambers are cut by two horizontal and two vertical lines crossing at right angles;
 *  - each letter's mark is the outline of its chamber, with 1, 2 or 3 points for its 1st, 2nd or 3rd letter;
 *  - the marks of a name are first drawn separately, then contracted into one figure, the points usually omitted.
 *
 * PROJECT ADAPTATION (charter §7.3, accepted by the project owner on 2026-12-09) — not a historical
 * Georgian tradition:
 *  - Georgian letters use their traditional numeral values (engines/numerology/georgian.ts);
 *  - thousands (ჩ … ჰ) get 4 points, ჵ (10 000) gets 5 points — Hebrew has no such class;
 *  - უ is split into its historical digraph ო (70) + ჳ (400), drawn as two marks.
 * The joined figure is drawn as the marks set side by side without gaps; Agrippa's own contraction is a
 * hand-drawn figure with no stated rule, so this is our convention too.
 */
import { GEORGIAN_VALUES } from "@/data/correspondences";

export interface Sides { left: boolean; right: boolean; top: boolean; bottom: boolean }
export interface SigilMark { char: string; value: number; chamber: number; points: number; sides: Sides }
export interface SigilResult { input: string; script: "georgian" | "hebrew"; marks: SigilMark[]; ignored: string[] }

/** Hebrew values incl. the five finals (500–900), as in Agrippa's third class. */
export const HEBREW_VALUES: Record<string, number> = {
  "א": 1, "ב": 2, "ג": 3, "ד": 4, "ה": 5, "ו": 6, "ז": 7, "ח": 8, "ט": 9,
  "י": 10, "כ": 20, "ל": 30, "מ": 40, "נ": 50, "ס": 60, "ע": 70, "פ": 80, "צ": 90,
  "ק": 100, "ר": 200, "ש": 300, "ת": 400, "ך": 500, "ם": 600, "ן": 700, "ף": 800, "ץ": 900,
};

/**
 * Agrippa's figure, Hebrew-wise (read right to left): top row chambers 1·2·3 from the right,
 * then 4·5·6, then 7·8·9. Returns the cell's row and column (column 0 = left).
 */
export function chamberCell(chamber: number): { row: number; col: number } {
  if (!Number.isInteger(chamber) || chamber < 1 || chamber > 9) throw new Error("chamber must be 1–9");
  return { row: Math.floor((chamber - 1) / 3), col: 2 - ((chamber - 1) % 3) };
}

/** Which of the four crossing lines bound this chamber — that outline is the letter's mark. */
export function chamberSides(chamber: number): Sides {
  const { row, col } = chamberCell(chamber);
  return { left: col > 0, right: col < 2, top: row > 0, bottom: row < 2 };
}

/** value = digit × 10^k  →  chamber = digit, points = k + 1. */
export function markOf(char: string, value: number): SigilMark {
  let points = 1, d = value;
  while (d >= 10 && d % 10 === 0) { d /= 10; points++; }
  if (d < 1 || d > 9) throw new Error(`value ${value} is not a single digit times a power of ten`);
  return { char, value, chamber: d, points, sides: chamberSides(d) };
}

const isHebrew = (s: string) => /[א-ת]/.test(s);

export function sigilMarks(name: string): SigilResult {
  const input = name.normalize("NFC");
  const script = isHebrew(input) ? "hebrew" : "georgian";
  const marks: SigilMark[] = [];
  const ignored: string[] = [];
  for (const ch of input) {
    if (/\s|-|'/.test(ch)) continue;
    if (script === "georgian" && ch === "უ") {
      marks.push(markOf("ო", GEORGIAN_VALUES["ო"]), markOf("ჳ", GEORGIAN_VALUES["ჳ"]));
      continue;
    }
    const v = script === "hebrew" ? HEBREW_VALUES[ch] : GEORGIAN_VALUES[ch];
    if (v) marks.push(markOf(ch, v)); else ignored.push(ch);
  }
  return { input, script, marks, ignored };
}
