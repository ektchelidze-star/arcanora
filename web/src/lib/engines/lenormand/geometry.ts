/**
 * Lenormand layouts and spatial relations — deterministic, independent of the AI (spec §6–§9).
 * The querent lays out their own deck and enters the cards (owner rule); this module only computes relations.
 * Positions are 1-based in reading order (left → right, top → bottom). Coordinates are 0-based {r, c}.
 * Grand Tableau houses: position k is house k (house k is the theme of card k) — the convention Sutton uses.
 */
export type LayoutId = "line3" | "line5" | "line7" | "box9" | "gt9x4" | "gt8x4p4";
export interface Layout { id: LayoutId; rows: number; cols: number; size: number; extra?: number; grid: boolean }

export const LAYOUTS: Record<LayoutId, Layout> = {
  line3: { id: "line3", rows: 1, cols: 3, size: 3, grid: false },
  line5: { id: "line5", rows: 1, cols: 5, size: 5, grid: false },
  line7: { id: "line7", rows: 1, cols: 7, size: 7, grid: false },
  box9: { id: "box9", rows: 3, cols: 3, size: 9, grid: true },
  gt9x4: { id: "gt9x4", rows: 4, cols: 9, size: 36, grid: true },
  // 8×4 plus a row of four (the "cartouche") underneath, read separately.
  gt8x4p4: { id: "gt8x4p4", rows: 4, cols: 8, size: 36, extra: 4, grid: true },
};

export interface Coord { r: number; c: number }
export const coordOf = (L: Layout, pos: number): Coord | null => {
  const i = pos - 1, main = L.rows * L.cols;
  return i < main ? { r: Math.floor(i / L.cols), c: i % L.cols } : null; // cartouche cards have no grid coordinate
};
export const posOf = (L: Layout, { r, c }: Coord) => (r >= 0 && r < L.rows && c >= 0 && c < L.cols ? r * L.cols + c + 1 : null);
const collect = (L: Layout, cs: Coord[]) => cs.map((x) => posOf(L, x)).filter((p): p is number => p !== null);

/** The eight surrounding positions. */
export function neighbours(L: Layout, pos: number) {
  const a = coordOf(L, pos); if (!a) return [];
  const out: Coord[] = [];
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr || dc) out.push({ r: a.r + dr, c: a.c + dc });
  return collect(L, out);
}
export const rowOf = (L: Layout, pos: number) => { const a = coordOf(L, pos); return a ? Array.from({ length: L.cols }, (_, c) => posOf(L, { r: a.r, c })!) : []; };
export const columnOf = (L: Layout, pos: number) => { const a = coordOf(L, pos); return a ? Array.from({ length: L.rows }, (_, r) => posOf(L, { r, c: a.c })!) : []; };
export function diagonalsOf(L: Layout, pos: number) {
  const a = coordOf(L, pos); if (!a) return [];
  const out: Coord[] = [];
  for (const [dr, dc] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) for (let k = 1; k < Math.max(L.rows, L.cols); k++) out.push({ r: a.r + dr * k, c: a.c + dc * k });
  return collect(L, out).sort((x, y) => x - y);
}
/** Knighting: the chess knight's L-shaped jumps. */
export function knightsOf(L: Layout, pos: number) {
  const a = coordOf(L, pos); if (!a) return [];
  const J = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  return collect(L, J.map(([dr, dc]) => ({ r: a.r + dr, c: a.c + dc }))).sort((x, y) => x - y);
}
/** Mirroring: horizontal (same row, opposite side), vertical (same column, opposite row), both (point reflection). */
export function mirrorsOf(L: Layout, pos: number) {
  const a = coordOf(L, pos); if (!a) return null;
  const h = posOf(L, { r: a.r, c: L.cols - 1 - a.c }), v = posOf(L, { r: L.rows - 1 - a.r, c: a.c }), d = posOf(L, { r: L.rows - 1 - a.r, c: L.cols - 1 - a.c });
  return { horizontal: h !== pos ? h : null, vertical: v !== pos ? v : null, diagonal: d !== pos ? d : null };
}
export const corners = (L: Layout) => collect(L, [{ r: 0, c: 0 }, { r: 0, c: L.cols - 1 }, { r: L.rows - 1, c: 0 }, { r: L.rows - 1, c: L.cols - 1 }]);
/** Chebyshev distance (steps a king would take); null for the cartouche. */
export function distance(L: Layout, p: number, q: number) {
  const a = coordOf(L, p), b = coordOf(L, q);
  return a && b ? Math.max(Math.abs(a.r - b.r), Math.abs(a.c - b.c)) : null;
}

// ---------- Validation & houses ---------------------------------------------------------------
/** A laid-out spread: cards[k] is the card number (1–36) at position k+1. */
export function validateSpread(L: Layout, cards: number[]) {
  if (cards.length !== L.size) throw new Error(`this layout needs ${L.size} cards`);
  if (cards.some((n) => !Number.isInteger(n) || n < 1 || n > 36)) throw new Error("cards are numbered 1–36");
  if (new Set(cards).size !== cards.length) throw new Error("a card appears twice");
  return cards;
}

/** Grand Tableau only: house k = position k. Returns where each card sits and which house it occupies. */
export function houseOf(L: Layout, cards: number[], card: number) {
  if (L.size !== 36) return null;
  const pos = cards.indexOf(card) + 1;
  return pos > 0 && pos <= L.rows * L.cols ? pos : null; // the cartouche lies outside the houses
}

/**
 * House chain from a card: the card sits in house h → the card numbered h → the house *that* card sits in → …
 * Stops when a card repeats (a cycle), so it always terminates (at most 36 steps).
 */
export function houseChain(L: Layout, cards: number[], start: number) {
  const chain: { card: number; house: number | null }[] = [];
  const seen = new Set<number>();
  let card = start;
  while (!seen.has(card)) {
    seen.add(card);
    const h = houseOf(L, cards, card);
    chain.push({ card, house: h });
    if (h === null || h === card) break; // in the cartouche, or in its own house
    card = h;
  }
  const last = chain[chain.length - 1];
  const loopsTo = last && last.house !== null && seen.has(last.house) && last.house !== last.card ? last.house : null;
  return { chain, loopsTo, inOwnHouse: last?.house === last?.card };
}

/** Mutual exchange: card A sits in house B while card B sits in house A. */
export function exchanges(L: Layout, cards: number[]) {
  const out: [number, number][] = [];
  for (let a = 1; a <= 36; a++) {
    const hb = houseOf(L, cards, a);
    if (hb && hb > a && houseOf(L, cards, hb) === a) out.push([a, hb]);
  }
  return out;
}

/** Everything a reader looks at around one position. */
export function relationsAt(L: Layout, cards: number[], pos: number) {
  const card = cards[pos - 1];
  return {
    pos, card, coord: coordOf(L, pos),
    neighbours: neighbours(L, pos), row: rowOf(L, pos), column: columnOf(L, pos), diagonals: diagonalsOf(L, pos),
    knights: knightsOf(L, pos), mirrors: mirrorsOf(L, pos),
    house: L.size === 36 ? houseOf(L, cards, card) : null,
    chain: L.size === 36 ? houseChain(L, cards, card) : null,
  };
}
