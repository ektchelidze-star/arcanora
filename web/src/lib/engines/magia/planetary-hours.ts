/**
 * Planetary hours (MAGIA, deterministic).
 *
 * Tradition: the day (sunrise → sunset) and the night (sunset → next sunrise) are each split into
 * 12 *unequal* hours. The first hour after sunrise belongs to the ruler of the weekday; the following
 * hours run in the Chaldean order Saturn → Jupiter → Mars → Sun → Venus → Mercury → Moon and repeat.
 * Sources: Heptameron (pseudo-Peter of Abano, in Agrippa's Fourth Book, 1655 Turner tr.);
 * Agrippa, Three Books II.34 ("of the planetary hours"); Key of Solomon I.2.
 * Sunrise/sunset: astronomy-engine (upper limb, standard refraction).
 */
import * as A from "astronomy-engine";

export const CHALDEAN = ["Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon"] as const;
export type MagicPlanet = (typeof CHALDEAN)[number];
/** Day ruler by JS weekday (0 = Sunday). */
export const DAY_RULER: MagicPlanet[] = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"];

export interface PlanetaryHour { index: number; night: boolean; start: Date; end: Date; ruler: MagicPlanet }
export interface PlanetaryDay { sunrise: Date; sunset: Date; nextSunrise: Date; weekday: number; dayRuler: MagicPlanet; hours: PlanetaryHour[] }

/** Ruler of the n-th hour (0-based, 0..23) of a day with the given ruler. */
export function hourRuler(dayRuler: MagicPlanet, n: number): MagicPlanet {
  return CHALDEAN[(CHALDEAN.indexOf(dayRuler) + n) % 7];
}

/**
 * The planetary day that begins at sunrise on the local calendar date y-m-d at (lat, lon).
 * Returns null near the poles when the Sun does not rise or set.
 */
export function planetaryDay(y: number, m: number, d: number, lat: number, lon: number): PlanetaryDay | null {
  const obs = new A.Observer(lat, lon, 0);
  // Local *solar* midnight; sunrise is always well after it, so the weekday is safe.
  const midnight = new Date(Date.UTC(y, m - 1, d) - (lon / 15) * 3600_000);
  const rise = A.SearchRiseSet(A.Body.Sun, obs, +1, A.MakeTime(midnight), 1.2)?.date;
  if (!rise) return null;
  const set = A.SearchRiseSet(A.Body.Sun, obs, -1, A.MakeTime(rise), 1)?.date;
  if (!set) return null;
  const next = A.SearchRiseSet(A.Body.Sun, obs, +1, A.MakeTime(set), 1)?.date;
  if (!next) return null;
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const dayRuler = DAY_RULER[weekday];
  const hours: PlanetaryHour[] = [];
  const dayLen = (set.getTime() - rise.getTime()) / 12, nightLen = (next.getTime() - set.getTime()) / 12;
  for (let i = 0; i < 24; i++) {
    const night = i >= 12;
    const start = night ? set.getTime() + (i - 12) * nightLen : rise.getTime() + i * dayLen;
    hours.push({ index: i, night, start: new Date(start), end: new Date(start + (night ? nightLen : dayLen)), ruler: hourRuler(dayRuler, i) });
  }
  return { sunrise: rise, sunset: set, nextSunrise: next, weekday, dayRuler, hours };
}
