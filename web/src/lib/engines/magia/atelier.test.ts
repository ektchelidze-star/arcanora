import { describe, expect, it } from "vitest";
import { atelierSlots } from "./atelier";

describe("talisman atelier", () => {
  it("Venus hours on Fridays: 1st, 8th (day) and 3rd, 10th (night) hours", () => {
    const s = atelierSlots("Venus", new Date(2026, 11, 1), 7, 41.7151, 44.8271);
    expect(s.every((x) => x.date.getDay() === 5)).toBe(true);
    expect(s.map((x) => x.hourIndex)).toEqual([0, 7, 14, 21]);
    expect(s[0].start.getTime()).toBeLessThan(s[1].start.getTime());
  });
  it("a month gives four or five Saturdays of Saturn hours", () => {
    const s = atelierSlots("Saturn", new Date(2026, 11, 1), 30, 41.7151, 44.8271);
    const days = new Set(s.map((x) => x.date.toDateString()));
    expect(days.size).toBeGreaterThanOrEqual(4);
    expect(days.size).toBeLessThanOrEqual(5);
  });
});
