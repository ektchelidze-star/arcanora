/**
 * BaZi (Four Pillars, Zi Ping school) engine — owner 2026-11-29.
 * Notes and sources: public-kb/knowledge/chinese-astrology/bazi/  ·  research/bazi/<book-id>/notes.md
 *
 * Conventions (returned in `settings`, so every chart can be reproduced):
 *  - Year boundary: Lichun (Sun at 315° apparent longitude), not Chinese New Year.
 *  - Month boundaries: the 12 "jie" solar terms (Sun at 315° + 30°·k).
 *  - Day pillar: continuous sexagenary count (JDN + 49) mod 60; 2000-01-01 = 戊午.
 *  - Time: local mean solar time from the birth longitude (option: civil clock time).
 *  - Day boundary: midnight with the Late Rat hour rule (Yap); options: 23:00 (Zi-zheng) or plain midnight.
 *  - Hour stem: Five Rats rule; month stem: Five Tigers rule.
 *  - Luck pillars: forward for yang-year male / yin-year female, otherwise backward;
 *    start age = days to the next / previous jie ÷ 3 (1 day = 4 months).
 */
import { MakeTime, SearchSunLongitude, SunPosition } from "astronomy-engine";

export const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
export const STEM_PINYIN = ["Jia", "Yi", "Bing", "Ding", "Wu", "Ji", "Geng", "Xin", "Ren", "Gui"] as const;
export const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;
export const BRANCH_PINYIN = ["Zi", "Chou", "Yin", "Mao", "Chen", "Si", "Wu", "Wei", "Shen", "You", "Xu", "Hai"] as const;
export const ANIMALS = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"] as const;
export const ELEMENTS = ["Wood", "Fire", "Earth", "Metal", "Water"] as const;
export type Element = (typeof ELEMENTS)[number];

export const stemElement = (s: number): Element => ELEMENTS[Math.floor(s / 2)];
export const stemYang = (s: number) => s % 2 === 0;
const BRANCH_ELEMENT: Element[] = ["Water", "Earth", "Wood", "Wood", "Earth", "Fire", "Fire", "Earth", "Metal", "Metal", "Earth", "Water"];
export const branchElement = (b: number) => BRANCH_ELEMENT[b];
export const branchYang = (b: number) => b % 2 === 0;

/** Hidden stems (藏干), main qi first. */
export const HIDDEN: number[][] = [
  [9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 4, 6], [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0],
];

// ---------- Ten Gods --------------------------------------------------------------------------
export const TEN_GODS = ["Friend", "Rob Wealth", "Eating God", "Hurting Officer", "Indirect Wealth", "Direct Wealth", "Seven Killings", "Direct Officer", "Indirect Resource", "Direct Resource"] as const;
export const TEN_GODS_ZH = ["比肩", "劫財", "食神", "傷官", "偏財", "正財", "七殺", "正官", "偏印", "正印"] as const;
export type TenGod = (typeof TEN_GODS)[number];

/** Relation of `other` stem to the Day Master: produce cycle Wood→Fire→Earth→Metal→Water. */
export function tenGod(dayStem: number, other: number): TenGod {
  const d = Math.floor(dayStem / 2), o = Math.floor(other / 2);
  const rel = (o - d + 5) % 5; // 0 same, 1 DM produces, 2 DM controls, 3 controls DM, 4 produces DM
  const samePolarity = stemYang(dayStem) === stemYang(other);
  return TEN_GODS[rel * 2 + (samePolarity ? 0 : 1)];
}

// ---------- Na Yin ----------------------------------------------------------------------------
export const NA_YIN: { zh: string; en: string; element: Element }[] = [
  ["海中金", "Sea Metal", "Metal"], ["爐中火", "Furnace Fire", "Fire"], ["大林木", "Forest Wood", "Wood"], ["路旁土", "Roadside Earth", "Earth"],
  ["劍鋒金", "Sword Metal", "Metal"], ["山頭火", "Mountain-top Fire", "Fire"], ["澗下水", "Stream Water", "Water"], ["城頭土", "City-wall Earth", "Earth"],
  ["白蠟金", "White Wax Metal", "Metal"], ["楊柳木", "Willow Wood", "Wood"], ["泉中水", "Spring Water", "Water"], ["屋上土", "Rooftop Earth", "Earth"],
  ["霹靂火", "Thunder Fire", "Fire"], ["松柏木", "Pine Wood", "Wood"], ["長流水", "Long River Water", "Water"], ["沙中金", "Sand Metal", "Metal"],
  ["山下火", "Foot-of-Mountain Fire", "Fire"], ["平地木", "Flatland Wood", "Wood"], ["壁上土", "Wall Earth", "Earth"], ["金箔金", "Gold Foil Metal", "Metal"],
  ["覆燈火", "Lamp Fire", "Fire"], ["天河水", "Heavenly River Water", "Water"], ["大驛土", "Highway Earth", "Earth"], ["釵釧金", "Jewellery Metal", "Metal"],
  ["桑柘木", "Mulberry Wood", "Wood"], ["大溪水", "Great Stream Water", "Water"], ["沙中土", "Sand Earth", "Earth"], ["天上火", "Sky Fire", "Fire"],
  ["石榴木", "Pomegranate Wood", "Wood"], ["大海水", "Great Sea Water", "Water"],
].map(([zh, en, element]) => ({ zh, en, element: element as Element }));

