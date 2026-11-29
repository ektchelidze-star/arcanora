import { describe, expect, it } from "vitest";
import { NAKSHATRA_INFO } from "./nakshatras";

describe("nakshatra data (Harness 1999)", () => {
  it("has 27 complete trilingual entries with a source page", () => {
    expect(NAKSHATRA_INFO).toHaveLength(27);
    for (const n of NAKSHATRA_INFO) {
      for (const l of ["ka", "en", "ru"] as const) { expect(n.symbol[l].length).toBeGreaterThan(1); expect(n.deity[l].length).toBeGreaterThan(1); expect(n.animal[l].length).toBeGreaterThan(1); }
      expect(n.page).toBeGreaterThanOrEqual(33);
    }
  });
  it("traditional gana counts: 9 deva, 9 manushya, 9 rakshasa", () => {
    for (const g of ["deva", "manushya", "rakshasa"]) expect(NAKSHATRA_INFO.filter((n) => n.gana === g)).toHaveLength(9);
  });
  it("glance pages: Ashwini 33, Ashlesha 65, Revati 137", () => {
    expect(NAKSHATRA_INFO[0].page).toBe(33); expect(NAKSHATRA_INFO[8].page).toBe(65); expect(NAKSHATRA_INFO[26].page).toBe(137);
  });
});
