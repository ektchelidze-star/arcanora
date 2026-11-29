/**
 * Traditional astrological tables used by the Western engine.
 *
 * Methodology: public-kb/knowledge/astrology-synthesis.md §II–III, §V
 * Sources:   public-kb/knowledge/astro-sources-western.md
 *  - Domiciles, exaltations, detriments, falls: Ptolemy / Ibn Ezra, Beginning of Wisdom ch. 1–2.
 *  - Triplicity rulers: Dorotheus (day, night, participating) — synthesis §III.
 *  - Terms: "Egyptian" table (Ptolemy, Tetrabiblos I.20; reproduced by Ibn Ezra) — synthesis §III.
 *  - Faces/decans: Chaldean order — synthesis §III.
 *  - Moieties (half-orbs): Bonatti, per astro-sources-western.md line 130.
 *  - Combustion / under-beams limits: synthesis §V.3.
 */

export const SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
] as const;
export type Sign = (typeof SIGNS)[number];

export const TRADITIONAL_PLANETS = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"] as const;
export type TraditionalPlanet = (typeof TRADITIONAL_PLANETS)[number];

/** Uranus/Neptune/Pluto are a secondary modern layer (synthesis §VIII). */
export const MODERN_PLANETS = ["Uranus", "Neptune", "Pluto"] as const;
export type ModernPlanet = (typeof MODERN_PLANETS)[number];

export type Planet = TraditionalPlanet | ModernPlanet;
export type Element = "fire" | "earth" | "air" | "water";
export type Modality = "cardinal" | "fixed" | "mutable";

export const SIGN_ELEMENT: Element[] = ["fire", "earth", "air", "water", "fire", "earth", "air", "water", "fire", "earth", "air", "water"];
export const SIGN_MODALITY: Modality[] = ["cardinal", "fixed", "mutable", "cardinal", "fixed", "mutable", "cardinal", "fixed", "mutable", "cardinal", "fixed", "mutable"];
/** Masculine (diurnal) signs are the fire and air signs. */
export const SIGN_IS_MASCULINE = (signIndex: number) => signIndex % 2 === 0;

export const DOMICILE_RULER: TraditionalPlanet[] = [
  "Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury",
  "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter",
];

/** Exaltation sign index and exact degree. */
export const EXALTATION: Record<TraditionalPlanet, { sign: number; degree: number }> = {
  Sun: { sign: 0, degree: 19 },
  Moon: { sign: 1, degree: 3 },
  Mercury: { sign: 5, degree: 15 },
  Venus: { sign: 11, degree: 27 },
  Mars: { sign: 9, degree: 28 },
  Jupiter: { sign: 3, degree: 15 },
  Saturn: { sign: 6, degree: 21 },
};

/** Dorothean triplicity rulers: [day, night, participating]. */
export const TRIPLICITY: Record<Element, [TraditionalPlanet, TraditionalPlanet, TraditionalPlanet]> = {
  fire: ["Sun", "Jupiter", "Saturn"],
  earth: ["Venus", "Moon", "Mars"],
  air: ["Saturn", "Mercury", "Jupiter"],
  water: ["Venus", "Mars", "Moon"],
};

/** Egyptian terms: per sign, list of [ruler, end degree (exclusive)]. */
export const EGYPTIAN_TERMS: [TraditionalPlanet, number][][] = [
  [["Jupiter", 6], ["Venus", 12], ["Mercury", 20], ["Mars", 25], ["Saturn", 30]], // Aries
  [["Venus", 8], ["Mercury", 14], ["Jupiter", 22], ["Saturn", 27], ["Mars", 30]], // Taurus
  [["Mercury", 6], ["Jupiter", 12], ["Venus", 17], ["Mars", 24], ["Saturn", 30]], // Gemini
  [["Mars", 7], ["Venus", 13], ["Mercury", 19], ["Jupiter", 26], ["Saturn", 30]], // Cancer
  [["Jupiter", 6], ["Venus", 11], ["Saturn", 18], ["Mercury", 24], ["Mars", 30]], // Leo
  [["Mercury", 7], ["Venus", 17], ["Jupiter", 21], ["Mars", 28], ["Saturn", 30]], // Virgo
  [["Saturn", 6], ["Mercury", 14], ["Jupiter", 21], ["Venus", 28], ["Mars", 30]], // Libra
  [["Mars", 7], ["Venus", 11], ["Mercury", 19], ["Jupiter", 24], ["Saturn", 30]], // Scorpio
  [["Jupiter", 12], ["Venus", 17], ["Mercury", 21], ["Saturn", 26], ["Mars", 30]], // Sagittarius
  [["Mercury", 7], ["Jupiter", 14], ["Venus", 22], ["Saturn", 26], ["Mars", 30]], // Capricorn
  [["Mercury", 7], ["Venus", 13], ["Jupiter", 20], ["Mars", 25], ["Saturn", 30]], // Aquarius
  [["Venus", 12], ["Jupiter", 16], ["Mercury", 19], ["Mars", 28], ["Saturn", 30]], // Pisces
];

