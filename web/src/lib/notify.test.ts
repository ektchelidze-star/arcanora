import { afterEach, describe, expect, it, vi } from "vitest";
import { resetDbForTests } from "@/lib/db";
import { notifyNewUser } from "./notify";

afterEach(() => { vi.unstubAllGlobals(); delete process.env.RESEND_API_KEY; });

describe("new-user e-mail to the owner", () => {
  it("does nothing without RESEND_API_KEY", () => {
    const f = vi.fn(); vi.stubGlobal("fetch", f);
    notifyNewUser({ email: "a@example.com", displayName: "A", method: "email" });
    expect(f).not.toHaveBeenCalled();
  });
  it("sends a plain-text message to the owner's inbox and never throws", async () => {
    resetDbForTests(); process.env.RESEND_API_KEY = "re_test";
    const f = vi.fn(async () => new Response("{}", { status: 500 })); vi.stubGlobal("fetch", f);
    notifyNewUser({ email: "new@example.com", displayName: "<b>N</b>", method: "google" });
    await vi.waitFor(() => expect(f).toHaveBeenCalled());
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.resend.com/emails");
    const body = JSON.parse(String(init.body));
    expect(body.to).toEqual(["arcanora.online@gmail.com"]);
    expect(body.subject).toContain("new@example.com");
    expect(body.text).toContain("Google-ით");
    expect(body.html).toBeUndefined();
  });
});
