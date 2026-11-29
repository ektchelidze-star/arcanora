/**
 * Deterministic ephemeris layer (charter §4.6, §12.2).
 *
 * Library: astronomy-engine (MIT; VSOP87 / ELP-based, accuracy well under 1 arcminute
 * for the planets in the historical range we serve). Chosen over Swiss Ephemeris because
 * of AGPL licensing (README-ARCHITECTURE.md §3).
 *
 * All longitudes are geocentric, apparent (aberration-corrected), on the true ecliptic of date
 * = tropical zodiac.
 */
import * as A from "astronomy-engine";
import type { Planet } from "./tables";

export const norm360 = (x: number) => ((x % 360) + 360) % 360;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

const BODY: Record<Planet, A.Body> = {
  Sun: A.Body.Sun, Moon: A.Body.Moon, Mercury: A.Body.Mercury, Venus: A.Body.Venus,
  Mars: A.Body.Mars, Jupiter: A.Body.Jupiter, Saturn: A.Body.Saturn,
  Uranus: A.Body.Uranus, Neptune: A.Body.Neptune, Pluto: A.Body.Pluto,
};

/**
 * Convert a wall-clock local time in an IANA timezone to a UTC Date.
 * Uses the platform tz database (historical DST rules included).
 */
export function localToUtc(
  date: { year: number; month: number; day: number; hour: number; minute: number },
  timeZone: string,
): Date {
  const asUtc = Date.UTC(date.year, date.month - 1, date.day, date.hour, date.minute);
  // Iterate twice to settle on the correct offset across DST boundaries.
  let guess = asUtc;
  for (let i = 0; i < 3; i++) {
    const offset = tzOffsetMinutes(new Date(guess), timeZone);
    guess = asUtc - offset * 60_000;
  }
  return new Date(guess);
}

/** Offset (minutes) of timeZone from UTC at the given instant. */
export function tzOffsetMinutes(instant: Date, timeZone: string): number {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone, hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  const p = Object.fromEntries(fmt.formatToParts(instant).map((x) => [x.type, x.value]));
  const wall = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return Math.round((wall - instant.getTime()) / 60_000);
}

/** Tropical ecliptic longitude (true ecliptic of date) and latitude of a body. */
export function bodyEcliptic(planet: Planet, when: Date): { lon: number; lat: number } {
  const time = A.MakeTime(when);
  const vec = A.GeoVector(BODY[planet], time, true);
  const ecl = A.RotateVector(A.Rotation_EQJ_ECT(time), vec);
  const sph = A.SphereFromVector(ecl);
  return { lon: norm360(sph.lon), lat: sph.lat };
}

/** Longitude plus daily motion (deg/day) by symmetric difference over ±6h. */
export function bodyPosition(planet: Planet, when: Date) {
  const { lon, lat } = bodyEcliptic(planet, when);
  const h = 6 * 3600_000;
  const before = bodyEcliptic(planet, new Date(when.getTime() - h)).lon;
  const after = bodyEcliptic(planet, new Date(when.getTime() + h)).lon;
  let diff = after - before;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  const speed = diff * 2; // 12h span → per day
  return { lon, lat, speed, retrograde: speed < 0 };
}

/**
 * Mean lunar node (ascending), Meeus, Astronomical Algorithms, eq. 47.7.
 * The mean node is the convention used by Parashari Jyotisha practice and many Western
 * traditional practitioners; the choice is recorded in chart settings.
 */
export function meanNode(when: Date): number {
  const T = (A.MakeTime(when).tt) / 36525; // centuries since J2000 (TT)
  const omega = 125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + (T * T * T) / 467441 - (T * T * T * T) / 60616000;
  return norm360(omega);
}

/** True obliquity of the ecliptic (degrees). */
export function obliquity(when: Date): number {
  return A.e_tilt(A.MakeTime(when)).tobl;
}

/** Local apparent sidereal time as RAMC in degrees. */
export function ramc(when: Date, longitudeEast: number): number {
  return norm360(A.SiderealTime(when) * 15 + longitudeEast);
}

/** Convert a right ascension on the ecliptic to ecliptic longitude. */
function raToLon(ra: number, eps: number): number {
  return norm360(deg(Math.atan2(Math.sin(rad(ra)), Math.cos(rad(ra)) * Math.cos(rad(eps)))));
}

export function midheaven(ramcDeg: number, eps: number): number {
  return raToLon(ramcDeg, eps);
}

