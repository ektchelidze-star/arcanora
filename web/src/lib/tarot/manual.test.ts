import { describe, expect, it } from "vitest";
import { allowedFor, validateManualSpread } from "./manual";

const base = { deck: "rws" as const, question: "q" };

describe("manual spread entry", () => {
  it("accepts a complete, unique past-present-future entry and returns the canonical layout", () => {
    const r = validateManualSpread({ ...base, spread: "past-present-future", cards: [
      { position: 1, cardId: "major-fool", reversed: false }, { position: 2, cardId: "cups-03", reversed: true }, { position: 3, cardId: "swords-10", reversed: false },
    ] });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.layout.cards.map((c) => c.positionKey)).toEqual(["past", "present", "future"]);
      expect(r.layout.source).toMatch(/physical deck/);
    }
  });
  it("rejects duplicates and wrong counts", () => {
    const r = validateManualSpread({ ...base, spread: "past-present-future", cards: [
      { position: 1, cardId: "major-fool", reversed: false }, { position: 2, cardId: "major-fool", reversed: false },
    ] });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.map((e) => e.code).sort()).toEqual(["count", "duplicate"]);
  });
  it("papus-quick: first four must be of the question's suit, last three majors", () => {
    expect(allowedFor("papus-quick", 2, "cups")("cups-07")).toBe(true);
    expect(allowedFor("papus-quick", 2, "cups")("swords-07")).toBe(false);
    expect(allowedFor("papus-quick", 6, "cups")("major-moon")).toBe(true);
    expect(allowedFor("papus-quick", 6, "cups")("cups-01")).toBe(false);
    const r = validateManualSpread({ ...base, spread: "papus-quick", suit: "cups", cards: [
      { position: 1, cardId: "cups-01", reversed: false }, { position: 2, cardId: "swords-02", reversed: false },
      { position: 3, cardId: "cups-03", reversed: false }, { position: 4, cardId: "cups-04", reversed: false },
      { position: 5, cardId: "major-sun", reversed: false }, { position: 6, cardId: "major-moon", reversed: false }, { position: 7, cardId: "major-star", reversed: false },
    ] });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors).toContainEqual({ code: "pool", position: 2 });
  });
  it("papus elaborate: the significator may not also be entered as a drawn card", () => {
    const cards = [
      ...Array.from({ length: 12 }, (_, i) => ({ position: i + 1, cardId: `wands-${String(i + 1).padStart(2, "0")}`, reversed: false })),
      ...["major-magician", "major-sun", "major-moon", "major-star", "major-tower", "major-devil", "major-death"].map((id, i) => ({ position: 13 + i, cardId: id, reversed: false })),
    ];
    const r = validateManualSpread({ ...base, spread: "papus-elaborate", significator: "major-magician", cards });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.map((e) => e.code)).toContain("significator");
  });
});
