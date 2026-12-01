/**
 * Manual spread entry (owner decision 2026-11-28, charter §5.4 amendment): the client lays out the
 * cards with a physical deck and enters what came up; the AI interprets exactly these cards.
 * The server validates the entry against the spread definition (pools, uniqueness, significator).
 */
import { z } from "zod";
import { fullDeck, cardName, type DeckId } from "@/lib/engines/tarot/deck";
import { SPREADS, SPREAD_IDS, type SpreadId } from "@/data/spreads";

const CARD_IDS = new Set(fullDeck().map((c) => c.id));

export const ManualSpreadSchema = z.object({
  spread: z.enum(SPREAD_IDS as [SpreadId, ...SpreadId[]]),
  deck: z.enum(["rws", "marseille", "thoth"]),
  question: z.string().trim().min(1).max(1000),
  suit: z.enum(["wands", "cups", "swords", "pentacles"]).optional(),
  significator: z.enum(["major-magician", "major-high-priestess"]).optional(),
  startMonth: z.number().int().min(1).max(12).optional(),
  cards: z.array(z.object({
    position: z.number().int().min(1).max(30),
    cardId: z.string().refine((id) => CARD_IDS.has(id), "Unknown card"),
    reversed: z.boolean(),
  })).min(1).max(30),
});
export type ManualSpreadInput = z.infer<typeof ManualSpreadSchema>;

/** Which cards a position accepts, from the spread's draw groups. */
export function allowedFor(spread: SpreadId, position: number, suit?: string): (cardId: string) => boolean {
  const def = SPREADS[spread];
  let idx = 0;
  for (const g of def.groups) {
    if (position <= idx + g.positions.length) {
      if (g.pool === "majors") return (id) => id.startsWith("major-");
      if (g.pool === "minors") return (id) => !id.startsWith("major-");
      if (g.pool === "suit") return (id) => !!suit && id.startsWith(`${suit}-`);
      return () => true;
    }
    idx += g.positions.length;
  }
  return () => false;
}

export function positionKeys(spread: SpreadId): string[] {
  return SPREADS[spread].groups.flatMap((g) => g.positions);
}

export type ValidationError = { code: "count" | "duplicate" | "pool" | "significator" | "suit" | "position"; position?: number };

/** Validates and returns the canonical layout the AI receives. */
export function validateManualSpread(input: ManualSpreadInput):
  { ok: true; layout: ReturnType<typeof canonical> } | { ok: false; errors: ValidationError[] } {
  const def = SPREADS[input.spread];
  const keys = positionKeys(input.spread);
  const errors: ValidationError[] = [];
  if (def.requiresSuit && !input.suit) errors.push({ code: "suit" });
  if (input.cards.length !== keys.length) errors.push({ code: "count" });
  const seen = new Set<string>();
  const positions = new Set<number>();
  for (const c of input.cards) {
    if (c.position < 1 || c.position > keys.length || positions.has(c.position)) errors.push({ code: "position", position: c.position });
    positions.add(c.position);
    if (seen.has(c.cardId) && !def.allowRepeats) errors.push({ code: "duplicate", position: c.position });
    seen.add(c.cardId);
    if (!allowedFor(input.spread, c.position, input.suit)(c.cardId)) errors.push({ code: "pool", position: c.position });
  }
  if (def.significator) {
    const sig = input.significator ?? def.significator.choices[0];
    if (seen.has(sig)) errors.push({ code: "significator" });
  }
  return errors.length ? { ok: false, errors } : { ok: true, layout: canonical(input) };
}

function canonical(input: ManualSpreadInput) {
  const def = SPREADS[input.spread];
  const keys = positionKeys(input.spread);
  const deck = input.deck as DeckId;
  const byPos = [...input.cards].sort((a, b) => a.position - b.position);
  const card = (id: string) => fullDeck().find((c) => c.id === id)!;
  return {
    source: "entered by the client from a physical deck",
    spread: input.spread,
    spreadSource: def.source,
    readingOrder: def.readingOrder ?? null,
    deck,
    question: input.question,
    suit: input.suit,
    significator: def.significator ? { cardId: input.significator ?? def.significator.choices[0], name: cardName(deck, card(input.significator ?? def.significator.choices[0])) } : undefined,
    startMonth: def.dynamicLabels === "months" ? (input.startMonth ?? null) : undefined,
    cards: byPos.map((c) => ({ position: c.position, positionKey: keys[c.position - 1], cardId: c.cardId, name: cardName(deck, card(c.cardId)), reversed: c.reversed })),
  };
}
