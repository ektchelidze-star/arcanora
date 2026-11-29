/**
 * Server-side tarot draw (charter §5.4, §12.2). Uses the OS CSPRNG (node:crypto).
 * The AI never draws, replaces or redraws cards: it receives the signed DrawResult only.
 */
import { randomInt, randomUUID } from "node:crypto";
import { cardName, fullDeck, type Card, type DeckId, type Suit } from "./deck";
import { getSpread, type SpreadId } from "./spreads";

export interface DrawnCard {
  position: number;
  positionKey: string;
  cardId: string;
  name: string;
  reversed: boolean;
}

export interface DrawResult {
  drawId: string;
  createdAt: string;
  deck: DeckId;
  spread: SpreadId;
  question: string;
  reversalsEnabled: boolean;
  suit?: Suit;
  significator?: { cardId: string; name: string };
  /** Year-ahead spread: month (1–12) of the first position. */
  startMonth?: number;
  cards: DrawnCard[];
  rng: "node:crypto.randomInt (Fisher–Yates)";
}

/** Unbiased Fisher–Yates using a CSPRNG. Exported for testing with an injected RNG. */
export function shuffle<T>(items: T[], rand: (maxExclusive: number) => number = randomInt): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function drawSpread(opts: {
  spread: SpreadId;
  deck: DeckId;
  question: string;
  suit?: Suit;
  significator?: string;
  now?: Date;
  rand?: (maxExclusive: number) => number;
}): DrawResult {
  const def = getSpread(opts.spread);
  if (!def) throw new Error(`Unknown spread: ${opts.spread}`);
  const rand = opts.rand ?? randomInt;
  const deck = fullDeck();
  const used = new Set<string>();
  const cards: DrawnCard[] = [];

  if (def.requiresSuit && !opts.suit) throw new Error(`Spread ${opts.spread} requires a suit (the question's suit)`);

  let significator: DrawResult["significator"];
  if (def.significator) {
    const id = opts.significator ?? def.significator.choices[0];
    if (!def.significator.choices.includes(id)) throw new Error("Invalid significator");
    const card = deck.find((c) => c.id === id)!;
    used.add(id); // the significator is not drawn (Papus: if it comes up it goes to the centre and is replaced)
    significator = { cardId: id, name: cardName(opts.deck, card) };
  }

  for (const group of def.groups) {
    let pool: Card[] = deck.filter((c) => !used.has(c.id));
    if (group.pool === "majors") pool = pool.filter((c) => c.arcana === "major");
    if (group.pool === "suit") pool = pool.filter((c) => c.suit === opts.suit);
    if (group.pool === "minors") pool = pool.filter((c) => c.arcana === "minor");
    if (pool.length < group.positions.length) throw new Error("Pool too small for spread");
    const picked = shuffle(pool, rand).slice(0, group.positions.length);
    for (let k = 0; k < picked.length; k++) {
      const c = picked[k];
      used.add(c.id);
      cards.push({
        position: cards.length + 1,
        positionKey: group.positions[k],
        cardId: c.id,
        name: cardName(opts.deck, c),
        reversed: def.reversals ? rand(2) === 1 : false,
      });
    }
  }

  const now = opts.now ?? new Date();
  return {
    drawId: randomUUID(),
    createdAt: now.toISOString(),
    deck: opts.deck,
    spread: opts.spread,
    question: opts.question,
    reversalsEnabled: def.reversals,
    suit: opts.suit,
    significator,
    startMonth: def.dynamicLabels === "months" ? now.getUTCMonth() + 1 : undefined,
    cards,
    rng: "node:crypto.randomInt (Fisher–Yates)",
  };
}
