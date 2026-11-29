/**
 * Georgian alphabetic numerology (charter §7).
 * Methodology: public-kb/knowledge/correspondence-synthesis.md §VII-ბ
 *  - Name: traditional Georgian alphabet numerical values (ა 1, ბ 2 … ი 10, კ 20 … რ 100, ს 200, ტ 300 … ჭ 5000 …),
 *    NOT a Latin table. Record the full sum first (may itself be meaningful, e.g. a perfect number), then reduce.
 *  - Life path: sum of all digits of the birth date, reduced to 1–9 (calculation method is modern — synthesis).
 *  - Numerology is a CHARACTER layer only; it never times events.
 *
 * The full letter table below is the historical Asomtavruli numeral order carried into Mkhedruli.
 *
 * METHODOLOGY DECISION (charter §7.3), made by the project owner on 2026-11-28:
 *   Historically "u" (უ) was written as the digraph Ⴍ+Ⴣ (o + vie) and had no numeral of its own; vie (ჳ) = 400.
 *   MYSTIC METHOD counts უ = 470 (ო 70 + ჳ 400), the historical digraph. This is a documented project
 *   convention, not a claim that a historical numerology tradition did so. The modern 400 remains
 *   available as an explicit option and every result records which convention was used.
 */
import { GEORGIAN_VALUES } from "@/data/correspondences";
export { GEORGIAN_VALUES };

export type UStrategy = "modern-400" | "historical-digraph";

/** Modern additions with no numeral in the historical system. */
const NO_VALUE = new Set(["ჶ", "ჷ", "ჸ", "ჹ", "ჺ"]);

export function letterValue(ch: string, u: UStrategy): number | null {
  if (ch === "უ") return u === "modern-400" ? 400 : GEORGIAN_VALUES["ო"] + GEORGIAN_VALUES["ჳ"];
  return GEORGIAN_VALUES[ch] ?? null;
}

export const reduceToDigit = (n: number): number => {
  while (n > 9) n = String(n).split("").reduce((s, d) => s + Number(d), 0);
  return n;
};

/** Reduction path, e.g. 1234 → 10 → 1. */
export const reductionPath = (n: number): number[] => {
  const path = [n];
  while (n > 9) { n = String(n).split("").reduce((s, d) => s + Number(d), 0); path.push(n); }
  return path;
};

const PERFECT = new Set([6, 28, 496, 8128]);

export interface NameResult {
  input: string;
  letters: { char: string; value: number }[];
  ignored: string[];
  unvalued: string[];
  total: number;
  reductionPath: number[];
  reduced: number;
  totalIsPerfect: boolean;
  settings: { uStrategy: UStrategy; table: "Georgian traditional (Asomtavruli order)" };
}

export const DEFAULT_U_STRATEGY: UStrategy = "historical-digraph";

export function nameNumber(name: string, u: UStrategy = DEFAULT_U_STRATEGY): NameResult {
  const letters: { char: string; value: number }[] = [];
  const ignored: string[] = [];
  const unvalued: string[] = [];
  for (const ch of name.normalize("NFC")) {
    if (/\s|-|'/.test(ch)) continue;
    const v = letterValue(ch, u);
    if (v !== null) letters.push({ char: ch, value: v });
    else if (NO_VALUE.has(ch)) unvalued.push(ch);
    else ignored.push(ch);
  }
  if (letters.length === 0) throw new Error("Name must be written in the Georgian (Mkhedruli) script.");
  const total = letters.reduce((s, l) => s + l.value, 0);
  return {
    input: name, letters, ignored, unvalued, total,
    reductionPath: reductionPath(total), reduced: reduceToDigit(total), totalIsPerfect: PERFECT.has(total),
    settings: { uStrategy: u, table: "Georgian traditional (Asomtavruli order)" },
  };
}

export interface LifePathResult {
  date: string;
  digitSum: number;
  reductionPath: number[];
  lifePath: number;
  method: "sum of all digits of YYYYMMDD, reduced to 1–9 (modern method; synthesis VII-ბ.1)";
}

export function lifePath(year: number, month: number, day: number): LifePathResult {
  const iso = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const d = new Date(Date.UTC(year, month - 1, day));
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) throw new Error("Invalid date");
  const digitSum = iso.replace(/-/g, "").split("").reduce((s, c) => s + Number(c), 0);
  return {
    date: iso, digitSum, reductionPath: reductionPath(digitSum), lifePath: reduceToDigit(digitSum),
    method: "sum of all digits of YYYYMMDD, reduced to 1–9 (modern method; synthesis VII-ბ.1)",
  };
}