/** Chaldean order of faces, starting with Mars at 0° Aries, cycling every 10°. */
export const CHALDEAN_ORDER: TraditionalPlanet[] = ["Mars", "Sun", "Venus", "Mercury", "Moon", "Saturn", "Jupiter"];

/** Almuten points (synthesis §III): domicile 5, exaltation 4, triplicity 3, term 2, face 1. */
export const DIGNITY_POINTS = { domicile: 5, exaltation: 4, triplicity: 3, term: 2, face: 1 } as const;

/** Moiety (half-orb) per planet, Bonatti. Aspect orb = sum of the two moieties. */
export const MOIETY: Record<TraditionalPlanet, number> = {
  Sun: 15 / 2, Moon: 12 / 2, Mercury: 7 / 2, Venus: 7 / 2, Mars: 8 / 2, Jupiter: 9 / 2, Saturn: 9 / 2,
};
/** Modern planets are a secondary layer; only exact contacts are named (synthesis §VIII). */
export const MODERN_CONTACT_ORB = 2;

export const SECT: Record<TraditionalPlanet, "diurnal" | "nocturnal" | "variable"> = {
  Sun: "diurnal", Jupiter: "diurnal", Saturn: "diurnal",
  Moon: "nocturnal", Venus: "nocturnal", Mars: "nocturnal",
  Mercury: "variable",
};

/** Combustion and under-the-beams distances in degrees (synthesis §V.3). */
export const COMBUSTION: Record<Exclude<TraditionalPlanet, "Sun">, { combust: number; underBeams: number }> = {
  Moon: { combust: 6, underBeams: 12 }, // Moon under beams 12° per Ibn Ezra's 11 afflictions
  Mercury: { combust: 7, underBeams: 12 },
  Venus: { combust: 7, underBeams: 12 },
  Mars: { combust: 10, underBeams: 15 },
  Jupiter: { combust: 6, underBeams: 15 },
  Saturn: { combust: 6, underBeams: 15 },
};
export const CAZIMI_ARCMIN = 16;

/** Ptolemaic aspects (whole-sign based, measured by longitude). */
export const MAJOR_ASPECTS = [
  { name: "conjunction", angle: 0 },
  { name: "sextile", angle: 60 },
  { name: "square", angle: 90 },
  { name: "trine", angle: 120 },
  { name: "opposition", angle: 180 },
] as const;
/**
 * Minor aspects (Kepler, 17th c.; modern practice). NOT part of the traditional method in the knowledge base:
 * kept as a separate "minor" layer with a fixed 2° orb, never used for traditional verdicts (owner spec 2026-11-28).
 */
export const MINOR_ASPECTS = [
  { name: "semisextile", angle: 30 },
  { name: "semisquare", angle: 45 },
  { name: "quintile", angle: 72 },
  { name: "sesquiquadrate", angle: 135 },
  { name: "biquintile", angle: 144 },
  { name: "quincunx", angle: 150 },
] as const;
export const MINOR_ORB = 2;
export type AspectName = (typeof MAJOR_ASPECTS)[number]["name"] | (typeof MINOR_ASPECTS)[number]["name"];

/** House strength weights used in the almuten-of-the-figure calculation (synthesis §III). */
export const HOUSE_POINTS: Record<number, number> = {
  1: 12, 10: 11, 7: 10, 4: 9, 11: 8, 5: 7, 2: 6, 8: 5, 9: 4, 3: 3, 12: 2, 6: 1,
};
