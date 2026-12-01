// One-off: Georgian translation of the tarot dictionary's short meanings (Waite up/rev, Crowley core) with Claude.
// Writes research/tarot/<source>/meanings.ka.json. Run from web/: node scripts/translate-dictionary.mjs
import fs from "node:fs";
import Anthropic from "@anthropic-ai/sdk";

const env = fs.readFileSync(".env.local", "utf8");
for (const k of ["ANTHROPIC_API_KEY", "CLAUDE_MODEL"]) { const m = env.match(new RegExp(`^${k}=(.*)$`, "m")); if (m) process.env[k] = m[1].trim(); }
const client = new Anthropic();
const MODEL = process.env.CLAUDE_MODEL ?? "claude-sonnet-5-5";
const root = "../research/tarot";
const LANG = process.argv[2] === "ru" ? "ru" : "ka";
const waite = JSON.parse(fs.readFileSync(`${root}/waite-pictorial-key/meanings.json`, "utf8")).cards;
const thoth = JSON.parse(fs.readFileSync(`${root}/crowley-book-of-thoth/meanings.json`, "utf8")).cards;

const items = [];
for (const [id, c] of Object.entries(waite)) { items.push({ key: `waite|${id}|up`, text: c.up }); if (c.rev) items.push({ key: `waite|${id}|rev`, text: c.rev }); }
for (const [id, c] of Object.entries(thoth)) if (c.core) items.push({ key: `thoth|${id}|core`, text: c.core });

const SYSTEM = LANG === "ru" ? `You translate tarot card meanings from English into natural, grammatically correct Russian for the ARCANORA site.
Rules: keep the meaning exactly (historical meanings from Waite 1910 and Crowley 1944 — do not modernise or soften them); keep lists as lists; use standard Russian tarot terms (Старшие/Младшие арканы, Жезлы, Кубки, Мечи, Пентакли); translate "the Querent" as "спрашивающий". Reply with JSON only: {"<key>": "<Russian>", ...} for every key given.` : `You translate tarot card meanings from English into natural, grammatically correct Georgian for the ARCANORA site.
Rules: keep the meaning exactly (these are historical meanings from Waite 1910 and Crowley 1944 — do not modernise or soften them);
keep lists as lists separated by semicolons or commas as in the original; use standard Georgian tarot terms (დიდი/მცირე არკანები, კვერთხები, თასები, მახვილები, მონეტები);
translate "the Querent" as "კითხვის დამსმელი". Reply with JSON only: {"<key>": "<Georgian>", ...} for every key given.`;

const out = { waite: {}, thoth: {} };
for (let i = 0; i < items.length; i += 30) {
  const batch = items.slice(i, i + 30);
  const msg = await client.messages.create({ model: MODEL, max_tokens: 16000, system: SYSTEM,
    messages: [{ role: "user", content: JSON.stringify(Object.fromEntries(batch.map((b) => [b.key, b.text]))) }] });
  const text = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  const json = JSON.parse(text.match(/\{[\s\S]*\}/)[0]);
  for (const [k, v] of Object.entries(json)) {
    const [src, id, field] = k.split("|");
    (out[src][id] ??= {})[field] = v;
  }
  console.log(`batch ${i / 30 + 1}: ${Object.keys(json).length} · in ${msg.usage.input_tokens} out ${msg.usage.output_tokens}`);
}
fs.writeFileSync(`${root}/waite-pictorial-key/meanings.${LANG}.json`, JSON.stringify(out.waite, null, 1));
fs.writeFileSync(`${root}/crowley-book-of-thoth/meanings.${LANG}.json`, JSON.stringify(out.thoth, null, 1));
console.log("done", Object.keys(out.waite).length, Object.keys(out.thoth).length);
