import "server-only";
import { z } from "zod";
import { computeDualChart } from "./astrology";
import { BirthSchema } from "@/lib/validation";
import { localToUtc, obliquity, ramc } from "@/lib/engines/astro/ephemeris";
import { HOUSE_SYSTEMS, houseCusps, houseOf, interceptedSigns } from "@/lib/engines/astro/lab/houses";
import {
  compositeMidpoints, lunarReturns, profectionTimeline, progressedChart, progressionEvents, solarReturn, stations,
  synastryAspects, transitsToNatal, zodiacalReleasing,
} from "@/lib/engines/astro/lab/timing";
import { westernChart } from "@/lib/engines/astro/western";

const DAY = 86400_000;
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const LabSchema = z.discriminatedUnion("module", [
  z.object({ module: z.literal("houses"), birth: BirthSchema, system: z.enum(HOUSE_SYSTEMS as [string, ...string[]]) }),
  z.object({ module: z.literal("transits"), birth: BirthSchema, from: isoDate.optional(), to: isoDate.optional() }),
  z.object({ module: z.literal("solar-return"), birth: BirthSchema, year: z.number().int().min(1900).max(2100), location: z.object({ latitude: z.number().min(-89.9).max(89.9), longitude: z.number().min(-180).max(180) }).optional() }),
  z.object({ module: z.literal("lunar-return"), birth: BirthSchema, from: isoDate, to: isoDate }),
  z.object({ module: z.literal("progressions"), birth: BirthSchema, at: isoDate, from: isoDate.optional(), to: isoDate.optional() }),
  z.object({ module: z.literal("profections"), birth: BirthSchema }),
  z.object({ module: z.literal("zodiacal-releasing"), birth: BirthSchema, lot: z.enum(["fortune", "spirit"]), detailFrom: isoDate.optional() }),
  z.object({ module: z.literal("synastry"), birth: BirthSchema, partner: BirthSchema }),
]);
export type LabRequest = z.infer<typeof LabSchema>;

/** Which modules guests may run (general information); the rest needs an account. */
export const GUEST_MODULES = new Set(["houses", "transits", "profections"]);

const toUtc = (b: z.infer<typeof BirthSchema>) => {
  const [y, m, d] = b.date.split("-").map(Number);
  const [hh, mm] = (b.timeAccuracy === "unknown" ? "12:00" : b.time!).split(":").map(Number);
  return localToUtc({ year: y, month: m, day: d, hour: hh, minute: mm }, b.timeZone);
};
const natalPoints = (c: ReturnType<typeof computeDualChart>) => {
  const pts: Record<string, number> = Object.fromEntries(c.western.planets.filter((p) => p.layer === "traditional").map((p) => [p.name, p.lon]));
  if (c.western.angles) { pts.Ascendant = c.western.angles.ascendant; pts.Midheaven = c.western.angles.midheaven; }
  return pts;
};