// ---------- Pillars ---------------------------------------------------------------------------
export interface Pillar { stem: number; branch: number; cycle: number; label: string }
const pillar = (cycle: number): Pillar => {
  const c = ((cycle % 60) + 60) % 60;
  return { stem: c % 10, branch: c % 12, cycle: c, label: STEMS[c % 10] + BRANCHES[c % 12] };
};
/** Sexagenary index from stem + branch (they must share parity). */
const cycleOf = (stem: number, branch: number) => { for (let k = 0; k < 60; k++) if (k % 10 === stem && k % 12 === branch) return k; throw new Error("bad pair"); };

const sunLon = (d: Date) => SunPosition(MakeTime(d)).elon;
/** Moment of the most recent (dir −1) or next (dir +1) jie solar term. */
export function jieMoment(from: Date, dir: 1 | -1): Date {
  const lon = sunLon(from);
  const k = Math.floor(((lon - 315 + 360) % 360) / 30);
  const target = (315 + 30 * (dir === 1 ? k + 1 : k)) % 360;
  const start = new Date(from.getTime() + (dir === 1 ? 0 : -40 * 86400_000));
  const t = SearchSunLongitude(target, MakeTime(start), 45);
  if (!t) throw new Error("solar term not found");
  return t.date;
}

const jdnFromCivil = (y: number, m: number, d: number) => {
  const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
};
export const dayPillarForDate = (y: number, m: number, d: number) => pillar(jdnFromCivil(y, m, d) + 49);

/**
 * "late-rat" (default): the day changes at midnight; 23:00–24:00 is the Late Rat hour, which keeps the day pillar
 * and takes its stem from the next day (Yap, The Destiny Code, PDF p. 75). "23:00": the whole Rat hour starts the
 * next day (Zi-zheng school). "00:00": midnight, with no late-Rat adjustment.
 */
export type DayBoundary = "late-rat" | "23:00" | "00:00";

export interface BaziInput {
  utc: Date; longitude: number; timeKnown: boolean; sex: "male" | "female";
  timeMode?: "mean-solar" | "clock"; clockOffsetMinutes?: number; dayBoundary?: DayBoundary;
  now?: Date;
}

