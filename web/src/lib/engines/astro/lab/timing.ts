/**
 * Astrology Lab timing engines (owner spec "Western Astrology — Advanced Modules", 2026-11-28).
 * Every event time is found numerically (bracketing + bisection to ≤ 1 minute) from the ephemeris;
 * nothing is estimated. Each function documents its method and source.
 */
import { bodyEcliptic, bodyPosition, ascendant, obliquity, norm360, meanNode } from "../ephemeris";
import { DOMICILE_RULER, MOIETY, SIGNS, type Planet, type TraditionalPlanet } from "../tables";

const DAY = 86400_000;
const MIN = 60_000;
/** Signed difference a − b in (−180, 180]. */
export const sdiff = (a: number, b: number) => { const d = norm360(a - b); return d > 180 ? d - 360 : d; };

/** Bisection on a sign change of f in [a, b] (ms timestamps), to 1 minute. */
function bisect(f: (t: number) => number, a: number, b: number): number {
  let fa = f(a);
  for (let i = 0; i < 60 && b - a > MIN; i++) {
    const m = (a + b) / 2, fm = f(m);
    if (Math.sign(fm) === Math.sign(fa)) { a = m; fa = fm; } else b = m;
  }
  return (a + b) / 2;
}

/** All times in [from, to] where lon(t) crosses `target`, sampling every `step` ms. */
function crossings(lon: (t: number) => number, target: number, from: number, to: number, step: number): number[] {
  const out: number[] = [];
  let t0 = from, g0 = sdiff(lon(from), target);
  for (let t = from + step; t <= to + step; t += step) {
    const t1 = Math.min(t, to), g1 = sdiff(lon(t1), target);
    if (Math.sign(g0) !== Math.sign(g1) && Math.abs(g0 - g1) < 90) out.push(bisect((x) => sdiff(lon(x), target), t0, t1));
    t0 = t1; g0 = g1;
    if (t1 === to) break;
  }
  return out;
}

const lonOf = (p: Planet | "Node") => (t: number) => (p === "Node" ? meanNode(new Date(t)) : bodyEcliptic(p, new Date(t)).lon);

// ---------------------------------------------------------------------------------------------
// Returns
// ---------------------------------------------------------------------------------------------

/** Solar return: the instant in `year` when the Sun returns to its natal longitude (geocentric, tropical). */
export function solarReturn(natalSunLon: number, birthUtc: Date, year: number): Date {
  const guess = Date.UTC(year, birthUtc.getUTCMonth(), birthUtc.getUTCDate(), birthUtc.getUTCHours(), birthUtc.getUTCMinutes());
  const hits = crossings(lonOf("Sun"), natalSunLon, guess - 3 * DAY, guess + 3 * DAY, DAY / 4);
  if (!hits.length) throw new Error("Solar return not found");
  return new Date(hits[0]);
}

/** Lunar returns between two dates (Moon back on its natal longitude). */
export function lunarReturns(natalMoonLon: number, from: Date, to: Date): Date[] {
  return crossings(lonOf("Moon"), natalMoonLon, from.getTime(), to.getTime(), DAY / 4).map((t) => new Date(t));
}

// ---------------------------------------------------------------------------------------------
// Transits
// ---------------------------------------------------------------------------------------------

export const TRANSIT_ASPECTS = [
  { name: "conjunction", angle: 0 }, { name: "sextile", angle: 60 }, { name: "square", angle: 90 },
  { name: "trine", angle: 120 }, { name: "opposition", angle: 180 },
] as const;

export interface TransitEvent {
  time: string; transiting: Planet; natal: string; aspect: string; retrograde: boolean;
  /** e.g. "saturn-return", "jupiter-return", "uranus-opposition" */
  cycle?: string;
}

/**
 * Exact transit aspects of transiting planets to natal points in [from, to].
 * Method: daily sampling of (transit − natal − aspect angle) for both sides of each aspect, bisection to 1 minute.
 * Retrograde passes give several exact hits; each one is reported.
 */
