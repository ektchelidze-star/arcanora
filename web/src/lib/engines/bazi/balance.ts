import { ELEMENTS, type Element } from "./bazi";
import type { Dir } from "../fengshui/fengshui";

/**
 * Day Master strength by the season of the birth month and the Favourable Element — Joey Yap's
 * beginner method (BaZi – The Destiny Code, 2005: "Strength of the Elements" table p. 142–143 of the PDF;
 * "Finding the Favourable Element" p. 156–162). Deliberately simple: Yap himself calls it the first step,
 * not the full Useful God (Yong Shen) analysis.
 */
export type Season = "spring" | "summer" | "autumn" | "winter";
export type State = "prosperous" | "strong" | "weak" | "trap" | "dead";

/** Month branch (0 = Zi) → season: Yin Mao Chen spring, Si Wu Wei summer, Shen You Xu autumn, Hai Zi Chou winter. */
export const seasonOfBranch = (b: number): Season => (["winter", "winter", "spring", "spring", "spring", "summer", "summer", "summer", "autumn", "autumn", "autumn", "winter"] as const)[b];

/** Yap's table, columns Prosperous · Strong · Weak · Trap · Dead. */
const TABLE: Record<Season, [Element, Element, Element, Element, Element]> = {
  spring: ["Wood", "Fire", "Water", "Metal", "Earth"],
  summer: ["Fire", "Earth", "Wood", "Water", "Metal"],
  autumn: ["Metal", "Water", "Earth", "Fire", "Wood"],
  winter: ["Water", "Wood", "Metal", "Earth", "Fire"],
};
const STATES: State[] = ["prosperous", "strong", "weak", "trap", "dead"];
export const stateOf = (e: Element, s: Season): State => STATES[TABLE[s].indexOf(e)];

const at = (e: Element, k: number) => ELEMENTS[(ELEMENTS.indexOf(e) + k + 5) % 5];
/** Producing cycle Wood→Fire→Earth→Metal→Water; controlling = two steps on. */
export const resourceOf = (e: Element) => at(e, -1); // what produces me
export const controllerOf = (e: Element) => at(e, 3); // what controls me (officer)
export const wealthOf = (e: Element) => at(e, 2); // what I control

/**
 * Weak Day Master → what strengthens it: the Resource (Yap p. 157: weak Wood in summer → Water), then the Companion.
 * Strong Day Master → what makes it useful: the controlling element, fed by the one before it (Yap p. 162:
 * strong Geng in autumn → Fire and Wood).
 */
export function balance(dayMaster: Element, monthBranch: number) {
  const season = seasonOfBranch(monthBranch), state = stateOf(dayMaster, season);
  const strong = state === "prosperous" || state === "strong";
  const favourable: Element[] = strong ? [controllerOf(dayMaster), wealthOf(dayMaster)] : [resourceOf(dayMaster), dayMaster];
  const unfavourable: Element[] = strong ? [resourceOf(dayMaster), dayMaster] : [controllerOf(dayMaster), at(dayMaster, 1)];
  return { season, state, strong, favourable, unfavourable };
}

/** Later Heaven bagua: Zhen E & Xun SE Wood, Li S Fire, Kun SW & Gen NE Earth, Dui W & Qian NW Metal, Kan N Water. */
export const ELEMENT_DIRS: Record<Element, Dir[]> = { Wood: ["E", "SE"], Fire: ["S"], Earth: ["SW", "NE"], Metal: ["W", "NW"], Water: ["N"] };
