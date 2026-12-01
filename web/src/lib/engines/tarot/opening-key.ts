/**
 * "The Opening of the Key" (Golden Dawn, Book T; printed by Crowley, The Book of Thoth, pp. 123–125, from The
 * Equinox I:8). Deterministic helper for the counting and pairing the reader does on the cards THEY laid out.
 *
 * Count values (Book of Thoth p. 124): Knights, Queens, Princes 4; Princesses 7; Aces 11; small cards their number;
 * trumps: elemental 3, planetary 9, zodiacal 12. "The counting should include the card from which you count."
 * Pairing: the cards on either side of the Significator, then those outside them, and so on.
 * Documented choices (not spelled out on those pages): the laid-out pack is treated as a ring, and counting stops
 * when it lands on a card already reached (Golden Dawn practice). Court mapping to the site's RWS ranks:
 * Page = Princess (7); Knight, Queen, King = 4.
 */
const ELEMENTAL = new Set(["major-fool", "major-hanged-man", "major-judgement"]); // Air, Water, Fire
const PLANETARY = new Set(["major-magician", "major-high-priestess", "major-empress", "major-wheel", "major-tower", "major-sun", "major-world"]);

export function countValue(cardId: string): number {
  if (cardId.startsWith("major-")) return ELEMENTAL.has(cardId) ? 3 : PLANETARY.has(cardId) ? 9 : 12;
  const rank = Number(cardId.split("-")[1]);
  if (rank === 1) return 11;
  if (rank <= 10) return rank;
  return rank === 11 ? 7 : 4; // Page/Princess 7; Knight, Queen, King 4
}

export type Facing = "left" | "right";
export interface CountStep { index: number; cardId: string; value: number }

/** Counts round the ring from the Significator in the direction it faces. */
export function countFrom(ring: string[], sigIndex: number, facing: Facing): CountStep[] {
  const n = ring.length, dir = facing === "right" ? 1 : -1;
  const seen = new Set<number>([sigIndex]);
  const steps: CountStep[] = [{ index: sigIndex, cardId: ring[sigIndex], value: countValue(ring[sigIndex]) }];
  let cur = sigIndex;
  for (let guard = 0; guard < n * 3; guard++) {
    const v = countValue(ring[cur]);
    const next = (((cur + dir * (v - 1)) % n) + n) % n;
    if (seen.has(next)) break;
    seen.add(next);
    steps.push({ index: next, cardId: ring[next], value: countValue(ring[next]) });
    cur = next;
  }
  return steps;
}

/** Pairs outward from the Significator round the ring; a last unpaired card stands alone. */
export function pairFrom(ring: string[], sigIndex: number): [string, string | null][] {
  const n = ring.length, out: [string, string | null][] = [];
  for (let k = 1; k <= Math.floor((n - 1) / 2); k++) out.push([ring[(sigIndex + k) % n], ring[(sigIndex - k + n) % n]]);
  if ((n - 1) % 2 === 1) out.push([ring[(sigIndex + n / 2) % n], null]);
  return out;
}
