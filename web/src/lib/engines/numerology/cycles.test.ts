import { describe, expect, it } from "vitest";
import { monthCalendar, personalCycles, personalYearOf, yearCalendar } from "./cycles";

describe("personal cycles (calendar-year method, reduced to 1–9)", () => {
  it("hand-checked example: born 14 Aug, date 2026-11-30", () => {
    // year: 8 + (1+4) + (2+0+2+6) = 23 → 5 ; month: 5 + (1+1) = 7 ; day: 7 + (3+0) = 10 → 1
    const c = personalCycles(8, 14, 2026, 11, 30);
    expect(c.personalYear.sum).toBe(23);
    expect(c.personalYear.path).toEqual([23, 5]);
    expect(c.personalYear.value).toBe(5);
    expect(c.personalMonth.value).toBe(7);
    expect(c.personalDay.value).toBe(1);
    expect(c.universal.year).toBe(1); // 2+0+2+6 = 10 → 1
  });
  it("no master numbers: 11 and 22 reduce", () => {
    // 2 + 9 + (2+0+0+0)=13? choose: month 9, day 9, year 2002 → 9+9+4 = 22 → 4
    expect(personalYearOf(9, 9, 2002)).toBe(4);
  });
  it("29 February birthdays are accepted; invalid dates are rejected", () => {
    expect(() => personalCycles(2, 29, 2027, 3, 1)).not.toThrow();
    expect(() => personalCycles(2, 30, 2027, 3, 1)).toThrow();
    expect(() => personalCycles(1, 1, 2027, 2, 29)).toThrow();
    expect(() => personalCycles(1, 1, 2028, 2, 29)).not.toThrow();
  });
  it("the nine-year cycle runs 1…9 and contains the selected year at its own position", () => {
    const c = personalCycles(8, 14, 2026, 11, 30);
    expect(c.nineYear.map((x) => x.value)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(c.nineYear[c.personalYear.value - 1].year).toBe(2026);
  });
  it("calendars agree with the single-date result and handle month lengths", () => {
    const c = personalCycles(8, 14, 2026, 11, 30);
    expect(yearCalendar(8, 14, 2026)[10].value).toBe(c.personalMonth.value);
    expect(monthCalendar(8, 14, 2026, 11)[29].value).toBe(c.personalDay.value);
    expect(monthCalendar(8, 14, 2028, 2)).toHaveLength(29);
    expect(monthCalendar(8, 14, 2027, 2)).toHaveLength(28);
  });
});
