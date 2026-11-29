import { NextResponse } from "next/server";
import { overQuota, quotaResponse, safeSave } from "@/lib/ai/usage";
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
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const user = await currentUser();
    if (!user) return loginRequired();
    const { birth, name, language, question } = Body.parse(await req.json());
    if (!aiConfigured()) return aiUnavailable();
    if (await overQuota(user.id)) return quotaResponse();
    // The chart is always recomputed here: the AI never sees client-supplied positions.
    const chart = computeDualChart(birth, { name });
    const reading = await interpret({ role: "astrology", language, verifiedData: chart, question });
    const saved = await safeSave(() => saveReading(user.id, "astrology", `${birth.date}${birth.time ? " " + birth.time : ""}`, { birth, question }, reading.text));
    return NextResponse.json({ chart, reading, saved });
  } catch (e) {
    return errorResponse(e);
  }
}
