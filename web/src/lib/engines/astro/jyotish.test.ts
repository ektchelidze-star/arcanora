import { describe, expect, it } from "vitest";
import { jyotishChart, panchanga, vargaSign, yoginiDasha } from "./jyotish";

describe("Jyotish vargas (BPHS ch. 6)", () => {
  it("Hora: odd sign first half → Leo, even sign first half → Cancer", () => {
    expect(vargaSign("D2", 5)).toBe(4);     // Aries 5°
    expect(vargaSign("D2", 20)).toBe(3);    // Aries 20°
    expect(vargaSign("D2", 35)).toBe(3);    // Taurus 5°
    expect(vargaSign("D2", 50)).toBe(4);    // Taurus 20°
  });
  it("Drekkana 1/5/9, Saptamsa and Dasamsa start rules, Dwadasamsa", () => {
    expect(vargaSign("D3", 25)).toBe(8);    // Aries 3rd drekkana → Sagittarius
    expect(vargaSign("D7", 30)).toBe(7);    // Taurus 0° → from 7th = Scorpio
    expect(vargaSign("D10", 30)).toBe(9);   // Taurus 0° → from 9th = Capricorn
    expect(vargaSign("D10", 0)).toBe(0);
    expect(vargaSign("D12", 29.9)).toBe(11);
    expect(vargaSign("D9", 0)).toBe(0);
    expect(vargaSign("D9", 29.9)).toBe(8);  // Aries last navamsa → Sagittarius
  });
});

describe("Rao's worked examples (Integrated Approach §6.2, PDF pp. 54–60)", () => {
  // Mercury 11° Gemini = 71°, Jupiter 19° Scorpio = 229° unless stated otherwise.
  const ex: [Parameters<typeof vargaSign>[0], number, number][] = [
    ["D3", 63, 2], ["D3", 79, 6], ["D3", 81, 10],          // Ex. 11 (Gemini 3°, 19°, 21°)
    ["D4", 33, 1], ["D4", 44, 4], ["D4", 53, 10],          // Ex. 12 (Taurus 3°, 14°, 23°)
    ["D7", 70, 4], ["D7", 169, 3],                         // Ex. 14 (Ge 10°, Vi 19°)
    ["D9", 71, 9], ["D9", 229, 8],                         // Ex. 16
    ["D10", 70, 5], ["D10", 229, 9],                       // Ex. 17 (Ge 10°)
    ["D12", 71, 6], ["D12", 229, 2],                       // Ex. 19
    ["D16", 71, 1], ["D16", 229, 2],                       // Ex. 20
    ["D20", 71, 11], ["D20", 229, 8],                      // Ex. 21
    ["D24", 71, 0], ["D24", 229, 6],                       // Ex. 22
    // Ex. 23: the book prints "10th from Li is Le", but counting gives Cancer (Li=1 … Cn=10). The rule and
    // the Scorpio half of the same example agree with Cancer, so this is a slip in the book.
    ["D27", 71, 3], ["D27", 229, 2],
    ["D40", 71, 2], ["D40", 229, 7],                       // Ex. 24
    ["D45", 71, 0], ["D45", 229, 8],                       // Ex. 25
    ["D60", 210 + 12 + 58 / 60, 8],                        // Ex. 26
  ];
  it.each(ex)("%s of %f° → sign %i", (v, lon, sign) => expect(vargaSign(v, lon)).toBe(sign));
  it("D30 uses the unequal odd/even table", () => {
    expect(vargaSign("D30", 6)).toBe(10);   // Aries 6° → Aquarius
    expect(vargaSign("D30", 36)).toBe(5);   // Taurus 6° → Virgo
  });
});

describe("Yogini dasha", () => {
  it("Ashwini starts with Bhramari; Krittika (3) → remainder 6 → Ulka", () => {
    expect(yoginiDasha(new Date("2000-01-01T00:00:00Z"), 0.0001)[0].name).toBe("Bhramari");
    expect(yoginiDasha(new Date("2000-01-01T00:00:00Z"), 2 * (360 / 27) + 0.0001)[0].name).toBe("Ulka");
    expect(yoginiDasha(new Date("2000-01-01T00:00:00Z"), 4 * (360 / 27) + 0.0001)[0].name).toBe("Sankata"); // Mrigashira 5+3=8
  });
});

describe("Panchanga", () => {
  it("new and full moon tithis, karana edges", () => {
    expect(panchanga(100, 100.5, 0).tithi.name).toBe("Pratipada");
    expect(panchanga(100, 100.5, 0).karana).toBe("Kimstughna");
    expect(panchanga(100, 100 + 170, 0).tithi.name).toBe("Purnima");
    expect(panchanga(100, 100 + 359, 0).tithi.name).toBe("Amavasya");
    expect(panchanga(100, 100 + 359, 0).karana).toBe("Naga");
  });
});

describe("Full Jyotish chart", () => {
  it("builds all vargas, both dashas and the yoga list", () => {
    const c = jyotishChart({ utc: new Date("1990-05-10T08:30:00Z"), latitude: 41.7151, longitude: 44.8271, timeAccuracy: "exact", localWeekday: 4, now: new Date("2026-11-29T00:00:00Z") });
    expect(Object.keys(c.vargas)).toHaveLength(16);
    expect(c.vargas.D1.grahas).toHaveLength(9);
    expect(c.current.mahadasha).not.toBeNull();
    expect(c.current.yogini).not.toBeNull();
    expect(c.yogas.length).toBeGreaterThan(8);
    expect(c.panchanga.vara.name).toBe("Guruvara");
  });
});
