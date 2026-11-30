import { describe, expect, it } from "vitest";
import GE from "@/data/geo-ge.json";
import { browserLang, clientIpFrom, defaultLang, isGeorgianIp } from "./geo-lang";

const n2ip = (n: number) => [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256).join(".");

describe("default language by visitor location", () => {
  it("an address inside a registered Georgian range is Georgian; one just outside is not", () => {
    const [s, e] = GE.v4[0];
    expect(isGeorgianIp(n2ip(s))).toBe(true);
    expect(isGeorgianIp(n2ip(e))).toBe(true);
    expect(isGeorgianIp("8.8.8.8")).toBe(false);
    expect(isGeorgianIp("::ffff:" + n2ip(s))).toBe(true);
    expect(isGeorgianIp("not-an-ip")).toBe(false);
  });
  it("IPv6 ranges are checked", () => {
    const start = GE.v6[0][0].padStart(32, "0").match(/.{4}/g)!.join(":");
    expect(isGeorgianIp(start)).toBe(true);
    expect(isGeorgianIp("2001:4860:4860::8888")).toBe(false);
  });
  it("outside Georgia the browser language decides (ru → ru, ka → ka, other → en)", () => {
    expect(defaultLang("8.8.8.8", "ru-RU,ru;q=0.9,en;q=0.8")).toBe("ru");
    expect(defaultLang("8.8.8.8", "de-DE,ka;q=0.8")).toBe("ka");
    expect(defaultLang("8.8.8.8", "de-DE,fr;q=0.8")).toBe("en");
    expect(defaultLang(n2ip(GE.v4[0][0]), "en-US")).toBe("ka");
    expect(defaultLang(null, null)).toBe("ka");
    expect(browserLang(undefined)).toBeNull();
  });
  it("takes the first X-Forwarded-For address", () => {
    expect(clientIpFrom("203.0.113.5, 10.0.0.1", null)).toBe("203.0.113.5");
    expect(clientIpFrom(null, "198.51.100.7")).toBe("198.51.100.7");
  });
});
