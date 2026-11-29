/**
 * Jyotisha (sidereal) engine — computed independently from the Western chart (charter §4.3–4.4).
 * Methodology: public-kb/knowledge/astrology-synthesis.md §III (sidereal check), §V.5, §VI.3
 * Sources:     public-kb/knowledge/astro-sources-jyotish.md (BPHS vol. II, Saravali, Brihat Jataka)
 *
 * Conventions (recorded in chart settings):
 *  - Ayanamsa: Lahiri (Chitrapaksha). Value at J2000 = 23°51′25.53″, advanced by the IAU 2006
 *    general precession in longitude. Agrees with the KB note "end of 20th c. ≈ 23°50′, +≈50″/yr".
 *  - Houses: whole sign from Lagna (and from the Moon, Sudarshana rule §IV).
 *  - Nodes: mean.
 *  - Dasha year: 365.25 days.
 */
import { MakeTime } from "astronomy-engine";
import { ascendant, bodyPosition, meanNode, norm360, obliquity, ramc } from "./ephemeris";
import { SIGNS, TRADITIONAL_PLANETS, type TraditionalPlanet } from "./tables";

export type Graha = TraditionalPlanet | "Rahu" | "Ketu";

const AYANAMSA_J2000 = 23 + 51 / 60 + 25.532 / 3600;

export function lahiriAyanamsa(when: Date): number {
  const T = MakeTime(when).tt / 36525;
  const precessionArcsec = 5028.796195 * T + 1.1054348 * T * T;
  return AYANAMSA_J2000 + precessionArcsec / 3600;
}

export const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha",
  "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
  "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada",
  "Uttara Bhadrapada", "Revati",
] as const;

/** Vimshottari lords and years (BPHS ch. 46/48; astro-sources-jyotish.md §1). */
export const DASHA_SEQUENCE: [Graha, number][] = [
  ["Ketu", 7], ["Venus", 20], ["Sun", 6], ["Moon", 10], ["Mars", 7],
  ["Rahu", 18], ["Jupiter", 16], ["Saturn", 19], ["Mercury", 17],
];
const DASHA_TOTAL = 120;
const NAK_SPAN = 360 / 27;
const DASHA_YEAR_MS = 365.25 * 86400_000;

const OWN_SIGNS: Record<TraditionalPlanet, number[]> = {
  Sun: [4], Moon: [3], Mars: [0, 7], Mercury: [2, 5], Jupiter: [8, 11], Venus: [1, 6], Saturn: [9, 10],
};
/** Exaltation sign + deep exaltation degree (BPHS ch. 3). */
const EXALT: Record<TraditionalPlanet, [number, number]> = {
  Sun: [0, 10], Moon: [1, 3], Mars: [9, 28], Mercury: [5, 15], Jupiter: [3, 5], Venus: [11, 27], Saturn: [6, 20],
};
/** Moolatrikona: sign and degree range (BPHS ch. 3). */
const MOOLATRIKONA: Record<TraditionalPlanet, [number, number, number]> = {
  Sun: [4, 0, 20], Moon: [1, 3, 30], Mars: [0, 0, 12], Mercury: [5, 15, 20],
  Jupiter: [8, 0, 10], Venus: [6, 0, 15], Saturn: [10, 0, 20],
};
const SIGN_LORD: TraditionalPlanet[] = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];

/** Naisargika (natural) friendship, BPHS ch. 3. */
const NATURAL_FRIENDS: Record<TraditionalPlanet, { friends: TraditionalPlanet[]; enemies: TraditionalPlanet[] }> = {
  Sun: { friends: ["Moon", "Mars", "Jupiter"], enemies: ["Venus", "Saturn"] },
  Moon: { friends: ["Sun", "Mercury"], enemies: [] },
  Mars: { friends: ["Sun", "Moon", "Jupiter"], enemies: ["Mercury"] },
  Mercury: { friends: ["Sun", "Venus"], enemies: ["Moon"] },
  Jupiter: { friends: ["Sun", "Moon", "Mars"], enemies: ["Mercury", "Venus"] },
  Venus: { friends: ["Mercury", "Saturn"], enemies: ["Sun", "Moon"] },
  Saturn: { friends: ["Mercury", "Venus"], enemies: ["Sun", "Moon", "Mars"] },
};

export type VedicDignity = "exalted" | "moolatrikona" | "own" | "friend" | "neutral" | "enemy" | "debilitated";

