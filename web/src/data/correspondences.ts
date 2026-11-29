/**
 * SINGLE SOURCE OF TRUTH for symbolic correspondences (DIAGRAMS-SPEC §5).
 * Diagrams, engines and the AI prompt all import from here, so picture and text always agree.
 *
 * Every table is cross-checked against the knowledge base:
 *  - Letters, trumps, paths 11–32, sign/planet attributions: knowledge/correspondence-synthesis.md §II (table, GD)
 *  - Thoth exception (Emperor = Tzaddi, Star = Heh): correspondence-synthesis.md §VIII, tarot-synthesis.md §VI
 *  - Soul faculties (Macrobius + Ibn Ezra): correspondence-synthesis.md planet table
 *  - Number → sephira / phase / virtue-vice: tarot-synthesis.md §III
 *  - Number properties (arithmology): kabbalah-hermetic-sources.md §3 (Macrobius I.5–6)
 *  - Courts → element / world: crowley-book-of-thoth.md, reed-witches-tarot-qabalistic-method.md
 *  - Georgian letter values: correspondence-synthesis.md §VII-ბ (table: historical Asomtavruli order)
 * Text is identifiers only; human-readable names live in src/data/names.ts (ka/en/ru).
 */

export type SignId = "aries" | "taurus" | "gemini" | "cancer" | "leo" | "virgo" | "libra" | "scorpio" | "sagittarius" | "capricorn" | "aquarius" | "pisces";
export const SIGN_IDS: SignId[] = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"];

export type PlanetId = "sun" | "moon" | "mercury" | "venus" | "mars" | "jupiter" | "saturn";
export type BodyId = PlanetId | "uranus" | "neptune" | "pluto" | "node" | "southnode" | "asc" | "mc";

export type TrumpId =
  | "fool" | "magician" | "high-priestess" | "empress" | "emperor" | "hierophant" | "lovers" | "chariot"
  | "strength" | "hermit" | "wheel" | "justice" | "hanged-man" | "death" | "temperance" | "devil" | "tower"
  | "star" | "moon" | "sun" | "judgement" | "world";

export type ElementId = "fire" | "earth" | "air" | "water";
export type SuitId = "wands" | "cups" | "swords" | "pentacles";

export const SIGN_ELEMENT: Record<SignId, ElementId> = {
  aries: "fire", taurus: "earth", gemini: "air", cancer: "water", leo: "fire", virgo: "earth",
  libra: "air", scorpio: "water", sagittarius: "fire", capricorn: "earth", aquarius: "air", pisces: "water",
};

export const SIGN_GLYPH: Record<SignId, string> = {
  aries: "♈︎", taurus: "♉︎", gemini: "♊︎", cancer: "♋︎", leo: "♌︎", virgo: "♍︎",
  libra: "♎︎", scorpio: "♏︎", sagittarius: "♐︎", capricorn: "♑︎", aquarius: "♒︎", pisces: "♓︎",
};

export const BODY_GLYPH: Record<BodyId, string> = {
  sun: "☉", moon: "☽", mercury: "☿", venus: "♀", mars: "♂", jupiter: "♃", saturn: "♄",
  uranus: "♅", neptune: "♆", pluto: "♇", node: "☊", southnode: "☋", asc: "AC", mc: "MC",
};

/** Sign → trump (Golden Dawn; signs do not change in Thoth). */
export const SIGN_TRUMP: Record<SignId, TrumpId> = {
  aries: "emperor", taurus: "hierophant", gemini: "lovers", cancer: "chariot", leo: "strength", virgo: "hermit",
  libra: "justice", scorpio: "death", sagittarius: "temperance", capricorn: "devil", aquarius: "star", pisces: "moon",
};

/** Planet → trump (GD double letters). */
export const PLANET_TRUMP: Record<PlanetId, TrumpId> = {
  saturn: "world", jupiter: "wheel", mars: "tower", sun: "sun", venus: "empress", mercury: "magician", moon: "high-priestess",
};

/** Planet → soul faculty: Macrobius (primary) and Ibn Ezra (second layer). Keys into names.ts FACULTY. */
export const PLANET_FACULTY: Record<PlanetId, { macrobius: string; ibnEzra: string }> = {
  saturn: { macrobius: "reason", ibnEzra: "thought" },
  jupiter: { macrobius: "action", ibnEzra: "life" },
  mars: { macrobius: "boldness", ibnEzra: "anger" },
  sun: { macrobius: "perception", ibnEzra: "perception" },
  venus: { macrobius: "desire", ibnEzra: "desire" },
  mercury: { macrobius: "speech", ibnEzra: "understanding" },
  moon: { macrobius: "growth", ibnEzra: "nature" },
};

