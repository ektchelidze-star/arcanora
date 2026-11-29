import { describe, expect, it } from "vitest";
import { baziChart, dayPillarForDate, interactions, tenGod } from "./bazi";

describe("BaZi pillars", () => {
  it("day pillar: 2000-01-01 = 戊午, 1949-10-01 = 甲子 (well-known reference days)", () => {
    expect(dayPillarForDate(2000, 1, 1).label).toBe("戊午");
    expect(dayPillarForDate(1949, 10, 1).label).toBe("甲子");
  });
  it("year and month change at Lichun 2024 (≈ 08:27 UTC on 4 Feb), not at the new moon", () => {
    const before = baziChart({ utc: new Date("2024-02-04T06:00:00Z"), longitude: 0, timeKnown: true, sex: "male", timeMode: "clock" });
    const after = baziChart({ utc: new Date("2024-02-04T10:00:00Z"), longitude: 0, timeKnown: true, sex: "male", timeMode: "clock" });
    expect(before.pillars.year.label).toBe("癸卯");
    expect(before.pillars.month.label).toBe("乙丑");
    expect(after.pillars.year.label).toBe("甲辰");
    expect(after.pillars.month.label).toBe("丙寅"); // Five Tigers: 甲 year → 丙寅
  });
  it("hour pillar by Five Rats; the three Rat-hour conventions", () => {
    // 1949-10-01 14:30 clock time at Greenwich: 甲子 day, 未 hour → 辛未
    const c = baziChart({ utc: new Date("1949-10-01T14:30:00Z"), longitude: 0, timeKnown: true, sex: "female", timeMode: "clock" });
    expect(c.pillars.day.label).toBe("甲子");
    expect(c.pillars.hour!.label).toBe("辛未");
    // Yap (p. 75): 23:58 on a 辛 day → day stays 辛, hour 庚子 (next day's Rat stem). 1949-09-29 is 壬戌, so 09-28 is 辛酉.
    const yap = baziChart({ utc: new Date("1949-09-28T23:58:00Z"), longitude: 0, timeKnown: true, sex: "female", timeMode: "clock" });
    expect(yap.pillars.day.label).toBe("辛酉");
    expect(yap.pillars.hour!.label).toBe("庚子");
    const late = baziChart({ utc: new Date("1949-09-30T23:30:00Z"), longitude: 0, timeKnown: true, sex: "female", timeMode: "clock", dayBoundary: "23:00" });
    expect(late.pillars.day.label).toBe("甲子");
    expect(late.pillars.hour!.label).toBe("甲子");
    const midnightRule = baziChart({ utc: new Date("1949-09-30T23:30:00Z"), longitude: 0, timeKnown: true, sex: "female", timeMode: "clock", dayBoundary: "00:00" });
    expect(midnightRule.pillars.day.label).toBe("癸亥");
  });
  it("mean solar time shifts the hour by longitude (Tbilisi ≈ +2 h 59 min)", () => {
    const c = baziChart({ utc: new Date("1990-05-10T08:30:00Z"), longitude: 44.83, timeKnown: true, sex: "male" });
    expect(c.pillars.hour!.branchPinyin).toBe("Wu"); // 11:29 local mean time → 午
  });
  it("unknown time → no hour pillar", () => {
    expect(baziChart({ utc: new Date("1990-05-10T09:00:00Z"), longitude: 44.83, timeKnown: false, sex: "male" }).pillars.hour).toBeNull();
  });
});

describe("Ten Gods", () => {
  it("relations to a 甲 (yang Wood) Day Master", () => {
    expect(tenGod(0, 0)).toBe("Friend");
    expect(tenGod(0, 1)).toBe("Rob Wealth");
    expect(tenGod(0, 2)).toBe("Eating God");
    expect(tenGod(0, 3)).toBe("Hurting Officer");
    expect(tenGod(0, 4)).toBe("Indirect Wealth");
    expect(tenGod(0, 5)).toBe("Direct Wealth");
    expect(tenGod(0, 6)).toBe("Seven Killings");
    expect(tenGod(0, 7)).toBe("Direct Officer");
    expect(tenGod(0, 8)).toBe("Indirect Resource");
    expect(tenGod(0, 9)).toBe("Direct Resource");
  });
});

describe("Luck pillars", () => {
  it("yang year male runs forward from the month pillar, yin year male backward", () => {
    const m = baziChart({ utc: new Date("1984-06-15T06:00:00Z"), longitude: 0, timeKnown: true, sex: "male" }); // 甲子 year (yang)
    expect(m.luck.forward).toBe(true);
    expect(m.luck.pillars[0].cycle).toBe((m.pillars.month.cycle + 1) % 60);
    expect(m.luck.startAge).toBeGreaterThan(0); expect(m.luck.startAge).toBeLessThanOrEqual(10.5);
    const f = baziChart({ utc: new Date("1984-06-15T06:00:00Z"), longitude: 0, timeKnown: true, sex: "female" });
    expect(f.luck.forward).toBe(false);
    expect(f.luck.pillars[0].cycle).toBe((m.pillars.month.cycle + 59) % 60);
  });
});

describe("Interactions", () => {
  it("finds 子午 clash, 甲己 stem combination and the 申子辰 water frame", () => {
    const P = (stem: number, branch: number) => ({ stem, branch, cycle: 0, label: "" });
    const r = interactions({ year: P(0, 8), month: P(5, 0), day: P(2, 4), hour: P(4, 6) });
    const kinds = r.map((x) => x.kind);
    expect(kinds).toContain("clash");
    expect(kinds).toContain("stem-combination");
    expect(r.find((x) => x.kind === "three-harmony")?.element).toBe("Water");
  });
});
