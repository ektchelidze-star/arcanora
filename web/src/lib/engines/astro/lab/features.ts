/**
 * Astrology Lab extras (owner 2026-11-29): chart patterns and fixed-star contacts.
 *
 * Patterns are a MODERN layer (20th-century configuration names); they are built only from the
 * aspects the engine already found, so they inherit its orbs. Traditional readings do not use them.
 *
 * Fixed stars: natures from Ptolemy, Tetrabiblos I.9 (Ashmand/RH tr., research/western-astrology/
 * ptolemy-tetrabiblos-1, PDF pp. 38–41). Positions: J2000 RA/Dec (Hipparcos, rounded), converted to
 * the ecliptic and precessed at the IAU rate. Contact = conjunction in longitude within 1° — a modern
 * convention (Ptolemy gives no orb), stated in the result.
 */
import { MakeTime } from "astronomy-engine";
import type { Aspect } from "../western";

// ---------- Patterns ---------------------------------------------------------------------------
export type PatternKind = "grand-trine" | "t-square" | "grand-cross" | "yod" | "kite" | "stellium";
export interface Pattern { kind: PatternKind; bodies: string[]; element?: string; sign?: string }

const key = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);

export function chartPatterns(aspects: Pick<Aspect, "a" | "b" | "type">[], planets: { name: string; sign: string }[]): Pattern[] {
  const has = new Map<string, Set<string>>();
  for (const x of aspects) {
    const k = key(x.a, x.b);
    if (!has.has(k)) has.set(k, new Set());
    has.get(k)!.add(x.type);
  }
  const is = (a: string, b: string, t: string) => has.get(key(a, b))?.has(t) ?? false;
  const names = planets.map((p) => p.name);
  const out: Pattern[] = [];
  const n = names.length;
  const trines: string[][] = [];

  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
    const [a, b, c] = [names[i], names[j], names[k]];
    if (is(a, b, "trine") && is(b, c, "trine") && is(a, c, "trine")) trines.push([a, b, c]);
    // T-square: one opposition, both ends square the apex.
    for (const [x, y, apex] of [[a, b, c], [a, c, b], [b, c, a]])
      if (is(x, y, "opposition") && is(x, apex, "square") && is(y, apex, "square")) out.push({ kind: "t-square", bodies: [x, y, apex] });
    // Yod: two bodies in sextile, both quincunx the apex.
    for (const [x, y, apex] of [[a, b, c], [a, c, b], [b, c, a]])
      if (is(x, y, "sextile") && is(x, apex, "quincunx") && is(y, apex, "quincunx")) out.push({ kind: "yod", bodies: [x, y, apex] });
  }
  for (const t of trines) out.push({ kind: "grand-trine", bodies: t });
  // Kite: a grand trine plus a fourth body opposite one member and sextile the other two.
  for (const t of trines) for (const d of names) {
    if (t.includes(d)) continue;
    for (const opp of t) {
      const others = t.filter((x) => x !== opp);
      if (is(d, opp, "opposition") && others.every((o) => is(d, o, "sextile"))) out.push({ kind: "kite", bodies: [...t, d] });
    }
  }
  // Grand cross: two oppositions whose four ends are linked by squares.
  const tsq = out.filter((p) => p.kind === "t-square");
  const seen = new Set<string>();
  for (const p of tsq) for (const d of names) {
    const [x, y, apex] = p.bodies;
    if ([x, y, apex].includes(d)) continue;
    if (is(apex, d, "opposition") && is(x, d, "square") && is(y, d, "square")) {
      const id = [x, y, apex, d].sort().join("|");
      if (!seen.has(id)) { seen.add(id); out.push({ kind: "grand-cross", bodies: [x, y, apex, d] }); }
    }
  }
  // Stellium: three or more planets in one sign.
  const bySign = new Map<string, string[]>();
  for (const p of planets) bySign.set(p.sign, [...(bySign.get(p.sign) ?? []), p.name]);
  for (const [sign, bodies] of bySign) if (bodies.length >= 3) out.push({ kind: "stellium", bodies, sign });
  return out;
}

// ---------- Fixed stars ------------------------------------------------------------------------
export interface FixedStar { id: string; name: string; ra: number; dec: number; nature: string[]; ptolemy: string; page: number }
const hms = (h: number, m: number, s: number) => (h + m / 60 + s / 3600) * 15;
const dms = (d: number, m: number, s: number) => Math.sign(d || 1) * (Math.abs(d) + m / 60 + s / 3600);

