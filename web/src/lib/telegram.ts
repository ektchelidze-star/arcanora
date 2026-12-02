import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { q } from "@/lib/db";
import { applyCallback, getPayment } from "@/lib/billing/payments";
import { activeSubscription } from "@/lib/billing/subscription";
import { bodyPosition, norm360 } from "@/lib/engines/astro/ephemeris";
import { SIGN_IDS, type SignId, type TrumpId } from "@/data/correspondences";
import { BODY_NAME, SIGN_NAME, trumpName } from "@/data/names";
import { ARCANA_RU, MOON_PHASE_RU, MOON_SIGN_RU, SIGN_EMOJI } from "@/data/telegram-ru";

/**
 * Telegram bot @Arcanora_bot and the Russian channel (owner decision 2026-12-02).
 * No AI: every text is computed (ephemeris) or comes from data/telegram-ru.ts, so it costs nothing to run.
 *  - token:   TELEGRAM_BOT_TOKEN (server env only)
 *  - channel: TELEGRAM_CHANNEL (e.g. @arcanora_ru); the bot must be an admin with "Post messages"
 */
export const tgToken = () => process.env.TELEGRAM_BOT_TOKEN || "";
export const tgChannel = () => process.env.TELEGRAM_CHANNEL || "";
/** Secret Telegram echoes back on every webhook call (derived from the token, so there is no extra variable to manage). */
export const webhookSecret = () => createHash("sha256").update("arcanora-tg-webhook:" + tgToken()).digest("hex").slice(0, 48);

const SITE = () => (process.env.APP_URL || "https://arcanora.online").replace(/\/+$/, "");
export const siteRu = () => `${SITE()}/ru`;
/** Entry page of the ARCANORA mini app inside Telegram. */
export const miniAppUrl = () => `${SITE()}/tg`;

export interface TgUser { id: number; first_name?: string; last_name?: string; username?: string; language_code?: string }

/**
 * Verifies Telegram Mini App init data (core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app):
 * HMAC-SHA256 of the sorted "key=value" lines with the key HMAC-SHA256("WebAppData", bot token). Fresh for 24 hours.
 */
export function verifyInitData(initData: string, token = tgToken(), now = Date.now()): TgUser | null {
  if (!token || !initData || initData.length > 4096) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get("hash") ?? "";
  params.delete("hash");
  const check = [...params.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([k, v]) => `${k}=${v}`).join("\n");
  const secret = createHmac("sha256", "WebAppData").update(token).digest();
  const want = createHmac("sha256", secret).update(check).digest("hex");
  if (hash.length !== want.length || !timingSafeEqual(Buffer.from(hash), Buffer.from(want))) return null;
  const authDate = Number(params.get("auth_date") ?? 0) * 1000;
  if (!authDate || now - authDate > 24 * 3600_000 || authDate - now > 300_000) return null;
  try {
    const u = JSON.parse(params.get("user") ?? "null") as TgUser | null;
    return u && Number.isSafeInteger(u.id) && u.id > 0 ? u : null;
  } catch { return null; }
}

const PLAN_RU = { m1: "1 месяц", m3: "3 месяца", m6: "6 месяцев" } as const;
export const invoiceTitle = (plan: keyof typeof PLAN_RU) => `ARCANORA — ${PLAN_RU[plan]}`;

/** Invoice link for a Stars payment (currency XTR, no payment provider token). */
export async function starsInvoiceLink(orderId: string, plan: keyof typeof PLAN_RU, stars: number): Promise<string | null> {
  const r = await tg("createInvoiceLink", {
    title: invoiceTitle(plan),
    description: `Подписка на академию ARCANORA: ${PLAN_RU[plan]}, до 20 ИИ-толкований в день. Разовая оплата без автопродления.`,
    payload: orderId, currency: "XTR", prices: [{ label: PLAN_RU[plan], amount: stars }],
  });
  return r.ok && typeof r.result === "string" ? r.result : null;
}

export async function tg(method: string, body: Record<string, unknown>): Promise<{ ok: boolean; result?: unknown; description?: string }> {
  const r = await fetch(`https://api.telegram.org/bot${tgToken()}/${method}`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(10000),
  });
  return r.json().catch(() => ({ ok: false, description: `http ${r.status}` }));
}

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const TRUMPS = Object.keys(ARCANA_RU) as TrumpId[];
const hashInt = (s: string) => parseInt(createHash("sha256").update(s).digest("hex").slice(0, 8), 16);
/** Moscow/Tbilisi-ish calendar day for the audience (UTC+3). */
export const ruDay = (d = new Date()) => new Date(d.getTime() + 3 * 3600_000).toISOString().slice(0, 10);

