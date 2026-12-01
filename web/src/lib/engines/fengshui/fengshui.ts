/**
 * Feng Shui calculations (Phase III, 2026-12-01). Deterministic.
 * Source: Stephen Skinner, Flying Star Feng Shui (books/ფენ შუის ლაბორატორია), ch. 12 and table 2.5:
 *  - Annual Star: digit sum of the solar year, reduced, subtracted from 11 (reduced again if 10) — the year begins at
 *    Li Chun (Sun at 315°, ~4 Feb), not on 1 January.
 *  - Personal kua (ming gua): male formula = the Annual Star of the birth (solar) year; female formula = reduced digit
 *    sum + 4. A kua of 5 becomes 2 (male formula) or 8 (female formula).
 *  - Monthly Stars: the first solar month starts at 8 in Rat, Rabbit, Horse and Rooster years, 5 in Ox, Dragon, Goat
 *    and Dog years, 2 in Tiger, Snake, Monkey and Pig years, then falls by one each month.
 *  - Stars fly forward: Centre, NW, W, NE, S, N, SW, E, SE. Periods of 20 years from 1864 (Period 9 = 2024–2043).
 * The eight directions of each kua (Ba Zhai / East-West houses) follow the standard table; Skinner shows they are the
 * natal Annual Star configuration (Sheng Qi = the 1-white position etc.).
 */
import * as A from "astronomy-engine";

export type Dir = "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";
export type Palace = Dir | "C";
const FLIGHT: Palace[] = ["C", "NW", "W", "NE", "S", "N", "SW", "E", "SE"];
const digitRoot = (n: number) => { while (n > 9) n = String(n).split("").reduce((s, d) => s + Number(d), 0); return n; };
const wrap9 = (n: number) => ((((n - 1) % 9) + 9) % 9) + 1;

/** The instant of Li Chun (apparent solar longitude 315°) in a Gregorian year. */
export function liChun(year: number): Date {
  return A.SearchSunLongitude(315, new Date(Date.UTC(year, 0, 20)), 40)!.date;
}
/** Solar year of an instant: before that year's Li Chun it still belongs to the previous year. */
export const solarYear = (t: Date) => (t < liChun(t.getUTCFullYear()) ? t.getUTCFullYear() - 1 : t.getUTCFullYear());

export const annualStar = (solarYearN: number) => wrap9(11 - digitRoot(digitRoot(solarYearN)));
export type Formula = "male" | "female";
export function kua(solarYearN: number, formula: Formula): { value: number; raw: number; replaced5: boolean } {
  const raw = formula === "male" ? annualStar(solarYearN) : wrap9(digitRoot(solarYearN) + 4);
  return raw === 5 ? { value: formula === "male" ? 2 : 8, raw, replaced5: true } : { value: raw, raw, replaced5: false };
}
export const isEastGroup = (k: number) => [1, 3, 4, 9].includes(k);

export type Mansion = "shengQi" | "tianYi" | "yanNian" | "fuWei" | "huoHai" | "wuGui" | "liuSha" | "jueMing";
export const MANSIONS: Mansion[] = ["shengQi", "tianYi", "yanNian", "fuWei", "huoHai", "wuGui", "liuSha", "jueMing"];
/** kua → directions in the order of MANSIONS (four favourable, then four unfavourable). */
const EIGHT: Record<number, Dir[]> = {
  1: ["SE", "E", "S", "N", "W", "NE", "NW", "SW"],
  2: ["NE", "W", "NW", "SW", "E", "SE", "S", "N"],
  3: ["S", "N", "SE", "E", "SW", "NW", "NE", "W"],
  4: ["N", "S", "E", "SE", "NW", "SW", "W", "NE"],
  6: ["W", "NE", "SW", "NW", "SE", "E", "N", "S"],
  7: ["NW", "SW", "NE", "W", "N", "S", "SE", "E"],
  8: ["SW", "NW", "W", "NE", "S", "N", "E", "SE"],
  9: ["E", "SE", "N", "S", "NE", "W", "SW", "NW"],
};
export const directionsOf = (k: number): Record<Mansion, Dir> => Object.fromEntries(MANSIONS.map((m, i) => [m, EIGHT[k][i]])) as Record<Mansion, Dir>;

