/**
 * Tarot deck model. Deck traditions are kept distinct (charter §5.1):
 * names and numbering differ between Rider–Waite–Smith, Marseille and Thoth.
 * Methodology: public-kb/knowledge/tarot-reading-protocol.md ("numbering: the number printed on the deck"),
 *              public-kb/knowledge/crowley-book-of-thoth.md (Thoth titles).
 */

export type DeckId = "rws" | "marseille" | "thoth";
export type Suit = "wands" | "cups" | "swords" | "pentacles";

export interface Card {
  /** Stable id independent of deck naming, e.g. "major-08-strength", "cups-03". */
  id: string;
  arcana: "major" | "minor";
  suit?: Suit;
  /** 1–10 pips, 11–14 court (page/knight/queen/king in RWS order). */
  rank?: number;
}

/** Canonical major arcana keyed by RWS identity. */
const MAJORS = [
  "fool", "magician", "high-priestess", "empress", "emperor", "hierophant", "lovers", "chariot",
  "strength", "hermit", "wheel", "justice", "hanged-man", "death", "temperance", "devil", "tower",
  "star", "moon", "sun", "judgement", "world",
] as const;
type MajorKey = (typeof MAJORS)[number];

export const SUITS: Suit[] = ["wands", "cups", "swords", "pentacles"];

export function fullDeck(): Card[] {
  const majors: Card[] = MAJORS.map((k) => ({ id: `major-${k}`, arcana: "major" }));
  const minors: Card[] = SUITS.flatMap((suit) =>
    Array.from({ length: 14 }, (_, i) => ({ id: `${suit}-${String(i + 1).padStart(2, "0")}`, arcana: "minor" as const, suit, rank: i + 1 })),
  );
  return [...majors, ...minors];
}

const MAJOR_NAMES: Record<DeckId, Record<MajorKey, string>> = {
  rws: {
    fool: "The Fool", magician: "The Magician", "high-priestess": "The High Priestess", empress: "The Empress",
    emperor: "The Emperor", hierophant: "The Hierophant", lovers: "The Lovers", chariot: "The Chariot",
    strength: "Strength", hermit: "The Hermit", wheel: "Wheel of Fortune", justice: "Justice",
    "hanged-man": "The Hanged Man", death: "Death", temperance: "Temperance", devil: "The Devil",
    tower: "The Tower", star: "The Star", moon: "The Moon", sun: "The Sun", judgement: "Judgement", world: "The World",
  },
  marseille: {
    fool: "Le Mat", magician: "Le Bateleur", "high-priestess": "La Papesse", empress: "L'Impératrice",
    emperor: "L'Empereur", hierophant: "Le Pape", lovers: "L'Amoureux", chariot: "Le Chariot",
    strength: "La Force", hermit: "L'Hermite", wheel: "La Roue de Fortune", justice: "La Justice",
    "hanged-man": "Le Pendu", death: "L'Arcane sans nom", temperance: "Tempérance", devil: "Le Diable",
    tower: "La Maison Dieu", star: "L'Étoile", moon: "La Lune", sun: "Le Soleil", judgement: "Le Jugement", world: "Le Monde",
  },
  thoth: {
    fool: "The Fool", magician: "The Magus", "high-priestess": "The Priestess", empress: "The Empress",
    emperor: "The Emperor", hierophant: "The Hierophant", lovers: "The Lovers", chariot: "The Chariot",
    strength: "Lust", hermit: "The Hermit", wheel: "Fortune", justice: "Adjustment",
    "hanged-man": "The Hanged Man", death: "Death", temperance: "Art", devil: "The Devil",
    tower: "The Tower", star: "The Star", moon: "The Moon", sun: "The Sun", judgement: "The Aeon", world: "The Universe",
  },
};

/** Printed number. RWS: Strength 8 / Justice 11. Marseille & Thoth: Justice/Adjustment 8, Strength/Lust 11. Marseille Fool unnumbered. */
export function majorNumber(deck: DeckId, key: MajorKey): number | null {
  const idx = MAJORS.indexOf(key);
  if (deck === "marseille" && key === "fool") return null;
  if (deck !== "rws") {
    if (key === "strength") return 11;
    if (key === "justice") return 8;
  }
  return idx;
}

const SUIT_NAMES: Record<DeckId, Record<Suit, string>> = {
  rws: { wands: "Wands", cups: "Cups", swords: "Swords", pentacles: "Pentacles" },
  marseille: { wands: "Bâtons", cups: "Coupes", swords: "Épées", pentacles: "Deniers" },
  thoth: { wands: "Wands", cups: "Cups", swords: "Swords", pentacles: "Disks" },
};
const COURTS: Record<DeckId, string[]> = {
  rws: ["Page", "Knight", "Queen", "King"],
  marseille: ["Valet", "Cavalier", "Reine", "Roi"],
  thoth: ["Princess", "Prince", "Queen", "Knight"],
};

export function cardName(deck: DeckId, card: Card): string {
  if (card.arcana === "major") {
    const key = card.id.replace("major-", "") as MajorKey;
    const n = majorNumber(deck, key);
    return n === null ? MAJOR_NAMES[deck][key] : `${toRoman(n)} · ${MAJOR_NAMES[deck][key]}`;
  }
  const suit = SUIT_NAMES[deck][card.suit!];
  const r = card.rank!;
  if (r <= 10) return `${r === 1 ? "Ace" : r} of ${suit}`;
  return `${COURTS[deck][r - 11]} of ${suit}`;
}

function toRoman(n: number): string {
  if (n === 0) return "0";
  const map: [number, string][] = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let out = "";
  for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
  return out;
}
