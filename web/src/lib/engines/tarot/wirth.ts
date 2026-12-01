/**
 * Wirth's synthesis arcanum (Le Tarot des imagiers, 1927, pp. 266–268): add the numbers of the four arcana drawn
 * (Marseille order, which Wirth uses: Justice 8, Strength 11; the Fool counts 22). If the total exceeds 22, add its
 * digits ("theosophical reduction") until it is 22 or less. The result names the fifth, central arcanum.
 */
import { majorNumber } from "./deck";

const KEYS = ["fool", "magician", "high-priestess", "empress", "emperor", "hierophant", "lovers", "chariot", "strength", "hermit", "wheel",
  "justice", "hanged-man", "death", "temperance", "devil", "tower", "star", "moon", "sun", "judgement", "world"] as const;
export const wirthNumber = (cardId: string) => {
  const key = cardId.replace(/^major-/, "") as (typeof KEYS)[number];
  return key === "fool" ? 22 : (majorNumber("marseille", key) as number);
};
export function wirthSynthesis(cardIds: string[]): { sum: number; path: number[]; cardId: string } {
  const sum = cardIds.reduce((s, id) => s + wirthNumber(id), 0);
  const path = [sum];
  let n = sum;
  while (n > 22) { n = String(n).split("").reduce((s, d) => s + Number(d), 0); path.push(n); }
  const key = n === 22 ? "fool" : KEYS.find((k) => k !== "fool" && majorNumber("marseille", k) === n)!;
  return { sum, path, cardId: `major-${key}` };
}