/** Fly a star chart forward from the centre number. */
export const fly = (centre: number): Record<Palace, number> => Object.fromEntries(FLIGHT.map((p, i) => [p, wrap9(centre + i)])) as Record<Palace, number>;

/** Year branch index 0 = Rat … 11 = Pig (1984 was a Rat year). */
export const yearBranch = (solarYearN: number) => (((solarYearN - 1984) % 12) + 12) % 12;
export function monthlyStar(solarYearN: number, monthIndex: number /* 0 = first solar month (Tiger month, from Li Chun) */) {
  const b = yearBranch(solarYearN);
  const start = [0, 3, 6, 9].includes(b) ? 8 : [1, 4, 7, 10].includes(b) ? 5 : 2;
  return wrap9(start - monthIndex);
}
/** Start instants of the 12 solar months of a solar year (Sun at 315°, 345°, 15° … 285°). */
export function solarMonths(solarYearN: number): Date[] {
  const out: Date[] = [];
  let from = new Date(Date.UTC(solarYearN, 0, 20));
  for (let k = 0; k < 12; k++) {
    const d = A.SearchSunLongitude((315 + 30 * k) % 360, from, 45)!.date;
    out.push(d); from = new Date(d.getTime() + 20 * 86400_000);
  }
  return out;
}
export const periodOf = (solarYearN: number) => wrap9(Math.floor((solarYearN - 1864) / 20) + 1);

/**
 * Natal (construction) Flying Star chart — Skinner, Flying Star Feng Shui ch. 9, "Full Method":
 *  1. the Period Star flies forward from the centre;
 *  2. the numbers in the Sitting and Facing palaces become the Mountain and Water stars in the centre;
 *  3. polarity: an odd star flies (yang, yin, yin) and an even star (yin, yang, yang) for sub-sectors 1, 2, 3;
 *     a 5 takes the parity of the Period Star instead;
 *  4. each flies from the centre along the same path, forward (yang) or backward (yin).
 * Sub-sectors: 24 Mountains of 15°, N2 centred on 0° (N1 337.5–352.5°, N2 352.5–7.5°, N3 7.5–22.5° …).
 */
const DIRS8: Dir[] = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
export function mountainOf(deg: number): { palace: Dir; sub: 1 | 2 | 3 } {
  const d = ((deg % 360) + 360) % 360;
  const palace = DIRS8[Math.floor(((d + 22.5) % 360) / 45)];
  const sub = (Math.floor((((d + 22.5) % 360) % 45) / 15) + 1) as 1 | 2 | 3;
  return { palace, sub };
}
const OPP: Record<Dir, Dir> = { N: "S", NE: "SW", E: "W", SE: "NW", S: "N", SW: "NE", W: "E", NW: "SE" };
const flyDir = (centre: number, forward: boolean): Record<Palace, number> =>
  Object.fromEntries(FLIGHT.map((p, i) => [p, wrap9(forward ? centre + i : centre - i)])) as Record<Palace, number>;
/** true = yang (forward) for a star in sub-sector `sub`, per Skinner's rule. */
export function yangFor(star: number, sub: 1 | 2 | 3, period: number): boolean {
  const base = star === 5 ? period : star;
  const pattern = base % 2 === 1 ? [true, false, false] : [false, true, true];
  return pattern[sub - 1];
}
export interface NatalChart { period: number; facing: { palace: Dir; sub: 1 | 2 | 3 }; sitting: { palace: Dir; sub: 1 | 2 | 3 }; base: Record<Palace, number>; mountain: Record<Palace, number>; water: Record<Palace, number>; mountainYang: boolean; waterYang: boolean }
export function natalChart(period: number, facingDeg: number): NatalChart {
  const facing = mountainOf(facingDeg);
  const sitting = { palace: OPP[facing.palace], sub: facing.sub };
  const base = fly(period);
  const m = base[sitting.palace], w = base[facing.palace];
  const mountainYang = yangFor(m, sitting.sub, period), waterYang = yangFor(w, facing.sub, period);
  return { period, facing, sitting, base, mountain: flyDir(m, mountainYang), water: flyDir(w, waterYang), mountainYang, waterYang };
}
