/**
 * Default language for a first-time visitor (owner 2026-11-30): visitors from Georgia get Georgian; others get
 * Russian or English by their browser language. Only used when the visitor has not chosen a language yet
 * (no mm-lang cookie). The IP is checked against RIPE's public GE ranges (src/data/geo-ge.json); nothing is stored
 * or sent anywhere.
 */
import GE from "@/data/geo-ge.json";
import type { Lang } from "@/lib/i18n";

const ip4 = (s: string) => s.split(".").reduce((n, p) => n * 256 + Number(p), 0);
function ip6(s: string): bigint | null {
  if (!/^[0-9a-f:]+$/i.test(s)) return null;
  const [head, tail = ""] = s.split("::");
  const h = head ? head.split(":") : [], t = tail ? tail.split(":") : [];
  if (h.length + t.length > 8) return null;
  const full = [...h, ...Array(8 - h.length - t.length).fill("0"), ...t];
  return full.reduce((n, p) => (n << BigInt(16)) + BigInt(parseInt(p || "0", 16)), BigInt(0));
}
const V6 = (GE.v6 as [string, string][]).map(([a, b]) => [BigInt("0x" + a), BigInt("0x" + b)] as const);

export function isGeorgianIp(raw: string | null | undefined): boolean {
  if (!raw) return false;
  let ip = raw.trim();
  if (ip.startsWith("::ffff:")) ip = ip.slice(7);
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) {
    const n = ip4(ip);
    let lo = 0, hi = GE.v4.length - 1; // ranges are sorted: binary search
    while (lo <= hi) {
      const mid = (lo + hi) >> 1; const [s, e] = GE.v4[mid];
      if (n < s) hi = mid - 1; else if (n > e) lo = mid + 1; else return true;
    }
    return false;
  }
  const n = ip6(ip);
  return n !== null && V6.some(([s, e]) => n >= s && n <= e);
}

/** First of ka / ru / en in the browser's Accept-Language order, if any. */
export function browserLang(acceptLanguage: string | null | undefined): Lang | null {
  for (const part of (acceptLanguage ?? "").split(",")) {
    const tag = part.split(";")[0].trim().toLowerCase().slice(0, 2);
    if (tag === "ka" || tag === "ru" || tag === "en") return tag;
  }
  return null;
}

export function defaultLang(clientIp: string | null | undefined, acceptLanguage: string | null | undefined): Lang {
  if (isGeorgianIp(clientIp)) return "ka";
  const b = browserLang(acceptLanguage);
  if (b) return b;
  return clientIp ? "en" : "ka"; // no IP (local development): keep the site's original default
}

/** The client's IP behind the hosting proxy: the first address of X-Forwarded-For. */
export const clientIpFrom = (forwardedFor: string | null, realIp: string | null) => forwardedFor?.split(",")[0]?.trim() || realIp || null;