export function transitsToNatal(natal: Record<string, number>, from: Date, to: Date,
  planets: Planet[] = ["Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"]): TransitEvent[] {
  const out: TransitEvent[] = [];
  for (const p of planets) {
    const lon = lonOf(p);
    for (const [name, nLon] of Object.entries(natal)) {
      for (const asp of TRANSIT_ASPECTS) {
        const targets = asp.angle === 0 || asp.angle === 180 ? [nLon + asp.angle] : [nLon + asp.angle, nLon - asp.angle];
        for (const tg of targets) {
          for (const t of crossings(lon, norm360(tg), from.getTime(), to.getTime(), DAY)) {
            const pos = bodyPosition(p, new Date(t));
            let cycle: string | undefined;
            if (name === p && asp.name === "conjunction") cycle = `${p.toLowerCase()}-return`;
            if (name === p && asp.name === "opposition") cycle = `${p.toLowerCase()}-opposition`;
            out.push({ time: new Date(t).toISOString(), transiting: p, natal: name, aspect: asp.name, retrograde: pos.retrograde, cycle });
          }
        }
      }
    }
  }
  return out.sort((a, b) => a.time.localeCompare(b.time));
}

/** Stations (direction changes) of planets in [from, to]: zero of the daily motion. */
export function stations(from: Date, to: Date, planets: Planet[] = ["Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"]) {
  const out: { time: string; planet: Planet; kind: "retrograde" | "direct"; lon: number }[] = [];
  for (const p of planets) {
    const sp = (t: number) => bodyPosition(p, new Date(t)).speed;
    const t0 = from.getTime();
    let s0 = sp(t0);
    for (let t = t0 + DAY; t <= to.getTime(); t += DAY) {
      const s1 = sp(t);
      if (Math.sign(s0) !== Math.sign(s1)) {
        const ts = bisect(sp, t - DAY, t);
        out.push({ time: new Date(ts).toISOString(), planet: p, kind: s1 < 0 ? "retrograde" : "direct", lon: bodyEcliptic(p, new Date(ts)).lon });
      }
      s0 = s1;
    }
  }
  return out.sort((a, b) => a.time.localeCompare(b.time));
}

// ---------------------------------------------------------------------------------------------
// Secondary progressions (day-for-a-year)
// ---------------------------------------------------------------------------------------------

/** Tropical year used for the day-for-a-year key (documented choice). */
export const PROGRESSION_YEAR_DAYS = 365.24219;

export const progressedInstant = (birth: Date, at: Date) =>
  new Date(birth.getTime() + ((at.getTime() - birth.getTime()) / (PROGRESSION_YEAR_DAYS * DAY)) * DAY);
const realFromProgressed = (birth: Date, p: number) => new Date(birth.getTime() + ((p - birth.getTime()) / DAY) * PROGRESSION_YEAR_DAYS * DAY);

const LUNAR_PHASES = ["new", "crescent", "first-quarter", "gibbous", "full", "disseminating", "last-quarter", "balsamic"] as const;

/**
 * Progressed chart at a date. MC by solar arc (natal MC + progressed Sun − natal Sun); ASC derived from the
 * progressed MC at the birth latitude. Lunar phase: progressed Moon − progressed Sun in 45° sectors (modern practice).
 */
export function progressedChart(birth: Date, at: Date, natalMc: number | null, natalSun: number, latitude: number) {
  const p = progressedInstant(birth, at);
  const planets = (["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"] as Planet[])
    .map((n) => { const x = bodyPosition(n, p); return { name: n, lon: x.lon, retrograde: x.retrograde }; });
  const sunP = planets[0].lon, moonP = planets[1].lon;
  const solarArc = norm360(sunP - natalSun);
  let mc: number | null = null, asc: number | null = null;
  if (natalMc !== null) {
    mc = norm360(natalMc + solarArc);
    const eps = obliquity(p);
    const ramcP = norm360((Math.atan2(Math.sin((mc * Math.PI) / 180) * Math.cos((eps * Math.PI) / 180), Math.cos((mc * Math.PI) / 180)) * 180) / Math.PI);
    asc = ascendant(ramcP, eps, latitude);
  }
  const phaseAngle = norm360(moonP - sunP);
  return { progressedDate: p.toISOString(), planets, mc, asc, solarArc, lunarPhase: { angle: phaseAngle, phase: LUNAR_PHASES[Math.floor(phaseAngle / 45)] } };
}

