import { describe, expect, it } from "vitest";
import { ELDER, FUTHORC, YOUNGER, fromElderFuthark, toElderFuthark } from "./alphabets";
import { SPREADS, physicalCast } from "./casting";
import { RUNE_MEANINGS } from "@/data/runes";

describe("rune alphabets", () => {
  it("row sizes, Unicode Runic block, unique characters", () => {
    expect(ELDER).toHaveLength(24); expect(YOUNGER).toHaveLength(16); expect(FUTHORC).toHaveLength(29);
    for (const r of [...ELDER, ...YOUNGER, ...FUTHORC]) { const cp = r.char.codePointAt(0)!; expect(cp).toBeGreaterThanOrEqual(0x16a0); expect(cp).toBeLessThanOrEqual(0x16ff); }
    expect(new Set(ELDER.map((r) => r.char)).size).toBe(24);
  });
  it("three ættir of eight; exactly nine symmetric runes", () => {
    for (const a of [1, 2, 3]) expect(ELDER.filter((r) => r.aett === a)).toHaveLength(8);
    expect(ELDER.filter((r) => r.symmetric).map((r) => r.id)).toEqual(["gebo", "hagalaz", "naudhiz", "isa", "jera", "eihwaz", "sowilo", "ingwaz", "dagaz"]);
  });
  it("every Elder rune has both schools with pages", () => {
    for (const r of ELDER) { const m = RUNE_MEANINGS[r.id]; expect(m.thorsson.page).toBeGreaterThan(30); expect(m.blum.page).toBeGreaterThan(50); expect(m.blum.keynote.ka.length).toBeGreaterThan(5); }
  });
  it("transliteration round trip of a simple word", () => {
    expect(toElderFuthark("thor")).toBe("ᚦᛟᚱ");
    expect(fromElderFuthark(toElderFuthark("odin"))).toBe("odin");
  });
});

describe("casting", () => {
  it("blank rune accepted only when enabled", () => {
    expect(() => physicalCast("single", [{ runeId: "blank", reversed: false }], { reversals: false, blank: false })).toThrow();
    expect(physicalCast("single", [{ runeId: "blank", reversed: false }], { reversals: false, blank: true }).runes[0].runeId).toBe("blank");
  });
  it("physical: validates count and duplicates; strips reversal from symmetric runes", () => {
    expect(() => physicalCast("three", [{ runeId: "fehu", reversed: false }], { reversals: true, blank: false })).toThrow();
    expect(() => physicalCast("three", [{ runeId: "fehu", reversed: false }, { runeId: "fehu", reversed: false }, { runeId: "isa", reversed: false }], { reversals: true, blank: false })).toThrow();
    const c = physicalCast("three", [{ runeId: "isa", reversed: true }, { runeId: "fehu", reversed: true }, { runeId: "dagaz", reversed: false }], { reversals: true, blank: false });
    expect(c.runes.map((r) => r.reversed)).toEqual([false, true, false]);
    expect(SPREADS.three.positions[0].key).toBe("situation");
  });
});
