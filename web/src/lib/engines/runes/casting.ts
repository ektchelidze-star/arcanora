/**
 * Rune casting engine. Owner rule (2026-11-29, same as tarot): the querent draws from their own set and enters the
 * runes and orientation; the site never draws. The AI never alters a result. Reversals are an option (Blum's
 * convention), never applied to the nine symmetric runes. The blank rune is a modern addition (Blum 1982) — off by
 * default and labelled non-historical.
 */
import { ELDER } from "./alphabets";
import { SPREADS, type SpreadId } from "./spreads";
export { SPREADS, type SpreadId };

export interface CastRune { position: string; runeId: string; reversed: boolean }
export interface Casting { spread: SpreadId; mode: "physical"; reversals: boolean; blank: boolean; runes: CastRune[]; method: string }

const symmetric = new Set(ELDER.filter((r) => r.symmetric).map((r) => r.id));
const pool = (blank: boolean) => [...ELDER.map((r) => r.id), ...(blank ? ["blank"] : [])];

/** Validate a physical casting: right number of runes, known ids, no duplicates, no reversal on symmetric runes. */
export function physicalCast(spread: SpreadId, entered: { runeId: string; reversed: boolean }[], opts: { reversals: boolean; blank: boolean }): Casting {
  const positions = SPREADS[spread].positions;
  if (entered.length !== positions.length) throw new Error("wrong number of runes for this spread");
  const ok = new Set(pool(opts.blank));
  const seen = new Set<string>();
  const runes = entered.map((e, i) => {
    if (!ok.has(e.runeId)) throw new Error(`unknown rune ${e.runeId}`);
    if (seen.has(e.runeId)) throw new Error(`duplicate rune ${e.runeId}`);
    seen.add(e.runeId);
    return { position: positions[i].key, runeId: e.runeId, reversed: opts.reversals && e.reversed && e.runeId !== "blank" && !symmetric.has(e.runeId) };
  });
  return { spread, mode: "physical", reversals: opts.reversals, blank: opts.blank, runes, method: `${SPREADS[spread].source}; entered by the querent` };
}
