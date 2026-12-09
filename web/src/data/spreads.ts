/**
 * Spread definitions — one object holds the draw rules (pools) AND the board layout (DIAGRAMS-SPEC §2).
 * Only spreads whose positions are explicitly defined in the knowledge base are included; the source
 * of every position list is cited. Coordinates are on a 0–100 grid. Texts are i18n keys (spread-texts.ts).
 */

export type PoolKind = "full" | "majors" | "minors" | "suit";

export interface LayoutSlot { x: number; y: number; rotate?: 0 | 90 }

export interface SpreadDef {
  id: string;
  source: string;
  reversals: boolean;
  requiresSuit?: boolean;
  /** Papus elaborate: the querent's significator card is placed in the centre, not drawn. */
  significator?: { choices: string[]; slot: LayoutSlot };
  /** Approximate reading time shown in the spread chooser. */
  minutes: number;
  groups: { pool: PoolKind; positions: string[] }[];
  /** One slot per drawn card, in draw order. */
  layout: LayoutSlot[];
  /** The deck is reshuffled between draws, so the same card may come up again (Wirth). */
  allowRepeats?: boolean;
  /** Order in which positions are read, if different from draw order (1-based). */
  readingOrder?: number[];
  /** Cards that belong to the same pile (Seven Star). */
  piles?: number[][];
  /** Position labels are generated (year ahead: months). */
  dynamicLabels?: "months";
  aspect: number; // board height/width ratio
}

const ring = (count: number, r: number, startDeg: number, stepDeg: number, cx = 50, cy = 50): LayoutSlot[] =>
  Array.from({ length: count }, (_, k) => {
    const a = ((startDeg + k * stepDeg) * Math.PI) / 180;
    return { x: round(cx + r * Math.cos(a)), y: round(cy - r * Math.sin(a)) };
  });
const round = (v: number) => Math.round(v * 10) / 10;

/** 13 cards on a wide, flat arc (Lucky Thirteen, the Fan): ellipse rx 47, ry 34 (width units), 165° → 15°, board aspect 0.62. */
const arc13 = (): LayoutSlot[] => Array.from({ length: 13 }, (_, k) => {
  const a = ((165 - k * 12.5) * Math.PI) / 180;
  return { x: round(50 + 47 * Math.cos(a)), y: round((52 - 34 * Math.sin(a)) / 0.62) };
});
const pos = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => `${prefix}-${i + 1}`);

