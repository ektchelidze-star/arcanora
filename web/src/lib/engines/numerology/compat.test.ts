import { describe, expect, it } from "vitest";
import { cheiroAffinity, compare, profileOf } from "./compat";

describe("numerological compatibility (no scores)", () => {
  it("Cheiro's stated affinities are symmetric and only what he wrote", () => {
    expect(cheiroAffinity(1, 2)).toBe("stated");
    expect(cheiroAffinity(2, 1)).toBe("stated");
    expect(cheiroAffinity(3, 9)).toBe("stated");
    expect(cheiroAffinity(8, 4)).toBe("stated");
    expect(cheiroAffinity(5, 8)).toBe("stated"); // 5 "gets on with almost any number"
    expect(cheiroAffinity(6, 6)).toBe("same");
    expect(cheiroAffinity(3, 1)).toBeNull();
    expect(cheiroAffinity(8, 9)).toBeNull();
  });
  it("builds both profiles and compares only what both have", () => {
    const a = profileOf({ name: "Anna", birth: { y: 1990, m: 8, d: 14 } }, "pythagorean", 2026);
    const b = profileOf({ birth: { y: 1988, m: 3, d: 2 } }, "pythagorean", 2026);
    expect(a.birthNumber).toBe(5); // 14 → 5
    expect(a.personalYear).toBe(5);
    expect(b.nameNumber).toBeNull();
    const pairs = compare(a, b);
    expect(pairs.map((p) => p.key)).toEqual(["birthNumber", "lifePath", "personalYear"]);
    expect(pairs[0].cheiro).toBe("stated"); // 5 and 2
    expect(pairs[1].cheiro).toBeNull(); // affinities are stated for birth numbers only
  });
  it("Georgian names use the Georgian engine", () => {
    expect(profileOf({ name: "ნინო", birth: { y: 2000, m: 1, d: 1 } }, "georgian", 2026).nameNumber).not.toBeNull();
  });
});
