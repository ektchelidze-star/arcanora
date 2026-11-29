import { describe, expect, it } from "vitest";
import { lifePath, nameNumber, reduceToDigit } from "./georgian";

describe("Georgian numerology", () => {
  it("uses the traditional alphabetic values from the synthesis", () => {
    // ა1 ბ2 ი10 კ20 რ100 ს200 ტ300 ჭ5000 (correspondence-synthesis.md VII-ბ.2)
    expect(nameNumber("აბ").total).toBe(3);
    expect(nameNumber("იკ").total).toBe(30);
    expect(nameNumber("რსტ").total).toBe(600);
    expect(nameNumber("ჭ").total).toBe(5000);
  });
  it("records full total before reducing", () => {
    const r = nameNumber("ნინო"); // 50+10+50+70 = 180 → 9
    expect(r.total).toBe(180);
    expect(r.reductionPath).toEqual([180, 9]);
    expect(r.reduced).toBe(9);
  });
  it("u strategy is explicit and recorded; project default is the historical digraph (470)", () => {
    expect(nameNumber("უ", "modern-400").total).toBe(400);
    expect(nameNumber("უ", "historical-digraph").total).toBe(470);
    expect(nameNumber("უ").settings.uStrategy).toBe("historical-digraph");
    expect(nameNumber("ნუცა").total).toBe(50 + 470 + 2000 + 1);
  });
  it("spec acceptance: ეკატერინე = 496 (a perfect number)", () => {
    const r = nameNumber("ეკატერინე");
    expect(r.total).toBe(496);
    expect(r.totalIsPerfect).toBe(true);
  });
  it("flags perfect numbers", () => {
    expect(nameNumber("ვ").totalIsPerfect).toBe(true); // 6
  });
  it("rejects non-Georgian names", () => {
    expect(() => nameNumber("Nino")).toThrow();
  });
  it("life path: 1990-05-10 → 1+9+9+0+0+5+1+0 = 25 → 7", () => {
    expect(lifePath(1990, 5, 10)).toMatchObject({ digitSum: 25, lifePath: 7 });
    expect(() => lifePath(2021, 2, 30)).toThrow();
  });
  it("reduces to a single digit", () => {
    expect(reduceToDigit(9999)).toBe(9);
  });
});
