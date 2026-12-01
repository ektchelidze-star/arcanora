// One-off: English and Russian versions of the Sun/Moon/Ascendant chart texts (data/big-three.ts, Georgian original).
// Writes src/data/big-three-i18n.json. Run from web/: node scripts/translate-big-three.mjs
import fs from "node:fs";
import { createRequire } from "node:module";
import Anthropic from "@anthropic-ai/sdk";

const require = createRequire(import.meta.url);
const jiti = require("jiti")(import.meta.url, { alias: { "@": new URL("../src", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1") } });
const B = jiti("../src/data/big-three.ts");

const env = fs.readFileSync(".env.local", "utf8");
for (const k of ["ANTHROPIC_API_KEY", "CLAUDE_MODEL"]) { const m = env.match(new RegExp(`^${k}=(.*)$`, "m")); if (m) process.env[k] = m[1].trim(); }
const client = new Anthropic();
const MODEL = process.env.CLAUDE_MODEL ?? "claude-sonnet-5-5";

const items = [];
for (const set of ["SUN_IN", "MOON_IN", "ASC_IN"]) for (const [sign, v] of Object.entries(B[set])) if (v.ka) items.push({ key: `${set}|${sign}`, ka: v.ka });

const SYSTEM = `You translate astrology chart texts from Georgian into English and Russian for the ARCANORA site (an academy of esoteric knowledge, not fortune-telling).
Rules: keep the meaning, structure and paragraph count exactly; do not add or remove claims; natural, fluent, grammatical prose.
Address the reader directly where the Georgian does ("you" in English, informal "ты" in Russian); keep third-person sentences third-person.
Standard astrological terms: exaltation/экзальтация, detriment/изгнание, fall/падение, domicile/обитель, cardinal/кардинальный, fixed/фиксированный, mutable/мутабельный, Ascendant/Асцендент.
Reply with JSON only: {"<key>": {"en": {"title","body":[...],"plus","minus","advice"}, "ru": {...}}, ...} for every key given.`;

const out = fs.existsSync("src/data/big-three-i18n.json") ? JSON.parse(fs.readFileSync("src/data/big-three-i18n.json", "utf8")) : {};
const todo = items.filter((i) => !out[i.key]);
let inTok = 0, outTok = 0;
for (let i = 0; i < todo.length; i += 4) {
  const batch = todo.slice(i, i + 4);
  const msg = await client.messages.create({ model: MODEL, max_tokens: 16000, system: SYSTEM,
    messages: [{ role: "user", content: JSON.stringify(Object.fromEntries(batch.map((b) => [b.key, b.ka]))) }] });
  if (msg.stop_reason === "max_tokens") throw new Error("truncated batch " + i);
  const text = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  const json = JSON.parse(text.match(/\{[\s\S]*\}/)[0]);
  for (const b of batch) {
    const t = json[b.key];
    if (!t?.en?.title || !t?.ru?.title || t.en.body?.length !== b.ka.body.length || t.ru.body?.length !== b.ka.body.length) throw new Error("bad item " + b.key);
    out[b.key] = t;
  }
  inTok += msg.usage.input_tokens; outTok += msg.usage.output_tokens;
  fs.writeFileSync("src/data/big-three-i18n.json", JSON.stringify(out, null, 1));
  console.log(`batch ${i / 4 + 1}/${Math.ceil(todo.length / 4)} · in ${msg.usage.input_tokens} out ${msg.usage.output_tokens}`);
}
console.log("done", Object.keys(out).length, "of", items.length, "· tokens in", inTok, "out", outTok);
