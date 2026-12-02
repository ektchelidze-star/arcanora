import "server-only";
import { createHash } from "node:crypto";
import { q } from "@/lib/db";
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
    [{ text: "✨ Открыть ARCANORA", url: siteRu() }],
  ],
});

export const WELCOME = [
  "Привет! Я бот академии <b>ARCANORA</b> — таро, астрология и символические системы.",
  "",
  "Что я умею:",
  "🃏 /card — твоя личная карта дня",
  "🌙 /sky — небо сегодня: фаза и знак Луны",
  "✨ /site — открыть академию",
  "",
  "Мы учим читать символы, а не предсказываем судьбу. Решения всегда остаются за тобой.",
].join("\n");

interface TgChat { id: number; type?: string }
export interface TgUpdate {
  message?: { chat?: TgChat; from?: { id: number }; text?: string };
  callback_query?: { id: string; data?: string; from?: { id: number }; message?: { chat?: TgChat } };
}

/** Reply to one update (a private message or a button press). */
export async function handleUpdate(u: TgUpdate): Promise<void> {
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
  const kind = cmd === "/card" ? "card" : cmd === "/sky" ? "sky" : cmd === "/site" ? "site" : "start";
  await reply(msg.chat.id, kind, msg.from?.id);
}

async function reply(chat: number, kind: "card" | "sky" | "site" | "start", userId?: number) {
  const text = kind === "card" ? arcanumText(arcanumFor(`user:${userId ?? chat}:${ruDay()}`), "Твоя карта дня")
    : kind === "sky" ? skyText()
    : kind === "site" ? `Академия ARCANORA: ${siteRu()}`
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
