import { describe, expect, it } from "vitest";
import ref from "../__fixtures__/swisseph-houses-1990-05-10.json";
import { houseCusps, houseOf, interceptedSigns } from "./houses";
import { obliquity, ramc, separation } from "../ephemeris";

const utc = new Date(ref.input.utc);
const r = ramc(utc, ref.input.longitude), e = obliquity(utc), lat = ref.input.latitude;
const MAP = { R: "regiomontanus", O: "porphyry", K: "koch", C: "campanus" } as const;

describe("house systems vs Swiss Ephemeris", () => {
  for (const [code, sys] of Object.entries(MAP)) {
    it(`${sys}: all 12 cusps within 2′`, () => {
      const mine = houseCusps(sys, r, e, lat)!;
      const theirs = (ref.cusps as Record<string, number[]>)[code];
      mine.forEach((c, i) => expect(separation(c, theirs[i]), `${sys} cusp ${i + 1}`).toBeLessThan(2 / 60));
    });
  }
  it("equal and whole sign are built from the Ascendant", () => {
    const eq = houseCusps("equal", r, e, lat)!;
    expect(separation(eq[6], eq[0] + 180)).toBeLessThan(1e-9);
    const ws = houseCusps("whole-sign", r, e, lat)!;
    expect(ws[0] % 30).toBe(0);
  });
  it("alcabitius: cusps 1 and 10 are the angles; cusps strictly ordered", () => {
    const c = houseCusps("alcabitius", r, e, lat)!;
    const pl = houseCusps("placidus", r, e, lat)!;
    expect(separation(c[0], pl[0])).toBeLessThan(1e-6);
    expect(separation(c[9], pl[9])).toBeLessThan(1e-6);
    for (let i = 0; i < 12; i++) expect(((c[(i + 1) % 12] - c[i]) % 360 + 360) % 360).toBeGreaterThan(0);
  });
  it("houseOf and interceptions", () => {
    const c = houseCusps("placidus", r, e, lat)!;
    expect(houseOf(c[4] + 0.1, c)).toBe(5);
    expect(interceptedSigns(houseCusps("whole-sign", r, e, lat)!)).toEqual([]);
  });
});
