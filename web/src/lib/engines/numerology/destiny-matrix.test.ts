import { describe, expect, it } from "vitest";
import { destinyMatrix, reduce22 } from "./destiny-matrix";

// Worked example from А. Матрикс, «Матрица судьбы от А до Я», pp. 13–36: 23.01.1987.
describe("Destiny Matrix — book example 23.01.1987", () => {
  const m = destinyMatrix(1987, 1, 23);
  it("personal square and centre (pp. 13–17)", () => {
    expect(m.personal).toEqual({ day: 5, month: 1, year: 7, bottom: 13, centre: 8 });
  });
  it("ancestral square (p. 19)", () => {
    expect(m.ancestral).toEqual({ topLeft: 6, topRight: 8, bottomRight: 20, bottomLeft: 18 });
  });
  it("lines and purposes (pp. 22–25): ЛП 8, СП 16, ДП 6, ПП 22", () => {
    expect(m.lines).toEqual({ sky: 14, earth: 12, father: 8, mother: 8 });
    expect(m.purposes).toEqual({ personal: 8, social: 16, spiritual: 6, planetary: 22 });
  });
  it("karmic tail 13-7-21, talents 1-10-9 (pp. 25–31)", () => {
    expect(m.keys.karmicTail).toEqual({ outer: 13, middle: 7, inner: 21 });
    expect(m.keys.talents).toEqual({ outer: 1, middle: 10, inner: 9 });
  });
  it("relations 21-3-9, finance 15-6-9, material karma 7-22-15 (pp. 32–34)", () => {
    expect(m.relations.key).toEqual([21, 3, 9]);
    expect(m.finance.key).toEqual([15, 6, 9]);
    expect(m.keys.materialKarma).toEqual({ outer: 7, middle: 22, inner: 15 });
  });
  it("parent–child 5-18-13 and ancestral keys (pp. 35–36)", () => {
    expect(m.keys.personality).toEqual({ outer: 5, middle: 18, inner: 13 });
    expect(m.keys.fatherUpper).toEqual({ outer: 6, middle: 20, inner: 14 });
    expect(m.keys.fatherLower).toEqual({ outer: 20, middle: 3, inner: 10 });
    expect(m.keys.motherUpper).toEqual({ outer: 8, middle: 6, inner: 16 });
    expect(m.keys.motherLower).toEqual({ outer: 18, middle: 8, inner: 8 });
  });
  it("reduction keeps 1–22 and rejects invalid dates", () => {
    expect(reduce22(22)).toBe(22);
    expect(reduce22(1999)).toBe(10); // 28 → 10
    expect(() => destinyMatrix(2021, 2, 30)).toThrow();
  });
});
