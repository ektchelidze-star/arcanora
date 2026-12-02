import "server-only";
import { createHmac } from "node:crypto";

/**
 * Device signals for abuse limits (owner decision 2026-12-02: one phone must not farm free AI with many emails).
 *  - `mm_did`: a random id the browser keeps in a cookie + localStorage (components/DeviceId.tsx).
 *  - `x-mm-fp`: a coarse browser fingerprint hash (lib/client.ts). Same-model phones can share it, so it only counts
 *    together with the network (IPv4 /24, IPv6 /64).
 * Only keyed hashes are stored; the raw id, fingerprint and IP are never written to the database.
 */
const KEY = () => process.env.DEVICE_HASH_SECRET || process.env.DATABASE_URL || "local-dev-device-key";
export const keyedHash = (v: string) => createHmac("sha256", KEY()).update(v).digest("hex").slice(0, 40);

export function clientIp(req: Request): string | null {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip")?.trim();
  return ip || null;
}
export function ipNetwork(ip: string): string {
  if (ip.includes(".") && !ip.includes(":")) return ip.split(".").slice(0, 3).join(".");
  const v4 = ip.match(/(\d+\.\d+\.\d+)\.\d+$/); // ::ffff:1.2.3.4
  if (v4) return v4[1];
  return ip.toLowerCase().split(":").slice(0, 4).join(":");
}
function cookie(req: Request, name: string): string | null {
  const m = (req.headers.get("cookie") ?? "").match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : null;
}

export interface DeviceInfo { device: string | null; fp: string | null; ip: string | null }
export function deviceOf(req: Request): DeviceInfo {
  const did = cookie(req, "mm_did"), fp = req.headers.get("x-mm-fp"), ip = clientIp(req);
  const okDid = did && /^[a-zA-Z0-9-]{16,64}$/.test(did) ? did : null;
  const okFp = fp && /^[a-f0-9]{16,64}$/.test(fp) ? fp : null;
  return {
    device: okDid ? keyedHash("d:" + okDid) : null,
    fp: okFp ? keyedHash("f:" + okFp + "|" + (ip ? ipNetwork(ip) : "")) : null,
    ip: ip ? keyedHash("i:" + ip) : null,
  };
}
