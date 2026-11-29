/**
 * Western traditional chart engine.
 * Methodology: public-kb/knowledge/astrology-synthesis.md §II–VI, §VIII.
 * Every rule implemented here cites the synthesis section it comes from.
 */
import {
  CAZIMI_ARCMIN, CHALDEAN_ORDER, COMBUSTION, DIGNITY_POINTS, DOMICILE_RULER, EGYPTIAN_TERMS,
  EXALTATION, HOUSE_POINTS, MAJOR_ASPECTS, MINOR_ASPECTS, MINOR_ORB, MODERN_CONTACT_ORB, MODERN_PLANETS, MOIETY, SECT, SIGNS,
  SIGN_ELEMENT, SIGN_IS_MASCULINE, SIGN_MODALITY, TRADITIONAL_PLANETS, TRIPLICITY,
  type AspectName, type Planet, type TraditionalPlanet,
} from "./tables";
import {
  ascendant, bodyPosition, meanNode, midheaven, norm360, obliquity, placidusCusps,
  prenatalSyzygy, ramc, separation, bodyEcliptic, sunEvents,
} from "./ephemeris";

export const signOf = (lon: number) => Math.floor(norm360(lon) / 30);
export const degInSign = (lon: number) => norm360(lon) % 30;

export function formatLon(lon: number): string {
  const s = signOf(lon);
  const d = degInSign(lon);
  const whole = Math.floor(d);
  const min = Math.floor((d - whole) * 60);
  return `${whole}°${String(min).padStart(2, "0")}′ ${SIGNS[s]}`;
}

export interface BirthInput {
  /** UTC instant of birth. */
  utc: Date;
  latitude: number;
  /** East-positive. */
  longitude: number;
  /** "exact" (±5 min), "approximate" (±1h), "unknown". charter §4.1 */
  timeAccuracy: "exact" | "approximate" | "unknown";
}

export interface EssentialDignity {
  domicile: boolean;
  exaltation: boolean;
  triplicity: boolean;
  term: boolean;
  face: boolean;
  detriment: boolean;
  fall: boolean;
  peregrine: boolean;
  score: number;
  termRuler: TraditionalPlanet;
  faceRuler: TraditionalPlanet;
}

/** Synthesis §III. `isDay` selects the triplicity ruler in charge. */
export function essentialDignity(planet: TraditionalPlanet, lon: number, isDay: boolean): EssentialDignity {
  const s = signOf(lon), d = degInSign(lon);
  const domicile = DOMICILE_RULER[s] === planet;
  const detriment = DOMICILE_RULER[(s + 6) % 12] === planet;
  const exaltation = EXALTATION[planet].sign === s;
  const fall = (EXALTATION[planet].sign + 6) % 12 === s;
  const [dayR, nightR, partR] = TRIPLICITY[SIGN_ELEMENT[s]];
  // Ruling triplicity lord (sect) counts as dignity; participating lord also has a share.
  const triplicity = (isDay ? dayR : nightR) === planet || partR === planet;
  const termRuler = EGYPTIAN_TERMS[s].find(([, end]) => d < end)![0];
  const faceRuler = CHALDEAN_ORDER[(s * 3 + Math.floor(d / 10)) % 7];
  const term = termRuler === planet;
  const face = faceRuler === planet;
  let score = 0;
  if (domicile) score += DIGNITY_POINTS.domicile;
  if (exaltation) score += DIGNITY_POINTS.exaltation;
  if (triplicity) score += DIGNITY_POINTS.triplicity;
  if (term) score += DIGNITY_POINTS.term;
  if (face) score += DIGNITY_POINTS.face;
  if (detriment) score -= DIGNITY_POINTS.domicile;
  if (fall) score -= DIGNITY_POINTS.exaltation;
  const peregrine = !domicile && !exaltation && !triplicity && !term && !face;
  return { domicile, exaltation, triplicity, term, face, detriment, fall, peregrine, score, termRuler, faceRuler };
}

