import "server-only";
import { NextResponse } from "next/server";
import { notifyOwner } from "@/lib/notify";
import { ZodError } from "zod";
import { ReadingRefusedError } from "@/lib/ai/reader";
import { currentUser } from "@/lib/auth/session";

/**
 * True when the Claude API itself cannot serve (credit used up, bad key, overloaded). The site then says
 * "AI is temporarily unavailable" instead of a raw server error, and the owner gets an e-mail (credit / key only).
 */
export function aiProviderDown(e: unknown): boolean {
  const m = e instanceof Error ? e.message : String(e ?? "");
  const outage = /credit balance is too low|invalid x-api-key|authentication_error|permission_error|overloaded_error|529/i.test(m);
  if (/credit balance is too low|invalid x-api-key|authentication_error|permission_error/i.test(m)) {
    notifyOwner("ai-credit", "ARCANORA: AI არ მუშაობს",
      ["Claude API-მ მოთხოვნა უარყო (ბალანსი ამოიწურა ან გასაღები არასწორია).", "", "შეავსე ბალანსი: https://console.anthropic.com/settings/billing", "", "საიტზე ამ დროს AI-წაკითხვები დროებით მიუწვდომელია."].join("\n"));
  }
  return outage;
}

export function errorResponse(e: unknown) {
  if (e instanceof ZodError) return NextResponse.json({ error: "invalid_input", issues: e.issues.map((i) => ({ path: i.path.join("."), message: i.message })) }, { status: 400 });
  if (e instanceof ReadingRefusedError) return NextResponse.json({ error: "reading_refused", category: e.category }, { status: 422 });
  if (aiProviderDown(e)) { console.error("[api] ai provider down:", e instanceof Error ? e.message.slice(0, 200) : ""); return NextResponse.json({ error: "ai_busy" }, { status: 503 }); }
  // Never log request bodies (birth data is personal data — charter §12.3).
  console.error("[api]", e instanceof Error ? e.message : "unknown error");
  return NextResponse.json({ error: "server_error" }, { status: 500 });
}

export const aiUnavailable = () =>
  NextResponse.json({ error: "ai_not_configured", message: "ANTHROPIC_API_KEY is not set on the server." }, { status: 503 });

export const loginRequired = () => NextResponse.json({ error: "login_required" }, { status: 401 });

/** Signed-in user or null. */
export const requireUser = currentUser;

/** CSRF defence for cookie-authenticated POST/PATCH/DELETE: the Origin must match the Host. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // same-origin fetches from older browsers / server tools; cookies are SameSite=Lax
  try { return new URL(origin).host === req.headers.get("host"); } catch { return false; }
}
