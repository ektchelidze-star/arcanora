import { describe, expect, it } from "vitest";
import {
  compositeMidpoints, lunarReturns, profectionTimeline, progressedChart, progressedInstant, sdiff, solarReturn, stations,
  synastryAspects, transitsToNatal, zodiacalReleasing, ZR_YEARS,
} from "./timing";
import { bodyEcliptic } from "../ephemeris";

const birth = new Date("1990-05-10T08:30:00Z");
const natalSun = bodyEcliptic("Sun", birth).lon;
const natalMoon = bodyEcliptic("Moon", birth).lon;
const natalSaturn = bodyEcliptic("Saturn", birth).lon;
const DAY = 86400_000;

describe("returns", () => {
  it("solar return: Sun exactly on its natal longitude, near the birthday", () => {
    const sr = solarReturn(natalSun, birth, 2026);
    expect(Math.abs(sdiff(bodyEcliptic("Sun", sr).lon, natalSun))).toBeLessThan(0.001);
    expect(sr.getUTCFullYear()).toBe(2026);
    expect(Math.abs(sr.getTime() - Date.UTC(2026, 4, 10, 8, 30))).toBeLessThan(2 * DAY);
  });
  it("lunar returns: ~13 per year, Moon on its natal longitude", () => {
    const lr = lunarReturns(natalMoon, new Date("2026-01-01T00:00:00Z"), new Date("2027-01-01T00:00:00Z"));
    expect(lr.length).toBeGreaterThanOrEqual(13);
    expect(lr.length).toBeLessThanOrEqual(14);
    for (const t of lr) expect(Math.abs(sdiff(bodyEcliptic("Moon", t).lon, natalMoon))).toBeLessThan(0.01);
  });
});

describe("transits and stations", () => {
  it("finds the first Saturn return (≈ age 29) with exact times", () => {
    const ev = transitsToNatal({ Saturn: natalSaturn }, new Date("2018-06-01T00:00:00Z"), new Date("2021-06-01T00:00:00Z"), ["Saturn"]);
    const ret = ev.filter((e) => e.cycle === "saturn-return");
    expect(ret.length).toBeGreaterThanOrEqual(1);
    for (const r of ret) expect(Math.abs(sdiff(bodyEcliptic("Saturn", new Date(r.time)).lon, natalSaturn))).toBeLessThan(0.01);
  });
  it("Mercury stations: 3–4 retrograde stations per year", () => {
    const s = stations(new Date("2026-01-01T00:00:00Z"), new Date("2027-01-01T00:00:00Z"), ["Mercury"]);
    const rx = s.filter((x) => x.kind === "retrograde").length;
    expect(rx).toBeGreaterThanOrEqual(3);
    expect(rx).toBeLessThanOrEqual(4);
  });
});

describe("secondary progressions", () => {
  it("day-for-a-year: age 30 ≈ 30 days after birth; progressed Sun ≈ 29–30° from natal", () => {
    const at = new Date("2020-05-10T08:30:00Z");
    expect((progressedInstant(birth, at).getTime() - birth.getTime()) / DAY).toBeCloseTo(30, 1);
    const pc = progressedChart(birth, at, 42.66, natalSun, 41.7151);
    expect(pc.solarArc).toBeGreaterThan(28);
    expect(pc.solarArc).toBeLessThan(31);
    expect(pc.mc).not.toBeNull();
  });
});

describe("zodiacal releasing — Valens IV.10 worked example", () => {
  it("years per sign follow Valens IV.6", () => {
    expect(ZR_YEARS[9]).toBe(27); // Capricorn
    expect(ZR_YEARS[10]).toBe(30); // Aquarius
    expect(ZR_YEARS.reduce((a, b) => a + b, 0)).toBe(211);
  });
  it("Lot in Pisces: L2 Pisces 12m, Aries 15m, Taurus 8m, Gemini 20m; L3 in Gemini: 50, 62½, 47½, 50, 20 days", () => {
    const lotLon = 345; // Pisces
    const zr = zodiacalReleasing(lotLon, lotLon, birth, { years: 15, depth: 3, detailFrom: new Date(birth.getTime() + 3 * 365 * DAY) });
    const l1 = zr[0];
    expect(l1.sign).toBe("Pisces");
    const days = (p: { start: string; end: string }) => (new Date(p.end).getTime() - new Date(p.start).getTime()) / DAY;
    expect(l1.children!.slice(0, 4).map((p) => [p.sign, days(p)])).toEqual([["Pisces", 360], ["Aries", 450], ["Taurus", 240], ["Gemini", 600]]);
    const gemini = l1.children![3];
    expect(gemini.children!.slice(0, 5).map(days)).toEqual([50, 62.5, 47.5, 50, 20]);
  });
  it("loosing of the bond inside a long period (Capricorn 27 years)", () => {
    const zr = zodiacalReleasing(285, 285, birth, { years: 30, depth: 2 }); // Capricorn
    const l2 = zr[0].children!;
    const lb = l2.find((p) => p.loosingOfTheBond)!;
    expect(lb).toBeDefined();
    expect(lb.sign).toBe("Cancer"); // opposite Capricorn
    expect(l2.indexOf(lb)).toBe(12);
  });
});

describe("profections, synastry, composite", () => {
  it("profection timeline uses whole signs from the Ascendant", () => {
    const tl = profectionTimeline(birth, 141.1);
    expect(tl[0]).toMatchObject({ house: 1, sign: "Leo", lordOfYear: "Sun" });
    expect(tl[13]).toMatchObject({ house: 2, sign: "Virgo", lordOfYear: "Mercury" });
  });
  it("composite midpoints take the shorter arc", () => {
    expect(compositeMidpoints([{ name: "Sun", lon: 350 }], [{ name: "Sun", lon: 10 }])[0].lon).toBeCloseTo(0);
  });
  it("synastry finds an exact inter-aspect", () => {
    const s = synastryAspects([{ name: "Venus", lon: 10 }], [{ name: "Mars", lon: 130 }]);
    expect(s[0]).toMatchObject({ aspect: "trine", orb: 0 });
  });
});