/** Points each traditional planet receives at a degree (for almuten calculations). */
export function dignityPointsAt(lon: number, isDay: boolean): Record<TraditionalPlanet, number> {
  const out = Object.fromEntries(TRADITIONAL_PLANETS.map((p) => [p, 0])) as Record<TraditionalPlanet, number>;
  const s = signOf(lon), d = degInSign(lon);
  out[DOMICILE_RULER[s]] += DIGNITY_POINTS.domicile;
  for (const p of TRADITIONAL_PLANETS) if (EXALTATION[p].sign === s) out[p] += DIGNITY_POINTS.exaltation;
  const [dayR, nightR] = TRIPLICITY[SIGN_ELEMENT[s]];
  out[isDay ? dayR : nightR] += DIGNITY_POINTS.triplicity;
  out[EGYPTIAN_TERMS[s].find(([, end]) => d < end)![0]] += DIGNITY_POINTS.term;
  out[CHALDEAN_ORDER[(s * 3 + Math.floor(d / 10)) % 7]] += DIGNITY_POINTS.face;
  return out;
}

export type SolarPhase = "cazimi" | "combust" | "under-beams" | "free";

export function solarPhase(planet: TraditionalPlanet, lon: number, sunLon: number): SolarPhase {
  if (planet === "Sun") return "free";
  const sep = separation(lon, sunLon);
  if (sep * 60 < CAZIMI_ARCMIN) return "cazimi";
  const lim = COMBUSTION[planet];
  if (sep < lim.combust) return "combust";
  if (sep < lim.underBeams) return "under-beams";
  return "free";
}

export interface Aspect {
  a: Planet;
  b: Planet;
  type: AspectName;
  orb: number;
  allowedOrb: number;
  applying: boolean;
  /** Same-sign-pair (whole-sign) aspect, as required by the traditional definition. */
  bySign: boolean;
  /** traditional = Ptolemaic aspect between the 7 planets (moieties); modern = involves Uranus/Neptune/Pluto;
   *  minor = Kepler's minor aspects (2° orb), a separate modern layer. */
  layer: "traditional" | "modern" | "minor";
}

const SIGN_DISTANCE_FOR: Record<AspectName, number[]> = {
  conjunction: [0], sextile: [2, 10], square: [3, 9], trine: [4, 8], opposition: [6],
  semisextile: [1, 11], semisquare: [1, 2, 10, 11], quintile: [2, 3, 9, 10], sesquiquadrate: [4, 5, 7, 8], biquintile: [4, 5, 7, 8], quincunx: [5, 7],
};

/**
 * Aspects by moiety (synthesis §VIII: orbs). Applying/separating by relative speed (§I.5).
 * Modern planets only form "contacts" within a tight orb (§VIII).
 */
export function computeAspects(
  pts: { name: Planet; lon: number; speed: number }[],
): Aspect[] {
  const out: Aspect[] = [];
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const A = pts[i], B = pts[j];
      const modern = (MODERN_PLANETS as readonly string[]).includes(A.name) || (MODERN_PLANETS as readonly string[]).includes(B.name);
      const allowed = modern
        ? MODERN_CONTACT_ORB
        : MOIETY[A.name as TraditionalPlanet] + MOIETY[B.name as TraditionalPlanet];
      const sep = separation(A.lon, B.lon);
      for (const asp of MAJOR_ASPECTS) {
        const orb = Math.abs(sep - asp.angle);
        if (orb > allowed) continue;
        // applying if the separation is moving toward the exact angle
        const dt = 1 / 24;
        const sepNext = separation(A.lon + A.speed * dt, B.lon + B.speed * dt);
        const applying = Math.abs(sepNext - asp.angle) < orb;
        const signDist = (signOf(B.lon) - signOf(A.lon) + 12) % 12;
        out.push({
          a: A.name, b: B.name, type: asp.name, orb: round(orb, 2), allowedOrb: round(allowed, 2),
          applying, bySign: SIGN_DISTANCE_FOR[asp.name].includes(signDist), layer: modern ? "modern" : "traditional",
        });
      }
      for (const asp of MINOR_ASPECTS) {
        const orb = Math.abs(sep - asp.angle);
        if (orb > MINOR_ORB) continue;
        const dt = 1 / 24;
        const sepNext = separation(A.lon + A.speed * dt, B.lon + B.speed * dt);
        const signDist = (signOf(B.lon) - signOf(A.lon) + 12) % 12;
        out.push({
          a: A.name, b: B.name, type: asp.name, orb: round(orb, 2), allowedOrb: MINOR_ORB,
          applying: Math.abs(sepNext - asp.angle) < orb, bySign: SIGN_DISTANCE_FOR[asp.name].includes(signDist), layer: "minor",
        });
      }
    }
  }
  return out.sort((x, y) => x.orb - y.orb);
}

