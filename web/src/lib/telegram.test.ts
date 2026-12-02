import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetDbForTests } from "@/lib/db";
import { ARCANA_RU, MOON_SIGN_RU } from "@/data/telegram-ru";
import { arcanumFor, dailyPostText, handleUpdate, postDaily, ruDay, skyToday } from "./telegram";

beforeEach(() => { resetDbForTests(); process.env.TELEGRAM_BOT_TOKEN = "1:test"; process.env.TELEGRAM_CHANNEL = "@arcanora_test"; });
afterEach(() => { vi.unstubAllGlobals(); delete process.env.TELEGRAM_BOT_TOKEN; delete process.env.TELEGRAM_CHANNEL; });
const okFetch = () => vi.fn(async () => new Response(JSON.stringify({ ok: true, result: { message_id: 7 } })));

describe("telegram texts", () => {
  it("has all 22 arcana and 12 moon signs, none promising health, death or money", () => {
    expect(Object.keys(ARCANA_RU)).toHaveLength(22);
    expect(Object.keys(MOON_SIGN_RU)).toHaveLength(12);
    const all = JSON.stringify([ARCANA_RU, MOON_SIGN_RU]).toLowerCase();
    for (const w of ["болезн", "умрёт", "умрет", "смерть близк", "разбогате", "выигра"]) expect(all).not.toContain(w);
  });
  it("full moon on 2026-12-24 is recognised", () => {
    expect(skyToday(new Date("2026-12-24T12:00:00Z")).phase.name).toBe("Полнолуние");
  });
  it("same day gives the same channel card; the post is valid HTML-ish text", () => {
    const d = new Date("2026-12-03T07:00:00Z");
    expect(arcanumFor("channel:" + ruDay(d))).toBe(arcanumFor("channel:2026-12-03"));
    const t = dailyPostText(d);
    expect(t).toContain("3 декабря");
    expect(t).toContain("arcanora.online/ru");
  });
});

describe("daily post", () => {
  it("posts once per day", async () => {
    const f = okFetch(); vi.stubGlobal("fetch", f);
    const now = new Date("2026-12-03T07:00:00Z");
    expect(await postDaily(now)).toBe("posted");
    expect(await postDaily(now)).toBe("already");
    expect(f).toHaveBeenCalledTimes(1);
    expect(JSON.parse(String((f.mock.calls[0] as unknown as [string, RequestInit])[1].body)).chat_id).toBe("@arcanora_test");
  });
  it("a failed send can be retried", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ ok: false, description: "chat not found" }))));
    const now = new Date("2026-12-03T07:00:00Z");
    expect(await postDaily(now)).toBe("failed");
    vi.stubGlobal("fetch", okFetch());
    expect(await postDaily(now)).toBe("posted");
  });
  it("does nothing without a channel", async () => {
    delete process.env.TELEGRAM_CHANNEL;
    expect(await postDaily()).toBe("not_configured");
  });
});

describe("bot replies", () => {
  it("answers /start in private chats only", async () => {
    const f = okFetch(); vi.stubGlobal("fetch", f);
    await handleUpdate({ message: { chat: { id: 5, type: "private" }, from: { id: 5 }, text: "/start" } });
    await handleUpdate({ message: { chat: { id: -100, type: "supergroup" }, text: "/start" } });
    expect(f).toHaveBeenCalledTimes(1);
    expect(JSON.parse(String((f.mock.calls[0] as unknown as [string, RequestInit])[1].body)).text).toContain("ARCANORA");
  });
  it("/card gives a personal card", async () => {
    const f = okFetch(); vi.stubGlobal("fetch", f);
    await handleUpdate({ message: { chat: { id: 5, type: "private" }, from: { id: 5 }, text: "/card" } });
    expect(JSON.parse(String((f.mock.calls[0] as unknown as [string, RequestInit])[1].body)).text).toContain("Твоя карта дня");
  });
});
