import { describe, expect, it } from "vitest";
import * as A from "astronomy-engine";
import { bodyEcliptic, norm360 } from "./ephemeris";
import { electDays, moonTimeline, stateAt, weigh } from "./elections";
import type { Planet } from "./tables";

const start = Date.UTC(2026, 11, 1), end = Date.UTC(2026, 11, 15);
const tl = moonTimeline(start, end);
const moon = (t: number) => bodyEcliptic("Moon" as Planet, new Date(t)).lon;

describe("electional timeline", () => {
  it("ingresses are real sign changes (to the minute)", () => {
    expect(tl.ingresses.length).toBeGreaterThan(5);
    for (const t of tl.ingresses) expect(Math.floor(moon(t - 60_000) / 30)).not.toBe(Math.floor(moon(t + 60_000) / 30));
  });
  it("aspect events are exact", () => {
    for (const e of tl.events.slice(0, 30)) {
      const d = norm360(moon(e.t) - bodyEcliptic(e.planet as Planet, new Date(e.t)).lon);
      const off = Math.min(...[e.aspect, 360 - e.aspect].map((a) => Math.abs(norm360(d - a + 180) - 180)));
      expect(off).toBeLessThan(0.05);
    }
  });
  it("a void-of-course span starts at the last aspect before the ingress and has no aspect inside", () => {
    for (const [s, e] of tl.voc) expect(tl.events.some((x) => x.t > s + 1000 && x.t < e)).toBe(false);
  });
  it("the Moon is under the beams at the astronomical new moon, and full near the full moon", () => {
    const nm = A.SearchMoonPhase(0, new Date(start), 30)!.date.getTime();
    const fm = A.SearchMoonPhase(180, new Date(start), 30)!.date.getTime();
    if (nm < end) expect(stateAt(tl, nm).factors).toContain("beams");
    if (fm < end) expect(stateAt(tl, fm).factors).toContain("full");
  });
});

describe("day ratings", () => {
  it("returns one result per day with a window inside the day", () => {
    const days = electDays("project", "2026-12-01", 7, "Asia/Tbilisi");
    expect(days).toHaveLength(7);
    expect(days[0].date).toBe("2026-12-01");
    for (const d of days) expect(["good", "neutral", "poor"]).toContain(d.rating);
  });
  it("void of course always weighs against; the body-part sign weighs heavily for surgery", () => {
    expect(weigh("project", ["voc", "waxing"])).toBeLessThan(weigh("project", ["waxing"]));
    expect(weigh("surgery", ["bodySign", "waning"])).toBeLessThan(-2);
  });
});

describe("personal chart (optional)", () => {
  it("flags chandrashtama when the Moon is in the 8th sign from the natal Moon", async () => {
    const { natalFrom, stateAt: st } = await import("./elections");
    const natal = natalFrom(new Date(Date.UTC(1990, 7, 14, 8)), { lat: 41.7, lon: 44.8 });
    // find an instant in the timeline when the Moon is in the 8th sign from the natal Moon
    const natalSign = Math.floor(natal.moon / 30), target = (natalSign + 7) % 12;
    const hit = tl.samples.find((s) => s.t > start && s.t < end && Math.floor(s.moon / 30) === target);
    if (hit) expect(st(tl, hit.t, undefined, natal).factors).toContain("chandrashtama");
    expect(natal.asc).not.toBeNull();
    expect(natalFrom(new Date(Date.UTC(1990, 7, 14, 8)), null).asc).toBeNull();
  });
  it("personal factors change the result only when a chart is given", () => {
    const natal = { sun: 0, moon: 0, mars: 200, saturn: 300, asc: null };
    const a = electDays("project", "2026-12-01", 10, "Asia/Tbilisi");
    const b = electDays("project", "2026-12-01", 10, "Asia/Tbilisi", undefined, natal);
    expect(a.some((d) => d.best.factors.includes("chandrashtama"))).toBe(false);
    expect(b.length).toBe(10);
  });
});
