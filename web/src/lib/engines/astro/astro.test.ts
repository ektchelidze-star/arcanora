import { describe, expect, it } from "vitest";
import { ascendant, bodyEcliptic, localToUtc, midheaven, placidusCusps, separation, tzOffsetMinutes } from "./ephemeris";
import { essentialDignity, firdaria, profection, quadrantHouse, westernChart, wholeSignHouse } from "./western";
import { lahiriAyanamsa, nakshatra, navamsaSign, vedicChart, vedicDignity, vimshottari } from "./vedic";

describe("time conversion", () => {
  it("handles Tbilisi (UTC+4, no DST since 2005)", () => {
    const utc = localToUtc({ year: 2020, month: 6, day: 15, hour: 12, minute: 0 }, "Asia/Tbilisi");
    expect(utc.toISOString()).toBe("2020-06-15T08:00:00.000Z");
  });
  it("handles DST in New York", () => {
    expect(tzOffsetMinutes(new Date("2021-07-01T12:00:00Z"), "America/New_York")).toBe(-240);
    expect(tzOffsetMinutes(new Date("2021-01-01T12:00:00Z"), "America/New_York")).toBe(-300);
  });
});

describe("ephemeris", () => {
  it("Sun is at 0° Aries at the March 2000 equinox (2000-03-20 07:35 UTC)", () => {
    const { lon } = bodyEcliptic("Sun", new Date("2000-03-20T07:35:00Z"));
    expect(separation(lon, 0)).toBeLessThan(0.01);
  });
  it("Sun is at 0° Cancer at the June 2024 solstice (2024-06-20 20:51 UTC)", () => {
    const { lon } = bodyEcliptic("Sun", new Date("2024-06-20T20:51:00Z"));
    expect(separation(lon, 90)).toBeLessThan(0.01);
  });
  it("ascendant geometry: equator, RAMC 0 → Asc 0° Cancer, MC 0° Aries", () => {
    expect(ascendant(0, 23.44, 0)).toBeCloseTo(90, 6);
    expect(midheaven(0, 23.44)).toBeCloseTo(0, 6);
  });
  it("Placidus: cusp 1 = Asc, cusp 10 = MC, cusps strictly increasing in zodiacal order", () => {
    for (const lat of [0, 20, 41.7, 55, 60]) {
      for (const r of [0, 47, 133, 222, 300]) {
        const c = placidusCusps(r, 23.44, lat)!;
        expect(c).not.toBeNull();
        expect(c[0]).toBeCloseTo(ascendant(r, 23.44, lat), 6);
        expect(c[9]).toBeCloseTo(midheaven(r, 23.44), 6);
        for (let i = 0; i < 12; i++) {
          const span = ((c[(i + 1) % 12] - c[i]) % 360 + 360) % 360;
          expect(span).toBeGreaterThan(0);
          expect(span).toBeLessThan(180);
        }
      }
    }
  });
  it("Placidus is undefined inside the polar circle", () => {
    expect(placidusCusps(10, 23.44, 70)).toBeNull();
  });
});

describe("western rules", () => {
  it("dignities: Sun 19° Aries exalted + triplicity by day; Saturn in Aries in fall", () => {
    const sun = essentialDignity("Sun", 19, true);
    expect(sun.exaltation).toBe(true);
    expect(sun.triplicity).toBe(true);
    expect(essentialDignity("Saturn", 15, true).fall).toBe(true);
    expect(essentialDignity("Venus", 200, true).domicile).toBe(true); // Libra
    expect(essentialDignity("Venus", 20, true).detriment).toBe(true); // Aries
  });
  it("Egyptian term and Chaldean face: 3° Aries → Jupiter term, Mars face; 25° Pisces → Mars term, Mars face", () => {
    const d = essentialDignity("Mars", 3, true);
    expect(d.termRuler).toBe("Jupiter");
    expect(d.faceRuler).toBe("Mars");
    const p = essentialDignity("Mars", 355, true);
    expect(p.termRuler).toBe("Mars");
    expect(p.faceRuler).toBe("Mars"); // last decan of Pisces = Mars (Chaldean sequence closes the circle)
  });
  it("whole sign houses and the 5° rule", () => {
    expect(wholeSignHouse(45, 10)).toBe(2);
    const cusps = Array.from({ length: 12 }, (_, i) => i * 30);
    expect(quadrantHouse(26, cusps)).toBe(2); // within 5° of cusp 2
    expect(quadrantHouse(20, cusps)).toBe(1);
  });
  it("profections: age 0 = house 1, age 13 = house 2", () => {
    expect(profection(5, 0)).toMatchObject({ house: 1, sign: "Aries", lordOfYear: "Mars" });
    expect(profection(5, 13)).toMatchObject({ house: 2, sign: "Taurus", lordOfYear: "Venus" });
  });
  it("firdaria total 75 years", () => {
    const f = firdaria(new Date("2000-01-01T00:00:00Z"), false);
    expect(f.reduce((s, x) => s + x.years, 0)).toBe(75);
    expect(f[0].lord).toBe("Moon");
  });
  it("full chart is deterministic and records settings", () => {
    const input = { utc: new Date("1990-05-10T08:30:00Z"), latitude: 41.7151, longitude: 44.8271, timeAccuracy: "exact" as const };
    const a = westernChart(input), b = westernChart(input);
    expect(a).toEqual(b);
    expect(a.planets).toHaveLength(10);
    expect(a.settings.zodiac).toBe("tropical");
    expect(a.angles).not.toBeNull();
    expect(a.timeSensitive).toEqual([]);
  });
  it("aspects: majors by moiety, minor layer with 2° orb, every aspect within its allowed orb", () => {
    const c = westernChart({ utc: new Date("1990-05-10T08:30:00Z"), latitude: 41.7151, longitude: 44.8271, timeAccuracy: "exact" });
    expect(c.aspects.some((a) => a.layer === "traditional")).toBe(true);
    for (const a of c.aspects) {
      expect(a.orb).toBeLessThanOrEqual(a.allowedOrb);
      if (a.layer === "minor") expect(a.allowedOrb).toBe(2);
    }
    // the same pair may not carry two different major aspects
    const majors = c.aspects.filter((a) => a.layer !== "minor");
    expect(new Set(majors.map((a) => `${a.a}-${a.b}`)).size).toBe(majors.length);
  });
  it("unknown birth time suppresses houses/angles and lists affected factors", () => {
    const c = westernChart({ utc: new Date("1990-05-10T12:00:00Z"), latitude: 41.7, longitude: 44.8, timeAccuracy: "unknown" });
    expect(c.angles).toBeNull();
    expect(c.lots).toBeNull();
    expect(c.planets.every((p) => p.wholeSignHouse === null)).toBe(true);
    expect(c.timeSensitive).toContain("ascendant");
  });
});

