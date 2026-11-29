/**
 * Geomancy engine (owner 2026-11-29). Notes: public-kb/knowledge/geomancy/ · research/geomancy/<book>/notes.md
 *
 * Like tarot (charter §5.4 as amended), the site does not cast at random: the querent makes the
 * sixteen lines of dots by hand and enters the counts (odd → one point, even → two), or enters the
 * four Mothers directly. Everything after the Mothers is deterministic.
 *
 * A figure is 4 rows (head, neck, body, feet); each row is 1 (single point) or 2 (double point).
 * "Adding" two figures: row by row, odd total → 1, even total → 2.
 */
export type Row = 1 | 2;
export type Figure = [Row, Row, Row, Row];

/**
 * planet: Skinner, Terrestrial Astrology (1980), Fig. 14 "Planetary groupings" (printed pp. 186–187) — the
 *   standard pairing (direct/dignified figure first). Sources disagree on zodiac signs (Skinner uses the Golden
 *   Dawn set and lists alternatives in his Appendix I), so signs are not assigned until compared.
 * bartholomew: favourable / unfavourable after Bartholomew of Parma, Summa (1288), as tabulated by Skinner
 *   (history chapter) — Skinner calls the two-column table an over-simplification.
 */
export interface FigureInfo { id: string; latin: string; rows: Figure; planet: string; bartholomew: "favourable" | "unfavourable"; sign: string; signPage: number }

/** Zodiac sign per Greer, The Art and Practice of Geomancy (2009), figure chapters (PDF pages). Other sources differ. */
const GREER_SIGN: Record<string, [string, number]> = {
  puer: ["Aries", 40], amissio: ["Taurus", 42], albus: ["Gemini", 44], populus: ["Cancer", 45], "fortuna-major": ["Leo", 47],
  conjunctio: ["Virgo", 49], puella: ["Libra", 50], rubeus: ["Scorpio", 52], acquisitio: ["Sagittarius", 53], carcer: ["Capricorn", 55],
  tristitia: ["Aquarius", 56], laetitia: ["Pisces", 58], "cauda-draconis": ["Sagittarius", 60], "caput-draconis": ["Virgo", 61],
  "fortuna-minor": ["Leo", 63], via: ["Cancer", 64],
};
export const FIGURES: FigureInfo[] = ([
  ["via", "Via", [1, 1, 1, 1], "Moon", "unfavourable"], ["populus", "Populus", [2, 2, 2, 2], "Moon", "favourable"],
  ["conjunctio", "Conjunctio", [2, 1, 1, 2], "Mercury", "favourable"], ["carcer", "Carcer", [1, 2, 2, 1], "Saturn", "unfavourable"],
  ["fortuna-major", "Fortuna Major", [2, 2, 1, 1], "Sun", "favourable"], ["fortuna-minor", "Fortuna Minor", [1, 1, 2, 2], "Sun", "unfavourable"],
  ["acquisitio", "Acquisitio", [2, 1, 2, 1], "Jupiter", "favourable"], ["amissio", "Amissio", [1, 2, 1, 2], "Venus", "unfavourable"],
  ["laetitia", "Laetitia", [1, 2, 2, 2], "Jupiter", "favourable"], ["tristitia", "Tristitia", [2, 2, 2, 1], "Saturn", "unfavourable"],
  ["puella", "Puella", [1, 2, 1, 1], "Venus", "favourable"], ["puer", "Puer", [1, 1, 2, 1], "Mars", "unfavourable"],
  ["rubeus", "Rubeus", [2, 1, 2, 2], "Mars", "unfavourable"], ["albus", "Albus", [2, 2, 1, 2], "Mercury", "favourable"],
  ["caput-draconis", "Caput Draconis", [2, 1, 1, 1], "North Node", "favourable"], ["cauda-draconis", "Cauda Draconis", [1, 1, 1, 2], "South Node", "unfavourable"],
] as [string, string, Figure, string, FigureInfo["bartholomew"]][]).map(([id, latin, rows, planet, bartholomew]) =>
  ({ id, latin, rows, planet, bartholomew, sign: GREER_SIGN[id][0], signPage: GREER_SIGN[id][1] }));

const key = (f: Figure) => f.join("");
const BY_ROWS = new Map(FIGURES.map((f) => [key(f.rows), f]));
export const figureOf = (rows: Figure) => BY_ROWS.get(key(rows))!;
export const figureById = (id: string) => FIGURES.find((f) => f.id === id);

export const add = (a: Figure, b: Figure): Figure => a.map((r, i) => ((r + b[i]) % 2 === 0 ? 2 : 1)) as Figure;
export const points = (f: Figure) => f.reduce((s, r) => s + r, 0);

/** Sixteen dot counts (any positive integers) → four Mothers, rows taken in order. */
export function mothersFromCounts(counts: number[]): Figure[] {
  if (counts.length !== 16 || counts.some((c) => !Number.isInteger(c) || c < 1)) throw new Error("need 16 positive dot counts");
  return [0, 1, 2, 3].map((m) => counts.slice(m * 4, m * 4 + 4).map((c) => (c % 2 === 1 ? 1 : 2)) as Figure);
}

export interface ShieldChart {
  mothers: FigureInfo[]; daughters: FigureInfo[]; nieces: FigureInfo[];
  rightWitness: FigureInfo; leftWitness: FigureInfo; judge: FigureInfo; reconciler: FigureInfo;
  houses: FigureInfo[]; // 1–12
  checks: { judgeEven: boolean };
  passing: { figure: string; houses: number[] }[];
  /** Traditional cautions (Greer 2009, PDF pp. 102–103): raise them with the querent; the reading need not stop. */
  cautions: ("rubeus-first" | "cauda-first" | "populus-first-rubeus-eleventh")[];
}

export function shieldChart(mothers: Figure[]): ShieldChart {
  if (mothers.length !== 4) throw new Error("need four Mothers");
  // Daughters: the n-th row of each Mother, in order, forms the n-th Daughter.
  const daughters = [0, 1, 2, 3].map((row) => mothers.map((m) => m[row]) as Figure);
  const nieces = [add(mothers[0], mothers[1]), add(mothers[2], mothers[3]), add(daughters[0], daughters[1]), add(daughters[2], daughters[3])];
  const right = add(nieces[0], nieces[1]);
  const left = add(nieces[2], nieces[3]);
  const judge = add(right, left);
  const reconciler = add(judge, mothers[0]);
  const houses = [...mothers, ...daughters, ...nieces].map(figureOf);
  // A figure appearing in more than one house "passes" (used for perfection by occupation/mutation).
  const seen = new Map<string, number[]>();
  houses.forEach((f, i) => seen.set(f.id, [...(seen.get(f.id) ?? []), i + 1]));
  return {
    mothers: mothers.map(figureOf), daughters: daughters.map(figureOf), nieces: nieces.map(figureOf),
    rightWitness: figureOf(right), leftWitness: figureOf(left), judge: figureOf(judge), reconciler: figureOf(reconciler),
    houses,
    // Mathematical property of every valid chart: the Judge always has an even number of points.
    checks: { judgeEven: points(judge) % 2 === 0 },
    passing: [...seen].filter(([, hs]) => hs.length > 1).map(([figure, hs]) => ({ figure, houses: hs })),
    cautions: [
      ...(houses[0].id === "rubeus" ? ["rubeus-first" as const] : []),
      ...(houses[0].id === "cauda-draconis" ? ["cauda-first" as const] : []),
      ...(houses[0].id === "populus" && houses[10].id === "rubeus" ? ["populus-first-rubeus-eleventh" as const] : []),
    ],
  };
}