const round = (x: number, n = 4) => Math.round(x * 10 ** n) / 10 ** n;

/** Whole-sign house of a longitude (topical houses, synthesis §IV). */
export const wholeSignHouse = (lon: number, ascLon: number) => ((signOf(lon) - signOf(ascLon) + 12) % 12) + 1;

/**
 * Quadrant (Placidus) house for strength, with the 5° rule (synthesis §IV):
 * a planet within 5° before the next cusp counts in the next house.
 */
export function quadrantHouse(lon: number, cusps: number[]): number {
  for (let h = 0; h < 12; h++) {
    const start = cusps[h], end = cusps[(h + 1) % 12];
    const span = norm360(end - start);
    const pos = norm360(lon - start);
    if (pos < span) {
      if (span - pos < 5) return ((h + 1) % 12) + 1;
      return h + 1;
    }
  }
  return 1;
}

export type Angularity = "angular" | "succedent" | "cadent";
export const angularity = (house: number): Angularity =>
  [1, 4, 7, 10].includes(house) ? "angular" : [2, 5, 8, 11].includes(house) ? "succedent" : "cadent";

export interface PlanetReport {
  name: Planet;
  layer: "traditional" | "modern";
  lon: number;
  lat: number;
  formatted: string;
  sign: string;
  degree: number;
  speed: number;
  retrograde: boolean;
  wholeSignHouse: number | null;
  quadrantHouse: number | null;
  angularity: Angularity | null;
  dignity?: EssentialDignity;
  sect?: { planetSect: string; inSect: boolean; halb: boolean; hayz: boolean };
  solarPhase?: SolarPhase;
  orientalToSun?: boolean;
}

export interface WesternChart {
  settings: {
    zodiac: "tropical";
    topicalHouses: "whole-sign";
    strengthHouses: "placidus" | "whole-sign (Placidus undefined at this latitude)";
    node: "mean";
    terms: "Egyptian";
    faces: "Chaldean";
    triplicities: "Dorothean";
    orbs: "moieties (Bonatti)";
    engine: "astronomy-engine 2.1.19";
  };
  input: { utc: string; latitude: number; longitude: number; timeAccuracy: BirthInput["timeAccuracy"] };
  /** Charter §4.1: which results depend on the birth time. */
  timeSensitive: string[];
  isDayChart: boolean | null;
  angles: { ascendant: number; midheaven: number; descendant: number; imumCoeli: number; formatted: Record<string, string> } | null;
  placidusCusps: number[] | null;
  planets: PlanetReport[];
  nodes: { northNode: number; southNode: number; formatted: [string, string] };
  aspects: Aspect[];
  chartRuler: TraditionalPlanet | null;
  dispositors: Record<TraditionalPlanet, { chain: TraditionalPlanet[]; finalDispositor: TraditionalPlanet | null }>;
  distribution: { elements: Record<string, number>; modalities: Record<string, number> };
  lots: { fortune: number; spirit: number; formatted: [string, string] } | null;
  prenatalSyzygy: { date: string; kind: "new" | "full"; lon: number; luminary: "Sun" | "Moon" };
  almutenFiguris: { planet: TraditionalPlanet; scores: Record<TraditionalPlanet, number> } | null;
}

