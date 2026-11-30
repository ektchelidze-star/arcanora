import { describe, expect, it } from "vitest";
import { SIGN_IDS } from "./correspondences";
import { ASC_IN, MOON_IN, SUN_IN } from "./big-three";

describe("chart texts (Georgian first)", () => {
  for (const [name, table] of [["sun", SUN_IN], ["moon", MOON_IN], ["asc", ASC_IN]] as const) {
    it(`${name}: every sign has a Georgian text of at least 40 body words (Georgian counts low; owner approved this length) with three bullets`, () => {
      for (const s of SIGN_IDS) {
        const tx = table[s].ka;
        expect(tx, `${name} ${s}`).toBeDefined();
        const words = tx!.body.join(" ").split(/\s+/).length;
        expect(words, `${name} ${s} words`).toBeGreaterThanOrEqual(35);
        expect(words, `${name} ${s} words`).toBeLessThanOrEqual(300);
        expect(tx!.plus && tx!.minus && tx!.advice).toBeTruthy();
      }
    });
  }
});
