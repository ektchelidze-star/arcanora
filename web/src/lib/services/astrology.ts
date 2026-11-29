import "server-only";
import { localToUtc } from "@/lib/engines/astro/ephemeris";
import { firdaria, planetaryHour, profection, westernChart } from "@/lib/engines/astro/western";
import { vedicChart } from "@/lib/engines/astro/vedic";
import { chartPatterns, fixedStarContacts, FIXED_STAR_ORB } from "@/lib/engines/astro/lab/features";
import { lifePath, nameNumber } from "@/lib/engines/numerology/georgian";
import type { BirthData } from "@/lib/validation";

/** Business logic: birth data → both charts, timing and metric tiles, with reproducible settings (charter §4.6). */
export function computeDualChart(b: BirthData, opts: { name?: string; now?: Date } = {}) {
  const now = opts.now ?? new Date();
  const [y, m, d] = b.date.split("-").map(Number);
  // Unknown time → noon local, flagged (minimises the maximum Moon error to ~6.5°).
  const [hh, mm] = (b.timeAccuracy === "unknown" ? "12:00" : b.time!).split(":").map(Number);
  const utc = localToUtc({ year: y, month: m, day: d, hour: hh, minute: mm }, b.timeZone);
  const input = { utc, latitude: b.latitude, longitude: b.longitude, timeAccuracy: b.timeAccuracy };

  const western = westernChart(input);
  const vedic = vedicChart(input);

  const ageYears = Math.max(0, Math.floor((now.getTime() - utc.getTime()) / (365.2425 * 86400_000)));
  const timing = {
    asOf: now.toISOString(),
    ageYears,
    profection: western.angles ? profection(western.angles.ascendant, ageYears) : null,
    firdaria: western.isDayChart !== null ? firdaria(utc, western.isDayChart).filter((f) => new Date(f.end) > new Date(now.getTime() - 20 * 365 * 86400_000)) : null,
    currentDasha: (() => {
      const md = vedic.vimshottari.find((x) => new Date(x.start) <= now && new Date(x.end) > now);
      const ad = md?.antardashas.find((x) => new Date(x.start) <= now && new Date(x.end) > now);
      return md ? { mahadasha: md.lord, mahaStart: md.start, mahaEnd: md.end, antardasha: ad?.lord ?? null, antarStart: ad?.start, antarEnd: ad?.end } : null;
    })(),
  };

  let name: ReturnType<typeof nameNumber> | null = null;
  if (opts.name?.trim()) { try { name = nameNumber(opts.name); } catch { name = null; } }

  const metrics = {
    lifePath: lifePath(y, m, d),
    nameNumber: name,
    hourLord: b.timeAccuracy === "unknown" ? null : planetaryHour(utc, b.latitude, b.longitude),
    chartRuler: western.chartRuler,
  };

  const points = [...western.planets.map((p) => ({ name: p.name as string, lon: p.lon })),
    ...(western.angles ? [{ name: "Ascendant", lon: western.angles.ascendant }, { name: "Midheaven", lon: western.angles.midheaven }] : [])];
  const features = {
    patterns: chartPatterns(western.aspects, western.planets.map((p) => ({ name: p.name, sign: p.sign }))),
    fixedStars: fixedStarContacts(points, utc),
    settings: { patterns: "modern layer, built from the engine's aspects (incl. minor quincunx)", fixedStars: `Ptolemy, Tetrabiblos I.9 natures; conjunction in longitude ≤ ${FIXED_STAR_ORB}°` },
  };

  return {
    features,
    birth: { localDate: b.date, localTime: b.timeAccuracy === "unknown" ? null : b.time, timeZone: b.timeZone, timeAccuracy: b.timeAccuracy, utc: utc.toISOString(), latitude: b.latitude, longitude: b.longitude, assumedNoon: b.timeAccuracy === "unknown" },
    western,
    vedic,
    timing,
    metrics,
  };
}
export type FullChart = ReturnType<typeof computeDualChart>;

/**
 * Guest view (owner decision 2026-11-28): the general picture only — wheel, planets in signs, angles,
 * aspects, life path and chart ruler. Houses' topics, dignities, sect, the sidereal/Vedic layer,
 * timing techniques and the AI reading require an account. Enforced here, on the server.
 */
export function forGuest(c: FullChart) {
  return {
    access: "guest" as const,
    birth: { ...c.birth },
    western: {
      settings: c.western.settings,
      input: c.western.input,
      timeSensitive: c.western.timeSensitive,
      isDayChart: null,
      angles: c.western.angles,
      placidusCusps: c.western.placidusCusps,
      planets: c.western.planets.map((p) => ({
        name: p.name, layer: p.layer, lon: p.lon, lat: p.lat, formatted: p.formatted, sign: p.sign, degree: p.degree,
        speed: p.speed, retrograde: p.retrograde, wholeSignHouse: null, quadrantHouse: null, angularity: null,
      })),
      nodes: c.western.nodes,
      aspects: c.western.aspects,
      chartRuler: c.western.chartRuler,
    },
    vedic: null,
    timing: null,
    // Patterns are part of the general picture; fixed-star contacts are a member detail.
    features: { patterns: c.features.patterns, fixedStars: null, settings: c.features.settings },
    metrics: { lifePath: c.metrics.lifePath, nameNumber: null, hourLord: null, chartRuler: c.metrics.chartRuler },
  };
}

export type GuestChart = ReturnType<typeof forGuest>;
export type DualChart = (FullChart & { access: "member" }) | GuestChart;
