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

import { createHmac } from "node:crypto";
import { q } from "@/lib/db";
import { createUser } from "@/lib/db/users";
import { createPayment } from "@/lib/billing/payments";
import { activeSubscription } from "@/lib/billing/subscription";
import { verifyInitData } from "./telegram";

const sign = (fields: Record<string, string>, token: string) => {
  const check = Object.keys(fields).sort().map((k) => `${k}=${fields[k]}`).join("\n");
  const secret = createHmac("sha256", "WebAppData").update(token).digest();
  return new URLSearchParams({ ...fields, hash: createHmac("sha256", secret).update(check).digest("hex") }).toString();
};

describe("mini app sign-in data", () => {
  const now = Date.UTC(2026, 11, 3, 8);
  const fields = { auth_date: String(now / 1000 - 60), query_id: "AAE", user: JSON.stringify({ id: 4242, first_name: "Анна", language_code: "ru" }) };
  it("accepts data signed with the bot token", () => {
    expect(verifyInitData(sign(fields, "1:test"), "1:test", now)?.id).toBe(4242);
  });
  it("rejects a wrong token, edited data and stale data", () => {
    expect(verifyInitData(sign(fields, "1:other"), "1:test", now)).toBeNull();
    const edited = sign(fields, "1:test").replace("4242", "4243");
    expect(verifyInitData(edited, "1:test", now)).toBeNull();
    expect(verifyInitData(sign(fields, "1:test"), "1:test", now + 25 * 3600_000)).toBeNull();
  });
});

describe("Stars payments", () => {
  const calls = (f: ReturnType<typeof vi.fn>) => f.mock.calls.map((c) => [String(c[0]).split("/").pop(), JSON.parse(String((c[1] as RequestInit).body))]);
  it("pre-checkout accepts only the exact unpaid order; payment grants the plan once", async () => {
    const u = await createUser("tg1@telegram.arcanora.online", "h", "A", "ru");
    await createPayment("arc_s1", u.id, "m1", 250, "XTR");
    const f = okFetch(); vi.stubGlobal("fetch", f);
    await handleUpdate({ pre_checkout_query: { id: "q1", currency: "XTR", total_amount: 100, invoice_payload: "arc_s1" } });
    await handleUpdate({ pre_checkout_query: { id: "q2", currency: "XTR", total_amount: 250, invoice_payload: "arc_s1" } });
    expect(calls(f).map(([m, b]) => [m, b.ok])).toEqual([["answerPreCheckoutQuery", false], ["answerPreCheckoutQuery", true]]);
    const sp = { currency: "XTR", total_amount: 250, invoice_payload: "arc_s1", telegram_payment_charge_id: "stxABC" };
    await handleUpdate({ message: { chat: { id: 9, type: "private" }, successful_payment: sp } });
    await handleUpdate({ message: { chat: { id: 9, type: "private" }, successful_payment: sp } });
    expect(await activeSubscription(u.id)).not.toBeNull();
    expect((await q("SELECT id FROM subscriptions WHERE user_id = $1", [u.id])).length).toBe(1);
    expect((await q<{ payment_id: string; status: string }>("SELECT payment_id, status FROM payments WHERE order_id = 'arc_s1'"))[0]).toEqual({ payment_id: "stxABC", status: "approved" });
    // After payment the same invoice is refused at pre-checkout.
    f.mockClear();
    await handleUpdate({ pre_checkout_query: { id: "q3", currency: "XTR", total_amount: 250, invoice_payload: "arc_s1" } });
    expect(calls(f)[0][1].ok).toBe(false);
  });
});
