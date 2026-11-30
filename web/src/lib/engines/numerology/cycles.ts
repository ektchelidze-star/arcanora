/**
 * Personal year, month and day (Phase II module 06, 2026-11-30). Modern Pythagorean convention, calendar-year method:
 *   personal year  = digits(birth month) + digits(birth day) + digits(calendar year)
 *   personal month = personal year + digits(calendar month)
 *   personal day   = personal month + digits(calendar day)
 * Policy (documented, not mixed):
 *   - every total is reduced to 1–9 by digit sums; no master numbers (same policy as the site's life path);
 *   - the year changes on 1 January (calendar-year method), not on the birthday;
 *   - dates are plain calendar dates in the user's own time zone (the browser supplies "today").
 * Because the digit sum is additive mod 9, reducing parts first or summing all digits gives the same final number.
 */
import { reduceToDigit, reductionPath } from "./georgian";

const digits = (n: number) => String(n).split("").reduce((s, d) => s + Number(d), 0);

export function validDate(y: number, m: number, d: number) {
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
}

export interface CycleStep { label: "year" | "month" | "day"; parts: number[]; sum: number; path: number[]; value: number }
export interface PersonalCycles {
  birth: { month: number; day: number };
  date: { year: number; month: number; day: number };
  personalYear: CycleStep; personalMonth: CycleStep; personalDay: CycleStep;
  universal: { year: number; month: number; day: number };
  /** Position 1–9 of the selected year inside the nine-year cycle, with the calendar years of that cycle. */
  nineYear: { year: number; value: number }[];
  method: string;
}

export const CYCLES_METHOD = "calendar-year Pythagorean; month+day+year digits; reduced to 1–9; no master numbers";

function step(label: CycleStep["label"], parts: number[]): CycleStep {
  const sum = parts.reduce((s, p) => s + p, 0);
  return { label, parts, sum, path: reductionPath(sum), value: reduceToDigit(sum) };
}

export function personalYearOf(birthMonth: number, birthDay: number, year: number) {
  return reduceToDigit(digits(birthMonth) + digits(birthDay) + digits(year));
}

export function personalCycles(birthMonth: number, birthDay: number, year: number, month: number, day: number): PersonalCycles {
  if (!validDate(2000, birthMonth, birthDay)) throw new Error("Invalid birth date"); // leap year accepts 29 Feb
  if (!validDate(year, month, day)) throw new Error("Invalid date");
  const py = step("year", [digits(birthMonth), digits(birthDay), digits(year)]);
  const pm = step("month", [py.value, digits(month)]);
  const pd = step("day", [pm.value, digits(day)]);
  const uy = reduceToDigit(digits(year));
  const start = year - (py.value - 1);
  return {
    birth: { month: birthMonth, day: birthDay }, date: { year, month, day },
    personalYear: py, personalMonth: pm, personalDay: pd,
    universal: { year: uy, month: reduceToDigit(uy + digits(month)), day: reduceToDigit(reduceToDigit(uy + digits(month)) + digits(day)) },
    nineYear: Array.from({ length: 9 }, (_, i) => ({ year: start + i, value: personalYearOf(birthMonth, birthDay, start + i) })),
    method: CYCLES_METHOD,
  };
}

/** Personal month for each month of a year, and personal day for each day of a month (calendar views). */
export const yearCalendar = (bm: number, bd: number, year: number) =>
  Array.from({ length: 12 }, (_, i) => ({ month: i + 1, value: reduceToDigit(personalYearOf(bm, bd, year) + digits(i + 1)) }));
export function monthCalendar(bm: number, bd: number, year: number, month: number) {
  const pm = reduceToDigit(personalYearOf(bm, bd, year) + digits(month));
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return Array.from({ length: days }, (_, i) => ({ day: i + 1, value: reduceToDigit(pm + digits(i + 1)) }));
}
