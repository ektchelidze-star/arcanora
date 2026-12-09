import { describe, expect, it } from "vitest";
import { deanAnswer, deanVerdict } from "./dean-yesno";

describe("Dean: ask three times", () => {
  it("classifies cards by Dean's list", () => {
    expect(deanAnswer("swords-03", false)).toBe("no");
    expect(deanAnswer("swords-12", false)).toBe("no"); // Knight of Swords
    expect(deanAnswer("major-tower", false)).toBe("no");
    expect(deanAnswer("major-hermit", false)).toBe("neutral");
    expect(deanAnswer("swords-02", false)).toBe("unknown");
    expect(deanAnswer("wands-07", false)).toBe("yes-fight");
    expect(deanAnswer("cups-10", false)).toBe("yes");
    expect(deanAnswer("cups-10", true)).toBe("no"); // reversed = no
  });
  it("computes the verdict from the number of yes", () => {
    const c = (id: string, r = false) => ({ cardId: id, reversed: r });
    expect(deanVerdict([c("cups-10"), c("major-sun"), c("wands-05")]).verdict).toBe("certainly");
    expect(deanVerdict([c("cups-10"), c("major-sun"), c("major-moon")]).verdict).toBe("probably");
    expect(deanVerdict([c("cups-10"), c("major-hermit"), c("major-moon")]).verdict).toBe("no");
  });
});
