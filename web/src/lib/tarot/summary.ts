/**
 * Spread-level analysis (tarot-synthesis.md §VII; DIAGRAMS-SPEC §2 summary strip).
 * Pure and deterministic: computed from the server's draw only.
 */
import { majorNumber, type DeckId } from "@/lib/engines/tarot/deck";
import { numberToSephira, type SuitId, type TrumpId } from "@/data/correspondences";

export interface SummaryInput { cardId: string; reversed: boolean }

/** Quintessence: sum of the trumps' deck numbers, reduced by digit sum until ≤ 22 (22 is read as the Fool). */
export function quintessence(trumpNumbers: number[]): { sum: number; value: number; path: number[] } | null {
  if (trumpNumbers.length === 0) return null;
  const sum = trumpNumbers.reduce((s, n) => s + n, 0);
  const path = [sum];
  let v = sum;
  while (v > 22) { v = String(v).split("").reduce((s, d) => s + Number(d), 0); path.push(v); }
  return { sum, value: v === 22 ? 0 : v, path };
}

export function spreadSummary(cards: SummaryInput[], deck: DeckId) {
  const majors = cards.filter((c) => c.cardId.startsWith("major-"));
  const minors = cards.filter((c) => !c.cardId.startsWith("major-"));
  const majorsShare = cards.length ? majors.length / cards.length : 0;

  const suitCount: Record<SuitId, number> = { wands: 0, cups: 0, swords: 0, pentacles: 0 };
  const numberCount = new Map<number, number>();
  for (const c of minors) {
    const [suit, r] = c.cardId.split("-") as [SuitId, string];
    suitCount[suit]++;
    const rank = Number(r);
    if (rank <= 10) numberCount.set(rank, (numberCount.get(rank) ?? 0) + 1);
  }
  const maxSuit = Math.max(...Object.values(suitCount));
  const dominantSuits = maxSuit > 0 ? (Object.keys(suitCount) as SuitId[]).filter((s) => suitCount[s] === maxSuit) : [];
  const repeatedNumbers = [...numberCount.entries()].filter(([, k]) => k >= 2)
    .sort((a, b) => b[1] - a[1] || a[0] - b[0])
    .map(([n, count]) => ({ number: n, count, sephira: numberToSephira(n).id }));

  const trumpNumbers = majors
    .map((c) => majorNumber(deck, c.cardId.slice(6) as TrumpId))
    .map((n) => n ?? 0); // Marseille Fool is unnumbered → 0
  const reversedCount = cards.filter((c) => c.reversed).length;

  return {
    total: cards.length,
    majors: majors.length,
    majorsShare,
    strongForces: cards.length > 1 && majorsShare >= 0.5,
    suitCount,
    dominantSuits: dominantSuits.length === 4 ? [] : dominantSuits,
    repeatedNumbers,
    quintessence: quintessence(trumpNumbers),
    reversedCount,
  };
}
export type SpreadSummary = ReturnType<typeof spreadSummary>;
