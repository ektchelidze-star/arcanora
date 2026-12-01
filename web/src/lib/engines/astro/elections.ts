/**
 * Electional days ("best days for big and small decisions", owner 2026-12-01). Deterministic.
 *
 * Every rule is tagged with where it comes from. Status of sources (honest): the classical election texts in the
 * library (Dorotheus, Bonatti, Lilly) are scanned and not yet OCR-read, so the "classical" rules here are the
 * widely shared general principles of medieval elections (Sahl ibn Bishr, Dorotheus Book V, Bonatti Tr. 7), not
 * page-cited readings; "folk" rules come from modern lunar almanacs (hair). Numbers below are an internal,
 * documented heuristic to order days — never shown as a score or percentage.
 *
 * Factors at an instant: Moon void of course (no Ptolemaic aspect to the seven classical planets before it leaves
 * its sign), Via Combusta (Libra 15° – Scorpio 15°), Moon under the Sun's beams (< 12° from the Sun), full Moon
 * (< 12° from opposition), waxing / waning, the Moon's next applying aspect (to Venus or Jupiter by any aspect, or a
 * sextile/trine to anyone = help; a square/opposition/conjunction to Mars or Saturn = affliction), retrograde
 * Mercury / Venus / Mars, sign quality, and for surgery/treatment the Moon in the sign ruling the body part
 * (zodiacal melothesia: Manilius, Astronomica II; medieval medical astrology).
 */
import { ascendant, bodyEcliptic, norm360, obliquity, ramc, tzOffsetMinutes } from "./ephemeris";
import type { Planet } from "./tables";

const PLANETS: Planet[] = ["Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"] as Planet[];
const ASPECTS = [0, 60, 90, 120, 180] as const;
type AspectKind = (typeof ASPECTS)[number];
const H = 3600_000;

export const BODY_PARTS = ["head", "throat", "arms", "chest", "heart", "abdomen", "kidneys", "pelvis", "thighs", "knees", "shins", "feet"] as const;
export type BodyPart = (typeof BODY_PARTS)[number]; // index = sign index (Aries … Pisces)

export const ACTIVITIES = ["project", "contract", "marriage", "divorce", "surgery", "treatment", "haircut_grow", "haircut_keep",
  "hair_colour", "moving", "travel", "purchase", "job", "study", "habit"] as const;
export type Activity = (typeof ACTIVITIES)[number];

export type Factor = "voc" | "viaCombusta" | "beams" | "full" | "waxing" | "waning" | "helped" | "afflicted"
  | "mercuryRx" | "venusRx" | "marsRx" | "fixed" | "cardinal" | "bodySign" | "moonDebilitated"
  | "chandrashtama" | "moonHardPlace" | "ascHardPlace" | "natalHelp" | "natalHard";
export const FACTOR_SOURCE: Record<Factor, "classical" | "folk" | "modern"> = {
  voc: "classical", viaCombusta: "classical", beams: "classical", full: "classical", waxing: "classical", waning: "classical",
  helped: "classical", afflicted: "classical", mercuryRx: "classical", venusRx: "classical", marsRx: "classical",
  fixed: "classical", cardinal: "classical", bodySign: "classical", moonDebilitated: "classical",
  chandrashtama: "classical", moonHardPlace: "classical", ascHardPlace: "classical", natalHelp: "classical", natalHard: "classical",
};
const COMMON: Partial<Record<Factor, number>> = { voc: -4, viaCombusta: -2, beams: -2, helped: 2, afflicted: -2,
  // Personal (optional natal chart): an election should agree with the nativity — Vedic chandrabala / chandrashtama
  // (the transiting Moon in the 8th sign from the natal Moon) and the Western rule of the radix (6th/8th/12th places).
  chandrashtama: -4, moonHardPlace: -1, ascHardPlace: -1, natalHelp: 1, natalHard: -1 };
/** Activity weights on top of COMMON. Hair rules are folk (modern almanacs) and are tagged so in the UI. */
export const RULES: Record<Activity, Partial<Record<Factor, number>>> = {
  project: { waxing: 2, fixed: 1, mercuryRx: -1 },
  contract: { waxing: 1, mercuryRx: -3 },
  marriage: { waxing: 2, fixed: 1, venusRx: -3, moonDebilitated: -1 },
  divorce: { waning: 2, cardinal: 1, beams: 0 },
  surgery: { waning: 1, full: -3, bodySign: -4, marsRx: -2 },
  treatment: { waning: 1, bodySign: -3 },
  haircut_grow: { waxing: 3 },
  haircut_keep: { waning: 3 },
  hair_colour: { waxing: 2 },
  moving: { waxing: 2, fixed: 1 },
  travel: { waxing: 1, mercuryRx: -1 },
  purchase: { waxing: 2, mercuryRx: -2 },
  job: { waxing: 2, mercuryRx: -1 },
  study: { waxing: 1, mercuryRx: -2 },
  habit: { waning: 3 },
};
export const FOLK_ACTIVITIES: Activity[] = ["haircut_grow", "haircut_keep", "hair_colour"];
export const MEDICAL_ACTIVITIES: Activity[] = ["surgery", "treatment"];

