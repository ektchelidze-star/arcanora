import { describe, expect, it } from "vitest";
import { annualStar, directionsOf, fly, isEastGroup, kua, liChun, monthlyStar, periodOf, solarMonths, solarYear } from "./fengshui";

describe("Skinner, Flying Star Feng Shui ch. 12 — worked examples", () => {
  it("annual star: 1976 → 6, 2001 → 8", () => {
    expect(annualStar(1976)).toBe(6);
    expect(annualStar(2001)).toBe(8);
  });
  it("kua: 1976 male 6, female 9; 5 becomes 2 (male) or 8 (female)", () => {
    expect(kua(1976, "male").value).toBe(6);
    expect(kua(1976, "female").value).toBe(9);
    // 1986: digits 24 → 6; male 11−6 = 5 → 2; female 6+4 = 10 → 1
    expect(kua(1986, "male")).toEqual({ value: 2, raw: 5, replaced5: true });
    expect(kua(1986, "female").value).toBe(1);
  });
  it("Mao: 1892 gives 9 (Skinner's remark)", () => expect(annualStar(1892)).toBe(9));
  it("monthly stars: 2002 (Horse) month 1 = 8, month 2 = 7; the sequence runs on into the next year", () => {
    expect(monthlyStar(2002, 0)).toBe(8);
    expect(monthlyStar(2002, 1)).toBe(7);
    expect(monthlyStar(2003, 0)).toBe(wrap(monthlyStar(2002, 11) - 1));
  });
  it("flight order and period", () => {
    expect(fly(6)).toMatchObject({ C: 6, NW: 7, W: 8, NE: 9, S: 1, N: 2, SW: 3, E: 4, SE: 5 }); // Skinner's 1976 example
    expect(periodOf(2026)).toBe(9);
    expect(periodOf(2010)).toBe(8);
  });
});

describe("Li Chun and the eight directions", () => {
  it("Li Chun falls on 3–5 February; a birth on 1 February belongs to the previous solar year", () => {
    const d = liChun(2026);
    expect(d.getUTCMonth()).toBe(1);
    expect([3, 4, 5]).toContain(d.getUTCDate());
    expect(solarYear(new Date(Date.UTC(1990, 1, 1)))).toBe(1989);
    expect(solarYear(new Date(Date.UTC(1990, 2, 1)))).toBe(1990);
    expect(solarMonths(2026)).toHaveLength(12);
  });
  it("kua 9 has Sheng Qi in the East (Skinner: Mao), East group = 1, 3, 4, 9", () => {
    expect(directionsOf(9).shengQi).toBe("E");
    expect(isEastGroup(9) && isEastGroup(1) && !isEastGroup(2)).toBe(true);
    for (const k of [1, 2, 3, 4, 6, 7, 8, 9]) expect(new Set(Object.values(directionsOf(k))).size).toBe(8);
  });
});
const wrap = (n: number) => ((((n - 1) % 9) + 9) % 9) + 1;

import { mountainOf, natalChart, yangFor } from "./fengshui";
describe("natal Flying Star chart (Skinner ch. 9)", () => {
  it("24 mountains: Skinner's example, facing 345° = N1, sitting S1", () => {
    expect(mountainOf(345)).toEqual({ palace: "N", sub: 1 });
    expect(mountainOf(0)).toEqual({ palace: "N", sub: 2 });
    expect(mountainOf(165)).toEqual({ palace: "S", sub: 1 });
    expect(mountainOf(200)).toEqual({ palace: "S", sub: 3 });
  });
  it("polarity rule: odd → yang,yin,yin; even → yin,yang,yang; 5 takes the period's parity", () => {
    expect([1, 2, 3].map((s) => yangFor(3, s as 1, 7))).toEqual([true, false, false]);
    expect([1, 2, 3].map((s) => yangFor(6, s as 1, 7))).toEqual([false, true, true]); // Skinner: 6 in W2 flies yang
    expect(yangFor(5, 1, 7)).toBe(true); expect(yangFor(5, 1, 8)).toBe(false);
  });
  it("Skinner's cottage (1989 = Period 7, facing 345°): period chart and centre stars", () => {
    const c = natalChart(7, 345);
    expect(c.base).toMatchObject({ C: 7, NW: 8, W: 9, NE: 1, S: 2, N: 3, SW: 4, E: 5, SE: 6 });
    expect(c.mountain.C).toBe(2); expect(c.water.C).toBe(3);
  });
  it("Period 8, sitting N2 / facing S2: both 8s meet in the facing palace (double facing)", () => {
    const c = natalChart(8, 180);
    expect(c.mountain.S).toBe(8); expect(c.water.S).toBe(8);
  });
});
