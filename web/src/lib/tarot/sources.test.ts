import { describe, expect, it } from "vitest";
import { fullDeck } from "@/lib/engines/tarot/deck";
import { sourceMeanings } from "./sources";

describe("Waite source meanings (research/tarot/waite-pictorial-key/meanings.json)", () => {
  it("covers all 78 cards of the deck with a page reference", () => {
    const all = sourceMeanings("rws", fullDeck().map((c) => ({ cardId: c.id, reversed: false })))!;
    expect(all.cards).toHaveLength(78);
    for (const c of all.cards) {
      expect(c).toHaveProperty("page");
      expect((c as { meaning: string }).meaning.length).toBeGreaterThan(5);
    }
  });

  it("uses the reversed meaning and keeps the additional layer separate", () => {
    const [c] = sourceMeanings("rws", [{ cardId: "swords-03", reversed: true }])!.cards as { page: number; meaning: string; additional?: string }[];
    expect(c.page).toBe(93);
    expect(c.meaning).toMatch(/^Mental alienation/);
    expect(c.additional).toMatch(/compromised/);
  });

  it("gives trumps their Part II symbolism, minor cards none", () => {
    const [major, minor] = sourceMeanings("rws", [{ cardId: "major-hermit", reversed: false }, { cardId: "cups-05", reversed: false }])!.cards as { symbolism?: { page: number } }[];
    expect(major.symbolism?.page).toBe(35);
    expect(minor.symbolism).toBeUndefined();
  });

  it("says so when Waite gives no reversed meaning (Two of Cups, p. 80)", () => {
    const [c] = sourceMeanings("rws", [{ cardId: "cups-02", reversed: true }])!.cards as { meaning: string }[];
    expect(c.meaning).toMatch(/no reversed meaning/);
  });

  it("is not applied to Marseille (traditions are not interchangeable)", () => {
    expect(sourceMeanings("marseille", [{ cardId: "major-fool", reversed: false }])).toBeUndefined();
  });
});

describe("Thoth source meanings (research/tarot/crowley-book-of-thoth/meanings.json)", () => {
  type T = { page: number; title?: string; attribution?: string; meaning?: string; wellDignified?: string; illDignified?: string; available?: boolean };
  it("covers all 78 cards with a page and a meaning or a court character", () => {
    const all = sourceMeanings("thoth", fullDeck().map((c) => ({ cardId: c.id, reversed: false })))!.cards as T[];
    expect(all).toHaveLength(78);
    for (const c of all) {
      expect(c.available).toBeUndefined();
      expect(c.page).toBeGreaterThanOrEqual(83);
      expect((c.meaning ?? c.wellDignified ?? "").length).toBeGreaterThan(10);
    }
  });

  it("uses Crowley's titles and Golden Dawn decans for the small cards", () => {
    const [c] = sourceMeanings("thoth", [{ cardId: "swords-10", reversed: false }])!.cards as T[];
    expect(c.title).toBe("Ruin");
    expect(c.attribution).toMatch(/Sun in Gemini/);
  });

  it("maps courts by element (RWS King id = Thoth Knight) with both dignities", () => {
    const [k] = sourceMeanings("thoth", [{ cardId: "wands-14", reversed: false }])!.cards as T[];
    expect(k.title).toBe("Knight of Wands");
    expect(k.attribution).toMatch(/Fire of Fire/);
    expect(k.illDignified).toBeTruthy();
  });

  it("ignores the reversed flag (no reversals in Thoth)", () => {
    const [a, b] = sourceMeanings("thoth", [{ cardId: "major-tower", reversed: true }, { cardId: "major-tower", reversed: false }])!.cards as T[];
    expect(a).toEqual(b);
  });
});