interface Sample { t: number; moon: number; sun: number; p: Record<string, number> }
const angle = (a: number, b: number) => norm360(a - b);
const signOf = (lon: number) => Math.floor(norm360(lon) / 30);

function sample(t: number): Sample {
  const p: Record<string, number> = {};
  for (const pl of PLANETS) p[pl] = bodyEcliptic(pl, new Date(t)).lon;
  return { t, moon: bodyEcliptic("Moon" as Planet, new Date(t)).lon, sun: p.Sun, p };
}
function bisect(lo: number, hi: number, f: (t: number) => number) {
  let flo = f(lo);
  for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2, fm = f(mid); if (Math.sign(fm) === Math.sign(flo)) { lo = mid; flo = fm; } else hi = mid; }
  return (lo + hi) / 2;
}
/** Signed distance of the Moon–planet angle from an aspect angle, in (−180, 180]. */
const offFrom = (d: number, a: number) => { let x = norm360(d - a); if (x > 180) x -= 360; return x; };

export interface MoonEvent { t: number; planet: string; aspect: AspectKind }
export interface Timeline { samples: Sample[]; events: MoonEvent[]; ingresses: number[]; voc: [number, number][] }

/** Hourly samples, exact Moon aspects and ingresses, and void-of-course spans over [start, end]. */
export function moonTimeline(start: number, end: number): Timeline {
  const from = start - 72 * H; // look back so a void span that began before `start` is known
  const samples: Sample[] = [];
  for (let t = from; t <= end + 72 * H; t += H) samples.push(sample(t));
  const events: MoonEvent[] = [], ingresses: number[] = [];
  for (let i = 1; i < samples.length; i++) {
    const a = samples[i - 1], b = samples[i];
    if (signOf(a.moon) !== signOf(b.moon)) {
      const target = (signOf(b.moon) * 30);
      ingresses.push(bisect(a.t, b.t, (t) => offFrom(bodyEcliptic("Moon" as Planet, new Date(t)).lon, target)));
    }
    for (const pl of PLANETS) for (const asp of ASPECTS) for (const s of asp === 0 || asp === 180 ? [asp] : [asp, 360 - asp]) {
      const da = offFrom(angle(a.moon, a.p[pl]), s), db = offFrom(angle(b.moon, b.p[pl]), s);
      if (Math.abs(da) < 20 && Math.sign(da) !== Math.sign(db) && Math.abs(da - db) < 40) {
        const t = bisect(a.t, b.t, (x) => offFrom(angle(bodyEcliptic("Moon" as Planet, new Date(x)).lon, bodyEcliptic(pl, new Date(x)).lon), s));
        events.push({ t, planet: pl, aspect: asp });
      }
    }
  }
  events.sort((x, y) => x.t - y.t);
  const voc: [number, number][] = [];
  for (let i = 0; i < ingresses.length; i++) {
    const prev = i ? ingresses[i - 1] : from;
    const last = events.filter((e) => e.t > prev && e.t < ingresses[i]).pop();
    voc.push([last ? last.t : prev, ingresses[i]]);
  }
  return { samples, events, ingresses, voc };
}

function lonAt(tl: Timeline, t: number, key: "moon" | "sun" | string) {
  const i = Math.min(tl.samples.length - 1, Math.max(1, Math.ceil((t - tl.samples[0].t) / H)));
  const a = tl.samples[i - 1], b = tl.samples[i];
  const va = key === "moon" ? a.moon : key === "sun" ? a.sun : a.p[key], vb = key === "moon" ? b.moon : key === "sun" ? b.sun : b.p[key];
  let d = vb - va; if (d > 180) d -= 360; if (d < -180) d += 360;
  return norm360(va + d * ((t - a.t) / H));
}
const retro = (tl: Timeline, t: number, pl: string) => { let d = lonAt(tl, t + 12 * H, pl) - lonAt(tl, t - 12 * H, pl); if (d > 180) d -= 360; if (d < -180) d += 360; return d < 0; };

/** The person's chart, if given: natal longitudes; ascendant only when the birth time and place are known. */
export interface Natal { sun: number; moon: number; mars: number; saturn: number; asc: number | null }
export function natalFrom(utc: Date, place?: { lat: number; lon: number } | null): Natal {
  const lon = (p: string) => bodyEcliptic(p as Planet, utc).lon;
  const asc = place ? ascendant(ramc(utc, place.lon), obliquity(utc), place.lat) : null;
  return { sun: lon("Sun"), moon: lon("Moon"), mars: lon("Mars"), saturn: lon("Saturn"), asc };
}
const signsFrom = (from: number, to: number) => ((signOf(to) - signOf(from) + 12) % 12) + 1; // whole-sign count, 1 = same sign
function personal(moon: number, n: Natal, f: Factor[]) {
  const fromMoon = signsFrom(n.moon, moon);
  if (fromMoon === 8) f.push("chandrashtama"); else if (fromMoon === 6 || fromMoon === 12) f.push("moonHardPlace");
  if (n.asc !== null && [6, 8, 12].includes(signsFrom(n.asc, moon))) f.push("ascHardPlace");
  const near = (x: number, a: number) => Math.abs(offFrom(angle(moon, x), a)) <= 6;
  const soft = [n.sun, n.moon].some((x) => near(x, 60) || near(x, 300) || near(x, 120) || near(x, 240) || near(x, 0));
  const hard = [n.sun, n.moon].some((x) => near(x, 90) || near(x, 270) || near(x, 180)) || [n.mars, n.saturn].some((x) => near(x, 0));
  if (hard) f.push("natalHard"); else if (soft) f.push("natalHelp");
}

