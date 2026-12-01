// One-off: Georgian and Russian versions of our English paraphrase of the Black Pullet talismans
// (src/data/black-pullet.json). Magic words stay untranslated. Run from web/.
import fs from "node:fs";
import Anthropic from "@anthropic-ai/sdk";

const env = fs.readFileSync(".env.local", "utf8");
for (const k of ["ANTHROPIC_API_KEY", "CLAUDE_MODEL"]) { const m = env.match(new RegExp(`^${k}=(.*)$`, "m")); if (m) process.env[k] = m[1].trim(); }
const client = new Anthropic();
const FILE = "src/data/black-pullet.json";
const data = JSON.parse(fs.readFileSync(FILE, "utf8"));
const pick = (v) => ({ title: v.title, purpose: v.purpose, satin: v.satin, steps: v.steps, omitted: v.omitted ?? "" });
const SYSTEM = `Translate these talisman descriptions (a paraphrase of the 19th-century French grimoire "The Black Pullet") into Georgian and Russian.
Natural, grammatical; address the reader as "შენ" in Georgian and "ты" in Russian; keep the number of steps; do not add or remove anything.
Reply with JSON only: {"<no>": {"ka": {"title","purpose","satin","steps":[...],"omitted"}, "ru": {...}}, ...}.`;
const keys = Object.keys(data); let inT = 0, outT = 0;
for (let i = 0; i < keys.length; i += 7) {
  const batch = keys.slice(i, i + 7);
  const msg = await client.messages.create({ model: process.env.CLAUDE_MODEL ?? "claude-sonnet-5-5", max_tokens: 16000, system: SYSTEM,
    messages: [{ role: "user", content: JSON.stringify(Object.fromEntries(batch.map((k) => [k, pick(data[k])]))) }] });
  if (msg.stop_reason === "max_tokens") throw new Error("truncated");
  const json = JSON.parse(msg.content.filter((b) => b.type === "text").map((b) => b.text).join("").match(/\{[\s\S]*\}/)[0]);
  for (const k of batch) {
    const v = data[k], t = json[k];
    if (!t?.ka?.title || t.ka.steps.length !== v.steps.length || t.ru.steps.length !== v.steps.length) throw new Error("bad " + k);
    v.ka = t.ka; v.ru = t.ru;
  }
  inT += msg.usage.input_tokens; outT += msg.usage.output_tokens;
}
fs.writeFileSync(FILE, JSON.stringify(data, null, 1));
console.log("done · in", inT, "out", outT);
