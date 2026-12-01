/**
 * MAGIA — Talisman Atelier: deterministic search for the days and hours the sources prescribe.
 * - Key of Solomon I.18 (p. 56): a planet's pentacle is engraved "in the days and hours proper to the Planet".
 * - Key of Solomon I.8 (p. 39): pentacles in general are made in the day and hour of Mercury, the Moon waxing and in an
 *   airy or earthy sign. Both rules are reported; the user sees which conditions each moment meets.
 */
import { calendar, triplicity, type MoonState } from "./calendar";
import { planetaryDay, type MagicPlanet } from "./planetary-hours";

export interface AtelierSlot {
  date: Date; start: Date; end: Date; hourIndex: number; night: boolean;
  moon: MoonState; moonSign: number; moonAirOrEarth: boolean; waxing: boolean;
}

/** Hours of `planet` falling on days ruled by `planet`, within `days` local days from `start`. */
export function atelierSlots(planet: MagicPlanet, start: Date, days: number, lat: number, lon: number): AtelierSlot[] {
  const out: AtelierSlot[] = [];
  for (const d of calendar(start, days)) {
    if (d.ruler !== planet) continue;
    const pd = planetaryDay(d.date.getFullYear(), d.date.getMonth() + 1, d.date.getDate(), lat, lon);
    if (!pd) continue;
    for (const h of pd.hours) {
      if (h.ruler !== planet) continue;
      const tri = triplicity(d.moonSign);
      out.push({ date: d.date, start: h.start, end: h.end, hourIndex: h.index, night: h.night, moon: d.moon, moonSign: d.moonSign,
        moonAirOrEarth: tri === "air" || tri === "earth", waxing: d.moon === "waxing" || d.moon === "full" });
    }
  }
  return out;
}
