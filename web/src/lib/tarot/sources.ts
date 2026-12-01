import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Source meanings for the AI reader (research layer → interpretation), kept per deck tradition.
 * RWS:   A. E. Waite, The Pictorial Key to the Tarot (1910) — research/tarot/waite-pictorial-key/meanings.json.
 * Thoth: A. Crowley, The Book of Thoth (1944), our paraphrase — research/tarot/crowley-book-of-thoth/meanings.json.
 * Marseille gets neither (charter §5.1: traditions are not interchangeable).
 */
interface WaiteCard { n?: number; title?: string; p: number; up: string; rev: string | null; addUp?: string; addRev?: string | null }
interface WaiteFile { source: string; cards: Record<string, WaiteCard>; symbolism: Record<string, { p: number; text: string }> }
interface ThothCard { p: number; title?: string; attr?: string; core?: string; well?: string; ill?: string | null; note?: string }
interface ThothFile { source: string; method_note: string; cards: Record<string, ThothCard> }

const cache = new Map<string, unknown>();
function load<T>(folder: string): T {
  if (!cache.has(folder)) {
    const kb = process.env.KB_DIR ?? path.resolve(process.cwd(), "..", "public-kb");
    cache.set(folder, JSON.parse(fs.readFileSync(path.resolve(kb, "..", "research", "tarot", folder, "meanings.json"), "utf8")));
  }
  return cache.get(folder) as T;
}

type Entry = { cardId: string; reversed: boolean };

function waiteMeanings(cards: Entry[]) {
  const w = load<WaiteFile>("waite-pictorial-key");
  return {
    source: w.source,
    note: "Waite's recorded meanings: a baseline compiled from earlier cartomancy, modified by position and neighbouring cards. 'additional' is an older, separate layer that Waite says often contradicts the main one.",
    cards: cards.map(({ cardId, reversed }) => {
      const c = w.cards[cardId];
      if (!c) return { cardId, available: false };
      const sym = w.symbolism[cardId];
      return {
        cardId, page: c.p,
        // Trumps: Waite's symbolism (Part II) comes first; the Part III keywords are secondary.
        symbolism: sym ? { page: sym.p, text: sym.text } : undefined,
        meaning: reversed ? (c.rev ?? "Waite gives no reversed meaning for this card.") : c.up,
        additional: (reversed ? c.addRev : c.addUp) ?? undefined,
      };
    }),
  };
}

function thothMeanings(cards: Entry[]) {
  const t = load<ThothFile>("crowley-book-of-thoth");
  return {
    source: t.source,
    note: `${t.method_note} Entries are our paraphrase of Crowley. Courts carry a well-dignified and an ill-dignified side: choose from the neighbouring cards. A 'reversed' flag has no meaning in this tradition.`,
    cards: cards.map(({ cardId }) => {
      const c = t.cards[cardId];
      if (!c) return { cardId, available: false };
      return { cardId, page: c.p, title: c.title, attribution: c.attr, meaning: c.core, wellDignified: c.well, illDignified: c.ill ?? undefined, note: c.note };
    }),
  };
}

export function sourceMeanings(deck: string, cards: Entry[]) {
  if (deck === "rws") return waiteMeanings(cards);
  if (deck === "thoth") return thothMeanings(cards);
  return undefined;
}

/** All 78 cards from both research layers, for the public card dictionary (/tarot/dictionary). */
export function dictionaryData() {
  const w = load<WaiteFile>("waite-pictorial-key"), t = load<ThothFile>("crowley-book-of-thoth");
  const ka = (folder: string, lang = "ka"): Record<string, Record<string, string>> => {
    try { return JSON.parse(fs.readFileSync(path.resolve(process.env.KB_DIR ?? path.resolve(process.cwd(), "..", "public-kb"), "..", "research", "tarot", folder, `meanings.${lang}.json`), "utf8")); }
    catch { return {}; }
  };
  return { waiteSource: w.source, thothSource: t.source, waite: w.cards, symbolism: w.symbolism, thoth: t.cards, waiteKa: ka("waite-pictorial-key"), thothKa: ka("crowley-book-of-thoth"), waiteRu: ka("waite-pictorial-key", "ru"), thothRu: ka("crowley-book-of-thoth", "ru") };
}