export interface InstantState { t: number; moonSign: number; elongation: number; factors: Factor[]; next: MoonEvent | null }
export function stateAt(tl: Timeline, t: number, bodyPart?: BodyPart, natal?: Natal | null): InstantState {
  const moon = lonAt(tl, t, "moon"), el = angle(moon, lonAt(tl, t, "sun"));
  const sign = signOf(moon), f: Factor[] = [];
  if (tl.voc.some(([s, e]) => t >= s && t < e)) f.push("voc");
  if (moon >= 195 && moon < 225) f.push("viaCombusta");
  if (el < 12 || el > 348) f.push("beams");
  if (Math.abs(el - 180) < 12) f.push("full");
  f.push(el < 180 ? "waxing" : "waning");
  const ingress = tl.ingresses.find((x) => x > t) ?? Infinity;
  const next = tl.events.find((e) => e.t > t && e.t < ingress) ?? null;
  if (next) {
    const benefic = next.planet === "Venus" || next.planet === "Jupiter";
    const malefic = next.planet === "Mars" || next.planet === "Saturn";
    if (malefic && (next.aspect === 0 || next.aspect === 90 || next.aspect === 180)) f.push("afflicted");
    else if (benefic || next.aspect === 60 || next.aspect === 120) f.push("helped");
  }
  if (retro(tl, t, "Mercury")) f.push("mercuryRx");
  if (retro(tl, t, "Venus")) f.push("venusRx");
  if (retro(tl, t, "Mars")) f.push("marsRx");
  if (sign % 3 === 1) f.push("fixed"); if (sign % 3 === 0) f.push("cardinal");
  if (sign === 7 || sign === 9) f.push("moonDebilitated"); // Scorpio (fall), Capricorn (detriment)
  if (bodyPart && BODY_PARTS.indexOf(bodyPart) === sign) f.push("bodySign");
  if (natal) personal(moon, natal, f);
  return { t, moonSign: sign, elongation: el, factors: f, next };
}

export const weightsFor = (activity: Activity): Partial<Record<Factor, number>> => ({ ...COMMON, ...RULES[activity] });
export function weigh(activity: Activity, factors: Factor[]) {
  const w = weightsFor(activity);
  return factors.reduce((s, x) => s + (w[x] ?? 0), 0);
}
export type Rating = "good" | "neutral" | "poor";
const rate = (score: number): Rating => (score >= 3 ? "good" : score <= -2 ? "poor" : "neutral");

export interface DayResult { date: string; rating: Rating; best: InstantState; window: [number, number] | null; weight: number }
/**
 * Evaluates each local day in [fromDate, fromDate + days) at 08:00–22:00 every two hours (the hours people act in).
 * The day takes its best instant; the window is the run of instants sharing that best weight.
 */
export function electDays(activity: Activity, fromDate: string, days: number, timeZone: string, bodyPart?: BodyPart, natal?: Natal | null): DayResult[] {
  const [y, m, d] = fromDate.split("-").map(Number);
  const localToUtc = (yy: number, mm: number, dd: number, hh: number) => {
    const guess = Date.UTC(yy, mm - 1, dd, hh);
    return guess - tzOffsetMinutes(new Date(guess), timeZone) * 60_000;
  };
  const start = localToUtc(y, m, d, 0), end = localToUtc(y, m, d + days, 0);
  const tl = moonTimeline(start, end);
  const out: DayResult[] = [];
  for (let i = 0; i < days; i++) {
    const day = new Date(Date.UTC(y, m - 1, d + i));
    const iso = day.toISOString().slice(0, 10);
    const hours = [8, 10, 12, 14, 16, 18, 20, 22].map((hh) => localToUtc(day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate(), hh));
    const states = hours.map((t) => stateAt(tl, t, bodyPart, natal));
    const weights = states.map((s) => weigh(activity, s.factors));
    const top = Math.max(...weights), idx = weights.indexOf(top);
    let a = idx, b = idx; while (a > 0 && weights[a - 1] === top) a--; while (b < weights.length - 1 && weights[b + 1] === top) b++;
    out.push({ date: iso, rating: rate(top), best: states[idx], window: [hours[a], hours[b] + 2 * H], weight: top });
  }
  return out;
}
