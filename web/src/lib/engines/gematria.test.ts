import { describe, expect, it } from "vitest";
import { gematria, letterValue } from "./gematria";

describe("gematria", () => {
  it("standard values of well-known words", () => {
    expect(gematria("אחד").totals.hechrechi).toBe(13);   // echad, "one"
    expect(gematria("אהבה").totals.hechrechi).toBe(13);  // ahavah, "love" — equal sums, no implied link
    expect(gematria("חי").totals.hechrechi).toBe(18);    // chai, "life"
    expect(gematria("שלום").totals.hechrechi).toBe(376); // shalom
    expect(gematria("יהוה").totals.hechrechi).toBe(26);  // the Tetragrammaton
  });
  it("final letters: standard = base value, gadol = 500–900", () => {
    expect(gematria("שלום").totals.gadol).toBe(936);     // ם = 600
    expect(letterValue("ץ", "hechrechi")).toBe(90);
    expect(letterValue("ץ", "gadol")).toBe(900);
  });
  it("ordinal and small values", () => {
    expect(letterValue("ת", "siduri")).toBe(22);
    expect(letterValue("ך", "siduri")).toBe(11);
    expect(letterValue("ק", "katan")).toBe(1);
    expect(letterValue("ת", "katan")).toBe(4);
    expect(gematria("שלום").totals.katan).toBe(3 + 3 + 6 + 4);
  });
  it("vowel points are ignored; non-Hebrew text is flagged, not converted", () => {
    expect(gematria("שָׁלוֹם").totals.hechrechi).toBe(376);
    expect(gematria("ნინო").foreign).toBe(true);
    expect(gematria("ნინო").letters).toHaveLength(0);
  });
});
