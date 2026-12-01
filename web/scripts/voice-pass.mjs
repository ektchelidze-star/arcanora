// One-off brand-voice pass (VOICE.md): Georgian UI strings from formal „თქვენ“ to „შენ“.
// Extracts Georgian string literals that contain 2nd-person plural forms, asks Claude to convert ONLY those,
// writes a review file, and (with --apply) replaces the exact literals in place. Run from web/.
import fs from "node:fs";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";

const env = fs.readFileSync(".env.local", "utf8");
for (const k of ["ANTHROPIC_API_KEY", "CLAUDE_MODEL"]) { const m = env.match(new RegExp(`^${k}=(.*)$`, "m")); if (m) process.env[k] = m[1].trim().replace(/^"|"$/g, ""); }
const apply = process.argv.includes("--apply");
const OUT = "scripts/voice-pass.json";

const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(ts|tsx)$/.test(f) && !/\.test\./.test(f)) files.push(p); } };
walk("src");
// 2nd-person plural markers: თქვენ*, imperatives/verbs ending in -ეთ/-ათ/-ით/-თ after typical stems
const PLURAL = /თქვენ|[ა-ჰ]{2,}(ეთ|ით|ავთ|ებთ|ობთ|ით|ართ|ხართ|გაქვთ|იცით|შეგიძლიათ|გჭირდებათ|გინდათ|მოგწონთ|გაინტერესებთ)(?=[\s.,:;!?)“”»—–-]|$)/;
const LIT = /"((?:[^"\\\n]|\\.)*[ა-ჰ](?:[^"\\\n]|\\.)*)"/g;
const strings = new Map(); // literal -> files
for (const f of files) {
  const s = fs.readFileSync(f, "utf8");
  for (const m of s.matchAll(LIT)) if (PLURAL.test(m[1])) { const a = strings.get(m[1]) ?? new Set(); a.add(f); strings.set(m[1], a); }
}
const NOT = /სამხრეთ|აღმოსავლეთ|დასავლეთ|ჩრდილოეთ|გარეთ|ასეთ|ისეთ|უკეთ|ამგვარ/;
const list = [...strings.keys()];
console.log("candidate strings:", list.length);

let map = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const todo = list.filter((s) => !(s in map));
if (todo.length) {
  const client = new Anthropic();
  const SYSTEM = `You edit Georgian website strings for the brand voice: address the reader with the singular „შენ“ (warm, not familiar) instead of the formal plural „თქვენ“.
Change ONLY second-person forms addressed to the reader: pronouns (თქვენ→შენ, თქვენი→შენი, თქვენთვის→შენთვის…), verbs (აირჩიეთ→აირჩიე, ხართ→ხარ, გაქვთ→გაქვს, შეგიძლიათ→შეგიძლია, იცით→იცი…) and any words that must agree.
Do NOT touch anything else: words like სამხრეთ, აღმოსავლეთ, გარეთ, ასეთ, უკეთ are not verbs; first-person plural "we" forms (ვაჩვენებთ, დავალაგეთ, დავტოვეთ, ვწერთ) stay unchanged; keep punctuation, quotes „“, numbers, markup, placeholders like {x} and escape sequences exactly.
If a string needs no change, return it unchanged. Reply with JSON only: an array of the edited strings in the same order and count.`;
  for (let i = 0; i < todo.length; i += 40) {
    const batch = todo.slice(i, i + 40);
    const msg = await client.messages.create({ model: process.env.CLAUDE_MODEL ?? "claude-sonnet-5-5", max_tokens: 16000, system: SYSTEM,
      messages: [{ role: "user", content: JSON.stringify(batch) }] });
    if (msg.stop_reason === "max_tokens") throw new Error("truncated");
    const arr = JSON.parse(msg.content.filter((b) => b.type === "text").map((b) => b.text).join("").match(/\[[\s\S]*\]/)[0]);
    if (arr.length !== batch.length) throw new Error("count mismatch");
    batch.forEach((s, k) => { map[s] = arr[k]; });
    fs.writeFileSync(OUT, JSON.stringify(map, null, 1));
    console.log(`batch ${i / 40 + 1}: in ${msg.usage.input_tokens} out ${msg.usage.output_tokens}`);
  }
}
const changed = Object.entries(map).filter(([a, b]) => a !== b && !NOT.test(a.replace(b, "")));
console.log("strings to change:", changed.length);
if (apply) {
  let n = 0;
  for (const f of files) {
    let s = fs.readFileSync(f, "utf8"), c = 0;
    for (const [a, b] of changed) { const from = `"${a}"`, to = `"${b}"`; if (s.includes(from)) { s = s.split(from).join(to); c++; } }
    if (c) { fs.writeFileSync(f, s); n += c; console.log(f, c); }
  }
  console.log("replaced", n);
}
