// Builds src/data/geo-ge.json: IP ranges registered to Georgia (GE) in RIPE NCC's public delegation file.
// Used only to pick the default language for first-time visitors (no external lookup at runtime, nothing stored).
// Refresh now and then: node scripts/geo-georgia.mjs
import { writeFileSync } from "node:fs";

const URL_ = "https://ftp.ripe.net/pub/stats/ripencc/delegated-ripencc-latest";
const text = await (await fetch(URL_)).text();
const v4 = [], v6 = [];
const ip4 = (s) => s.split(".").reduce((n, p) => n * 256 + Number(p), 0);
const ip6 = (s) => {
  const [head, tail = ""] = s.split("::");
  const h = head ? head.split(":") : [], t = tail ? tail.split(":") : [];
  const full = [...h, ...Array(8 - h.length - t.length).fill("0"), ...t];
  return full.reduce((n, p) => (n << 16n) + BigInt(parseInt(p || "0", 16)), 0n);
};
for (const line of text.split("\n")) {
  const f = line.split("|");
  if (f[1] !== "GE" || !["allocated", "assigned"].includes(f[6]?.trim())) continue;
  if (f[2] === "ipv4") { const s = ip4(f[3]); v4.push([s, s + Number(f[4]) - 1]); }
  if (f[2] === "ipv6") { const s = ip6(f[3]); const size = 1n << BigInt(128 - Number(f[4])); v6.push([s.toString(16), (s + size - 1n).toString(16)]); }
}
v4.sort((a, b) => a[0] - b[0]);
writeFileSync("src/data/geo-ge.json", JSON.stringify({ source: URL_, built: new Date().toISOString().slice(0, 10), v4, v6 }));
console.log(`GE ranges: ${v4.length} IPv4, ${v6.length} IPv6`);
