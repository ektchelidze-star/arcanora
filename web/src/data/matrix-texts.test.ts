import { describe, expect, it } from "vitest";
import { CODE, ESSENCE, PURPOSE } from "./matrix-texts";

describe("Destiny Matrix readings (А. Матрикс 2022, pp. 46–48, 51–56)", () => {
  it("has a trilingual higher-essence reading for every energy 1–22", () => {
    for (let n = 1; n <= 22; n++) for (const l of ["ka", "en", "ru"] as const) {
      expect(ESSENCE[n]?.[l]?.length).toBeGreaterThan(20);
      expect(CODE[n]?.[l]?.length).toBeGreaterThan(20);
    }
  });

  it("has purpose readings for 3–22 and none for 1–2, as in the source", () => {
    expect(PURPOSE[1]).toBeNull();
    expect(PURPOSE[2]).toBeNull();
    for (let n = 3; n <= 22; n++) for (const l of ["ka", "en", "ru"] as const) expect(PURPOSE[n]?.[l]?.length).toBeGreaterThan(20);
  });
});
