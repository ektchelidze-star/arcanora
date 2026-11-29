import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

describe("design tokens", () => {
  it("src/styles/theme.css is an exact copy of public-kb/design/theme.css", () => {
    const app = fs.readFileSync(path.resolve(__dirname, "theme.css"), "utf8");
    const kb = fs.readFileSync(path.resolve(__dirname, "../../../public-kb/design/theme.css"), "utf8");
    expect(app).toBe(kb);
  });
  it("components use no raw hex colours", () => {
    const dir = path.resolve(__dirname, "..");
    const offenders: string[] = [];
    const walk = (d: string) => {
      for (const f of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, f.name);
        if (f.isDirectory()) walk(p);
        else if (/\.(tsx)$/.test(f.name) && /#[0-9a-fA-F]{3,8}\b/.test(fs.readFileSync(p, "utf8").replace(/&#\w+;/g, ""))) offenders.push(p);
      }
    };
    walk(dir);
    expect(offenders).toEqual([]);
  });
});