export function baziChart(input: BaziInput) {
  const timeMode = input.timeMode ?? "mean-solar";
  const dayBoundary = input.dayBoundary ?? "late-rat";
  const offsetMin = timeMode === "mean-solar" ? input.longitude * 4 : (input.clockOffsetMinutes ?? 0);
  const local = new Date(input.utc.getTime() + offsetMin * 60_000); // read with getUTC* = local wall time
  const hour = local.getUTCHours() + local.getUTCMinutes() / 60;

  // Year & month from the Sun (instant-based, independent of local time).
  const lon = sunLon(input.utc);
  const monthIdx = Math.floor(((lon - 315 + 360) % 360) / 30); // 0 = 寅 month
  const civilYear = local.getUTCFullYear();
  // Before Lichun in the civil year → previous BaZi year. Sun 285°–315° (and a January date) = still the old year.
  const beforeLichun = local.getUTCMonth() < 2 && monthIdx >= 10;
  const baziYear = beforeLichun ? civilYear - 1 : civilYear;
  const year = pillar(baziYear - 4);
  const firstMonthStem = ((year.stem % 5) * 2 + 2) % 10; // Five Tigers
  const month = pillar(cycleOf((firstMonthStem + monthIdx) % 10, (monthIdx + 2) % 12));

  // Day: civil date in the chosen local time; Zi hour from 23:00 belongs to the next day.
  let dayDate = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()));
  if (input.timeKnown && dayBoundary === "23:00" && hour >= 23) dayDate = new Date(dayDate.getTime() + 86400_000);
  const day = dayPillarForDate(dayDate.getUTCFullYear(), dayDate.getUTCMonth() + 1, dayDate.getUTCDate());

  let hourP: Pillar | null = null;
  if (input.timeKnown) {
    const hb = Math.floor(((hour + 1) % 24) / 2);
    // Late Rat (夜子, 23:00–24:00) under Yap's convention: same day pillar, hour stem from the next day.
    const stemDay = dayBoundary === "late-rat" && hour >= 23 ? (day.stem + 1) % 10 : day.stem;
    const ziStem = (stemDay % 5) * 2; // Five Rats
    hourP = pillar(cycleOf((ziStem + hb) % 10, hb));
  }

  const pillars = { year, month, day, hour: hourP };
  const dm = day.stem;
  const describe = (p: Pillar | null, isDay = false) => p && ({
    ...p, stemPinyin: STEM_PINYIN[p.stem], branchPinyin: BRANCH_PINYIN[p.branch], animal: ANIMALS[p.branch],
    stemElement: stemElement(p.stem), stemYang: stemYang(p.stem), branchElement: branchElement(p.branch),
    stemGod: isDay ? null : tenGod(dm, p.stem),
    hidden: HIDDEN[p.branch].map((h) => ({ stem: h, label: STEMS[h], element: stemElement(h), god: tenGod(dm, h) })),
    naYin: NA_YIN[Math.floor(p.cycle / 2)],
  });

  // Element count: 8 visible characters (stems + branch main element); hidden stems listed separately.
  const counts: Record<Element, number> = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  for (const p of [year, month, day, hourP]) if (p) { counts[stemElement(p.stem)]++; counts[branchElement(p.branch)]++; }

  // Luck pillars (大運).
  const forward = (stemYang(year.stem) && input.sex === "male") || (!stemYang(year.stem) && input.sex === "female");
  const jie = jieMoment(input.utc, forward ? 1 : -1);
  const days = Math.abs(jie.getTime() - input.utc.getTime()) / 86400_000;
  const startAge = days / 3;
  const luck = Array.from({ length: 9 }, (_, i) => {
    const p = pillar(month.cycle + (forward ? i + 1 : -(i + 1)));
    const age = startAge + i * 10;
    return { ...describe(p)!, startAge: Math.round(age * 10) / 10, startYear: Math.round((input.utc.getUTCFullYear() + age) * 10) / 10 };
  });
  const now = input.now ?? new Date();
  const ageNow = (now.getTime() - input.utc.getTime()) / (365.2425 * 86400_000);
  const currentLuck = luck.filter((l) => l.startAge <= ageNow).at(-1) ?? null;
  const thisYear = now.getUTCFullYear() - (now.getUTCMonth() < 2 && Math.floor(((sunLon(now) - 315 + 360) % 360) / 30) >= 10 ? 1 : 0);

  return {
    settings: { school: "Zi Ping", yearStart: "Lichun (315°)", months: "jie solar terms", timeMode, dayBoundary, luckStart: "3 days = 1 year", engine: "astronomy-engine 2.1.19" },
    pillars: { year: describe(year)!, month: describe(month)!, day: describe(day, true)!, hour: describe(hourP) },
    dayMaster: { stem: dm, label: STEMS[dm], pinyin: STEM_PINYIN[dm], element: stemElement(dm), yang: stemYang(dm) },
    elements: counts,
    interactions: interactions(pillars),
    stars: symbolicStars(pillars),
    luck: { forward, startAge: Math.round(startAge * 10) / 10, pillars: luck, current: currentLuck },
    annual: { year: thisYear, ...describe(pillar(thisYear - 4))! },
    timeSensitive: input.timeKnown ? [] : ["hour pillar", "day pillar near 23:00", "luck start age (minor)"],
  };
}
export type BaziChart = ReturnType<typeof baziChart>;

// ---------- Interactions ----------------------------------------------------------------------
type P4 = { year: Pillar; month: Pillar; day: Pillar; hour: Pillar | null };
const POS = ["year", "month", "day", "hour"] as const;
const pair = (a: number, b: number, x: number, y: number) => (a === x && b === y) || (a === y && b === x);

