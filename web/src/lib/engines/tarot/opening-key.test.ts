import { describe, expect, it } from "vitest";
import { countFrom, countValue, pairFrom } from "./opening-key";

describe("Opening of the Key — counting values (Book of Thoth p. 124)", () => {
  it("courts, aces, small cards and the three kinds of trumps", () => {
    expect(countValue("cups-12")).toBe(4);   // Knight
    expect(countValue("cups-14")).toBe(4);   // King (Prince/Knight family)
    expect(countValue("cups-11")).toBe(7);   // Page = Princess
    expect(countValue("wands-01")).toBe(11); // Ace
    expect(countValue("swords-06")).toBe(6);
    expect(countValue("major-fool")).toBe(3);      // elemental (Air)
    expect(countValue("major-sun")).toBe(9);       // planetary
    expect(countValue("major-lovers")).toBe(12);   // zodiacal (Gemini)
  });
});

describe("counting and pairing round the ring", () => {
  const ring = ["cups-03", "major-fool", "wands-02", "swords-04", "cups-11", "pentacles-05", "major-sun"];
  it("counts including the starting card and stops on a card already reached", () => {
    // start at index 0 (cups-03 = 3) facing right: 0 → 2 (wands-02 = 2) → 3 (swords-04 = 4) → 6 (sun = 9) → 6+8 = 14 % 7 = 0 (seen) stop
    expect(countFrom(ring, 0, "right").map((s) => s.index)).toEqual([0, 2, 3, 6]);
    // facing left: 0 → -2 = 5 (pentacles-05 = 5) → 5-4 = 1 (fool = 3) → 1-2 = -1 = 6 (sun = 9) → 6-8 = -2 = 5 (seen) stop
    expect(countFrom(ring, 0, "left").map((s) => s.index)).toEqual([0, 5, 1, 6]);
  });
  it("pairs outward from the significator; with an even count one card is left alone", () => {
    expect(pairFrom(ring, 0)).toEqual([["major-fool", "major-sun"], ["wands-02", "pentacles-05"], ["swords-04", "cups-11"]]);
    const even = ring.slice(0, 6);
    expect(pairFrom(even, 0)).toEqual([["major-fool", "pentacles-05"], ["wands-02", "cups-11"], ["swords-04", null]]);
  });
});
