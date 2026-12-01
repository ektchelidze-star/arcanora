/**
 * MAGIA — Sacred Calendar (deterministic). For each local day: the planetary ruler, the Moon's phase,
 * sign and Arabic mansion, plus the astronomical events (Moon quarters, equinoxes, solstices).
 * The interpretive rules come from the Key of Solomon I.2 (Mathers 1889, pp. 10–12); see data/magia-calendar.ts.
 */
import * as A from "astronomy-engine";
import { bodyEcliptic, norm360 } from "@/lib/engines/astro/ephemeris";
import { DAY_RULER, type MagicPlanet } from "./planetary-hours";
import { mansionOf } from "./mansions";

export type MoonState = "conjunction" | "waxing" | "full" | "waning";
export type CalEvent = { kind: "new" | "firstQuarter" | "full" | "lastQuarter" | "marchEquinox" | "juneSolstice" | "septemberEquinox" | "decemberSolstice"; at: Date };
export interface CalDay {
  date: Date; weekday: number; ruler: MagicPlanet;
  moonLon: number; moonSign: number; mansion: number; elongation: number; moon: MoonState;
  events: CalEvent[];
}

/** Moon state from the Sun–Moon elongation (0–360). "conjunction": within 12° of the Sun (combust/under the beams, Key I.2). */
export function moonState(elong: number): MoonState {
  if (elong < 12 || elong > 348) return "conjunction";
  if (Math.abs(elong - 180) < 6) return "full";
  return elong < 180 ? "waxing" : "waning";
}

/** Astronomical events in [from, to). */
export function eventsBetween(from: Date, to: Date): CalEvent[] {
  const out: CalEvent[] = [];
  const kinds = ["new", "firstQuarter", "full", "lastQuarter"] as const;
  let q = A.SearchMoonQuarter(A.MakeTime(new Date(from.getTime() - 8 * 86400_000)));
  for (let i = 0; i < 12 && q.time.date < to; i++) {
    if (q.time.date >= from) out.push({ kind: kinds[q.quarter], at: q.time.date });
    q = A.NextMoonQuarter(q);
  }
  for (let y = from.getUTCFullYear(); y <= to.getUTCFullYear(); y++) {
    const s = A.Seasons(y);
    for (const [kind, t] of [["marchEquinox", s.mar_equinox], ["juneSolstice", s.jun_solstice], ["septemberEquinox", s.sep_equinox], ["decemberSolstice", s.dec_solstice]] as const)
      if (t.date >= from && t.date < to) out.push({ kind, at: t.date });
  }
  return out.sort((a, b) => a.at.getTime() - b.at.getTime());
}

/**
 * `days` consecutive local days starting at local midnight `start` (a Date at the device's local midnight).
 * Positions are taken at local noon.
 */
export function calendar(start: Date, days: number): CalDay[] {
  const out: CalDay[] = [];
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + days);
  const ev = eventsBetween(start, end);
  for (let i = 0; i < days; i++) {
    const d0 = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const d1 = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i + 1);
    const noon = new Date(d0.getTime() + 12 * 3600_000);
    const moonLon = bodyEcliptic("Moon", noon).lon, sunLon = bodyEcliptic("Sun", noon).lon;
    const elongation = norm360(moonLon - sunLon);
    out.push({
      date: d0, weekday: d0.getDay(), ruler: DAY_RULER[d0.getDay()],
      moonLon, moonSign: Math.floor(moonLon / 30), mansion: mansionOf(moonLon), elongation, moon: moonState(elongation),
      events: ev.filter((e) => e.at >= d0 && e.at < d1),
    });
  }
  return out;
}

/** Triplicity of a sign index (0 = Aries): fire, earth, air, water. */
export const triplicity = (sign: number) => (["fire", "earth", "air", "water"] as const)[sign % 4];
