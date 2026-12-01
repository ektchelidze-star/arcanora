import { describe, expect, it } from "vitest";
import { hourRuler, planetaryDay } from "./planetary-hours";
import { isMagic, KAMEAS, kameaTotal, magicConstant } from "./kamea";
import { MANSIONS, mansionOf } from "./mansions";

describe("planetary hours", () => {
  it("Chaldean sequence: Sunday's hours", () => {
    expect([0, 1, 2, 3, 7, 8].map((n) => hourRuler("Sun", n))).toEqual(["Sun", "Venus", "Mercury", "Moon", "Sun", "Venus"]);
  });
  it("the 25th hour of a day is the ruler of the next day", () => {
    // Sun → Moon → Mars → Mercury → Jupiter → Venus → Saturn → Sun
    const order = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"] as const;
    order.forEach((p, i) => expect(hourRuler(p, 24)).toBe(order[(i + 1) % 7]));
  });
  it("Tbilisi, 2026-12-01 (Tuesday): 24 hours from sunrise to next sunrise, day ruler Mars", () => {
    const d = planetaryDay(2026, 12, 1, 41.7151, 44.8271)!;
    expect(d.weekday).toBe(2);
    expect(d.dayRuler).toBe("Mars");
    expect(d.hours).toHaveLength(24);
    expect(d.hours[0].start.getTime()).toBe(d.sunrise.getTime());
    expect(d.hours[23].end.getTime()).toBeCloseTo(d.nextSunrise.getTime(), -1);
    // Winter: day hours are shorter than night hours
    const dayH = d.hours[0].end.getTime() - d.hours[0].start.getTime();
    const nightH = d.hours[12].end.getTime() - d.hours[12].start.getTime();
    expect(dayH).toBeLessThan(nightH);
    // Sunrise in Tbilisi around 08:10 local (UTC+4) = ~04:10 UTC
    expect(d.sunrise.getUTCHours()).toBe(4);
  });
});

describe("kameas", () => {
  it("all seven are magic with the traditional constants", () => {
    expect(KAMEAS.map((k) => magicConstant(k.order))).toEqual([15, 34, 65, 111, 175, 260, 369]);
    expect(KAMEAS.map((k) => kameaTotal(k.order))).toEqual([45, 136, 325, 666, 1225, 2080, 3321]);
    for (const k of KAMEAS) expect(isMagic(k.grid), k.planet).toBe(true);
  });
});

describe("lunar mansions", () => {
  it("28 equal arcs from 0° Aries", () => {
    expect(MANSIONS).toHaveLength(28);
    expect(mansionOf(0)).toBe(0);
    expect(mansionOf(12.85)).toBe(0);
    expect(mansionOf(12.86)).toBe(1);
    expect(mansionOf(359.99)).toBe(27);
    expect(mansionOf(-1)).toBe(27);
  });
});
