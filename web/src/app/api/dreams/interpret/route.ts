import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/lib/auth/session";
import { getDream, setDreamReading } from "@/lib/db/dreams";
import { aiConfigured, interpret } from "@/lib/ai/reader";
import { reserveQuota, releaseQuota, quotaResponse } from "@/lib/ai/usage";
import { LangSchema } from "@/lib/validation";
import { aiUnavailable, errorResponse, loginRequired, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";
export const maxDuration = 300;

/** Interprets one of the person's own journal entries; the reading is stored with that entry only. */
export async function POST(req: Request) {
  let reserved: string | null = null;
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    if (!aiConfigured()) return aiUnavailable();
    const b = z.object({ id: z.string().uuid(), language: LangSchema, associations: z.string().max(1500).optional() }).parse(await req.json());
    const d = await getDream(u.id, b.id);
    if (!d) return NextResponse.json({ error: "not_found" }, { status: 404 });
    if (!(await reserveQuota(u.id))) return quotaResponse();
    reserved = u.id;
    const reading = await interpret({ role: "dreams", language: b.language, verifiedData: {
      dream: d.body, title: d.title, date: d.dream_date, symbols: JSON.parse(d.symbols), emotions: JSON.parse(d.emotions), recurring: Boolean(d.recurring),
      personalAssociations: b.associations ?? "not given" } });
    await setDreamReading(u.id, d.id, reading.text);
    return NextResponse.json({ reading });
  } catch (e) {
    if (reserved) await releaseQuota(reserved);
    return errorResponse(e);
  }
}