/** Progressed events in a real-date range: Moon sign ingresses, progressed New/Full Moons, progressed-to-natal aspects. */
export function progressionEvents(birth: Date, from: Date, to: Date, natal: Record<string, number>) {
  const a = progressedInstant(birth, from).getTime(), b = progressedInstant(birth, to).getTime();
  const step = DAY / 24; // one progressed hour ≈ 15 real days
  const events: { time: string; kind: string; body: string; detail: string }[] = [];
  const moon = lonOf("Moon");
  for (let s = 0; s < 12; s++) for (const t of crossings(moon, s * 30, a, b, step)) {
    events.push({ time: realFromProgressed(birth, t).toISOString(), kind: "ingress", body: "Moon", detail: SIGNS[s] });
  }
  const phase = (t: number) => norm360(bodyEcliptic("Moon", new Date(t)).lon - bodyEcliptic("Sun", new Date(t)).lon);
  for (const [target, name] of [[0, "new-moon"], [180, "full-moon"]] as const) {
    for (const t of crossings(phase, target, a, b, step)) events.push({ time: realFromProgressed(birth, t).toISOString(), kind: "lunation", body: "Moon", detail: name });
  }
  for (const p of ["Sun", "Moon", "Mercury", "Venus", "Mars"] as Planet[]) {
    const lon = lonOf(p);
    for (const [name, nLon] of Object.entries(natal)) for (const asp of TRANSIT_ASPECTS) {
      const targets = asp.angle === 0 || asp.angle === 180 ? [nLon + asp.angle] : [nLon + asp.angle, nLon - asp.angle];
      for (const tg of targets) for (const t of crossings(lon, norm360(tg), a, b, step)) {
        events.push({ time: realFromProgressed(birth, t).toISOString(), kind: "aspect", body: p, detail: `${asp.name} natal ${name}` });
      }
    }
  }
  return events.sort((x, y) => x.time.localeCompare(y.time));
}

// ---------------------------------------------------------------------------------------------
// Annual profections (whole-sign; birthday boundaries)
// ---------------------------------------------------------------------------------------------

export function profectionTimeline(birth: Date, ascLon: number, years = 90) {
  const ascSign = Math.floor(norm360(ascLon) / 30);
  return Array.from({ length: years }, (_, age) => {
    const start = new Date(birth); start.setUTCFullYear(birth.getUTCFullYear() + age);
    const end = new Date(birth); end.setUTCFullYear(birth.getUTCFullYear() + age + 1);
    const sign = (ascSign + age) % 12;
    return { age, start: start.toISOString(), end: end.toISOString(), house: (age % 12) + 1, sign: SIGNS[sign], lordOfYear: DOMICILE_RULER[sign] as TraditionalPlanet };
  });
}

// ---------------------------------------------------------------------------------------------
// Zodiacal releasing (Vettius Valens, Anthologies IV.4–11, trans. Riley)
// ---------------------------------------------------------------------------------------------

/**
 * Years per sign (Valens IV.6): Aquarius 30, Capricorn 27 (half of half the Sun's 120 / Moon's 108 years);
 * other signs take their ruler's minor years: Sun 19, Moon 25, Mercury 20, Venus 8, Mars 15, Jupiter 12.
 */
export const ZR_YEARS = [15, 8, 20, 25, 19, 20, 8, 15, 12, 27, 30, 12]; // Aries … Pisces
/** Valens IV.9: the year "with respect to the distribution" has 360 days; months 30 days; each level = 1/12 of the one above. */
const ZR_YEAR_MS = 360 * DAY;

export interface ZrPeriod { level: 1 | 2 | 3 | 4; sign: string; start: string; end: string; loosingOfTheBond: boolean; angularFromFortune: 1 | 4 | 7 | 10 | null; peak: boolean; children?: ZrPeriod[] }

