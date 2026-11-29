import { describe, expect, it } from "vitest";
import { chartPatterns, fixedStarContacts, FIXED_STARS, starLongitude } from "./features";

const J2000 = new Date("2000-01-01T12:00:00Z");
const star = (id: string) => FIXED_STARS.find((s) => s.id === id)!;

describe("fixed-star longitudes (J2000 tropical, standard tables)", () => {
  it.each([
    ["regulus", 149.83], ["spica", 203.84], ["aldebaran", 69.79], ["antares", 249.76], ["fomalhaut", 333.87], ["arcturus", 204.23], ["vega", 285.32],
  ])("%s ≈ %f°", (id, lon) => expect(Math.abs(starLongitude(star(id), J2000) - lon)).toBeLessThan(0.1));
  it("precesses about 1° in 72 years", () => {
    const d = starLongitude(star("regulus"), new Date("2072-01-01T12:00:00Z")) - starLongitude(star("regulus"), J2000);
    expect(d).toBeGreaterThan(0.95); expect(d).toBeLessThan(1.05);
  });
  it("finds a conjunction within 1° and ignores one outside", () => {
    const c = fixedStarContacts([{ name: "Sun", lon: 150.3 }, { name: "Moon", lon: 152 }], J2000);
    expect(c.map((x) => `${x.star}-${x.point}`)).toEqual(["regulus-Sun"]);
    expect(c[0].nature).toEqual(["Mars", "Jupiter"]);
  });
});

describe("chart patterns", () => {
  const P = (...xs: [string, string][]) => xs.map(([name, sign]) => ({ name, sign }));
  it("grand trine, kite", () => {
    const asp = [
      { a: "Sun", b: "Moon", type: "trine" }, { a: "Moon", b: "Mars", type: "trine" }, { a: "Sun", b: "Mars", type: "trine" },
      { a: "Venus", b: "Sun", type: "opposition" }, { a: "Venus", b: "Moon", type: "sextile" }, { a: "Venus", b: "Mars", type: "sextile" },
    ] as never;
    const p = chartPatterns(asp, P(["Sun", "Aries"], ["Moon", "Leo"], ["Mars", "Sagittarius"], ["Venus", "Libra"]));
    expect(p.map((x) => x.kind).sort()).toEqual(["grand-trine", "kite"]);
  });
  it("T-square, grand cross, yod, stellium", () => {
    const asp = [
      { a: "Sun", b: "Moon", type: "opposition" }, { a: "Sun", b: "Mars", type: "square" }, { a: "Moon", b: "Mars", type: "square" },
      { a: "Mars", b: "Saturn", type: "opposition" }, { a: "Sun", b: "Saturn", type: "square" }, { a: "Moon", b: "Saturn", type: "square" },
    ] as never;
    const p = chartPatterns(asp, P(["Sun", "Aries"], ["Moon", "Libra"], ["Mars", "Cancer"], ["Saturn", "Capricorn"]));
    expect(p.filter((x) => x.kind === "grand-cross")).toHaveLength(1);
    expect(p.filter((x) => x.kind === "t-square")).toHaveLength(4);
    const y = chartPatterns([{ a: "Sun", b: "Venus", type: "sextile" }, { a: "Sun", b: "Pluto", type: "quincunx" }, { a: "Venus", b: "Pluto", type: "quincunx" }] as never,
      P(["Sun", "Aries"], ["Venus", "Gemini"], ["Pluto", "Scorpio"], ["Mars", "Aries"], ["Moon", "Aries"]));
    expect(y.map((x) => x.kind).sort()).toEqual(["stellium", "yod"]);
  });
});