const SPREADS_RAW = {
  single: {
    id: "single", minutes: 2, reversals: true, aspect: 0.6,
    source: "tarot-reading-protocol.md — yes/no: one card (Reed)",
    groups: [{ pool: "full", positions: ["answer"] }],
    layout: [{ x: 50, y: 50 }],
  },
  "past-present-future": {
    id: "past-present-future", minutes: 5, reversals: true, aspect: 0.5,
    source: "buckland-romani-tarot-method.md §3.4 (compact form: one card per pile)",
    groups: [{ pool: "full", positions: ["past", "present", "future"] }],
    layout: [{ x: 20, y: 50 }, { x: 50, y: 50 }, { x: 80, y: 50 }],
  },
  "past-present-future-surprises": {
    id: "past-present-future-surprises", minutes: 7, reversals: true, aspect: 0.8,
    source: "buckland-romani-tarot-method.md §3.4 — past, present, future + top & bottom card as 2 surprises",
    groups: [{ pool: "full", positions: ["past", "present", "future", "surprise-1", "surprise-2"] }],
    layout: [{ x: 20, y: 32 }, { x: 50, y: 32 }, { x: 80, y: 32 }, { x: 35, y: 76 }, { x: 65, y: 76 }],
  },
  "papus-quick": {
    id: "papus-quick", minutes: 8, reversals: true, requiresSuit: true, aspect: 1,
    source: "papus-tarot-of-the-bohemians.md §B — 4 of the question's suit as a cross (4 top, 1 left, 3 right, 2 bottom) + 3 majors as a triangle in the centre",
    groups: [
      { pool: "suit", positions: ["papus-beginning", "papus-apogee", "papus-obstacle", "papus-fall"] },
      // Papus: querent picks 7 majors, the top 3 are laid out. Uniform 3 of the majors has the same distribution.
      { pool: "majors", positions: ["papus-influence-past", "papus-influence-present", "papus-influence-future"] },
    ],
    layout: [{ x: 14, y: 50 }, { x: 50, y: 88 }, { x: 86, y: 50 }, { x: 50, y: 12 }, { x: 50, y: 40 }, { x: 38, y: 60 }, { x: 62, y: 60 }],
  },
  "celtic-cross-buckland": {
    id: "celtic-cross-buckland", minutes: 12, reversals: true, aspect: 0.85,
    source: "buckland-romani-tarot-method.md §3.3 (positions); geometry: standard Waite layout (dean-ultimate-guide-tarot.md)",
    groups: [{ pool: "full", positions: pos("cc-buckland", 10) }],
    layout: [
      { x: 32, y: 50 }, { x: 32, y: 50, rotate: 90 }, { x: 32, y: 18 }, { x: 32, y: 82 }, { x: 10, y: 50 }, { x: 54, y: 50 },
      { x: 84, y: 88 }, { x: 84, y: 63 }, { x: 84, y: 38 }, { x: 84, y: 13 },
    ],
  },
  "celtic-cross-reed": {
    id: "celtic-cross-reed", minutes: 12, reversals: true, aspect: 0.85,
    source: "reed-witches-tarot-qabalistic-method.md §6.3 — 1 centre, 2 across, 3 below, 4 left, 5 above, 6 right, 7–10 right column bottom→top",
    groups: [{ pool: "full", positions: pos("cc-reed", 10) }],
    layout: [
      { x: 32, y: 50 }, { x: 32, y: 50, rotate: 90 }, { x: 32, y: 82 }, { x: 10, y: 50 }, { x: 32, y: 18 }, { x: 54, y: 50 },
      { x: 84, y: 88 }, { x: 84, y: 63 }, { x: 84, y: 38 }, { x: 84, y: 13 },
    ],
  },
  "reed-four-seasons": {
    id: "reed-four-seasons", minutes: 10, reversals: true, aspect: 1,
    source: "reed-witches-tarot-qabalistic-method.md §6.4 — 8 in a circle, 1 left then clockwise; read 1→8→3→2→5→4→7→6",
    groups: [{ pool: "full", positions: pos("seasons", 8) }],
    // 1 left, 2 upper-left, 3 top, 4 upper-right, 5 right, 6 lower-right, 7 bottom, 8 lower-left (clockwise on screen)
    layout: ring(8, 36, 180, -45),
    readingOrder: [1, 8, 3, 2, 5, 4, 7, 6],
  },
  "buckland-seven-star": {
    id: "buckland-seven-star", minutes: 15, reversals: true, aspect: 1,
    source: "buckland-romani-tarot-method.md §3.1 — 21 cards in 7 piles of 3, clockwise from top-right",
    groups: [{ pool: "full", positions: Array.from({ length: 21 }, (_, i) => `star-pile-${Math.floor(i / 3) + 1}`) }],
    layout: ring(7, 37, 90 - 360 / 14, -360 / 7).flatMap((c) => [
      { x: round(c.x - 2.2), y: round(c.y - 2.2) }, { x: c.x, y: c.y }, { x: round(c.x + 2.2), y: round(c.y + 2.2) },
    ]),
    piles: Array.from({ length: 7 }, (_, p) => [p * 3 + 1, p * 3 + 2, p * 3 + 3]),
  },
  "papus-elaborate": {
    id: "papus-elaborate", minutes: 20, reversals: true, aspect: 1,
    source: "papus-tarot-of-the-bohemians.md §C — 12 minors in a circle (1 left, counter-clockwise like the houses), 4 majors facing 1/10/7/4, 3 majors as a central triangle, significator in the centre",
    significator: { choices: ["major-magician", "major-high-priestess"], slot: { x: 50, y: 50 } },
    groups: [
      { pool: "minors", positions: pos("papus-house", 12) },
      { pool: "majors", positions: ["papus-character-beginning", "papus-character-apogee", "papus-character-fall", "papus-character-end", "papus-past", "papus-present", "papus-future"] },
    ],
    layout: [
      ...ring(12, 43, 180, 30), // houses 1..12: 1 left, 4 bottom, 7 right, 10 top
      { x: 24, y: 50 }, { x: 50, y: 24 }, { x: 76, y: 50 }, { x: 50, y: 76 }, // I↔1, II↔10, III↔7, IV↔4
      { x: 50, y: 39 }, { x: 39, y: 58 }, { x: 61, y: 58 },
    ],
  },
  "year-ahead": {
    id: "year-ahead", minutes: 15, reversals: true, aspect: 1, dynamicLabels: "months",
    source: "tarot-reading-protocol.md — Dean: year ahead, 12 months starting from the current month",
    groups: [{ pool: "full", positions: pos("month", 12) }],
    layout: ring(12, 40, 60, -30), // position k at k o'clock
  },
  "wirth-cross": {
    id: "wirth-cross", minutes: 10, reversals: false, aspect: 1, allowRepeats: true,
    source: "Wirth, Le Tarot des imagiers du moyen âge (1927), pp. 266–268 — method of Péladan via de Guaita: 22 majors, reshuffled before each of four draws; for, against, judge, sentence; the synthesis is the sum of their numbers (Fool = 22), digits added if over 22",
    groups: [{ pool: "majors", positions: ["wirth-for", "wirth-against", "wirth-judge", "wirth-sentence"] }],
    layout: [{ x: 22, y: 50 }, { x: 78, y: 50 }, { x: 50, y: 20 }, { x: 50, y: 80 }],
  },
  "waite-42": {
    id: "waite-42", minutes: 40, reversals: true, aspect: 1.03,
    source: "Waite, Pictorial Key to the Tarot (1910), Part III §8 'An Alternative Method' (pp. 121–123): six lines of seven, read right to left from No. 1 of the top line; the Querent (Magician or High Priestess) to the right of the first line",
    significator: { choices: ["major-magician", "major-high-priestess"], slot: { x: 93, y: round(10 / 1.03) } },
    groups: [{ pool: "full", positions: Array.from({ length: 42 }, (_, i) => `w42-${Math.floor(i / 7) + 1}-${(i % 7) + 1}`) }],
    // card No. k of each line sits k places from the right
    layout: Array.from({ length: 42 }, (_, i) => ({ x: round(80 - (i % 7) * 11), y: round((10 + Math.floor(i / 7) * 16.5) / 1.03) })),
  },
  "waite-35": {
    id: "waite-35", minutes: 30, reversals: true, aspect: 1.03,
    source: "Waite, Pictorial Key to the Tarot (1910), Part III §9 'The Method of Reading by Means of Thirty-Five Cards' (p. 124): packets of 7, 6, 5, 4, 2 and 11 cards laid in six lines, read left to right from the top",
    groups: [{ pool: "full", positions: [7, 6, 5, 4, 2, 11].flatMap((n, l) => Array.from({ length: n }, (_, k) => `w35-${l + 1}-${k + 1}`)) }],
    layout: [7, 6, 5, 4, 2, 11].flatMap((n, l) => Array.from({ length: n }, (_, k) => ({ x: round(50 - ((n - 1) * 9) / 2 + k * 9), y: round((10 + l * 16.5) / 1.03) }))),
  },
  "gypsy-seven": {
    id: "gypsy-seven", minutes: 7, reversals: false, aspect: 0.32,
    source: "buckland-romani-tarot-method.md §3.9 — 7 cards in a line to the right of the significator; no reversals (Buckland §1.2)",
    groups: [{ pool: "full", positions: pos("gypsy7", 7) }],
    layout: Array.from({ length: 7 }, (_, i) => ({ x: round(8 + i * 14), y: 50 })),
  },
  "astro-circle": {
    id: "astro-circle", minutes: 15, reversals: false, aspect: 1,
    source: "buckland-romani-tarot-method.md §3.11 — 12 cards in a circle from 9 o'clock, counter-clockwise = the 12 houses",
    groups: [{ pool: "full", positions: pos("house", 12) }],
    layout: ring(12, 40, 180, 30),
  },
  council: {
    id: "council", minutes: 15, reversals: false, aspect: 1.15,
    source: "buckland-romani-tarot-method.md §3.8 — 12 cards around the significator; read in groups 7 → [10,3,9] → 6 → [10,2,12] → [9,1,11] → 5 → [12,4,11] → 8",
    groups: [{ pool: "full", positions: pos("council", 12) }],
    layout: [
      { x: 66, y: 50 }, { x: 34, y: 50 }, { x: 50, y: 30 }, { x: 50, y: 70 }, { x: 88, y: 50 }, { x: 12, y: 50 },
      { x: 50, y: 9 }, { x: 50, y: 91 }, { x: 66, y: 30 }, { x: 34, y: 30 }, { x: 66, y: 70 }, { x: 34, y: 70 },
    ].map((q) => ({ x: q.x, y: round(q.y / 1.15) })),
  },
  "lucky-thirteen": {
    id: "lucky-thirteen", minutes: 12, reversals: false, aspect: 0.62,
    source: "buckland-romani-tarot-method.md §3.5 — 13 cards in a half-circle, read in threes, the last card of each three opening the next: six threes from distant past to distant future",
    groups: [{ pool: "full", positions: pos("lucky13", 13) }],
    layout: arc13(),
  },
  fan: {
    id: "fan", minutes: 12, reversals: false, aspect: 0.62,
    source: "buckland-romani-tarot-method.md §3.6 — 13 cards fanned above the significator, read in fives (last of one five opens the next): past, present, future; then the middle cards 3, 7, 11 together as a summary",
    groups: [{ pool: "full", positions: pos("fan", 13) }],
    layout: arc13(),
  },
  "etteilla-seven": {
    id: "etteilla-seven", minutes: 6, reversals: true, aspect: 0.32,
    source: "papus-tarot-of-the-bohemians.md §6 D, IV — Etteilla's auxiliary method for a precise question (after the Livre de Thoth): shuffle, cut, lay the first 7 in a line; read from the right",
    groups: [{ pool: "full", positions: pos("ett7", 7) }],
    readingOrder: [7, 6, 5, 4, 3, 2, 1],
    layout: Array.from({ length: 7 }, (_, i) => ({ x: round(8 + i * 14), y: 50 })),
  },
  "dean-three-times": {
    id: "dean-three-times", minutes: 4, reversals: true, aspect: 0.5,
    source: "dean-ultimate-guide-tarot.md §3 — 'Ask three times': three cards drawn one at a time while repeating the question, laid left, centre, right; 3 yes = certainly, 2 yes = probably but it takes time, otherwise no (Dean's yes/no/neutral list; reversed = no)",
    groups: [{ pool: "full", positions: pos("yn", 3) }],
    layout: [{ x: 20, y: 50 }, { x: 50, y: 50 }, { x: 80, y: 50 }],
  },
  "dean-tree-of-life": {
    id: "dean-tree-of-life", minutes: 15, reversals: true, aspect: 1.5,
    source: "dean-ultimate-guide-tarot.md §3 — Tree of Life spread: 10 cards on the ten sephiroth, divinatory meanings 1–10 (Reed's Qabalah deepens each position)",
    groups: [{ pool: "full", positions: pos("tree", 10) }],
    layout: [{ x: 50, y: 7 }, { x: 76, y: 19 }, { x: 24, y: 19 }, { x: 76, y: 38 }, { x: 24, y: 38 }, { x: 50, y: 49 }, { x: 76, y: 61 }, { x: 24, y: 61 }, { x: 50, y: 76 }, { x: 50, y: 92 }],
  },
  "dean-chakras": {
    id: "dean-chakras", minutes: 10, reversals: true, aspect: 1.6,
    source: "dean-ultimate-guide-tarot.md §3 — Chakra spread: 7 cards laid from the bottom (root) to the top (crown)",
    groups: [{ pool: "full", positions: pos("chakra", 7) }],
    layout: Array.from({ length: 7 }, (_, i) => ({ x: i % 2 ? 58 : 42, y: round(92 - i * 14) })),
  },
  "dean-week": {
    id: "dean-week", minutes: 8, reversals: true, aspect: 0.32,
    source: "dean-ultimate-guide-tarot.md §3 — Week ahead: one card for each day (the book's non-chronological figure is not legible in our copy, so the cards are laid in day order)",
    groups: [{ pool: "full", positions: pos("day", 7) }],
    layout: Array.from({ length: 7 }, (_, i) => ({ x: round(8 + i * 14), y: 50 })),
  },
  "dean-month": {
    id: "dean-month", minutes: 10, reversals: true, aspect: 0.75,
    source: "dean-ultimate-guide-tarot.md §3 — Month ahead: two cards side by side for each of the four weeks",
    groups: [{ pool: "full", positions: Array.from({ length: 8 }, (_, i) => `week-${Math.floor(i / 2) + 1}-${(i % 2) + 1}`) }],
    layout: Array.from({ length: 8 }, (_, i) => ({ x: round(14 + Math.floor(i / 2) * 24), y: i % 2 ? 72 : 28 })),
  },
  "buckland-sevens": {
    id: "buckland-sevens", minutes: 12, reversals: false, aspect: 1.3,
    source: "buckland-romani-tarot-method.md §3.2 — 'Sevens': every 7th card into a line of 11, then: 7th from the left = past forces (above the significator), leftmost = hopes, rightmost = fears, the next 7th = influence, the middle three of the last seven = final outcome, the other four = forces now at work. Enter the cards in their final places.",
    groups: [{ pool: "full", positions: ["sev-past", "sev-hopes", "sev-fears", "sev-influence", "sev-present-1", "sev-present-2", "sev-present-3", "sev-present-4", "sev-outcome-1", "sev-outcome-2", "sev-outcome-3"] }],
    layout: [{ x: 50, y: 8 }, { x: 26, y: 33 }, { x: 74, y: 33 }, { x: 50, y: 48 }, { x: 20, y: 68 }, { x: 40, y: 68 }, { x: 60, y: 68 }, { x: 80, y: 68 }, { x: 32, y: 90 }, { x: 50, y: 90 }, { x: 68, y: 90 }],
  },
  "buckland-romani-star": {
    id: "buckland-romani-star", minutes: 15, reversals: false, aspect: 1,
    source: "buckland-romani-tarot-method.md §3.10 — Romani Star: 16 cards as a cross around the centre (1/2 sideways right/left, 3/4 upright above/below, outwards 5–12), 13–16 in the quarters, then the 4 set-aside cards 17–20; read in pairs 1+2, 3+4, 5+9, 6+10, 7+11, 8+12, 13+15, 14+16; nearer the centre = stronger or sooner; 17+19 and 18+20 = final outcome",
    groups: [{ pool: "full", positions: pos("rstar", 20) }],
    layout: [
      { x: 62, y: 50, rotate: 90 }, { x: 38, y: 50, rotate: 90 }, { x: 50, y: 36 }, { x: 50, y: 64 },
      { x: 74, y: 50 }, { x: 26, y: 50 }, { x: 50, y: 22, rotate: 90 }, { x: 50, y: 78, rotate: 90 },
      { x: 88, y: 50, rotate: 90 }, { x: 12, y: 50, rotate: 90 }, { x: 50, y: 8 }, { x: 50, y: 92 },
      { x: 76, y: 28 }, { x: 24, y: 28 }, { x: 24, y: 72 }, { x: 76, y: 72 },
      { x: 76, y: 11, rotate: 90 }, { x: 24, y: 11, rotate: 90 }, { x: 24, y: 89, rotate: 90 }, { x: 76, y: 89, rotate: 90 },
    ],
  },
} satisfies Record<string, SpreadDef>;

export type SpreadId = keyof typeof SPREADS_RAW;
export const SPREADS: Record<SpreadId, SpreadDef> = SPREADS_RAW;
export const SPREAD_IDS = Object.keys(SPREADS) as SpreadId[];
export const getSpread = (id: SpreadId): SpreadDef => SPREADS[id];