/**
 * Zodiacal releasing from a Lot (Fortune or Spirit).
 * Sub-periods start from the period's own sign and proceed in zodiacal order (Valens IV.10).
 * Loosing of the Bond: when a sub-level has run through all 12 signs inside a longer parent period, it jumps to
 * the sign opposite the one that would come next. This rule follows the modern reconstruction (Schmidt/Brennan);
 * the passage could not be located in our Riley text yet (research note in research/western-astrology/valens-anthologies-riley/notes.md).
 * Peaks: periods in signs angular to the Lot of Fortune; the 10th from Fortune is marked as the peak.
 */
export function zodiacalReleasing(lotLon: number, fortuneLon: number, birth: Date, opts: { years?: number; depth?: 2 | 3 | 4; detailFrom?: Date; detailTo?: Date } = {}) {
  const years = opts.years ?? 85, depth = opts.depth ?? 2;
  const fortuneSign = Math.floor(norm360(fortuneLon) / 30);
  const ang = (s: number) => { const h = ((s - fortuneSign + 12) % 12) + 1; return ([1, 4, 7, 10] as const).find((x) => x === h) ?? null; };
  const endAll = birth.getTime() + years * 365.2422 * DAY;

  const build = (level: 1 | 2 | 3 | 4, startSign: number, start: number, end: number): ZrPeriod[] => {
    const unit = ZR_YEAR_MS / 12 ** (level - 1);
    const out: ZrPeriod[] = [];
    let s = startSign, t = start, count = 0, loosed = false;
    while (t < end) {
      let lb = false;
      if (level > 1 && count === 12 && !loosed) { s = (startSign + 6) % 12; lb = true; loosed = true; }
      const len = ZR_YEARS[s] * unit;
      const e = Math.min(t + len, end);
      const a = ang(s);
      const p: ZrPeriod = { level, sign: SIGNS[s], start: new Date(t).toISOString(), end: new Date(e).toISOString(), loosingOfTheBond: lb, angularFromFortune: a, peak: a === 10 };
      const inDetail = !opts.detailFrom || (e > opts.detailFrom.getTime() && t < (opts.detailTo ?? opts.detailFrom).getTime());
      if (level < depth && (level === 1 || inDetail)) p.children = build((level + 1) as 2 | 3 | 4, s, t, e);
      out.push(p);
      t = e; s = (s + 1) % 12; count++;
      if (level === 1 && t >= endAll) break;
    }
    return out;
  };
  const lotSign = Math.floor(norm360(lotLon) / 30);
  return build(1, lotSign, birth.getTime(), endAll);
}

// ---------------------------------------------------------------------------------------------
// Synastry & composite
// ---------------------------------------------------------------------------------------------

export interface Body { name: string; lon: number }

/** Inter-chart aspects (Ptolemaic, orbs by moiety like the natal engine; nodes and angles 3°). */
export function synastryAspects(a: Body[], b: Body[]) {
  const orbOf = (n: string) => (MOIETY as Record<string, number>)[n] ?? 1.5;
  const out: { a: string; b: string; aspect: string; orb: number }[] = [];
  for (const x of a) for (const y of b) {
    const sep = Math.abs(sdiff(x.lon, y.lon));
    for (const asp of TRANSIT_ASPECTS) {
      const orb = Math.abs(sep - asp.angle);
      if (orb <= orbOf(x.name) + orbOf(y.name)) out.push({ a: x.name, b: y.name, aspect: asp.name, orb: Math.round(orb * 100) / 100 });
    }
  }
  return out.sort((p, q) => p.orb - q.orb);
}

/** Composite chart by shorter-arc midpoints (Robert Hand, Planets in Composite). Houses: equal from the composite ASC (documented choice). */
export function compositeMidpoints(a: Body[], b: Body[]): Body[] {
  return a.flatMap((x) => {
    const y = b.find((z) => z.name === x.name);
    if (!y) return [];
    return [{ name: x.name, lon: norm360(x.lon + sdiff(y.lon, x.lon) / 2) }];
  });
}
