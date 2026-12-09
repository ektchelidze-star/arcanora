import { describe, expect, it } from "vitest";
import { chamberCell, chamberSides, markOf, sigilMarks } from "./sigil";

describe("nine chambers (Agrippa III.30)", () => {
  it("chamber 1 is top right (Hebrew order), chamber 9 bottom left, 5 the centre", () => {
    expect(chamberCell(1)).toEqual({ row: 0, col: 2 });
    expect(chamberCell(9)).toEqual({ row: 2, col: 0 });
    expect(chamberSides(5)).toEqual({ left: true, right: true, top: true, bottom: true });
    expect(chamberSides(1)).toEqual({ left: true, right: false, top: false, bottom: true });
  });
  it("each chamber holds n, 10n, 100n with 1, 2, 3 points", () => {
    expect([1, 10, 100].map((v) => markOf("x", v)).map((m) => [m.chamber, m.points])).toEqual([[1, 1], [1, 2], [1, 3]]);
    expect(markOf("x", 700)).toMatchObject({ chamber: 7, points: 3 });
  });
  it("Agrippa's own example: Michael (מיכאל) gives five marks", () => {
    const r = sigilMarks("מיכאל");
    expect(r.script).toBe("hebrew");
    expect(r.marks.map((m) => [m.chamber, m.points])).toEqual([[4, 2], [1, 2], [2, 2], [1, 1], [3, 2]]);
  });
  it("Georgian: thousands get 4 points; უ splits into ო + ჳ", () => {
    expect(sigilMarks("ჩ").marks[0]).toMatchObject({ chamber: 1, points: 4 });
    expect(sigilMarks("ჵ").marks[0]).toMatchObject({ chamber: 1, points: 5 });
    expect(sigilMarks("ნუცა").marks.map((m) => m.char)).toEqual(["ნ", "ო", "ჳ", "ც", "ა"]);
    expect(sigilMarks("ნინო").marks.map((m) => [m.chamber, m.points])).toEqual([[5, 2], [1, 2], [5, 2], [7, 2]]);
  });
  it("ignores letters without a value", () => {
    expect(sigilMarks("ნინო X").ignored).toEqual(["X"]);
  });
});
