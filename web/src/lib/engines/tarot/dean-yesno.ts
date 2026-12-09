/**
 * Liz Dean's "ask three times" yes/no method (dean-ultimate-guide-tarot.md §3), Rider–Waite ranks:
 *  - No: Swords 3, 5–10 and the Knight; Cups 5, 7, 8; Pentacles 5; Death, the Devil, the Tower, the Moon.
 *  - Neutral: Swords 4, Cups 4, the Hermit, the Hanged Man.
 *  - Exceptions: Swords 2 or Wands 10 — the answer is not yet known; Wands 5 and 7 — yes, but you will have to fight for it.
 *  - Yes: every other card. Working with reversals, a reversed card counts as no.
 * Verdict: 3 yes = certainly; 2 yes = probably, but it will take time; otherwise no.
 */
export type DeanAnswer = "yes" | "yes-fight" | "no" | "neutral" | "unknown";
export type DeanVerdict = "certainly" | "probably" | "no";

const NO = new Set(["swords-03", "swords-05", "swords-06", "swords-07", "swords-08", "swords-09", "swords-10", "swords-12",
  "cups-05", "cups-07", "cups-08", "pentacles-05", "major-death", "major-devil", "major-tower", "major-moon"]);
const NEUTRAL = new Set(["swords-04", "cups-04", "major-hermit", "major-hanged-man"]);
const UNKNOWN = new Set(["swords-02", "wands-10"]);
const FIGHT = new Set(["wands-05", "wands-07"]);

export function deanAnswer(cardId: string, reversed: boolean): DeanAnswer {
  if (reversed) return "no";
  if (NO.has(cardId)) return "no";
  if (NEUTRAL.has(cardId)) return "neutral";
  if (UNKNOWN.has(cardId)) return "unknown";
  if (FIGHT.has(cardId)) return "yes-fight";
  return "yes";
}

export function deanVerdict(cards: { cardId: string; reversed: boolean }[]): { answers: DeanAnswer[]; yes: number; verdict: DeanVerdict } {
  const answers = cards.map((c) => deanAnswer(c.cardId, c.reversed));
  const yes = answers.filter((a) => a === "yes" || a === "yes-fight").length;
  return { answers, yes, verdict: yes >= 3 ? "certainly" : yes === 2 ? "probably" : "no" };
}
