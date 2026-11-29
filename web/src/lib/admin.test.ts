import { beforeEach, describe, expect, it } from "vitest";
import { q, resetDbForTests } from "@/lib/db";
import { createSession, createUser, linkOAuth } from "@/lib/db/users";
import { addProfile, saveReading } from "@/lib/db/readings";
import { adminDeleteReading, adminRecentReadings, adminSignOutUser, adminStats, adminUserDetail, adminUsers, isAdmin, systemStatus } from "./admin";

beforeEach(() => { resetDbForTests(); process.env.ADMIN_EMAILS = "Boss@Example.com, other@example.com"; });

describe("admin", () => {
  it("admin list is case-insensitive and comma-separated", () => {
    expect(isAdmin({ email: "boss@example.com" })).toBe(true);
    expect(isAdmin({ email: "OTHER@example.com" })).toBe(true);
    expect(isAdmin({ email: "user@example.com" })).toBe(false);
    expect(isAdmin(null)).toBe(false);
  });

  it("stats, user list, detail, readings, sign-out and delete", async () => {
    const a = await createUser("a@example.com", "h", "Ann", "ka");
    const b = await createUser("b@example.com", "h", "Ben", "en");
    await linkOAuth("google", "sub-1", b.id);
    await addProfile(a.id, { label: "Me", date: "1990-01-01", time: "10:00", time_accuracy: "exact", latitude: 41.7, longitude: 44.8, time_zone: "Asia/Tbilisi", place_label: null, name: null });
    await saveReading(a.id, "tarot", "Three cards", {}, "text");
    await saveReading(b.id, "astrology", "Chart", {}, "text");
    await createSession(b.id);

    const s = await adminStats();
    expect(s).toMatchObject({ users: 2, profiles: 1, readings: 2, activeSessions: 1, newUsers7: 2 });
    expect(s.signInsByProvider).toEqual([{ provider: "google", count: 1 }]);
    expect(s.signupsPerDay).toHaveLength(30);

    const list = await adminUsers("ben");
    expect(list.total).toBe(1);
    expect(list.rows[0]).toMatchObject({ email: "b@example.com", readings: 1, providers: "google" });

    const d = await adminUserDetail(a.id);
    expect(d?.profiles.map((p) => p.label)).toEqual(["Me"]);
    expect(d?.readings[0].title).toBe("Three cards");

    const recent = await adminRecentReadings();
    expect(recent).toHaveLength(2);
    await adminDeleteReading(recent[0].id);
    expect(await adminRecentReadings()).toHaveLength(1);

    await adminSignOutUser(b.id);
    expect((await adminStats()).activeSessions).toBe(0);
    expect((await q("SELECT * FROM users"))).toHaveLength(2);
  });

  it("system status reports names only", () => {
    const s = systemStatus();
    expect(Object.values(s.keys).every((v) => typeof v === "boolean")).toBe(true);
    expect(s.keys.ADMIN_EMAILS).toBe(true);
  });
});

import { getSettings, saveSettings, adminLog, moduleOf } from "./settings";
describe("site settings", () => {
  it("saves announcement and disabled modules, logs the change, ignores unknown modules", async () => {
    expect((await getSettings()).disabled).toEqual([]);
    await saveSettings({ announcement: { enabled: true, ka: "ტესტი", en: "Test", ru: "Тест" }, disabled: ["coffee", "runes"] }, "boss@example.com");
    const s = await getSettings();
    expect(s.announcement).toMatchObject({ enabled: true, en: "Test" });
    expect(s.disabled).toEqual(["coffee", "runes"]);
    const log = await adminLog();
    expect(log[0]).toMatchObject({ admin_email: "boss@example.com", action: "settings" });
    expect(moduleOf("/runes")).toBe("runes");
    expect(moduleOf("/admin")).toBeNull();
  });
});