/** Planet natures as Ptolemy gives them (first named = dominant). */
export const FIXED_STARS: FixedStar[] = [
  { id: "alcyone", name: "Alcyone (Pleiades)", ra: hms(3, 47, 29.1), dec: dms(24, 6, 18), nature: ["Moon", "Mars"], ptolemy: "the Pleiades", page: 38 },
  { id: "aldebaran", name: "Aldebaran", ra: hms(4, 35, 55.2), dec: dms(16, 30, 33), nature: ["Mars"], ptolemy: "the bright reddish star of the Hyades (the Torch)", page: 38 },
  { id: "castor", name: "Castor", ra: hms(7, 34, 36.0), dec: dms(31, 53, 18), nature: ["Mercury"], ptolemy: "the preceding head of Gemini (star of Apollo)", page: 38 },
  { id: "pollux", name: "Pollux", ra: hms(7, 45, 18.9), dec: dms(28, 1, 34), nature: ["Mars"], ptolemy: "the following head of Gemini (star of Heracles)", page: 38 },
  { id: "praesepe", name: "Praesepe", ra: hms(8, 40, 24), dec: dms(19, 40, 0), nature: ["Mars", "Moon"], ptolemy: "the cloud-like cluster in the breast of Cancer (the Manger)", page: 38 },
  { id: "regulus", name: "Regulus", ra: hms(10, 8, 22.3), dec: dms(11, 58, 2), nature: ["Mars", "Jupiter"], ptolemy: "the bright star on the heart of Leo", page: 39 },
  { id: "vindemiatrix", name: "Vindemiatrix", ra: hms(13, 2, 10.6), dec: dms(10, 57, 33), nature: ["Saturn", "Mercury"], ptolemy: "the bright star in the northern wing of Virgo", page: 39 },
  { id: "spica", name: "Spica", ra: hms(13, 25, 11.6), dec: dms(-11, 9, 41), nature: ["Venus", "Mars (slightly)"], ptolemy: "Spica", page: 39 },
  { id: "arcturus", name: "Arcturus", ra: hms(14, 15, 39.7), dec: dms(19, 10, 57), nature: ["Mars", "Jupiter"], ptolemy: "the bright reddish star of Boötes", page: 41 },
  { id: "zubenelgenubi", name: "Zubenelgenubi", ra: hms(14, 50, 52.7), dec: dms(-16, 2, 30), nature: ["Jupiter", "Mercury (somewhat)"], ptolemy: "the tips of the Claws (α Librae)", page: 39 },
  { id: "zubeneschamali", name: "Zubeneschamali", ra: hms(15, 17, 0.4), dec: dms(-9, 22, 59), nature: ["Jupiter", "Mercury (somewhat)"], ptolemy: "the tips of the Claws (β Librae)", page: 39 },
  { id: "antares", name: "Antares", ra: hms(16, 29, 24.5), dec: dms(-26, 25, 55), nature: ["Mars", "Jupiter (somewhat)"], ptolemy: "the reddish middle star of Scorpio's body", page: 39 },
  { id: "vega", name: "Vega", ra: hms(18, 36, 56.3), dec: dms(38, 47, 1), nature: ["Venus", "Mercury"], ptolemy: "the stars in Lyra", page: 41 },
  { id: "fomalhaut", name: "Fomalhaut", ra: hms(22, 57, 39.0), dec: dms(-29, 37, 20), nature: ["Venus", "Mercury"], ptolemy: "the bright star in the mouth of Piscis Austrinus", page: 41 },
];

const EPS_J2000 = 23.4392911 * (Math.PI / 180);
const rad = Math.PI / 180;
const norm = (x: number) => ((x % 360) + 360) % 360;

/** Ecliptic longitude of date (J2000 equatorial → ecliptic, then general precession in longitude). */
export function starLongitude(star: Pick<FixedStar, "ra" | "dec">, when: Date): number {
  const a = star.ra * rad, d = star.dec * rad;
  const lon2000 = Math.atan2(Math.sin(a) * Math.cos(EPS_J2000) + Math.tan(d) * Math.sin(EPS_J2000), Math.cos(a)) / rad;
  const T = MakeTime(when).tt / 36525;
  return norm(lon2000 + (5028.796195 * T + 1.1054348 * T * T) / 3600);
}

export const FIXED_STAR_ORB = 1;
export interface StarContact { star: string; starName: string; point: string; orb: number; nature: string[]; ptolemy: string; page: number }

export function fixedStarContacts(points: { name: string; lon: number }[], when: Date): StarContact[] {
  const out: StarContact[] = [];
  for (const s of FIXED_STARS) {
    const sl = starLongitude(s, when);
    for (const p of points) {
      const diff = Math.abs(((p.lon - sl + 540) % 360) - 180);
      if (diff <= FIXED_STAR_ORB) out.push({ star: s.id, starName: s.name, point: p.name, orb: Math.round(diff * 100) / 100, nature: s.nature, ptolemy: s.ptolemy, page: s.page });
    }
  }
  return out.sort((a, b) => a.orb - b.orb);
}
