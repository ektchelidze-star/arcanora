// Diagnostic: run the full-chart AI reading locally (no database) and time it. Run from web/.
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const env = fs.readFileSync(".env.local", "utf8");
for (const k of ["ANTHROPIC_API_KEY", "CLAUDE_MODEL"]) { const m = env.match(new RegExp(`^${k}=(.*)$`, "m")); if (m) process.env[k] = m[1].trim().replace(/^"|"$/g, ""); }
const src = new URL("../src", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const jiti = require("jiti")(import.meta.url, { alias: { "@": src, "server-only": new URL("./empty.cjs", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1") } });
const { computeDualChart } = jiti("../src/lib/services/astrology.ts");
const { interpret } = jiti("../src/lib/ai/reader.ts");
const birth = { date: "1950-03-12", time: "09:30", timeAccuracy: "approximate", latitude: 41.7151, longitude: 44.8271, timeZone: "Asia/Tbilisi" };
const chart = computeDualChart(birth, {});
console.log("verified data chars:", JSON.stringify(chart).length);
const t0 = Date.now();
try {
  let first = 0; const r = await interpret({ role: "astrology", language: "ka", verifiedData: chart, onText: () => { if (!first) { first = Date.now(); console.log("first text after", ((first - t0) / 1000).toFixed(1), "s"); } } });
  console.log("seconds:", ((Date.now() - t0) / 1000).toFixed(1), "| stop:", r.stopReason, "| model:", r.model, "| usage:", JSON.stringify(r.usage), "| text chars:", r.text.length);
  console.log(r.text.slice(0, 400));
} catch (e) {
  console.log("ERROR after", ((Date.now() - t0) / 1000).toFixed(1), "s:", e?.status, e?.message?.slice(0, 500));
}
