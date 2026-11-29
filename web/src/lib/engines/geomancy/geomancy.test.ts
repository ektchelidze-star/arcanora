import { describe, expect, it } from "vitest";
import { add, FIGURES, figureById, mothersFromCounts, points, shieldChart, type Figure } from "./geomancy";

const F = (id: string) => figureById(id)!.rows;

describe("geomancy figures", () => {
  it("has the 16 distinct figures", () => {
    expect(new Set(FIGURES.map((f) => f.rows.join(""))).size).toBe(16);
  });
  it("addition: odd → single, even → double; Via + Populus = Via, X + X = Populus", () => {
    expect(add(F("via"), F("populus"))).toEqual(F("via"));
    for (const f of FIGURES) expect(add(f.rows, f.rows)).toEqual(F("populus"));
  });
  it("dot counts → mothers", () => {
    const m = mothersFromCounts([3, 5, 7, 9, 2, 4, 6, 8, 3, 4, 3, 4, 4, 3, 4, 3]);
    expect(m.map((x) => x.join(""))).toEqual(["1111", "2222", "1212", "2121"]);
  });
});

describe("shield chart", () => {
  it("derives daughters by rows, nieces, witnesses, judge and reconciler", () => {
    const mothers: Figure[] = [F("puer"), F("amissio"), F("albus"), F("laetitia")];
    const c = shieldChart(mothers);
    // Daughter 1 = heads of the four Mothers: 1,1,2,1 → Puer
    expect(c.daughters[0].id).toBe("puer");
    expect(c.houses).toHaveLength(12);
    expect(c.checks.judgeEven).toBe(true);
  });
  it("signs per Greer: 12 signs used, with the paired doublings (Leo, Cancer, Virgo, Sagittarius)", () => {
    expect(figureById("puer")!.sign).toBe("Aries");
    expect(figureById("cauda-draconis")!.sign).toBe("Sagittarius");
    expect(new Set(FIGURES.map((f) => f.sign)).size).toBe(12);
  });
  it("cautions: Rubeus or Cauda Draconis in the first house (Greer p. 102)", () => {
    expect(shieldChart([F("rubeus"), F("via"), F("via"), F("via")]).cautions).toContain("rubeus-first");
    expect(shieldChart([F("via"), F("via"), F("via"), F("via")]).cautions).toEqual([]);
  });
  it("every one of the 65,536 possible charts has an even-pointed Judge", () => {
    for (let a = 0; a < 16; a++) for (let b = 0; b < 16; b++) for (let c = 0; c < 16; c++) for (let d = 0; d < 16; d++) {
      const j = shieldChart([FIGURES[a].rows, FIGURES[b].rows, FIGURES[c].rows, FIGURES[d].rows]).judge;
      expect(points(j.rows) % 2).toBe(0);
    }
  }, 60_000);
});
