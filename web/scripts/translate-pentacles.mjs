// One-off: Georgian and Russian translations of the 44 pentacle descriptions (Key of Solomon, Mathers 1889).
// Input: src/data/pentacles.json (original English, verbatim). Output: adds "ka"/"ru" to each entry. Run from web/.
import fs from "node:fs";
import Anthropic from "@anthropic-ai/sdk";

const env = fs.readFileSync(".env.local", "utf8");
for (const k of ["ANTHROPIC_API_KEY", "CLAUDE_MODEL"]) { const m = env.match(new RegExp(`^${k}=(.*)$`, "m")); if (m) process.env[k] = m[1].trim(); }
const client = new Anthropic();
const MODEL = process.env.CLAUDE_MODEL ?? "claude-sonnet-5-5";
const FILE = "src/data/pentacles.json";
const data = JSON.parse(fs.readFileSync(FILE, "utf8"));

const SYSTEM = `You translate passages from S. L. MacGregor Mathers' 1889 edition of the Key of Solomon into Georgian and Russian for a historical archive.
Rules: translate faithfully; do not soften, modernise, add or omit anything; keep Hebrew names, divine names and Latin as they are (transliterated as in the source);
keep Psalm and verse references as given. Georgian: literary, grammatical; Russian: literary. "virtue" is the pentacle's stated use, "note" is Mathers' editorial note (may be empty).
Reply with JSON only: {"<fig>": {"ka": {"virtue","note"}, "ru": {"virtue","note"}}, ...} for every key given.`;

const keys = Object.keys(data).filter((k) => !data[k].ka);
let inTok = 0, outTok = 0;
for (let i = 0; i < keys.length; i += 6) {
  const batch = keys.slice(i, i + 6);
  const msg = await client.messages.create({ model: MODEL, max_tokens: 16000, system: SYSTEM,
    messages: [{ role: "user", content: JSON.stringify(Object.fromEntries(batch.map((k) => [k, { virtue: data[k].virtue, note: data[k].note }]))) }] });
  if (msg.stop_reason === "max_tokens") throw new Error("truncated");
  const json = JSON.parse(msg.content.filter((b) => b.type === "text").map((b) => b.text).join("").match(/\{[\s\S]*\}/)[0]);
  for (const k of batch) {
    const t = json[k];
    if (!t?.ka?.virtue || !t?.ru?.virtue) throw new Error("bad " + k);
    data[k].ka = t.ka; data[k].ru = t.ru;
  }
  inTok += msg.usage.input_tokens; outTok += msg.usage.output_tokens;
  fs.writeFileSync(FILE, JSON.stringify(data, null, 1));
  console.log(`batch ${i / 6 + 1}/${Math.ceil(keys.length / 6)} · in ${msg.usage.input_tokens} out ${msg.usage.output_tokens}`);
}
console.log("done · tokens in", inTok, "out", outTok);