/** Trump attributions: Hebrew letter (GD), and the sign, planet or element it carries. */
export const TRUMP: Record<TrumpId, { letter: string; letterName: string; attribution: { sign?: SignId; planet?: PlanetId; element?: ElementId } }> = {
  fool: { letter: "א", letterName: "aleph", attribution: { element: "air" } },
  magician: { letter: "ב", letterName: "beth", attribution: { planet: "mercury" } },
  "high-priestess": { letter: "ג", letterName: "gimel", attribution: { planet: "moon" } },
  empress: { letter: "ד", letterName: "daleth", attribution: { planet: "venus" } },
  emperor: { letter: "ה", letterName: "heh", attribution: { sign: "aries" } },
  hierophant: { letter: "ו", letterName: "vav", attribution: { sign: "taurus" } },
  lovers: { letter: "ז", letterName: "zayin", attribution: { sign: "gemini" } },
  chariot: { letter: "ח", letterName: "cheth", attribution: { sign: "cancer" } },
  strength: { letter: "ט", letterName: "teth", attribution: { sign: "leo" } },
  hermit: { letter: "י", letterName: "yod", attribution: { sign: "virgo" } },
  wheel: { letter: "כ", letterName: "kaph", attribution: { planet: "jupiter" } },
  justice: { letter: "ל", letterName: "lamed", attribution: { sign: "libra" } },
  "hanged-man": { letter: "מ", letterName: "mem", attribution: { element: "water" } },
  death: { letter: "נ", letterName: "nun", attribution: { sign: "scorpio" } },
  temperance: { letter: "ס", letterName: "samekh", attribution: { sign: "sagittarius" } },
  devil: { letter: "ע", letterName: "ayin", attribution: { sign: "capricorn" } },
  tower: { letter: "פ", letterName: "peh", attribution: { planet: "mars" } },
  star: { letter: "צ", letterName: "tzaddi", attribution: { sign: "aquarius" } },
  moon: { letter: "ק", letterName: "qoph", attribution: { sign: "pisces" } },
  sun: { letter: "ר", letterName: "resh", attribution: { planet: "sun" } },
  judgement: { letter: "ש", letterName: "shin", attribution: { element: "fire" } },
  world: { letter: "ת", letterName: "tav", attribution: { planet: "saturn", element: "earth" } },
};

export const TRUMP_ORDER: TrumpId[] = [
  "fool", "magician", "high-priestess", "empress", "emperor", "hierophant", "lovers", "chariot", "strength", "hermit", "wheel",
  "justice", "hanged-man", "death", "temperance", "devil", "tower", "star", "moon", "sun", "judgement", "world",
];

/** Trump element (for summaries): from its sign/planet/element attribution. */
export function trumpElement(t: TrumpId): ElementId | null {
  const a = TRUMP[t].attribution;
  if (a.element) return a.element;
  if (a.sign) return SIGN_ELEMENT[a.sign];
  return null; // planets carry no single element
}

// ---------------- Tree of Life ----------------

export const SEPHIROT = [
  { n: 1, id: "kether", x: 0, y: 0 },
  { n: 2, id: "chokmah", x: 1, y: 1 },
  { n: 3, id: "binah", x: -1, y: 1 },
  { n: 4, id: "chesed", x: 1, y: 3 },
  { n: 5, id: "geburah", x: -1, y: 3 },
  { n: 6, id: "tiphareth", x: 0, y: 4 },
  { n: 7, id: "netzach", x: 1, y: 5.5 },
  { n: 8, id: "hod", x: -1, y: 5.5 },
  { n: 9, id: "yesod", x: 0, y: 6.5 },
  { n: 10, id: "malkuth", x: 0, y: 8 },
] as const;
export const DAATH = { id: "daath", x: 0, y: 2 } as const;

export type PathSystem = "gd" | "thoth";

/** Golden Dawn paths 11–32 (= Kaplan's 32 paths numbering in correspondence-synthesis.md). */
const GD_PATHS: { path: number; trump: TrumpId; from: number; to: number }[] = [
  { path: 11, trump: "fool", from: 1, to: 2 }, { path: 12, trump: "magician", from: 1, to: 3 },
  { path: 13, trump: "high-priestess", from: 1, to: 6 }, { path: 14, trump: "empress", from: 2, to: 3 },
  { path: 15, trump: "emperor", from: 2, to: 6 }, { path: 16, trump: "hierophant", from: 2, to: 4 },
  { path: 17, trump: "lovers", from: 3, to: 6 }, { path: 18, trump: "chariot", from: 3, to: 5 },
  { path: 19, trump: "strength", from: 4, to: 5 }, { path: 20, trump: "hermit", from: 4, to: 6 },
  { path: 21, trump: "wheel", from: 4, to: 7 }, { path: 22, trump: "justice", from: 5, to: 6 },
  { path: 23, trump: "hanged-man", from: 5, to: 8 }, { path: 24, trump: "death", from: 6, to: 7 },
  { path: 25, trump: "temperance", from: 6, to: 9 }, { path: 26, trump: "devil", from: 6, to: 8 },
  { path: 27, trump: "tower", from: 7, to: 8 }, { path: 28, trump: "star", from: 7, to: 9 },
  { path: 29, trump: "moon", from: 7, to: 10 }, { path: 30, trump: "sun", from: 8, to: 9 },
  { path: 31, trump: "judgement", from: 8, to: 10 }, { path: 32, trump: "world", from: 9, to: 10 },
];

