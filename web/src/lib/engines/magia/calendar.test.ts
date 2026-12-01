import { describe, expect, it } from "vitest";
import { calendar, eventsBetween, moonState, triplicity } from "./calendar";

describe("sacred calendar", () => {
  it("moon state from elongation", () => {
    expect(moonState(3)).toBe("conjunction");
    expect(moonState(355)).toBe("conjunction");
    expect(moonState(90)).toBe("waxing");
    expect(moonState(181)).toBe("full");
    expect(moonState(270)).toBe("waning");
  });
  it("triplicities", () => {
    expect([0, 1, 2, 3, 4, 8, 11].map(triplicity)).toEqual(["fire", "earth", "air", "water", "fire", "fire", "water"]);
  });
  it("finds the December 2026 solstice and ~4 Moon quarters in 30 days", () => {
    const ev = eventsBetween(new Date(Date.UTC(2026, 11, 1)), new Date(Date.UTC(2026, 11, 31)));
    const sol = ev.find((e) => e.kind === "decemberSolstice")!;
    expect(sol.at.toISOString().slice(0, 10)).toBe("2026-12-21");
    expect(ev.filter((e) => e.kind !== "decemberSolstice").length).toBeGreaterThanOrEqual(3);
  });
  it("30 consecutive days with weekday rulers in order", () => {
    const c = calendar(new Date(2026, 11, 1), 30);
    expect(c).toHaveLength(30);
    expect(c[0].ruler).toBe("Mars"); // 1 Dec 2026 is a Tuesday
    expect(c[1].ruler).toBe("Mercury");
    // the Moon advances ~12–15° a day
    const step = ((c[1].moonLon - c[0].moonLon) + 360) % 360;
    expect(step).toBeGreaterThan(11); expect(step).toBeLessThan(16);
  });
});
