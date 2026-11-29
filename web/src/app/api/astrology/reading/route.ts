import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { reserveQuota, releaseQuota, quotaResponse, safeSave } from "@/lib/ai/usage";
import { z } from "zod";
import { BirthSchema, LangSchema, QuestionSchema } from "@/lib/validation";
import { computeDualChart } from "@/lib/services/astrology";
import { aiConfigured, interpret } from "@/lib/ai/reader";
import { aiUnavailable, errorResponse, loginRequired, sameOrigin } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";
import { saveReading } from "@/lib/db/readings";

export const runtime = "nodejs";
export const maxDuration = 300;

const Body = z.object({ birth: BirthSchema, name: z.string().trim().max(200).optional(), language: LangSchema, question: QuestionSchema });

export async function POST(req: Request) {
  const closed = await moduleClosed("astrology"); if (closed) return closed;
  let reserved: string | null = null;
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const user = await currentUser();
    if (!user) return loginRequired();
    const { birth, name, language, question } = Body.parse(await req.json());
    if (!aiConfigured()) return aiUnavailable();
    if (!(await reserveQuota(user.id))) return quotaResponse();
    reserved = user.id;
    // The chart is always recomputed here: the AI never sees client-supplied positions.
    const chart = computeDualChart(birth, { name });
    const reading = await interpret({ role: "astrology", language, verifiedData: chart, question });
    const saved = await safeSave(() => saveReading(user.id, "astrology", `${birth.date}${birth.time ? " " + birth.time : ""}`, { birth, question }, reading.text));
    return NextResponse.json({ chart, reading, saved });
  } catch (e) {
    if (reserved) await releaseQuota(reserved);
    return errorResponse(e);
  }
}