export function vedicDignity(p: TraditionalPlanet, sidLon: number): VedicDignity {
  const s = Math.floor(sidLon / 30), d = sidLon % 30;
  // Moon: Taurus 0–3 exalted, then moolatrikona. Mercury: Virgo 0–15 exalted, 15–20 MT, 20–30 own.
  const splitExalt = (p === "Moon" && d >= 3) || (p === "Mercury" && d >= 15);
  if (EXALT[p][0] === s && !splitExalt) return "exalted";
  if ((EXALT[p][0] + 6) % 12 === s) return "debilitated";
  const [ms, a, b] = MOOLATRIKONA[p];
  if (ms === s && d >= a && d < b) return "moolatrikona";
  if (OWN_SIGNS[p].includes(s)) return "own";
  const lord = SIGN_LORD[s];
  if (NATURAL_FRIENDS[p].friends.includes(lord)) return "friend";
  if (NATURAL_FRIENDS[p].enemies.includes(lord)) return "enemy";
  return "neutral";
}

export function nakshatra(sidLon: number) {
  const idx = Math.floor(sidLon / NAK_SPAN);
  const within = sidLon - idx * NAK_SPAN;
  return {
    index: idx + 1,
    name: NAKSHATRAS[idx],
    pada: Math.floor(within / (NAK_SPAN / 4)) + 1,
    lord: DASHA_SEQUENCE[idx % 9][0],
    fractionTraversed: within / NAK_SPAN,
  };
}

/** D9: continuous count of 3°20′ segments from 0° Aries (equivalent to the movable/fixed/dual rule). */
export const navamsaSign = (sidLon: number) => Math.floor((sidLon * 9) / 30) % 12;

export interface DashaPeriod { lord: Graha; start: string; end: string; years: number }
export interface MahaDasha extends DashaPeriod { antardashas: DashaPeriod[] }

/** Vimshottari dasha from the Moon's sidereal longitude (BPHS 46–48; synthesis §VI.3). */
export function vimshottari(birthUtc: Date, moonSidLon: number, count = 9): MahaDasha[] {
  const nak = nakshatra(moonSidLon);
  const startIdx = (nak.index - 1) % 9;
  const firstYears = DASHA_SEQUENCE[startIdx][1];
  // The dasha began before birth by the traversed fraction.
  let t = birthUtc.getTime() - nak.fractionTraversed * firstYears * DASHA_YEAR_MS;
  const out: MahaDasha[] = [];
  for (let k = 0; k < count; k++) {
    const [lord, years] = DASHA_SEQUENCE[(startIdx + k) % 9];
    const mdStart = t, mdLen = years * DASHA_YEAR_MS;
    const antardashas: DashaPeriod[] = [];
    let a = mdStart;
    for (let j = 0; j < 9; j++) {
      const [al, ay] = DASHA_SEQUENCE[(startIdx + k + j) % 9];
      const len = (mdLen * ay) / DASHA_TOTAL;
      antardashas.push({ lord: al, start: new Date(a).toISOString(), end: new Date(a + len).toISOString(), years: round((years * ay) / DASHA_TOTAL) });
      a += len;
    }
    out.push({ lord, years, start: new Date(mdStart).toISOString(), end: new Date(mdStart + mdLen).toISOString(), antardashas });
    t = mdStart + mdLen;
  }
  return out;
}

const round = (x: number, n = 4) => Math.round(x * 10 ** n) / 10 ** n;

/** Graha drishti: all planets aspect the 7th; Mars 4/8, Jupiter 5/9, Saturn 3/10 additionally (synthesis §V.5). */
export function grahaDrishti(graha: Graha, fromSign: number): number[] {
  const extra: Partial<Record<Graha, number[]>> = { Mars: [4, 8], Jupiter: [5, 9], Saturn: [3, 10] };
  return [7, ...(extra[graha] ?? [])].map((h) => (fromSign + h - 1) % 12);
}

export interface GrahaReport {
  name: Graha;
  sidLon: number;
  sign: string;
  degree: number;
  retrograde: boolean;
  nakshatra: ReturnType<typeof nakshatra>;
  navamsa: string;
  vargottama: boolean;
  houseFromLagna: number | null;
  houseFromMoon: number;
  dignity: VedicDignity | null;
  navamsaDignity: VedicDignity | null;
  aspectsSigns: string[];
}

