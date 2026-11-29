/**
 * Regression against an independent reference: Swiss Ephemeris (DE441) output for a fixed,
 * non-personal test instant. Tolerances are the accuracy we promise in chart settings.
 */
import { describe, expect, it } from "vitest";
import ref from "./__fixtures__/swisseph-1990-05-10.json";
import { separation } from "./ephemeris";
import { westernChart } from "./western";
import { vedicChart } from "./vedic";

const input = { utc: new Date(ref.input.utc), latitude: ref.input.latitude, longitude: ref.input.longitude, timeAccuracy: "exact" as const };
const w = westernChart(input);
const v = vedicChart(input);
const ARCMIN = 1 / 60;

describe("tropical vs Swiss Ephemeris", () => {
  for (const p of w.planets) {
    it(`${p.name} longitude within 1′`, () => {
      const r = (ref.tropical.planets as Record<string, { lon: number; speed: number }>)[p.name];
      expect(separation(p.lon, r.lon)).toBeLessThan(ARCMIN);
      expect(Math.sign(p.speed)).toBe(Math.sign(r.speed));
    });
  }
  it("mean node within 1′", () => {
    expect(separation(w.nodes.northNode, ref.tropical.planets["Mean North Node"].lon)).toBeLessThan(ARCMIN);
  });
  it("ascendant and MC within 1′", () => {
    expect(separation(w.angles!.ascendant, ref.tropical.angles.ascendant)).toBeLessThan(ARCMIN);
    expect(separation(w.angles!.midheaven, ref.tropical.angles.midheaven)).toBeLessThan(ARCMIN);
  });
  it("Placidus cusps within 2′", () => {
    w.placidusCusps!.forEach((c, i) => expect(separation(c, ref.tropical.cusps[i])).toBeLessThan(2 * ARCMIN));
  });
});

describe("sidereal (Lahiri) vs Swiss Ephemeris", () => {
  it("ayanamsa within 1″·60 (1′)", () => {
    expect(Math.abs(v.settings.ayanamsaValue - ref.sidereal.ayanamsa)).toBeLessThan(ARCMIN);
  });
  for (const g of v.grahas.filter((x) => x.name !== "Rahu" && x.name !== "Ketu")) {
    it(`${g.name} sidereal longitude within 1′`, () => {
      const r = (ref.sidereal.planets as Record<string, { lon: number }>)[g.name];
      expect(separation(g.sidLon, r.lon)).toBeLessThan(ARCMIN);
    });
  }
  it("lagna within 1′", () => {
    expect(separation(v.lagna!.sidLon, ref.sidereal.ascendant)).toBeLessThan(ARCMIN);
  });
});
