import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { reserveQuota, releaseQuota, quotaResponse, safeSave } from "@/lib/ai/usage";
import { LangSchema } from "@/lib/validation";
import { ManualSpreadSchema, validateManualSpread } from "@/lib/tarot/manual";
import { aiConfigured, interpret } from "@/lib/ai/reader";
import { aiUnavailable, errorResponse, requireUser, sameOrigin } from "@/lib/http";
import { saveReading } from "@/lib/db/readings";
import { sourceMeanings } from "@/lib/tarot/sources";

export const runtime = "nodejs";
export const maxDuration = 300;

const Body = ManualSpreadSchema.extend({ language: LangSchema });

/** The client enters the cards they laid out; the AI interprets exactly those (charter §5.4, amended 2026-11-28). */
export async function POST(req: Request) {
  const closed = await moduleClosed("tarot"); if (closed) return closed;
  let reserved: string | null = null;
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const user = await requireUser();
    if (!user) return NextResponse.json({ error: "login_required" }, { status: 401 });
    const { language, ...entry } = Body.parse(await req.json());
    const v = validateManualSpread(entry);
    if (!v.ok) return NextResponse.json({ error: "invalid_spread", issues: v.errors }, { status: 400 });
    if (!aiConfigured()) return aiUnavailable();
    if (!(await reserveQuota(user.id))) return quotaResponse();
    reserved = user.id;
    const sources = sourceMeanings(v.layout.deck, v.layout.cards);
    const reading = await interpret({ role: "tarot", language, verifiedData: sources ? { ...v.layout, sourceMeanings: sources } : v.layout, question: entry.question });
    let savedId: string | null = null;
    const saved = await safeSave(async () => { savedId = await saveReading(user.id, "tarot", entry.question.slice(0, 120), v.layout, reading.text); });
    return NextResponse.json({ reading, saved, savedId });
  } catch (e) {
    if (reserved) await releaseQuota(reserved);
    return errorResponse(e);
  }
}
