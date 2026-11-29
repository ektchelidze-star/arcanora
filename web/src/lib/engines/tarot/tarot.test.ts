import { describe, expect, it } from "vitest";
import { cardName, fullDeck, majorNumber } from "./deck";
import { drawSpread, shuffle } from "./draw";

describe("deck", () => {
  it("has 78 unique cards", () => {
    const d = fullDeck();
    expect(d).toHaveLength(78);
    expect(new Set(d.map((c) => c.id)).size).toBe(78);
  });
  it("keeps deck traditions distinct", () => {
    expect(majorNumber("rws", "strength")).toBe(8);
    expect(majorNumber("marseille", "strength")).toBe(11);
    expect(majorNumber("thoth", "justice")).toBe(8);
    const strength = fullDeck().find((c) => c.id === "major-strength")!;
    expect(cardName("thoth", strength)).toBe("XI · Lust");
    const king = fullDeck().find((c) => c.id === "cups-14")!;
    expect(cardName("thoth", king)).toBe("Knight of Cups"); // Thoth Knight = RWS King (crowley-book-of-thoth.md)
    expect(cardName("marseille", fullDeck().find((c) => c.id === "major-fool")!)).toBe("Le Mat");
  });
});

describe("draw", () => {
  it("never repeats a card within a spread", () => {
    for (let i = 0; i < 200; i++) {
      const r = drawSpread({ spread: "past-present-future-surprises", deck: "rws", question: "q" });
      expect(new Set(r.cards.map((c) => c.cardId)).size).toBe(5);
    }
  });
  it("papus-quick: 4 from the chosen suit + 3 majors", () => {
    const r = drawSpread({ spread: "papus-quick", deck: "rws", question: "q", suit: "cups" });
    expect(r.cards.slice(0, 4).every((c) => c.cardId.startsWith("cups-"))).toBe(true);
    expect(r.cards.slice(4).every((c) => c.cardId.startsWith("major-"))).toBe(true);
  });
  it("papus-quick requires a suit", () => {
    expect(() => drawSpread({ spread: "papus-quick", deck: "rws", question: "q" })).toThrow();
  });
  it("shuffle is uniform (chi-square smoke test on 3 items)", () => {
    const counts: Record<string, number> = {};
    const N = 60000;
    for (let i = 0; i < N; i++) {
      const k = shuffle(["a", "b", "c"]).join("");
      counts[k] = (counts[k] ?? 0) + 1;
    }
    expect(Object.keys(counts)).toHaveLength(6);
    const exp = N / 6;
    const chi = Object.values(counts).reduce((s, o) => s + (o - exp) ** 2 / exp, 0);
    expect(chi).toBeLessThan(20.5); // p≈0.001, df=5
  });
  it("is reproducible with an injected RNG", () => {
    const rand = () => 0;
    const a = drawSpread({ spread: "single", deck: "rws", question: "q", rand });
    const b = drawSpread({ spread: "single", deck: "rws", question: "q", rand });
    expect(a.cards).toEqual(b.cards);
  });
});
