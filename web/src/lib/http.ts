import "server-only";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { ReadingRefusedError } from "@/lib/ai/reader";
import { currentUser } from "@/lib/auth/session";

export function errorResponse(e: unknown) {
  if (e instanceof ZodError) return NextResponse.json({ error: "invalid_input", issues: e.issues.map((i) => ({ path: i.path.join("."), message: i.message })) }, { status: 400 });
  if (e instanceof ReadingRefusedError) return NextResponse.json({ error: "reading_refused", category: e.category }, { status: 422 });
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
