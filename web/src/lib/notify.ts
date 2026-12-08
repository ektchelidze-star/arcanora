import "server-only";
import { q } from "@/lib/db";

/**
 * Owner notification for each new account (owner decision 2026-12-02: by e-mail).
 * Sent through Resend (https://resend.com) with RESEND_API_KEY. Until the domain is verified there, Resend only
 * delivers from onboarding@resend.dev to the Resend account's own address — which is exactly the owner's inbox.
 * Plain text only (the display name is user input). Never throws and never delays the sign-up response.
 */
export type SignupMethod = "email" | "google" | "facebook" | "telegram";

export function notifyNewUser(u: { email: string; displayName: string; method: SignupMethod }): void {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  void (async () => {
    try {
      const total = Number((await q<{ n: unknown }>("SELECT COUNT(*) AS n FROM users"))[0]?.n ?? 0);
      const to = process.env.NOTIFY_EMAIL || "arcanora.online@gmail.com";
      const from = process.env.NOTIFY_FROM || "ARCANORA <onboarding@resend.dev>";
      const site = (process.env.APP_URL || "https://arcanora.online").replace(/\/+$/, "");
      const via = { email: "ელფოსტით", google: "Google-ით", facebook: "Facebook-ით", telegram: "Telegram-ით" }[u.method];
      const when = new Date().toLocaleString("ka-GE", { timeZone: "Asia/Tbilisi" });
      const text = [
        "ARCANORA-ზე ახალი მომხმარებელი დარეგისტრირდა.",
        "",
        `ელფოსტა: ${u.email}`,
        `სახელი: ${u.displayName.slice(0, 60)}`,
        `როგორ: ${via}`,
        `დრო: ${when} (თბილისი)`,
        "",
        `სულ მომხმარებელი: ${total}`,
        `ადმინ-პანელი: ${site}/admin`,
      ].join("\n");
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject: `ახალი მომხმარებელი: ${u.email}`, text }),
        signal: AbortSignal.timeout(8000),
      });
      if (!r.ok) console.warn(`[notify] resend ${r.status}`);
    } catch (e) {
      console.warn(`[notify] failed: ${e instanceof Error ? e.message.slice(0, 120) : "unknown"}`);
    }
  })();
}

/** Last alert time per topic (per server process): one e-mail per topic every 6 hours at most. */
const lastAlert = new Map<string, number>();

/** Plain-text alert to the owner (e.g. the Claude API credit has run out). Throttled; never throws. */
export function notifyOwner(topic: string, subject: string, text: string): void {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const now = Date.now();
  if (now - (lastAlert.get(topic) ?? 0) < 6 * 3600_000) return;
  lastAlert.set(topic, now);
  void fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ from: process.env.NOTIFY_FROM || "ARCANORA <onboarding@resend.dev>", to: [process.env.NOTIFY_EMAIL || "arcanora.online@gmail.com"], subject, text }),
    signal: AbortSignal.timeout(8000),
  }).then((r) => { if (!r.ok) console.warn(`[notify] resend ${r.status}`); }).catch(() => console.warn("[notify] owner alert failed"));
}