const SIX_COMBO: [number, number, Element][] = [[0, 1, "Earth"], [2, 11, "Wood"], [3, 10, "Fire"], [4, 9, "Metal"], [5, 8, "Water"], [6, 7, "Fire"]];
const CLASH: [number, number][] = [[0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]];
const HARM: [number, number][] = [[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]];
const DESTRUCTION: [number, number][] = [[0, 9], [3, 6], [4, 1], [7, 10], [2, 11], [5, 8]];
const PUNISH_PAIRS: [number, number][] = [[2, 5], [5, 8], [2, 8], [1, 10], [10, 7], [1, 7], [0, 3]];
const SELF_PUNISH = [4, 6, 9, 11];
const THREE_HARMONY: [number[], Element][] = [[[8, 0, 4], "Water"], [[11, 3, 7], "Wood"], [[2, 6, 10], "Fire"], [[5, 9, 1], "Metal"]];
const DIRECTIONAL: [number[], Element][] = [[[2, 3, 4], "Wood"], [[5, 6, 7], "Fire"], [[8, 9, 10], "Metal"], [[11, 0, 1], "Water"]];
const STEM_COMBO: [number, number, Element][] = [[0, 5, "Earth"], [1, 6, "Metal"], [2, 7, "Water"], [3, 8, "Wood"], [4, 9, "Fire"]];
const STEM_CLASH: [number, number][] = [[0, 6], [1, 7], [2, 8], [3, 9]];

export interface Interaction { kind: string; between: string[]; element?: Element }

export function interactions(p: P4): Interaction[] {
  const list = POS.flatMap((k) => (p[k] ? [{ pos: k, s: p[k]!.stem, b: p[k]!.branch }] : []));
  const out: Interaction[] = [];
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const A = list[i], B = list[j], at = [A.pos, B.pos];
    for (const [x, y, e] of STEM_COMBO) if (pair(A.s, B.s, x, y)) out.push({ kind: "stem-combination", between: at, element: e });
    for (const [x, y] of STEM_CLASH) if (pair(A.s, B.s, x, y)) out.push({ kind: "stem-clash", between: at });
    for (const [x, y, e] of SIX_COMBO) if (pair(A.b, B.b, x, y)) out.push({ kind: "six-combination", between: at, element: e });
    for (const [x, y] of CLASH) if (pair(A.b, B.b, x, y)) out.push({ kind: "clash", between: at });
    for (const [x, y] of HARM) if (pair(A.b, B.b, x, y)) out.push({ kind: "harm", between: at });
    for (const [x, y] of DESTRUCTION) if (pair(A.b, B.b, x, y)) out.push({ kind: "destruction", between: at });
    for (const [x, y] of PUNISH_PAIRS) if (pair(A.b, B.b, x, y)) out.push({ kind: "punishment", between: at });
    if (A.b === B.b && SELF_PUNISH.includes(A.b)) out.push({ kind: "self-punishment", between: at });
  }
  const branchesPresent = (set: number[]) => set.map((b) => list.filter((x) => x.b === b).map((x) => x.pos));
  for (const [set, e] of THREE_HARMONY) {
    const hits = branchesPresent(set);
    const n = hits.filter((h) => h.length).length;
    if (n === 3) out.push({ kind: "three-harmony", between: hits.flat(), element: e });
    else if (n === 2 && hits[1].length) out.push({ kind: "half-three-harmony", between: hits.flat(), element: e }); // must include the middle (cardinal) branch
  }
  for (const [set, e] of DIRECTIONAL) {
    const hits = branchesPresent(set);
    if (hits.every((h) => h.length)) out.push({ kind: "directional", between: hits.flat(), element: e });
  }
  return out;
}

// ---------- Symbolic stars --------------------------------------------------------------------
const NOBLEMAN: number[][] = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [2, 6], [5, 3], [5, 3]];
const ACADEMIC = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3];
const frame = (b: number) => [8, 0, 4].includes(b) ? 0 : [2, 6, 10].includes(b) ? 1 : [5, 9, 1].includes(b) ? 2 : 3; // water, fire, metal, wood frames
const PEACH = [9, 3, 6, 0];
const HORSE = [2, 8, 11, 5];

export function symbolicStars(p: P4) {
  const branches = POS.flatMap((k) => (p[k] ? [{ pos: k, b: p[k]!.branch }] : []));
  const find = (targets: number[]) => branches.filter((x) => targets.includes(x.b)).map((x) => x.pos);
  const dayB = p.day.branch, yearB = p.year.branch;
  return [
    { id: "nobleman", zh: "天乙貴人", basis: "day stem", at: find(NOBLEMAN[p.day.stem]) },
    { id: "academic", zh: "文昌", basis: "day stem", at: find([ACADEMIC[p.day.stem]]) },
    { id: "peach-blossom", zh: "桃花", basis: "year and day branch", at: [...new Set([...find([PEACH[frame(dayB)]]), ...find([PEACH[frame(yearB)]])])] },
    { id: "travelling-horse", zh: "驛馬", basis: "year and day branch", at: [...new Set([...find([HORSE[frame(dayB)]]), ...find([HORSE[frame(yearB)]])])] },
  ];
}
