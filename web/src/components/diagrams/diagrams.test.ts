import { describe, expect, it } from "vitest";
import { minCircularGap, screenAngle, spreadLongitudes, toXY, formatDegMin } from "./natal/geometry";
import { clockToXY } from "./cup/geometry";
import { quintessence, spreadSummary } from "@/lib/tarot/summary";
import { SPREADS, SPREAD_IDS } from "@/data/spreads";
import { POSITION_TEXT, SPREAD_TEXT } from "@/data/spread-texts";
import { paths, PLANET_TRUMP, SIGN_TRUMP, TRUMP } from "@/data/correspondences";
import { drawSpread } from "@/lib/engines/tarot/draw";

describe("natal wheel geometry", () => {
  it("θ = 180 + (lon − asc): Ascendant at 9 o'clock, MC-ish at top, zodiac counter-clockwise", () => {
    expect(screenAngle(100, 100)).toBe(180);
    const asc = toXY(100, 10, 100, 0, 0);
    expect(asc.x).toBeCloseTo(-10); expect(asc.y).toBeCloseTo(0);
    const plus90 = toXY(190, 10, 100, 0, 0); // 90° further in the zodiac → bottom (IC side)
    expect(plus90.y).toBeCloseTo(10);
    const minus90 = toXY(10, 10, 100, 0, 0); // 90° earlier → top (MC side)
    expect(minus90.y).toBeCloseTo(-10);
  });
  it("collision avoidance keeps ≥7° between neighbours and preserves order", () => {
    const pts = [{ lon: 100 }, { lon: 101 }, { lon: 102.5 }, { lon: 103 }, { lon: 250 }, { lon: 359 }, { lon: 1 }];
    const out = spreadLongitudes(pts, 7);
    expect(minCircularGap(out.map((p) => p.displayLon))).toBeGreaterThanOrEqual(7 - 1e-6);
    const cluster = out.filter((p) => p.lon >= 100 && p.lon <= 103).map((p) => p.displayLon);
    expect([...cluster].sort((a, b) => a - b)).toEqual(cluster);
    // a lone body is not moved
    expect(out.find((p) => p.lon === 250)!.displayLon).toBeCloseTo(250);
  });
  it("collision avoidance degrades gracefully when bodies cannot fit", () => {
    const pts = Array.from({ length: 60 }, (_, i) => ({ lon: i * 0.1 }));
    expect(minCircularGap(spreadLongitudes(pts, 7).map((p) => p.displayLon))).toBeGreaterThanOrEqual(6 - 1e-6);
  });
  it("formats degree-minute", () => {
    expect(formatDegMin(25.95)).toBe("25°57′");
    expect(formatDegMin(59.9999)).toBe("30°00′");
  });
});

describe("cup map geometry", () => {
  it("handle at 3 o'clock is on the right; 12 is at the top", () => {
    const h = clockToXY(3, 1, 10, 0, 0);
    expect(h.x).toBeCloseTo(10); expect(h.y).toBeCloseTo(0);
    const top = clockToXY(12, 1, 10, 0, 0);
    expect(top.y).toBeCloseTo(-10);
  });
});

describe("tarot summary", () => {
  it("quintessence reduces to ≤22; 22 is read as the Fool", () => {
    expect(quintessence([13, 18, 9])).toEqual({ sum: 40, value: 4, path: [40, 4] });
    expect(quintessence([21, 20, 19, 18])).toEqual({ sum: 78, value: 15, path: [78, 15] });
    expect(quintessence([10, 12])!.value).toBe(0);
    expect(quintessence([])).toBeNull();
  });
  it("summary: majors share, dominant suit, repeated number with sephira", () => {
    const s = spreadSummary([
      { cardId: "major-death", reversed: false }, { cardId: "major-moon", reversed: true },
      { cardId: "cups-03", reversed: false }, { cardId: "swords-03", reversed: false }, { cardId: "cups-07", reversed: false },
    ], "rws");
    expect(s.majors).toBe(2);
    expect(s.strongForces).toBe(false);
    expect(s.dominantSuits).toEqual(["cups"]);
    expect(s.repeatedNumbers).toEqual([{ number: 3, count: 2, sephira: "binah" }]);
    expect(s.quintessence!.value).toBe(4); // 13 + 18 = 31 → 4
  });
  it("Thoth numbering is used for the quintessence (Lust = 11)", () => {
    expect(spreadSummary([{ cardId: "major-strength", reversed: false }], "thoth").quintessence!.sum).toBe(11);
    expect(spreadSummary([{ cardId: "major-strength", reversed: false }], "rws").quintessence!.sum).toBe(8);
  });
});

describe("spreads data", () => {
  it("every spread has one layout slot per drawn card, texts in 3 languages, and a working draw", () => {
    for (const id of SPREAD_IDS) {
      const def = SPREADS[id];
      const count = def.groups.reduce((s, g) => s + g.positions.length, 0);
      expect(def.layout.length, id).toBe(count);
      for (const lang of ["ka", "en", "ru"] as const) expect(SPREAD_TEXT[id].howTo[lang].length).toBeGreaterThan(20);
      for (const g of def.groups) for (const p of g.positions) {
        if (def.dynamicLabels) continue;
        expect(POSITION_TEXT[p], `${id}:${p}`).toBeDefined();
      }
      for (const s of def.layout) { expect(s.x).toBeGreaterThanOrEqual(0); expect(s.x).toBeLessThanOrEqual(100); }
      const d = drawSpread({ spread: id, deck: "rws", question: "q", suit: "cups" });
      expect(d.cards).toHaveLength(count);
      expect(new Set(d.cards.map((c) => c.cardId)).size).toBe(count);
    }
  });
  it("papus elaborate: significator is not drawn; 12 minors + 7 majors", () => {
    const d = drawSpread({ spread: "papus-elaborate", deck: "rws", question: "q", significator: "major-magician" });
    expect(d.significator?.cardId).toBe("major-magician");
    expect(d.cards.some((c) => c.cardId === "major-magician")).toBe(false);
    expect(d.cards.slice(0, 12).every((c) => !c.cardId.startsWith("major-"))).toBe(true);
    expect(d.cards.slice(12).every((c) => c.cardId.startsWith("major-"))).toBe(true);
  });
  it("year ahead records the starting month", () => {
    const d = drawSpread({ spread: "year-ahead", deck: "rws", question: "q", now: new Date("2026-11-28T10:00:00Z") });
    expect(d.startMonth).toBe(11);
  });
});

describe("correspondences agree with the knowledge base", () => {
  it("GD paths: 22 paths, each trump once; Saturn = World on 32; Thoth swaps Emperor/Star", () => {
    const gd = paths("gd");
    expect(gd).toHaveLength(22);
    expect(new Set(gd.map((p) => p.trump)).size).toBe(22);
    expect(gd.find((p) => p.path === 32)!.trump).toBe(PLANET_TRUMP.saturn);
    expect(paths("thoth").find((p) => p.path === 15)!.trump).toBe("star");
    expect(paths("thoth").find((p) => p.path === 28)!.trump).toBe("emperor");
  });
  it("sign trumps carry their own sign attribution", () => {
    for (const [sign, trump] of Object.entries(SIGN_TRUMP)) expect(TRUMP[trump].attribution.sign).toBe(sign);
    for (const [planet, trump] of Object.entries(PLANET_TRUMP)) expect(TRUMP[trump].attribution.planet).toBe(planet);
  });
});
