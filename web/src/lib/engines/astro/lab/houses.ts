/**
 * House systems (Astrology Lab). All return 12 cusps (ecliptic longitudes, cusp 1 first).
 * Placidus lives in ../ephemeris.ts; the others are implemented here and regression-tested against
 * Swiss Ephemeris output for the same instant (lab.test.ts).
 *
 * General cusp formula for a house circle with equatorial position R and pole height P:
 *   λ = atan2(sin R, cos R·cos ε − tan P·sin ε)          (P = φ, R = RAMC+90° gives the Ascendant)
 */
import { ascendant, midheaven, norm360, placidusCusps } from "../ephemeris";

export type HouseSystem = "placidus" | "whole-sign" | "equal" | "porphyry" | "regiomontanus" | "campanus" | "koch" | "alcabitius";
export const HOUSE_SYSTEMS: HouseSystem[] = ["placidus", "whole-sign", "equal", "porphyry", "regiomontanus", "campanus", "koch", "alcabitius"];

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

function cuspFrom(R: number, P: number, eps: number) {
  return norm360(deg(Math.atan2(Math.sin(rad(R)), Math.cos(rad(R)) * Math.cos(rad(eps)) - Math.tan(rad(P)) * Math.sin(rad(eps)))));
}

/** Fill houses 4–9 as the opposites of 10–3. Input order: [1, 2, 3, 10, 11, 12]. */
function assemble(c1: number, c2: number, c3: number, c10: number, c11: number, c12: number) {
  const o = (x: number) => norm360(x + 180);
  return [c1, c2, c3, o(c10), o(c11), o(c12), o(c1), o(c2), o(c3), c10, c11, c12];
}

export function houseCusps(system: HouseSystem, ramc: number, eps: number, lat: number): number[] | null {
  const asc = ascendant(ramc, eps, lat);
  const mc = midheaven(ramc, eps);
  switch (system) {
    case "placidus": return placidusCusps(ramc, eps, lat);
    case "whole-sign": { const s = Math.floor(asc / 30) * 30; return Array.from({ length: 12 }, (_, i) => norm360(s + 30 * i)); }
    case "equal": return Array.from({ length: 12 }, (_, i) => norm360(asc + 30 * i));
    case "porphyry": {
      const q1 = norm360(asc - mc) / 3;          // MC → ASC quadrant
      const q2 = norm360(mc + 180 - asc) / 3;    // ASC → IC quadrant
      return assemble(asc, norm360(asc + q2), norm360(asc + 2 * q2), mc, norm360(mc + q1), norm360(mc + 2 * q1));
    }
    case "regiomontanus": {
      // equator trisected from the meridian; pole: tan P = tan φ · sin H
      const c = (H: number) => cuspFrom(ramc + H, deg(Math.atan(Math.tan(rad(lat)) * Math.sin(rad(H)))), eps);
      return assemble(asc, c(120), c(150), mc, c(30), c(60));
    }
    case "campanus": {
      // prime vertical trisected: R = RAMC + atan(cos φ · tan A), sin P = sin φ · sin A
      const c = (A: number) => {
        const H = deg(Math.atan2(Math.cos(rad(lat)) * Math.sin(rad(A)), Math.cos(rad(A))));
        const P = deg(Math.asin(Math.sin(rad(lat)) * Math.sin(rad(A))));
        return cuspFrom(ramc + H, P, eps);
      };
      return assemble(asc, c(120), c(150), mc, c(30), c(60));
    }
    case "koch": {
      // Birthplace (GOH) system: trisect the diurnal semi-arc of the MC degree in time.
      const declMc = deg(Math.asin(Math.sin(rad(eps)) * Math.sin(rad(mc))));
      const x = Math.tan(rad(lat)) * Math.tan(rad(declMc));
      if (Math.abs(x) >= 1) return null;
      const sa = 90 + deg(Math.asin(x)); // diurnal semi-arc of the MC degree
      const a = (dr: number) => ascendant(ramc + dr, eps, lat);
      return assemble(asc, a(sa / 3), a((2 * sa) / 3), mc, a(-(2 * sa) / 3), a(-sa / 3));
    }
    case "alcabitius": {
      // Semi-arcs of the Ascendant degree divided in right ascension.
      const declAsc = deg(Math.asin(Math.sin(rad(eps)) * Math.sin(rad(asc))));
      const x = Math.tan(rad(lat)) * Math.tan(rad(declAsc));
      if (Math.abs(x) >= 1) return null;
      const dsa = 90 + deg(Math.asin(x)), nsa = 180 - dsa;
      const onEcl = (R: number) => cuspFrom(R, 0, eps);
      return assemble(asc, onEcl(ramc + dsa + nsa / 3), onEcl(ramc + dsa + (2 * nsa) / 3), mc, onEcl(ramc + dsa / 3), onEcl(ramc + (2 * dsa) / 3));
    }
  }
}

/** House (1–12) of a longitude for a set of cusps. */
export function houseOf(lon: number, cusps: number[]): number {
  for (let h = 0; h < 12; h++) {
    const span = norm360(cusps[(h + 1) % 12] - cusps[h]);
    if (norm360(lon - cusps[h]) < span) return h + 1;
  }
  return 1;
}

/** Interception: a sign wholly contained in a house (only in unequal quadrant systems). */
export function interceptedSigns(cusps: number[]): number[] {
  const cuspSigns = new Set(cusps.map((c) => Math.floor(c / 30)));
  return Array.from({ length: 12 }, (_, s) => s).filter((s) => !cuspSigns.has(s));
}