export function runLab(req: LabRequest, member: boolean, now = new Date()) {
  const natal = computeDualChart(req.birth, { now });
  const utc = toUtc(req.birth);
  const timeKnown = req.birth.timeAccuracy !== "unknown";
  const method = (m: string) => ({ module: req.module, method: m, timeAccuracy: req.birth.timeAccuracy });

  switch (req.module) {
    case "houses": {
      if (!timeKnown) return { ...method("houses need the birth time"), cusps: null };
      const cusps = houseCusps(req.system as (typeof HOUSE_SYSTEMS)[number], ramc(utc, req.birth.longitude), obliquity(utc), req.birth.latitude);
      return {
        ...method(`${req.system} house cusps`), system: req.system, cusps,
        placements: cusps ? natal.western.planets.map((p) => ({ name: p.name, house: houseOf(p.lon, cusps) })) : null,
        intercepted: cusps ? interceptedSigns(cusps) : [],
      };
    }
    case "transits": {
      const from = req.from && member ? new Date(req.from) : now;
      const maxSpan = member ? 732 : 30;
      const to = req.to && member ? new Date(Math.min(new Date(req.to).getTime(), from.getTime() + maxSpan * DAY)) : new Date(from.getTime() + 30 * DAY);
      return {
        ...method("exact transit aspects (daily sampling + bisection to 1 minute), stations"),
        from: from.toISOString(), to: to.toISOString(),
        events: transitsToNatal(natalPoints(natal), from, to),
        stations: stations(from, to),
        limited: !member,
      };
    }
    case "solar-return": {
      const sr = solarReturn(natal.western.planets[0].lon, utc, req.year);
      const loc = req.location ?? { latitude: req.birth.latitude, longitude: req.birth.longitude };
      const chart = westernChart({ utc: sr, latitude: loc.latitude, longitude: loc.longitude, timeAccuracy: "exact" });
      return { ...method("exact Sun return to its natal longitude; chart cast for the chosen location"), moment: sr.toISOString(), location: loc, chart: { angles: chart.angles, cusps: chart.placidusCusps, planets: chart.planets.map((p) => ({ name: p.name, lon: p.lon, formatted: p.formatted, house: p.wholeSignHouse, retrograde: p.retrograde })), aspects: chart.aspects.filter((a) => a.layer !== "minor") } };
    }
    case "lunar-return": {
      const from = new Date(req.from), to = new Date(Math.min(new Date(req.to).getTime(), new Date(req.from).getTime() + 400 * DAY));
      const moon = natal.western.planets.find((p) => p.name === "Moon")!.lon;
      return {
        ...method("exact Moon returns to its natal longitude"),
        returns: lunarReturns(moon, from, to).map((t) => {
          const c = westernChart({ utc: t, latitude: req.birth.latitude, longitude: req.birth.longitude, timeAccuracy: "exact" });
          return { moment: t.toISOString(), ascendant: c.angles?.formatted.ascendant ?? null, moonHouse: c.planets.find((p) => p.name === "Moon")!.wholeSignHouse };
        }),
      };
    }
    case "progressions": {
      const at = new Date(req.at);
      const pc = progressedChart(utc, at, natal.western.angles?.midheaven ?? null, natal.western.planets[0].lon, req.birth.latitude);
      const from = req.from ? new Date(req.from) : new Date(at.getTime() - 365 * DAY);
      const to = req.to ? new Date(Math.min(new Date(req.to).getTime(), from.getTime() + 10 * 365 * DAY)) : new Date(at.getTime() + 5 * 365 * DAY);
      return { ...method("secondary progressions, 1 day = 1 tropical year; MC by solar arc"), chart: pc, events: progressionEvents(utc, from, to, natalPoints(natal)), from: from.toISOString(), to: to.toISOString() };
    }
    case "profections": {
      if (!natal.western.angles) return { ...method("profections need the Ascendant (birth time)"), timeline: null };
      const tl = profectionTimeline(utc, natal.western.angles.ascendant, 100);
      const current = tl.find((p) => new Date(p.start) <= now && new Date(p.end) > now) ?? null;
      const lord = current ? natal.western.planets.find((p) => p.name === current.lordOfYear) : null;
      return {
        ...method("annual profections, whole-sign houses from the Ascendant, birthday boundaries"),
        current, lordNatal: lord ? { formatted: lord.formatted, house: lord.wholeSignHouse, dignity: member ? lord.dignity : undefined, solarPhase: member ? lord.solarPhase : undefined } : null,
        timeline: member ? tl : tl.filter((p) => Math.abs(p.age - (current?.age ?? 0)) <= 2),
      };
    }
    case "zodiacal-releasing": {
      if (!natal.western.lots) return { ...method("zodiacal releasing needs the Lots (birth time)"), periods: null };
      const lotLon = req.lot === "fortune" ? natal.western.lots.fortune : natal.western.lots.spirit;
      const detailFrom = req.detailFrom ? new Date(req.detailFrom) : now;
      return {
        ...method("zodiacal releasing (Valens IV.4–11): 360-day years, levels ÷12; loosing of the bond per modern reconstruction"),
        lot: req.lot, lotLon,
        periods: zodiacalReleasing(lotLon, natal.western.lots.fortune, utc, { years: 90, depth: 3, detailFrom, detailTo: new Date(detailFrom.getTime() + 3 * 365 * DAY) }),
      };
    }
    case "synastry": {
      const other = computeDualChart(req.partner, { now });
      const bodies = (c: typeof natal) => c.western.planets.filter((p) => p.layer === "traditional").map((p): { name: string; lon: number } => ({ name: p.name, lon: p.lon }))
        .concat(c.western.angles ? [{ name: "Ascendant", lon: c.western.angles.ascendant }] : []);
      const A = bodies(natal), B = bodies(other);
      const overlay = (src: typeof A, cusps: number[] | null) => (cusps ? src.map((p) => ({ name: p.name, house: houseOf(p.lon, cusps) })) : null);
      return {
        ...method("synastry: inter-aspects by moiety; overlays in the partner's Placidus houses; composite by shorter-arc midpoints"),
        aspects: synastryAspects(A, B),
        overlaysAinB: overlay(A, other.western.placidusCusps), overlaysBinA: overlay(B, natal.western.placidusCusps),
        composite: compositeMidpoints(A, B),
      };
    }
  }
}
