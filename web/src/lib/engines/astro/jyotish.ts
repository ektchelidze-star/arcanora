/**
 * Jyotish extensions on top of vedic.ts (owner 2026-11-29: separate "Vedic Astrology — Jyotish" stream).
 * Sources: BPHS (Santhanam tr.) ch. 6–7 (vargas), ch. 36 ff. (yogas); Raman, Hindu Predictive Astrology;
 * Yogini dasha per standard Parashari practice (BPHS ch. 46 lists it among conditional dashas).
 * Notes per topic: research/vedic-astrology/*  ·  public-kb/knowledge/vedic-astrology/*
 */
import { norm360 } from "./ephemeris";
import { NAKSHATRAS, nakshatra, vedicChart, type Graha, type VedicChart } from "./vedic";

const NAK_SPAN = 360 / 27;
const YEAR_MS = 365.25 * 86400_000;
const r4 = (x: number) => Math.round(x * 1e4) / 1e4;
const isOdd = (sign: number) => sign % 2 === 0; // Aries (0) is odd

// ---------- Divisional charts (BPHS ch. 6) ----------------------------------------------------
// Shodasavarga (16 vargas). Rules verified against Rao, Vedic Astrology: An Integrated Approach §6.2 (PDF pp. 54–60),
// including his worked examples (see jyotish.test.ts).
export const VARGAS = ["D1", "D2", "D3", "D4", "D7", "D9", "D10", "D12", "D16", "D20", "D24", "D27", "D30", "D40", "D45", "D60"] as const;
export type Varga = (typeof VARGAS)[number];

const AR = 0, TA = 1, GE = 2, CN = 3, LE = 4, VI = 5, LI = 6, SC = 7, SG = 8, CP = 9, AQ = 10, PI = 11;
/** movable / fixed / dual → start sign */
const byQuality = (s: number, starts: [number, number, number]) => starts[s % 3];
/** fire / earth / air / water → start sign */
const byElement = (s: number, starts: [number, number, number, number]) => starts[s % 4];

export function vargaSign(varga: Varga, sidLon: number): number {
  const lon = norm360(sidLon);
  const s = Math.floor(lon / 30), d = lon % 30;
  const n = Number(varga.slice(1));
  const part = Math.min(n - 1, Math.floor((d * n) / 30)); // 0-based part within the sign
  const from = (start: number) => (start + part) % 12;
  switch (varga) {
    case "D1": return s;
    // Hora: odd signs 0–15° Sun (Leo), 15–30° Moon (Cancer); even signs reversed.
    case "D2": return (d < 15) === isOdd(s) ? LE : CN;
    case "D3": return (s + part * 4) % 12;                 // 1st, 5th, 9th
    case "D4": return (s + part * 3) % 12;                 // 1st, 4th, 7th, 10th
    case "D7": return from(isOdd(s) ? s : s + 6);          // odd: itself, even: 7th
    case "D9": return from(byElement(s, [AR, CP, LI, CN]));
    case "D10": return from(isOdd(s) ? s : s + 8);         // odd: itself, even: 9th
    case "D12": return from(s);
    case "D16": return from(byQuality(s, [AR, LE, SG]));
    case "D20": return from(byQuality(s, [AR, SG, LE]));
    case "D24": return from(isOdd(s) ? LE : CN);
    case "D27": return from(byElement(s, [AR, CN, LI, CP]));
    case "D30": return isOdd(s)
      ? (d < 5 ? AR : d < 10 ? AQ : d < 18 ? SG : d < 25 ? GE : LI)
      : (d < 5 ? TA : d < 12 ? VI : d < 20 ? PI : d < 25 ? CP : SC);
    case "D40": return from(isOdd(s) ? AR : LI);
    case "D45": return from(byQuality(s, [AR, LE, SG]));
    case "D60": return from(s);
  }
}

// ---------- Yogini dasha -----------------------------------------------------------------------
export const YOGINIS: { name: string; lord: Graha; years: number }[] = [
  { name: "Mangala", lord: "Moon", years: 1 }, { name: "Pingala", lord: "Sun", years: 2 },
  { name: "Dhanya", lord: "Jupiter", years: 3 }, { name: "Bhramari", lord: "Mars", years: 4 },
  { name: "Bhadrika", lord: "Mercury", years: 5 }, { name: "Ulka", lord: "Saturn", years: 6 },
  { name: "Siddha", lord: "Venus", years: 7 }, { name: "Sankata", lord: "Rahu", years: 8 },
];
export interface YoginiPeriod { name: string; lord: Graha; years: number; start: string; end: string }

