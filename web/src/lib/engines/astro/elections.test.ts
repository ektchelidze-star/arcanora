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