describe("planetary hour and syzygy", () => {
  it("first hour after sunrise is ruled by the day ruler (Saturday → Saturn)", async () => {
    const { planetaryHour } = await import("./western");
    const { sunEvents } = await import("./ephemeris");
    // Saturday 2026-11-28, Tbilisi: just after sunrise
    const ev = sunEvents(new Date("2026-11-28T06:00:00Z"), 41.7151, 44.8271)!;
    const t = new Date(ev.lastRise.getTime() + 5 * 60_000);
    const h = planetaryHour(t, 41.7151, 44.8271)!;
    expect(h.dayRuler).toBe("Saturn");
    expect(h.lord).toBe("Saturn");
    expect(h.hourNumber).toBe(1);
    // the second hour belongs to Jupiter (Chaldean order)
    expect(planetaryHour(new Date(ev.lastRise.getTime() + (h.hourMinutes + 5) * 60_000), 41.7151, 44.8271)!.lord).toBe("Jupiter");
  });
  it("full-moon syzygy uses the luminary that was above the horizon", () => {
    const c = westernChart({ utc: new Date("1990-05-10T08:30:00Z"), latitude: 41.7151, longitude: 44.8271, timeAccuracy: "exact" });
    expect(["Sun", "Moon"]).toContain(c.prenatalSyzygy.luminary);
    if (c.prenatalSyzygy.kind === "new") expect(c.prenatalSyzygy.luminary).toBe("Sun");
  });
});

describe("vedic", () => {
  it("Lahiri ayanamsa ≈ 23°51′ at J2000 and ≈ 24°12′ in 2024", () => {
    expect(lahiriAyanamsa(new Date("2000-01-01T12:00:00Z"))).toBeCloseTo(23.857, 2);
    expect(lahiriAyanamsa(new Date("2024-01-01T00:00:00Z"))).toBeCloseTo(24.19, 1);
  });
  it("nakshatra boundaries and lords", () => {
    expect(nakshatra(0)).toMatchObject({ name: "Ashwini", pada: 1, lord: "Ketu" });
    expect(nakshatra(13.34)).toMatchObject({ name: "Bharani", lord: "Venus" });
    expect(nakshatra(359.9)).toMatchObject({ name: "Revati", pada: 4, lord: "Mercury" });
  });
  it("navamsa: 0° Aries → Aries, 3°20′ Aries → Taurus, 0° Taurus → Capricorn, 0° Gemini → Libra", () => {
    expect(navamsaSign(0)).toBe(0);
    expect(navamsaSign(3.34)).toBe(1);
    expect(navamsaSign(30)).toBe(9);
    expect(navamsaSign(60)).toBe(6);
  });
  it("dignity splits: Mercury in Virgo", () => {
    expect(vedicDignity("Mercury", 150 + 10)).toBe("exalted");
    expect(vedicDignity("Mercury", 150 + 17)).toBe("moolatrikona");
    expect(vedicDignity("Mercury", 150 + 25)).toBe("own");
    expect(vedicDignity("Saturn", 6)).toBe("debilitated");
  });
  it("vimshottari: first lord = Moon's nakshatra lord, cycle = 120 years, antardashas sum to mahadasha", () => {
    const birth = new Date("2000-01-01T00:00:00Z");
    const d = vimshottari(birth, 150); // Uttara Phalguni (146°40′–160°) → Sun
    expect(d[0].lord).toBe("Sun");
    expect(vimshottari(birth, 100)[0].lord).toBe("Saturn"); // Pushya (93°20′–106°40′)
    expect(d.reduce((s, x) => s + x.years, 0)).toBe(120);
    const md = d[1];
    expect(md.antardashas[0].lord).toBe(md.lord);
    expect(new Date(md.antardashas[8].end).getTime()).toBeCloseTo(new Date(md.end).getTime(), -3);
    expect(new Date(d[0].start).getTime()).toBeLessThan(birth.getTime());
  });
  it("vedic chart is independent of tropical chart and consistent with it", () => {
    const input = { utc: new Date("1990-05-10T08:30:00Z"), latitude: 41.7151, longitude: 44.8271, timeAccuracy: "exact" as const };
    const v = vedicChart(input);
    const w = westernChart(input);
    const ay = v.settings.ayanamsaValue;
    for (const g of v.grahas.filter((x) => x.name !== "Rahu" && x.name !== "Ketu")) {
      const t = w.planets.find((p) => p.name === g.name)!;
      expect(separation(g.sidLon + ay, t.lon)).toBeLessThan(0.001);
    }
    expect(v.grahas).toHaveLength(9);
    expect(v.lagna).not.toBeNull();
  });
});
