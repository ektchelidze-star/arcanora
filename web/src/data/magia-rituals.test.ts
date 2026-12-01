import { describe, expect, it } from "vitest";
import { RITUALS } from "./magia-rituals";

describe("ritual archive integrity", () => {
  it("every entry has a source reference, class and all three languages", () => {
    const ids = new Set<string>();
    for (const r of RITUALS) {
      expect(ids.has(r.id), r.id).toBe(false); ids.add(r.id);
      expect(r.source.ref && r.source.pages, r.id).toBeTruthy();
      for (const t of [r.title, r.purpose, ...r.steps, ...r.gaps]) for (const l of ["ka", "en", "ru"] as const) expect(t[l].trim(), `${r.id}/${l}`).not.toBe("");
    }
  });
  it("verbatim words only from public-domain editions; archival entries publish no steps", () => {
    for (const r of RITUALS) {
      if (r.words?.length) expect(r.source.publicDomain, r.id).toBe(true);
      if (r.archival) expect(r.steps, r.id).toHaveLength(0);
    }
  });
});
