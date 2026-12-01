import { describe, expect, it } from "vitest";
import { balance, ELEMENT_DIRS, stateOf } from "./balance";

describe("Day Master balance (Yap, The Destiny Code)", () => {
  it("reads the strength table", () => {
    expect(stateOf("Wood", "spring")).toBe("prosperous");
    expect(stateOf("Earth", "summer")).toBe("strong");
    expect(stateOf("Earth", "autumn")).toBe("weak");
    expect(stateOf("Fire", "autumn")).toBe("trap");
    expect(stateOf("Wood", "autumn")).toBe("dead");
    expect(stateOf("Fire", "winter")).toBe("dead");
  });
  it("Jia Wood in a Wu (Horse) month is weak → Water first (p. 157)", () => {
    const b = balance("Wood", 6);
    expect(b.season).toBe("summer"); expect(b.strong).toBe(false); expect(b.favourable[0]).toBe("Water");
    expect(b.favourable).not.toContain("Fire"); expect(b.favourable).not.toContain("Metal");
  });
  it("Geng Metal in a Shen (Monkey) month is strong → Fire and Wood (p. 162)", () => {
    const b = balance("Metal", 8);
    expect(b.strong).toBe(true); expect(b.favourable).toEqual(["Fire", "Wood"]);
  });
  it("maps every element to Later Heaven directions, each direction once", () => {
    const all = Object.values(ELEMENT_DIRS).flat();
    expect(new Set(all).size).toBe(8);
  });
});