export function westernChart(input: BirthInput): WesternChart {
  const { utc, latitude, longitude } = input;
  const timeKnown = input.timeAccuracy !== "unknown";
  const eps = obliquity(utc);
  const r = ramc(utc, longitude);
  const asc = ascendant(r, eps, latitude);
  const mc = midheaven(r, eps);
  const cusps = placidusCusps(r, eps, latitude);

  const sun = bodyPosition("Sun", utc);
  // Day chart: Sun above horizon. Use whole-sign-independent test: Sun in houses 7–12 by
  // ecliptic arc from the ascendant (above the horizon = between Asc and Dsc going via MC).
  const isDay = timeKnown ? norm360(sun.lon - asc) >= 180 : null;

  const all: Planet[] = [...TRADITIONAL_PLANETS, ...MODERN_PLANETS];
  const planets: PlanetReport[] = all.map((name) => {
    const p = name === "Sun" ? sun : bodyPosition(name, utc);
    const traditional = (TRADITIONAL_PLANETS as readonly string[]).includes(name);
    const wsh = timeKnown ? wholeSignHouse(p.lon, asc) : null;
    const qh = timeKnown ? (cusps ? quadrantHouse(p.lon, cusps) : wsh) : null;
    const rep: PlanetReport = {
      name, layer: traditional ? "traditional" : "modern",
      lon: round(p.lon), lat: round(p.lat), formatted: formatLon(p.lon), sign: SIGNS[signOf(p.lon)],
      degree: round(degInSign(p.lon)), speed: round(p.speed), retrograde: p.retrograde,
      wholeSignHouse: wsh, quadrantHouse: qh, angularity: qh ? angularity(qh) : null,
    };
    if (traditional) {
      const tp = name as TraditionalPlanet;
      rep.dignity = essentialDignity(tp, p.lon, isDay ?? true);
      rep.solarPhase = solarPhase(tp, p.lon, sun.lon);
      if (tp !== "Sun") rep.orientalToSun = norm360(sun.lon - p.lon) < 180; // rises before the Sun
      if (isDay !== null) {
        const aboveHorizon = norm360(p.lon - asc) >= 180;
        const planetSect = tp === "Mercury" ? (rep.orientalToSun ? "diurnal" : "nocturnal") : SECT[tp];
        const inSect = (planetSect === "diurnal") === isDay;
        const halb = inSect && (isDay ? aboveHorizon : !aboveHorizon);
        const genderMatch = (planetSect === "diurnal") === SIGN_IS_MASCULINE(signOf(p.lon));
        rep.sect = { planetSect, inSect, halb, hayz: halb && genderMatch };
      }
    }
    return rep;
  });

  const node = meanNode(utc);
  const tradPts = planets.map((p) => ({ name: p.name, lon: p.lon, speed: p.speed }));
  const aspects = computeAspects(tradPts);

  const byName = Object.fromEntries(planets.map((p) => [p.name, p])) as Record<Planet, PlanetReport>;

  // Dispositor chains through domicile rulers.
  const dispositors = Object.fromEntries(TRADITIONAL_PLANETS.map((p) => {
    const chain: TraditionalPlanet[] = [p];
    let cur = p;
    for (let i = 0; i < 8; i++) {
      const next = DOMICILE_RULER[signOf(byName[cur].lon)];
      if (next === cur) return [p, { chain, finalDispositor: cur }];
      if (chain.includes(next)) { chain.push(next); return [p, { chain, finalDispositor: null }]; }
      chain.push(next); cur = next;
    }
    return [p, { chain, finalDispositor: null }];
  })) as WesternChart["dispositors"];

  const elements: Record<string, number> = { fire: 0, earth: 0, air: 0, water: 0 };
  const modalities: Record<string, number> = { cardinal: 0, fixed: 0, mutable: 0 };
  for (const p of TRADITIONAL_PLANETS) {
    elements[SIGN_ELEMENT[signOf(byName[p].lon)]]++;
    modalities[SIGN_MODALITY[signOf(byName[p].lon)]]++;
  }
  if (timeKnown) { elements[SIGN_ELEMENT[signOf(asc)]]++; modalities[SIGN_MODALITY[signOf(asc)]]++; }

  const syz = prenatalSyzygy(utc);
  const syzSun = bodyEcliptic("Sun", syz.date).lon;
  const syzMoon = bodyEcliptic("Moon", syz.date).lon;
  // New moon: the degree of the conjunction (Sun). Full moon: the degree of the luminary that was
  // above the horizon at the birthplace at the moment of the opposition (traditional rule; decided
  // by the project owner 2026-11-28, see public-kb/CHANGELOG.md).
  const syzAsc = ascendant(ramc(syz.date, longitude), obliquity(syz.date), latitude);
  const sunUpAtSyzygy = norm360(syzSun - syzAsc) >= 180;
  const syzLuminary: "Sun" | "Moon" = syz.kind === "new" || sunUpAtSyzygy ? "Sun" : "Moon";
  const syzLon = syzLuminary === "Sun" ? syzSun : syzMoon;
  const moon = byName.Moon;

  let lots: WesternChart["lots"] = null;
  let almutenFiguris: WesternChart["almutenFiguris"] = null;
  if (timeKnown && isDay !== null) {
    // Lot of Fortune reversed at night (synthesis §VIII, primary rule).
    const fortune = norm360(isDay ? asc + moon.lon - sun.lon : asc + sun.lon - moon.lon);
    const spirit = norm360(isDay ? asc + sun.lon - moon.lon : asc + moon.lon - sun.lon);
    lots = { fortune: round(fortune), spirit: round(spirit), formatted: [formatLon(fortune), formatLon(spirit)] };

    // Almuten of the figure over five places (synthesis §III) + house points of each planet.
    const scores = Object.fromEntries(TRADITIONAL_PLANETS.map((p) => [p, 0])) as Record<TraditionalPlanet, number>;
    for (const place of [sun.lon, moon.lon, asc, fortune, syzLon]) {
      const pts = dignityPointsAt(place, isDay);
      for (const p of TRADITIONAL_PLANETS) scores[p] += pts[p];
    }
    for (const p of TRADITIONAL_PLANETS) {
      const h = byName[p].quadrantHouse;
      if (h) scores[p] += HOUSE_POINTS[h];
    }
    const top = (Object.entries(scores) as [TraditionalPlanet, number][]).sort((a, b) => b[1] - a[1])[0][0];
    almutenFiguris = { planet: top, scores };
  }

  const timeSensitive = [
    "ascendant", "midheaven", "houses", "chart ruler", "sect", "lots", "almuten of the figure",
    "Moon degree (moves ~0.5°/hour)",
  ];

  return {
    settings: {
      zodiac: "tropical", topicalHouses: "whole-sign",
      strengthHouses: cusps ? "placidus" : "whole-sign (Placidus undefined at this latitude)",
      node: "mean", terms: "Egyptian", faces: "Chaldean", triplicities: "Dorothean",
      orbs: "moieties (Bonatti)", engine: "astronomy-engine 2.1.19",
    },
    input: { utc: utc.toISOString(), latitude, longitude, timeAccuracy: input.timeAccuracy },
    timeSensitive: input.timeAccuracy === "exact" ? [] : timeSensitive,
    isDayChart: isDay,
    angles: timeKnown ? {
      ascendant: round(asc), midheaven: round(mc), descendant: round(norm360(asc + 180)), imumCoeli: round(norm360(mc + 180)),
      formatted: { ascendant: formatLon(asc), midheaven: formatLon(mc), descendant: formatLon(asc + 180), imumCoeli: formatLon(mc + 180) },
    } : null,
    placidusCusps: timeKnown && cusps ? cusps.map((c) => round(c)) : null,
    planets,
    nodes: { northNode: round(node), southNode: round(norm360(node + 180)), formatted: [formatLon(node), formatLon(node + 180)] },
    aspects,
    chartRuler: timeKnown ? DOMICILE_RULER[signOf(asc)] : null,
    dispositors,
    distribution: { elements, modalities },
    lots,
    prenatalSyzygy: { date: syz.date.toISOString(), kind: syz.kind, lon: round(syzLon), luminary: syzLuminary },
    almutenFiguris,
  };
}

