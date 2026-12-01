/**
 * The seven planetary squares (kameas), as printed in Agrippa, Three Books of Occult Philosophy II.22
 * (1651 English tr. by J.F.). The arrangements are the standard ones reproduced from Agrippa onward;
 * every square is checked by tests: rows, columns and both diagonals equal the magic constant
 * n(n²+1)/2, and the cells are exactly 1..n².
 * NOTE: Book II is not in the project library (the local Agrippa file holds Book I only).
 * The arrangement must be re-checked against a facsimile before it is cited with a page number.
 */
import type { MagicPlanet } from "./planetary-hours";

export interface Kamea { planet: MagicPlanet; order: number; grid: number[][] }

const g = (s: string, n: number) => {
  const v = s.trim().split(/\s+/).map(Number);
  return Array.from({ length: n }, (_, r) => v.slice(r * n, r * n + n));
};

export const KAMEAS: Kamea[] = [
  { planet: "Saturn", order: 3, grid: g("4 9 2  3 5 7  8 1 6", 3) },
  { planet: "Jupiter", order: 4, grid: g("4 14 15 1  9 7 6 12  5 11 10 8  16 2 3 13", 4) },
  { planet: "Mars", order: 5, grid: g("11 24 7 20 3  4 12 25 8 16  17 5 13 21 9  10 18 1 14 22  23 6 19 2 15", 5) },
  { planet: "Sun", order: 6, grid: g("6 32 3 34 35 1  7 11 27 28 8 30  19 14 16 15 23 24  18 20 22 21 17 13  25 29 10 9 26 12  36 5 33 4 2 31", 6) },
  { planet: "Venus", order: 7, grid: g("22 47 16 41 10 35 4  5 23 48 17 42 11 29  30 6 24 49 18 36 12  13 31 7 25 43 19 37  38 14 32 1 26 44 20  21 39 8 33 2 27 45  46 15 40 9 34 3 28", 7) },
  { planet: "Mercury", order: 8, grid: g("8 58 59 5 4 62 63 1  49 15 14 52 53 11 10 56  41 23 22 44 45 19 18 48  32 34 35 29 28 38 39 25  40 26 27 37 36 30 31 33  17 47 46 20 21 43 42 24  9 55 54 12 13 51 50 16  64 2 3 61 60 6 7 57", 8) },
  { planet: "Moon", order: 9, grid: g("37 78 29 70 21 62 13 54 5  6 38 79 30 71 22 63 14 46  47 7 39 80 31 72 23 55 15  16 48 8 40 81 32 64 24 56  57 17 49 9 41 73 33 65 25  26 58 18 50 1 42 74 34 66  67 27 59 10 51 2 43 75 35  36 68 19 60 11 52 3 44 76  77 28 69 20 61 12 53 4 45", 9) },
];

export const magicConstant = (n: number) => (n * (n * n + 1)) / 2;
export const kameaTotal = (n: number) => (n * n * (n * n + 1)) / 2;

/** True when the grid is a normal magic square of its order. */
export function isMagic(grid: number[][]): boolean {
  const n = grid.length, k = magicConstant(n);
  const cells = grid.flat();
  if (cells.length !== n * n || new Set(cells).size !== n * n || cells.some((c) => c < 1 || c > n * n)) return false;
  for (let i = 0; i < n; i++) {
    if (grid[i].reduce((a, b) => a + b, 0) !== k) return false;
    if (grid.reduce((a, r) => a + r[i], 0) !== k) return false;
  }
  return grid.reduce((a, r, i) => a + r[i], 0) === k && grid.reduce((a, r, i) => a + r[n - 1 - i], 0) === k;
}