export function arcanumFor(seed: string): TrumpId { return TRUMPS[hashInt(seed) % TRUMPS.length]; }

export function arcanumText(id: TrumpId, title = "Аркан дня") {
  const a = ARCANA_RU[id];
  return `🃏 <b>${title}: ${esc(trumpName(id, "ru"))}</b>\n${esc(a.core)}\n<i>${esc(a.advice)}</i>`;
}

const signOf = (lon: number): SignId => SIGN_IDS[Math.floor(norm360(lon) / 30)];
const RU_MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];

export function skyToday(when = new Date()) {
  const sun = bodyPosition("Sun", when), moon = bodyPosition("Moon", when);
  const phase = MOON_PHASE_RU[Math.floor(norm360(moon.lon - sun.lon + 22.5) / 45) % 8];
  const retro = (["Mercury", "Venus", "Mars", "Jupiter", "Saturn"] as const).filter((p) => bodyPosition(p, when).retrograde);
  return { sunSign: signOf(sun.lon), moonSign: signOf(moon.lon), moonDeg: Math.floor(norm360(moon.lon) % 30), phase, retro };
}

export function skyText(when = new Date()) {
  const s = skyToday(when);
  const lines = [
    `${s.phase.emoji} <b>${s.phase.name}</b> — ${s.phase.note}.`,
    `🌙 Луна в знаке ${SIGN_EMOJI[s.moonSign]} <b>${SIGN_NAME[s.moonSign].ru}</b>. ${esc(MOON_SIGN_RU[s.moonSign])}`,
    `☀️ Солнце в знаке ${SIGN_EMOJI[s.sunSign]} ${SIGN_NAME[s.sunSign].ru}.`,
  ];
  if (s.retro.length) lines.push(`↺ Ретроградны: ${s.retro.map((p) => BODY_NAME[p.toLowerCase()].ru).join(", ")} — хорошее время пересмотреть, а не начинать.`);
  return lines.join("\n");
}

export function dailyPostText(when = new Date()) {
  const day = ruDay(when);
  const [, m, d] = day.split("-").map(Number);
  return [
    `✨ <b>ARCANORA · ${d} ${RU_MONTHS[m - 1]}</b>`,
    "",
    skyText(when),
    "",
    arcanumText(arcanumFor("channel:" + day)),
    "",
    `Личный расклад и натальная карта — в <a href="${siteRu()}">академии ARCANORA</a>.`,
  ].join("\n");
}

export const mainKeyboard = () => ({
  inline_keyboard: [
    [{ text: "🃏 Моя карта дня", callback_data: "card" }, { text: "🌙 Небо сегодня", callback_data: "sky" }],
    [{ text: "✨ Открыть ARCANORA", web_app: { url: miniAppUrl() } }],
  ],
});

export const PAY_SUPPORT = [
  "Поддержка по оплате ARCANORA.",
  "",
  "Если оплата прошла, а подписка не включилась, или ты хочешь вернуть платёж, напиши на arcanora.online@gmail.com и укажи дату платежа и свой Telegram-ник. Мы ответим в течение 3 рабочих дней.",
  "",
  "Подписка — разовая оплата за 1, 3 или 6 месяцев, без автоматического продления.",
].join("\n");

export const WELCOME = [
  "Привет! Я бот академии <b>ARCANORA</b> — таро, астрология и символические системы.",
  "",
  "Что я умею:",
  "🃏 /card — твоя личная карта дня",
  "🌙 /sky — небо сегодня: фаза и знак Луны",
  "✨ /site — открыть академию",
  "⭐ /paysupport — помощь с оплатой",
  "",
  "Мы учим читать символы, а не предсказываем судьбу. Решения всегда остаются за тобой.",
].join("\n");

interface TgChat { id: number; type?: string }
interface SuccessfulPayment { currency: string; total_amount: number; invoice_payload: string; telegram_payment_charge_id: string }
export interface TgUpdate {
  message?: { chat?: TgChat; from?: { id: number }; text?: string; successful_payment?: SuccessfulPayment };
  callback_query?: { id: string; data?: string; from?: { id: number }; message?: { chat?: TgChat } };
  pre_checkout_query?: { id: string; from?: { id: number }; currency: string; total_amount: number; invoice_payload: string };
}

