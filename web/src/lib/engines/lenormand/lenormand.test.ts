import { describe, expect, it } from "vitest";
import { LAYOUTS, columnOf, corners, diagonalsOf, distance, exchanges, houseChain, knightsOf, mirrorsOf, neighbours, rowOf, validateSpread } from "./geometry";
import { LENORMAND } from "@/data/lenormand";

const GT = LAYOUTS.gt9x4;
const ordered = Array.from({ length: 36 }, (_, i) => i + 1);

describe("Lenormand deck data", () => {
  it("36 cards numbered 1–36, unique insets, all trilingual", () => {
    expect(LENORMAND.map((c) => c.n)).toEqual(ordered);
    expect(new Set(LENORMAND.map((c) => c.inset)).size).toBe(36);
    for (const c of LENORMAND) for (const l of ["ka", "en", "ru"] as const) { expect(c.name[l].length).toBeGreaterThan(1); expect(c.keywords[l].length).toBeGreaterThan(3); }
  });
  it("pairs and triples: 1,260 ordered pairs, 630 unordered, 42,840 ordered triples, 7,140 unordered", () => {
    const n = LENORMAND.length;
    expect(n * (n - 1)).toBe(1260); expect((n * (n - 1)) / 2).toBe(630);
    expect(n * (n - 1) * (n - 2)).toBe(42840); expect((n * (n - 1) * (n - 2)) / 6).toBe(7140);
  });
});

describe("Grand Tableau 9×4 geometry (hand-checked reference positions)", () => {
  it("rows, columns, corners", () => {
    expect(rowOf(GT, 14)).toEqual([10, 11, 12, 13, 14, 15, 16, 17, 18]);
    expect(columnOf(GT, 14)).toEqual([5, 14, 23, 32]);
    expect(corners(GT)).toEqual([1, 9, 28, 36]);
  });
  it("neighbours: 8 in the middle, 3 in a corner", () => {
    expect(neighbours(GT, 14).sort((a, b) => a - b)).toEqual([4, 5, 6, 13, 15, 22, 23, 24]);
    expect(neighbours(GT, 1).sort((a, b) => a - b)).toEqual([2, 10, 11]);
  });
  it("diagonals and knighting", () => {
    expect(diagonalsOf(GT, 1)).toEqual([11, 21, 31]);
    expect(knightsOf(GT, 14)).toEqual([3, 7, 21, 25, 31, 33]); // row 2: only six knight squares exist
    expect(knightsOf(GT, 1)).toEqual([12, 20]);
  });
  it("mirroring", () => {
    expect(mirrorsOf(GT, 1)).toEqual({ horizontal: 9, vertical: 28, diagonal: 36 });
    expect(mirrorsOf(GT, 5)!.horizontal).toBeNull(); // centre column mirrors onto itself
  });
  it("distance", () => { expect(distance(GT, 1, 36)).toBe(8); expect(distance(GT, 14, 24)).toBe(1); });
});

describe("houses", () => {
  it("validation rejects wrong count and duplicates", () => {
    expect(() => validateSpread(GT, [1, 2, 3])).toThrow();
    expect(() => validateSpread(GT, [...ordered.slice(0, 35), 1])).toThrow();
  });
  it("in the natural order every card sits in its own house", () => {
    expect(houseChain(GT, ordered, 7)).toMatchObject({ inOwnHouse: true, chain: [{ card: 7, house: 7 }] });
  });
  it("chains terminate and exchanges are found", () => {
    const swapped = [...ordered]; swapped[0] = 2; swapped[1] = 1; // card 2 in house 1, card 1 in house 2
    expect(exchanges(GT, swapped)).toEqual([[1, 2]]);
    const c = houseChain(GT, swapped, 1);
    expect(c.chain.map((x) => x.card)).toEqual([1, 2]);
    expect(c.loopsTo).toBe(1);
    const rev = [...ordered].reverse(); // every chain must stop within 36 steps
    for (let k = 1; k <= 36; k++) expect(houseChain(GT, rev, k).chain.length).toBeLessThanOrEqual(36);
  });
  it("8×4+4: the four cartouche cards have no house", () => {
    const L = LAYOUTS.gt8x4p4;
    expect(rowOf(L, 33)).toEqual([]);
    expect(houseChain(L, ordered, 34).chain[0].house).toBeNull();
  });
});