/** Start yogini = (birth nakshatra number + 3) mod 8 (0 → Sankata); balance by the unelapsed part of the nakshatra. */
export function yoginiDasha(birthUtc: Date, moonSidLon: number, count = 12): YoginiPeriod[] {
  const nak = nakshatra(moonSidLon);
  const first = ((nak.index + 3) % 8 + 7) % 8; // index into YOGINIS (remainder 1 → Mangala)
  let t = birthUtc.getTime() - nak.fractionTraversed * YOGINIS[first].years * YEAR_MS;
  const out: YoginiPeriod[] = [];
  for (let k = 0; k < count; k++) {
    const y = YOGINIS[(first + k) % 8];
    const end = t + y.years * YEAR_MS;
    out.push({ ...y, start: new Date(t).toISOString(), end: new Date(end).toISOString() });
    t = end;
  }
  return out;
}

// ---------- Panchanga --------------------------------------------------------------------------
const TITHI = ["Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami", "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi"];
export const YOGA_NAMES = ["Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma", "Dhriti", "Shula", "Ganda", "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyan", "Parigha", "Shiva", "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti"];
const MOVABLE_KARANA = ["Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", "Vishti"];
const VARA: { name: string; lord: Graha }[] = [
  { name: "Ravivara", lord: "Sun" }, { name: "Somavara", lord: "Moon" }, { name: "Mangalavara", lord: "Mars" },
  { name: "Budhavara", lord: "Mercury" }, { name: "Guruvara", lord: "Jupiter" }, { name: "Shukravara", lord: "Venus" }, { name: "Shanivara", lord: "Saturn" },
];

export function panchanga(sunSid: number, moonSid: number, localWeekday: number) {
  const elong = norm360(moonSid - sunSid);
  const tIdx = Math.floor(elong / 12); // 0..29
  const paksha = tIdx < 15 ? "shukla" : "krishna";
  const inPaksha = tIdx % 15;
  const tithiName = inPaksha === 14 ? (paksha === "shukla" ? "Purnima" : "Amavasya") : TITHI[inPaksha];
  const kIdx = Math.floor(elong / 6); // 0..59
  const karana = kIdx === 0 ? "Kimstughna" : kIdx >= 57 ? ["Shakuni", "Chatushpada", "Naga"][kIdx - 57] : MOVABLE_KARANA[(kIdx - 1) % 7];
  const yIdx = Math.floor(norm360(sunSid + moonSid) / NAK_SPAN);
  return {
    tithi: { number: tIdx + 1, name: tithiName, paksha },
    vara: VARA[localWeekday],
    nakshatra: NAKSHATRAS[Math.floor(moonSid / NAK_SPAN)],
    yoga: { number: yIdx + 1, name: YOGA_NAMES[yIdx] },
    karana,
    note: "Vara is the civil weekday of the birth date; traditional vara runs sunrise to sunrise.",
  };
}

// ---------- Yogas ------------------------------------------------------------------------------
export interface YogaHit { id: string; name: string; present: boolean; basis: string }

const MAHAPURUSHA: [Graha, string][] = [["Mars", "Ruchaka"], ["Mercury", "Bhadra"], ["Jupiter", "Hamsa"], ["Venus", "Malavya"], ["Saturn", "Shasha"]];

