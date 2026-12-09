import { describe, expect, it } from "vitest";
import { TAROT_LESSONS } from "./tarot-academy";

const langs = ["ka", "en", "ru"] as const;
const filled = (t: Record<string, string>) => langs.every((l) => typeof t[l] === "string" && t[l].trim().length > 0);

describe("Tarot Academy content", () => {
  it("has unique lesson ids and covers all five levels", () => {
    const ids = TAROT_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(TAROT_LESSONS.map((l) => l.level))).toEqual(new Set([1, 2, 3, 4, 5]));
  });

  it("every text exists in all three languages", () => {
    for (const l of TAROT_LESSONS) {
      expect(filled(l.title), l.id).toBe(true);
      expect(filled(l.exercise), l.id).toBe(true);
      for (const s of l.sections) { expect(filled(s.h), l.id).toBe(true); s.p.forEach((p) => expect(filled(p), l.id).toBe(true)); }
      l.keys.forEach((k) => expect(filled(k), l.id).toBe(true));
      for (const q of l.quiz) { expect(filled(q.q) && filled(q.why), l.id).toBe(true); q.options.forEach((o) => expect(filled(o), l.id).toBe(true)); }
    }
  });

  it("every quiz answer points to an existing option", () => {
    for (const l of TAROT_LESSONS) for (const q of l.quiz) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
    }
  });
});
