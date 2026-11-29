import { beforeEach, describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "./password";
import { resetDbForTests } from "@/lib/db";
import { createSession, createUser, deleteSession, deleteUser, getUserWithHash, userForSession, updatePrefs, hashToken } from "@/lib/db/users";
import { addProfile, listProfiles, listReadings, primaryProfile, saveReading, setPrimaryProfile, deleteReading } from "@/lib/db/readings";
import { q } from "@/lib/db";
import { forGuest, computeDualChart } from "@/lib/services/astrology";

beforeEach(() => resetDbForTests());

describe("passwords", () => {
  it("hashes with a salt and verifies", async () => {
    const a = await hashPassword("correct horse battery");
    const b = await hashPassword("correct horse battery");
    expect(a).not.toBe(b);
    expect(a.startsWith("scrypt$")).toBe(true);
    expect(await verifyPassword("correct horse battery", a)).toBe(true);
    expect(await verifyPassword("wrong", a)).toBe(false);
  });
});

describe("users, sessions, data ownership", () => {
  it("session tokens are stored only as hashes and resolve to the user", async () => {
    const u = await createUser("Test@Example.com", await hashPassword("password123"), "Test", "ka");
    expect((await getUserWithHash("test@example.com"))?.id).toBe(u.id);
    const token = await createSession(u.id);
    const [row] = await q<{ token_hash: string }>("SELECT token_hash FROM sessions");
    expect(row.token_hash).toBe(hashToken(token));
    expect(row.token_hash).not.toBe(token);
    expect((await userForSession(token))?.id).toBe(u.id);
    await deleteSession(token);
    expect(await userForSession(token)).toBeNull();
  });
  it("preferences update", async () => {
    const u = await createUser("p@example.com", await hashPassword("password123"), "P", "ka");
    expect(await updatePrefs(u.id, { lang: "ru", default_deck: "thoth" })).toMatchObject({ lang: "ru", default_deck: "thoth" });
    // the API passes explicit undefined for fields it did not receive: they must not overwrite stored values
    expect(await updatePrefs(u.id, { display_name: undefined, theme: undefined, lang: "en", default_deck: undefined }))
      .toMatchObject({ display_name: "P", theme: "dark", lang: "en", default_deck: "thoth" });
    expect(Object.getPrototypeOf(await listProfiles(u.id))).toBe(Array.prototype);
  });
  it("profiles: first is primary; switching primary; readings are per user", async () => {
    const u = await createUser("a@example.com", await hashPassword("password123"), "A", "ka");
    const v = await createUser("b@example.com", await hashPassword("password123"), "B", "ka");
    const base = { date: "1990-05-10", time: "12:30", time_accuracy: "exact" as const, latitude: 41.7151, longitude: 44.8271, time_zone: "Asia/Tbilisi", place_label: null, name: null };
    const p1 = await addProfile(u.id, { ...base, label: "one" });
    const p2 = await addProfile(u.id, { ...base, label: "two" });
    expect((await primaryProfile(u.id))?.id).toBe(p1);
    await setPrimaryProfile(u.id, p2);
    expect((await primaryProfile(u.id))?.id).toBe(p2);
    await saveReading(u.id, "tarot", "q", {}, "text");
    expect(await listReadings(u.id)).toHaveLength(1);
    expect(await listReadings(v.id)).toHaveLength(0);
    // another user cannot delete it
    await deleteReading(v.id, (await listReadings(u.id))[0].id);
    expect(await listReadings(u.id)).toHaveLength(1);
  });
  it("deleting the account removes ALL personal data (cascade)", async () => {
    const u = await createUser("c@example.com", await hashPassword("password123"), "C", "ka");
    await createSession(u.id);
    await addProfile(u.id, { date: "1990-05-10", time: null, time_accuracy: "unknown", latitude: 1, longitude: 1, time_zone: "UTC", place_label: null, name: null, label: "x" });
    await saveReading(u.id, "coffee", "", {}, "t");
    await deleteUser(u.id);
    for (const table of ["users", "sessions", "birth_profiles", "readings", "oauth_accounts"]) {
      expect(Number((await q<{ n: number }>(`SELECT COUNT(*) AS n FROM ${table}`))[0].n), table).toBe(0);
    }
    expect(await listProfiles(u.id)).toHaveLength(0);
  });
});

describe("guest access level", () => {
  it("guest chart has no dignities, houses, vedic layer, timing or name number", () => {
    const full = computeDualChart({ date: "1990-05-10", time: "12:30", timeAccuracy: "exact", latitude: 41.7151, longitude: 44.8271, timeZone: "Asia/Tbilisi" }, { name: "ნინო" });
    const g = forGuest(full);
    expect(g.access).toBe("guest");
    expect(g.vedic).toBeNull();
    expect(g.timing).toBeNull();
    expect(g.metrics.nameNumber).toBeNull();
    expect(g.metrics.hourLord).toBeNull();
    expect(g.western.planets.every((p) => !("dignity" in p) && p.wholeSignHouse === null)).toBe(true);
    expect(JSON.stringify(g)).not.toContain("almuten");
    expect(g.metrics.lifePath.lifePath).toBe(full.metrics.lifePath.lifePath);
  });
});