/**
 * Paths for a system. Thoth swaps Emperor and Star (Emperor = Tzaddi on path 28, Star = Heh on path 15);
 * signs stay the same. Reed's variant is NOT encoded yet: its path table must first be extracted from
 * knowledge/reed-witches-tarot-qabalistic-method.md §7 (open item).
 */
export function paths(system: PathSystem = "gd") {
  if (system === "gd") return GD_PATHS;
  return GD_PATHS.map((p) =>
    p.path === 15 ? { ...p, trump: "star" as TrumpId } : p.path === 28 ? { ...p, trump: "emperor" as TrumpId } : p);
}

export const pathOfTrump = (t: TrumpId, system: PathSystem = "gd") => paths(system).find((p) => p.trump === t)!;

// ---------------- Minor arcana ----------------

/** Native deck elements (RWS, Thoth, Marseille). Reed's swap applies only to the Reed deck (tarot-reading-protocol). */
export const SUIT_ELEMENT: Record<SuitId, ElementId> = { wands: "fire", cups: "water", swords: "air", pentacles: "earth" };

/** Numbered minor → sephira: Ace = 1 Kether … 10 = Malkuth. */
export const numberToSephira = (n: number) => SEPHIROT[n - 1];

/** Court rank (RWS order 11 page, 12 knight, 13 queen, 14 king) → element and world (GD/Thoth). */
export const COURT: Record<number, { element: ElementId; world: "atziluth" | "briah" | "yetzirah" | "assiah" }> = {
  14: { element: "fire", world: "atziluth" },  // RWS King = Thoth Knight
  13: { element: "water", world: "briah" },    // Queen
  12: { element: "air", world: "yetzirah" },   // RWS Knight = Thoth Prince
  11: { element: "earth", world: "assiah" },   // RWS Page = Thoth Princess
};

/** Number table (tarot-synthesis.md §III): phase key and Reed virtue/vice keys → names.ts */
export const NUMBER_TABLE: Record<number, { phase: string; virtue: string; vice: string | null }> = {
  1: { phase: "begin-begin", virtue: "attainment", vice: null },
  2: { phase: "begin-oppose", virtue: "devotion", vice: null },
  3: { phase: "begin-realise", virtue: "silence", vice: "avarice" },
  4: { phase: "oppose-begin", virtue: "obedience", vice: "tyranny" },
  5: { phase: "oppose-oppose", virtue: "courage", vice: "cruelty" },
  6: { phase: "oppose-realise", virtue: "devotion-work", vice: "false-pride" },
  7: { phase: "balance-begin", virtue: "unselfishness", vice: "lust-power" },
  8: { phase: "balance-oppose", virtue: "truthfulness", vice: "falsehood" },
  9: { phase: "balance-realise", virtue: "independence", vice: "idleness" },
  10: { phase: "next-explains", virtue: "discrimination", vice: "inertia" },
};

/**
 * Macrobius' arithmology (Commentary I.5–6) as recorded in kabbalah-hermetic-sources.md §3.
 * Numbers 5 and 9 are NOT described in our current sources: they stay null until Iamblichus'
 * Theology of Arithmetic and Nicomachus (library: status "new") are researched.
 */
export const MACROBIUS_NUMBER: Record<number, string | null> = {
  1: "monad", 2: "first-departure", 3: "beginning-middle-end", 4: "body-elements", 5: null,
  6: "perfect-marriage", 7: "full-virgin", 8: "justice-cube", 9: null,
};

/**
 * Iamblichus, Theology of Arithmetic — read for the numbers Macrobius leaves undescribed
 * (knowledge/iamblichus-theology-arithmetic.md, 2026-11-28). Other numbers: research pending.
 */
export const IAMBLICHUS_NUMBER: Record<number, string | null> = { 5: "pentad", 9: "ennead" };

// ---------------- Georgian numerology ----------------

/**
 * Georgian alphabet numerical values (historical Asomtavruli order), correspondence-synthesis.md §VII-ბ.
 * „უ“ has no numeral of its own (historically the digraph ო + ჳ); convention chosen by the project
 * owner on 2026-11-28: უ = 470 (ო 70 + ჳ 400). See engines/numerology/georgian.ts.
 */
export const GEORGIAN_VALUES: Record<string, number> = {
  "ა": 1, "ბ": 2, "გ": 3, "დ": 4, "ე": 5, "ვ": 6, "ზ": 7, "ჱ": 8, "თ": 9,
  "ი": 10, "კ": 20, "ლ": 30, "მ": 40, "ნ": 50, "ჲ": 60, "ო": 70, "პ": 80, "ჟ": 90,
  "რ": 100, "ს": 200, "ტ": 300, "ჳ": 400, "ფ": 500, "ქ": 600, "ღ": 700, "ყ": 800, "შ": 900,
  "ჩ": 1000, "ც": 2000, "ძ": 3000, "წ": 4000, "ჭ": 5000, "ხ": 6000, "ჴ": 7000, "ჯ": 8000, "ჰ": 9000,
  "ჵ": 10000,
};