/**
 * Lord of the birth hour — Chaldean planetary hours (astro-sources-western.md: Ibn Ezra begins a nativity
 * with "the lord of the Ascendant and the lord of the hour"). Day = sunrise→sunset in 12 equal parts,
 * night = sunset→sunrise in 12; the planetary day begins at sunrise and is ruled by its weekday planet.
 * Weekday is taken in local mean time at the birthplace. Returns null in polar day/night.
 */
const DAY_RULER: TraditionalPlanet[] = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]; // Sun..Sat
const CHALDEAN_HOURS: TraditionalPlanet[] = ["Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon"];

export function planetaryHour(utc: Date, latitude: number, longitude: number) {
  const ev = sunEvents(utc, latitude, longitude);
  if (!ev) return null;
  const isDay = ev.lastRise.getTime() > ev.lastSet.getTime();
  const start = isDay ? ev.lastRise : ev.lastSet;
  const end = isDay ? ev.nextSet : ev.nextRise;
  const sunriseOfDay = ev.lastRise; // at night the planetary day is the one that began at the last sunrise
  const lmt = new Date(sunriseOfDay.getTime() + (longitude / 15) * 3600_000);
  const dayRuler = DAY_RULER[lmt.getUTCDay()];
  const hourLen = (end.getTime() - start.getTime()) / 12;
  const within = Math.min(11, Math.floor((utc.getTime() - start.getTime()) / hourLen));
  const index = (isDay ? 0 : 12) + within; // 0..23 from sunrise
  const lord = CHALDEAN_HOURS[(CHALDEAN_HOURS.indexOf(dayRuler) + index) % 7];
  return { lord, dayRuler, isDayHour: isDay, hourNumber: index + 1, hourMinutes: Math.round(hourLen / 60_000) };
}