/** Telegram asks before charging: only a known, unpaid Stars order with the exact amount is accepted (answer within 10 s). */
async function preCheckout(pq: NonNullable<TgUpdate["pre_checkout_query"]>) {
  const p = await getPayment(pq.invoice_payload);
  const ok = !!p && p.currency === "XTR" && pq.currency === "XTR" && p.amount === pq.total_amount && p.status === "created";
  await tg("answerPreCheckoutQuery", ok ? { pre_checkout_query_id: pq.id, ok: true }
    : { pre_checkout_query_id: pq.id, ok: false, error_message: "Этот счёт устарел. Открой страницу подписки и попробуй снова." });
}

/** Stars received: grant the plan (idempotent per order) and confirm in the chat. */
async function paid(chat: number, sp: SuccessfulPayment) {
  const res = await applyCallback({ order_id: sp.invoice_payload, order_status: "approved", amount: sp.total_amount, currency: sp.currency, payment_id: sp.telegram_payment_charge_id }, "stars");
  if (res !== "ok") { console.warn(`[telegram] stars payment not applied: ${res}`); return; }
  const p = await getPayment(sp.invoice_payload);
  const sub = p ? await activeSubscription(p.user_id) : null;
  const until = sub ? new Date(sub.endsAt).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }) : "";
  await tg("sendMessage", { chat_id: chat, text: `⭐ Спасибо! Оплата получена.${until ? ` Подписка активна до ${until}.` : ""}`, reply_markup: mainKeyboard() });
}

/** Reply to one update (a private message or a button press). */
export async function handleUpdate(u: TgUpdate): Promise<void> {
  if (u.pre_checkout_query) return preCheckout(u.pre_checkout_query);
  if (u.message?.successful_payment && u.message.chat?.id) return paid(u.message.chat.id, u.message.successful_payment);
  if (u.callback_query) {
    const cq = u.callback_query;
    await tg("answerCallbackQuery", { callback_query_id: cq.id });
    const chat = cq.message?.chat?.id;
    if (chat) await reply(chat, cq.data === "sky" ? "sky" : "card", cq.from?.id);
    return;
  }
  const msg = u.message;
  if (!msg?.chat?.id || msg.chat.type !== "private") return;
  const cmd = String(msg.text ?? "").trim().split(/[\s@]/)[0].toLowerCase();
  const kind = cmd === "/card" ? "card" : cmd === "/sky" ? "sky" : cmd === "/site" ? "site" : cmd === "/paysupport" ? "paysupport" : "start";
  await reply(msg.chat.id, kind, msg.from?.id);
}

async function reply(chat: number, kind: "card" | "sky" | "site" | "start" | "paysupport", userId?: number) {
  const text = kind === "card" ? arcanumText(arcanumFor(`user:${userId ?? chat}:${ruDay()}`), "Твоя карта дня")
    : kind === "sky" ? skyText()
    : kind === "site" ? `Академия ARCANORA: ${siteRu()}`
    : kind === "paysupport" ? PAY_SUPPORT
    : WELCOME;
  await tg("sendMessage", { chat_id: chat, text, parse_mode: "HTML", reply_markup: mainKeyboard(), link_preview_options: { is_disabled: true } });
}

/** Posts today's channel message once per day (DB row first, so parallel triggers can't double-post). */
export async function postDaily(now = new Date()): Promise<"posted" | "already" | "not_configured" | "failed"> {
  const chat = tgChannel();
  if (!tgToken() || !chat) return "not_configured";
  const day = ruDay(now);
  const claimed = await q("INSERT INTO tg_posts (day, chat, created_at) VALUES ($1, $2, $3) ON CONFLICT (day) DO NOTHING RETURNING day", [day, chat, now.toISOString()]);
  if (!claimed.length) return "already";
  const r = await tg("sendMessage", { chat_id: chat, text: dailyPostText(now), parse_mode: "HTML", link_preview_options: { is_disabled: true } });
  if (!r.ok) {
    await q("DELETE FROM tg_posts WHERE day = $1", [day]); // let the next trigger retry
    console.warn(`[telegram] daily post failed: ${r.description ?? "unknown"}`);
    return "failed";
  }
  const id = String((r.result as { message_id?: number })?.message_id ?? "");
  await q("UPDATE tg_posts SET message_id = $1 WHERE day = $2", [id, day]);
  return "posted";
}
