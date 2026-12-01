import { describe, expect, it } from "vitest";
import { wirthNumber, wirthSynthesis } from "./wirth";

describe("Wirth's synthesis", () => {
  it("numbers in Marseille order; the Fool is 22", () => {
    expect(wirthNumber("major-fool")).toBe(22);
    expect(wirthNumber("major-justice")).toBe(8);
    expect(wirthNumber("major-strength")).toBe(11);
    expect(wirthNumber("major-world")).toBe(21);
  });
  it("sums and reduces over 22", () => {
    // Emperor 4 + Hanged Man 12 + Fool 22 + Sun 19 = 57 → 12 (Hanged Man)
    const r = wirthSynthesis(["major-emperor", "major-hanged-man", "major-fool", "major-sun"]);
    expect(r.path).toEqual([57, 12]);
    expect(r.cardId).toBe("major-hanged-man");
    expect(wirthSynthesis(["major-magician", "major-high-priestess", "major-empress", "major-emperor"]).cardId).toBe("major-wheel"); // 1+2+3+4 = 10 = the Wheel
  });
});