/** Annual profection (synthesis §VI.1): age 0 = 1st house, +1 sign per year. */
export function profection(ascLon: number, ageYears: number) {
  const sign = (signOf(ascLon) + ageYears) % 12;
  return { age: ageYears, house: (ageYears % 12) + 1, sign: SIGNS[sign], lordOfYear: DOMICILE_RULER[sign] };
}

/**
 * Firdaria (synthesis §VI.2). Day: Sun 10, Venus 8, Mercury 13, Moon 9, Saturn 11, Jupiter 12, Mars 7,
 * North Node 3, South Node 2. Night: Moon 9 → Saturn 11 → Jupiter 12 → Mars 7 → Sun 10 → Venus 8 → Mercury 13,
 * nodes after. The synthesis (§VIII) records the night placement of the nodes as disputed (after Mercury
 * vs. after Mars) and immaterial up to age 39; this engine places them after Mercury — an implementation
 * choice, not a source ruling.
 */
export function firdaria(birthUtc: Date, isDay: boolean) {
  const dayOrder: [string, number][] = [["Sun", 10], ["Venus", 8], ["Mercury", 13], ["Moon", 9], ["Saturn", 11], ["Jupiter", 12], ["Mars", 7]];
  const nightOrder: [string, number][] = [["Moon", 9], ["Saturn", 11], ["Jupiter", 12], ["Mars", 7], ["Sun", 10], ["Venus", 8], ["Mercury", 13]];
  const seq = [...(isDay ? dayOrder : nightOrder), ["North Node", 3] as [string, number], ["South Node", 2] as [string, number]];
  const planetSeq = isDay ? dayOrder.map((x) => x[0]) : nightOrder.map((x) => x[0]);
  const YEAR = 365.2425 * 86400_000;
  let start = birthUtc.getTime();
  return seq.map(([lord, years]) => {
    const end = start + years * YEAR;
    const isNode = lord.includes("Node");
    const subs = isNode ? [] : Array.from({ length: 7 }, (_, k) => {
      const idx = (planetSeq.indexOf(lord) + k) % 7;
      const subLen = (years * YEAR) / 7;
      return { lord: planetSeq[idx], start: new Date(start + k * subLen).toISOString(), end: new Date(start + (k + 1) * subLen).toISOString() };
    });
    const row = { lord, years, start: new Date(start).toISOString(), end: new Date(end).toISOString(), subPeriods: subs };
    start = end;
    return row;
  });
}
