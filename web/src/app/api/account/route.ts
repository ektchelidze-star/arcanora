import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { currentUser, endSession } from "@/lib/auth/session";
import { deleteUser, updatePrefs } from "@/lib/db/users";
import { errorResponse, loginRequired, sameOrigin } from "@/lib/http";
import { LangSchema } from "@/lib/validation";

export const runtime = "nodejs";

const Prefs = z.object({
  displayName: z.string().trim().min(1).max(60).optional(),
  lang: LangSchema.optional(),
  theme: z.enum(["dark", "light"]).optional(),
  defaultDeck: z.enum(["rws", "marseille", "thoth"]).optional(),
});

/** Update personal preferences (personalisation follows the account). */
export async function PATCH(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    const p = Prefs.parse(await req.json());
    const next = await updatePrefs(u.id, { display_name: p.displayName, lang: p.lang, theme: p.theme, default_deck: p.defaultDeck });
    const jar = await cookies();
    if (p.lang) jar.set("mm-lang", p.lang, { path: "/", maxAge: 31536000, sameSite: "lax" });
    if (p.theme) jar.set("mm-theme", p.theme, { path: "/", maxAge: 31536000, sameSite: "lax" });
    return NextResponse.json({ ok: true, user: next && { displayName: next.display_name, lang: next.lang, theme: next.theme, defaultDeck: next.default_deck } });
  } catch (e) { return errorResponse(e); }
}

/** Delete the account and ALL stored data: birth profiles, readings, sessions (charter §9.1). */
export async function DELETE(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    await endSession();
    await deleteUser(u.id);
    return NextResponse.json({ ok: true });
  } catch (e) { return errorResponse(e); }
}