export interface VedicChart {
  settings: { zodiac: "sidereal"; ayanamsa: "Lahiri"; ayanamsaValue: number; houses: "whole-sign"; node: "mean"; dashaYear: "365.25 days"; engine: "astronomy-engine 2.1.19" };
  lagna: { sidLon: number; sign: string; nakshatra: ReturnType<typeof nakshatra>; navamsa: string } | null;
  grahas: GrahaReport[];
  moonYogas: { sunapha: boolean; anapha: boolean; durudhara: boolean; kemadruma: boolean; basis: string };
  pakshaBala: { paksha: "shukla" | "krishna"; tithiAngle: number };
  vimshottari: MahaDasha[];
  timeSensitive: string[];
}

export function vedicChart(input: { utc: Date; latitude: number; longitude: number; timeAccuracy: "exact" | "approximate" | "unknown" }): VedicChart {
  const { utc } = input;
  const timeKnown = input.timeAccuracy !== "unknown";
  const ay = lahiriAyanamsa(utc);
  const sid = (tropical: number) => norm360(tropical - ay);

  const lagnaLon = timeKnown ? sid(ascendant(ramc(utc, input.longitude), obliquity(utc), input.latitude)) : null;
  const lagnaSign = lagnaLon !== null ? Math.floor(lagnaLon / 30) : null;

  const positions: { name: Graha; lon: number; retro: boolean }[] = TRADITIONAL_PLANETS.map((p) => {
    const b = bodyPosition(p, utc);
    return { name: p, lon: sid(b.lon), retro: b.retrograde };
  });
  const rahu = sid(meanNode(utc));
  positions.push({ name: "Rahu", lon: rahu, retro: true }, { name: "Ketu", lon: norm360(rahu + 180), retro: true });

  const moon = positions.find((p) => p.name === "Moon")!;
  const sun = positions.find((p) => p.name === "Sun")!;
  const moonSign = Math.floor(moon.lon / 30);

  const grahas: GrahaReport[] = positions.map(({ name, lon, retro }) => {
    const s = Math.floor(lon / 30);
    const nav = navamsaSign(lon);
    const isTrad = (TRADITIONAL_PLANETS as readonly string[]).includes(name);
    return {
      name, sidLon: round(lon), sign: SIGNS[s], degree: round(lon % 30), retrograde: retro,
      nakshatra: nakshatra(lon), navamsa: SIGNS[nav], vargottama: nav === s,
      houseFromLagna: lagnaSign !== null ? ((s - lagnaSign + 12) % 12) + 1 : null,
      houseFromMoon: ((s - moonSign + 12) % 12) + 1,
      dignity: isTrad ? vedicDignity(name as TraditionalPlanet, lon) : null,
      // D9 dignity evaluated on the navamsa sign (degree-specific rules do not apply in vargas).
      navamsaDignity: isTrad ? vedicDignity(name as TraditionalPlanet, nav * 30 + 15) : null,
      aspectsSigns: grahaDrishti(name, s).map((x) => SIGNS[x]),
    };
  });

  // Moon yogas (Brihat Jataka 13 / BPHS): planets other than Sun, Rahu, Ketu in 2nd / 12th from Moon.
  const yogaPlanets = grahas.filter((g) => !["Sun", "Moon", "Rahu", "Ketu"].includes(g.name));
  const in2 = yogaPlanets.some((g) => g.houseFromMoon === 2);
  const in12 = yogaPlanets.some((g) => g.houseFromMoon === 12);
  const tithiAngle = norm360(moon.lon - sun.lon);

  return {
    settings: { zodiac: "sidereal", ayanamsa: "Lahiri", ayanamsaValue: round(ay, 6), houses: "whole-sign", node: "mean", dashaYear: "365.25 days", engine: "astronomy-engine 2.1.19" },
    lagna: lagnaLon !== null ? { sidLon: round(lagnaLon), sign: SIGNS[lagnaSign!], nakshatra: nakshatra(lagnaLon), navamsa: SIGNS[navamsaSign(lagnaLon)] } : null,
    grahas,
    moonYogas: {
      sunapha: in2 && !in12, anapha: in12 && !in2, durudhara: in2 && in12, kemadruma: !in2 && !in12,
      basis: "planets other than Sun/Rahu/Ketu in 2nd or 12th sign from the Moon; cancellations (kemadruma bhanga) not yet evaluated",
    },
    pakshaBala: { paksha: tithiAngle < 180 ? "shukla" : "krishna", tithiAngle: round(tithiAngle) },
    vimshottari: vimshottari(utc, moon.lon),
    timeSensitive: input.timeAccuracy === "exact" ? [] : ["lagna", "bhavas from lagna", "navamsa of the lagna", "Moon nakshatra near boundaries → dasha start dates"],
  };
}
