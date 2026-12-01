import { describe, expect, it } from "vitest";
import { aspectText, HOUSE_TEXT, placementText, SIGN_LOC, SIGN_STYLE } from "./placement-texts";

const none = { domicile: false, exaltation: false, detriment: false, fall: false, triplicity: false, term: false, face: false };

describe("placement texts", () => {
  it("covers all 12 signs and houses", () => {
    expect(Object.keys(SIGN_LOC)).toHaveLength(12);
    expect(Object.keys(SIGN_STYLE)).toHaveLength(12);
    expect(Object.keys(HOUSE_TEXT)).toHaveLength(12);
  });
  it("Venus in Pisces, 5th house, exalted", () => {
    const t = placementText({ id: "venus", sign: "pisces", house: 5, retrograde: false, dignity: { ...none, exaltation: true } })!;
    expect(t.title).toBe("ვენერა თევზებში · მე-5 სახლი");
    expect(t.body[0]).toContain("ამაღლებულია");
    expect(t.body[1]).toContain("ვენერას „სიხარულის“ სახლია");
  });
  it("Mars in Libra (detriment), retrograde, no birth time", () => {
    const t = placementText({ id: "mars", sign: "libra", house: null, retrograde: true, dignity: { ...none, detriment: true } })!;
    expect(t.title).toBe("მარსი სასწორში");
    expect(t.body).toHaveLength(1);
    expect(t.body[0]).toContain("ზიანშია");
    expect(t.body[0]).toContain("რეტროგრადულია");
  });
  it("first house ordinal and peregrine", () => {
    const t = placementText({ id: "saturn", sign: "gemini", house: 1, retrograde: false, dignity: none })!;
    expect(t.title).toBe("სატურნი ტყუპებში · 1-ლი სახლი");
    expect(t.body[0]).toContain("მოხეტიალეა");
  });
  it("aspect text", () => {
    const a = aspectText({ a: "sun", b: "saturn", type: "square", orb: 1.234, applying: true })!;
    expect(a.title).toBe("მზე — კვადრატი — სატურნი (1.2°)");
    expect(a.body).toContain("მიახლოებადია");
    expect(aspectText({ a: "sun", b: "northnode", type: "square", orb: 1, applying: false })).toBeNull();
  });
});