export function ascendant(ramcDeg: number, eps: number, latitude: number): number {
  const r = rad(ramcDeg), e = rad(eps), f = rad(latitude);
  return norm360(deg(Math.atan2(Math.cos(r), -(Math.sin(r) * Math.cos(e) + Math.tan(f) * Math.sin(e)))));
}

/**
 * Placidus house cusps (semi-arc trisection), iterative.
 * Returns null above the polar circles, where Placidus is undefined; callers fall back
 * to whole-sign houses and must report it.
 */
export function placidusCusps(ramcDeg: number, eps: number, latitude: number): number[] | null {
  if (Math.abs(latitude) >= 90 - eps) return null;
  const e = rad(eps), tf = Math.tan(rad(latitude));
  const asc = ascendant(ramcDeg, eps, latitude);
  const mc = midheaven(ramcDeg, eps);

  // fraction of semi-arc and whether diurnal (above horizon, east side) or nocturnal
  const solve = (fraction: number, diurnal: boolean): number => {
    let lon = norm360(ramcDeg + (diurnal ? 30 : 120) * fraction * 3); // rough start
    for (let i = 0; i < 50; i++) {
      const decl = Math.asin(Math.sin(e) * Math.sin(rad(lon)));
      const x = tf * Math.tan(decl);
      if (Math.abs(x) >= 1) return NaN;
      const ad = deg(Math.asin(x));
      const ra = diurnal
        ? ramcDeg + fraction * (90 + ad) // houses 11 (1/3), 12 (2/3)
        : ramcDeg + 180 - fraction * (90 - ad); // houses 3 (1/3), 2 (2/3)
      const next = raToLon(ra, eps);
      if (Math.abs(((next - lon + 540) % 360) - 180) < 1e-9) return next;
      lon = next;
    }
    return lon;
  };

  const c11 = solve(1 / 3, true);
  const c12 = solve(2 / 3, true);
  const c2 = solve(2 / 3, false);
  const c3 = solve(1 / 3, false);
  if ([c11, c12, c2, c3].some(Number.isNaN)) return null;

  const cusps = [asc, c2, c3, norm360(mc + 180), norm360(c11 + 180), norm360(c12 + 180),
    norm360(asc + 180), norm360(c2 + 180), norm360(c3 + 180), mc, c11, c12];
  return cusps;
}

/** Angular separation in [0,180]. */
export function separation(a: number, b: number): number {
  const d = Math.abs(norm360(a - b));
  return d > 180 ? 360 - d : d;
}

/** Sunrise/sunset events around an instant at a place (null in polar day/night). */
export function sunEvents(when: Date, latitude: number, longitude: number) {
  const obs = new A.Observer(latitude, longitude, 0);
  const find = (dir: 1 | -1, from: Date, days: number) => A.SearchRiseSet(A.Body.Sun, obs, dir, A.MakeTime(from), days)?.date ?? null;
  const lastOf = (dir: 1 | -1) => {
    let t = new Date(when.getTime() - 2 * 86400_000), last: Date | null = null;
    for (let i = 0; i < 4; i++) {
      const e = find(dir, t, 3);
      if (!e || e.getTime() > when.getTime()) break;
      last = e; t = new Date(e.getTime() + 60_000);
    }
    return last;
  };
  const lastRise = lastOf(1), lastSet = lastOf(-1);
  const nextRise = find(1, when, 2), nextSet = find(-1, when, 2);
  if (!lastRise || !lastSet || !nextRise || !nextSet) return null;
  return { lastRise, lastSet, nextRise, nextSet };
}

/** Time of the most recent new or full moon before `when` (prenatal syzygy). */
export function prenatalSyzygy(when: Date): { date: Date; kind: "new" | "full" } {
  // Search back up to ~16 days for the last quarter event that is a new (0) or full (2) moon.
  let t = A.MakeTime(new Date(when.getTime() - 32 * 86400_000));
  let last: { date: Date; kind: "new" | "full" } | null = null;
  for (let i = 0; i < 12; i++) {
    const q = A.SearchMoonQuarter(t);
    if (q.time.date.getTime() > when.getTime()) break;
    if (q.quarter === 0) last = { date: q.time.date, kind: "new" };
    if (q.quarter === 2) last = { date: q.time.date, kind: "full" };
    t = q.time.AddDays(1);
  }
  if (!last) throw new Error("Prenatal syzygy not found");
  return last;
}
