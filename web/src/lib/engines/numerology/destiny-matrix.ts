/**
 * Destiny Matrix (Матрица судьбы) — a MODERN system (21st century, popularised by Natalia Ladini) built on the
 * 22 major arcana and the birth date. Not a historical tradition (charter §7.3).
 *
 * Calculation exactly as described in А. Матрикс, «Матрица судьбы от А до Я» (2022), pp. 13–36
 * (research/destiny-matrix/matrix-destiny-matrix-a-z-ru/), worked example 23.01.1987 reproduced in the tests.
 *  - Every value is kept in 1–22: numbers above 22 are reduced by adding their digits.
 *  - Personal square: A = day, B = month, C = year (digit sum), D = A+B+C, centre E = A+B+C+D.
 *  - Ancestral square: F = A+B, G = B+C, H = C+D, I = D+A.
 *  - Each outer point X has a key X – (X + inner) – inner, where inner = X + E (pp. 25–36).
 *  - Relationship/finance: cross = D.inner + C.inner; relations centre = D.inner + cross; finance centre = C.inner + cross.
 *  - Lines: Sky = B + D, Earth = A + C; personal purpose = Sky + Earth; father line = F + H, mother line = G + I;
 *    social purpose = father + mother; spiritual = personal + social; planetary = social + spiritual (p. 24).
 */
export const reduce22 = (n: number): number => {
  if (n <= 0) throw new Error("Destiny Matrix values are positive");
  while (n > 22) n = String(n).split("").reduce((s, d) => s + Number(d), 0);
  return n;
};

export interface Key3 { outer: number; middle: number; inner: number }
const key = (x: number, centre: number): Key3 => { const inner = reduce22(x + centre); return { outer: x, middle: reduce22(x + inner), inner }; };

export function destinyMatrix(year: number, month: number, day: number) {
  const d = new Date(Date.UTC(year, month - 1, day));
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) throw new Error("Invalid date");
  const A = reduce22(day);
  const B = month; // always 1–12
  const C = reduce22(String(year).split("").reduce((s, x) => s + Number(x), 0));
  const D = reduce22(A + B + C);
  const E = reduce22(A + B + C + D);
  const F = reduce22(A + B), G = reduce22(B + C), H = reduce22(C + D), I = reduce22(D + A);

  const keys = {
    personality: key(A, E),       // left: portrait of the personality; parent–child channel
    talents: key(B, E),           // top: talents, channel of intuition
    materialKarma: key(C, E),     // right: material karma
    karmicTail: key(D, E),        // bottom: karmic tail
    fatherUpper: key(F, E), motherUpper: key(G, E), fatherLower: key(H, E), motherLower: key(I, E),
  };
  const cross = reduce22(keys.karmicTail.inner + keys.materialKarma.inner);
  const relationsCentre = reduce22(keys.karmicTail.inner + cross);
  const financeCentre = reduce22(keys.materialKarma.inner + cross);

  const sky = reduce22(B + D), earth = reduce22(A + C);
  const personalPurpose = reduce22(sky + earth);
  const fatherLine = reduce22(F + H), motherLine = reduce22(G + I);
  const socialPurpose = reduce22(fatherLine + motherLine);
  const spiritualPurpose = reduce22(personalPurpose + socialPurpose);
  const planetaryPurpose = reduce22(socialPurpose + spiritualPurpose);

  return {
    input: { year, month, day },
    personal: { day: A, month: B, year: C, bottom: D, centre: E },
    ancestral: { topLeft: F, topRight: G, bottomRight: H, bottomLeft: I },
    keys,
    relations: { key: [keys.karmicTail.inner, relationsCentre, cross] as const, centre: relationsCentre },
    finance: { key: [keys.materialKarma.inner, financeCentre, cross] as const, centre: financeCentre },
    cross,
    lines: { sky, earth, father: fatherLine, mother: motherLine },
    purposes: { personal: personalPurpose, social: socialPurpose, spiritual: spiritualPurpose, planetary: planetaryPurpose },
    method: "А. Матрикс, «Матрица судьбы от А до Я» (2022), pp. 13–36",
  };
}
export type DestinyMatrix = ReturnType<typeof destinyMatrix>;
