import { describe, expect, it } from "vitest";
import { CHEIRO_OWN, cheiroEntry, nameNumbers, transliterateGeorgian } from "./western";

describe("Chaldean (Cheiro 1926)", () => {
  it("reproduces Cheiro's own worked examples (Book of Numbers, p. 65)", () => {
    const lg = nameNumbers("Lloyd George", "chaldean");
    expect(lg.words.map((w) => w.total)).toEqual([18, 25]);
    expect(lg.words.map((w) => w.reduced)).toEqual([9, 7]);
    expect(lg.total).toBe(43);
    expect(nameNumbers("Baldwin", "chaldean").total).toBe(22);
    expect(nameNumbers("Baldwin", "chaldean").reduced).toBe(4);
  });
  it("no letter carries 9, but totals may", () => {
    expect(Object.values(nameNumbers("ABCDEFGHIJKLMNOPQRSTUVWXYZ", "chaldean").words[0].letters).some((l) => l.value === 9)).toBe(false);
    expect(nameNumbers("Lloyd", "chaldean").reduced).toBe(9);
  });
  it("compound entries: own numbers and 'same meaning as' links; nothing outside 10–52", () => {
    expect(cheiroEntry(43)).toBe(43);
    expect(cheiroEntry(33)).toBe(24);
    expect(cheiroEntry(52)).toBe(43);
    expect(cheiroEntry(9)).toBeNull();
    expect(cheiroEntry(53)).toBeNull();
    for (let n = 10; n <= 52; n++) expect(CHEIRO_OWN).toContain(cheiroEntry(n));
  });
});

describe("Pythagorean", () => {
  it("Latin sequential table, vowels and consonants", () => {
    const r = nameNumbers("Anna", "pythagorean"); // A1 N5 N5 A1
    expect(r.total).toBe(12);
    expect(r.reduced).toBe(3);
    expect(r.vowels.total).toBe(2);
    expect(r.consonants.total).toBe(10);
  });
  it("Russian Cyrillic table (А=1 … Я=6)", () => {
    const r = nameNumbers("Анна", "pythagorean"); // А1 Н6 Н6 А1
    expect(r.total).toBe(14);
    expect(nameNumbers("Я", "pythagorean").total).toBe(6);
    expect(nameNumbers("Й", "pythagorean").total).toBe(2);
  });
  it("ignores digits and unknown signs but reports them", () => {
    const r = nameNumbers("Ann4", "pythagorean");
    expect(r.ignored).toEqual(["4"]);
  });
});

describe("Georgian transliteration (national system, editable by the user)", () => {
  it("romanises a Georgian name", () => {
    expect(transliterateGeorgian("ნინო ჭავჭავაძე")).toBe("Nino Chavchavadze");
    expect(transliterateGeorgian("ღვთისო")).toBe("Ghvtiso");
  });
});