export function yogas(v: VedicChart): YogaHit[] {
  const g = (n: Graha) => v.grahas.find((x) => x.name === n)!;
  const signOf = (n: Graha) => Math.floor(g(n).sidLon / 30);
  const kendra = [1, 4, 7, 10];
  const out: YogaHit[] = [];
  for (const [p, name] of MAHAPURUSHA) {
    const x = g(p);
    const strong = x.dignity === "own" || x.dignity === "exalted" || x.dignity === "moolatrikona";
    out.push({ id: name.toLowerCase(), name: `${name} (Pancha Mahapurusha)`, present: v.lagna !== null && strong && kendra.includes(x.houseFromLagna ?? 0),
      basis: `${p} in own/exaltation sign in a kendra from the Lagna (BPHS ch. 75)` });
  }
  const jFromMoon = g("Jupiter").houseFromMoon;
  out.push({ id: "gajakesari", name: "Gajakesari", present: kendra.includes(jFromMoon), basis: "Jupiter in a kendra from the Moon (BPHS ch. 36)" });
  out.push({ id: "budhaditya", name: "Budha-Aditya", present: signOf("Sun") === signOf("Mercury"), basis: "Sun and Mercury in the same sign" });
  out.push({ id: "chandramangala", name: "Chandra-Mangala", present: signOf("Moon") === signOf("Mars"), basis: "Moon and Mars in the same sign" });
  const my = v.moonYogas; // Sunapha/Anapha/Durudhara per Rao §11.3.1–3 (planets other than the Sun; nodes excluded)
  out.push({ id: "sunapha", name: "Sunapha", present: my.sunapha, basis: "planet(s) other than Sun/nodes in the 2nd from the Moon" });
  out.push({ id: "anapha", name: "Anapha", present: my.anapha, basis: "planet(s) other than Sun/nodes in the 12th from the Moon" });
  out.push({ id: "durudhara", name: "Durudhara", present: my.durudhara, basis: "planets in both the 2nd and the 12th from the Moon" });
  // Kemadruma (Rao §11.3.4, PDF p. 109): no planet other than the Sun in the 1st, 2nd or 12th from the Moon,
  // AND no planet other than the Moon in a kendra from the Lagna. Nodes are not counted.
  const real = v.grahas.filter((x) => !["Sun", "Moon", "Rahu", "Ketu"].includes(x.name));
  const nearMoon = real.some((x) => [1, 2, 12].includes(x.houseFromMoon));
  const inKendra = v.lagna !== null && real.concat(g("Sun")).some((x) => kendra.includes(x.houseFromLagna ?? 0));
  out.push({ id: "kemadruma", name: "Kemadruma", present: !nearMoon && !inKendra,
    basis: "no planet but the Sun with or on either side of the Moon, and no planet but the Moon in a kendra from the Lagna (Rao §11.3.4)" });
  // Solar yogas (Rao §11.2, PDF p. 107): planets other than the Moon (nodes not counted) in the 2nd / 12th from the Sun.
  const fromSun = (x: (typeof v.grahas)[number]) => ((Math.floor(x.sidLon / 30) - signOf("Sun") + 12) % 12) + 1;
  const solar = real;
  const vesi = solar.some((x) => fromSun(x) === 2), vosi = solar.some((x) => fromSun(x) === 12);
  out.push({ id: "vesi", name: "Vesi", present: vesi && !vosi, basis: "planet(s) other than the Moon in the 2nd from the Sun" });
  out.push({ id: "vosi", name: "Vosi", present: vosi && !vesi, basis: "planet(s) other than the Moon in the 12th from the Sun" });
  out.push({ id: "ubhayachari", name: "Ubhayachari", present: vesi && vosi, basis: "planets in both the 2nd and the 12th from the Sun" });
  return out;
}

// ---------- Full Jyotish chart -----------------------------------------------------------------
export function jyotishChart(input: Parameters<typeof vedicChart>[0] & { localWeekday: number; now?: Date }) {
  const v = vedicChart(input);
  const now = input.now ?? new Date();
  const sun = v.grahas.find((x) => x.name === "Sun")!, moon = v.grahas.find((x) => x.name === "Moon")!;
  const vargas = Object.fromEntries(VARGAS.map((vg) => [vg, {
    lagna: v.lagna ? vargaSign(vg, v.lagna.sidLon) : null,
    grahas: v.grahas.map((x) => ({ name: x.name, sign: vargaSign(vg, x.sidLon), retrograde: x.retrograde })),
  }])) as Record<Varga, { lagna: number | null; grahas: { name: Graha; sign: number; retrograde: boolean }[] }>;
  const yogini = yoginiDasha(input.utc, moon.sidLon);
  const cur = <T extends { start: string; end: string }>(xs: T[]) => xs.find((x) => new Date(x.start) <= now && new Date(x.end) > now) ?? null;
  const md = cur(v.vimshottari);
  return {
    ...v,
    vargas,
    yogini,
    panchanga: panchanga(sun.sidLon, moon.sidLon, input.localWeekday),
    yogas: yogas(v),
    current: { asOf: now.toISOString(), mahadasha: md, antardasha: md ? cur(md.antardashas) : null, yogini: cur(yogini) },
    ayanamsaDeg: r4(v.settings.ayanamsaValue),
  };
}
export type JyotishChart = ReturnType<typeof jyotishChart>;
