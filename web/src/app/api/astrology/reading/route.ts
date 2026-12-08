import { moduleClosed } from "@/lib/settings";
import { aiProviderDown } from "@/lib/http";
import { NextResponse } from "next/server";
import { reserveAi, releaseQuota, safeSave } from "@/lib/ai/usage";
import { z } from "zod";
import { BirthSchema, LangSchema, QuestionSchema } from "@/lib/validation";
import { computeDualChart } from "@/lib/services/astrology";
import { aiConfigured, interpret } from "@/lib/ai/reader";
import { aiUnavailable, errorResponse, loginRequired, sameOrigin } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";
import { saveReading } from "@/lib/db/readings";
import { STREAM_ERROR, STREAM_SAVED } from "@/lib/stream";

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
    { const denied = await reserveAi(user.id, req); if (denied) return denied; }
    reserved = user.id;
    // The chart is always recomputed here: the AI never sees client-supplied positions.
    const chart = computeDualChart(birth, { name });
    if (req.headers.get("x-stream") === "1") {
      // Stream the text as it is written: the reader sees it at once and the connection never sits idle for minutes.
      const enc = new TextEncoder(), uid = user.id;
      const body = new ReadableStream<Uint8Array>({
        async start(ctrl) {
          try {
            const r = await interpret({ role: "astrology", language, verifiedData: chart, question, onText: (d) => ctrl.enqueue(enc.encode(d)) });
            let id: string | null = null;
            await safeSave(async () => { id = await saveReading(uid, "astrology", `${birth.date}${birth.time ? " " + birth.time : ""}`, { birth, question }, r.text); });
            if (id) ctrl.enqueue(enc.encode(`
${STREAM_SAVED}${id}]]`));
          } catch (e) {
            await releaseQuota(uid);
            ctrl.enqueue(enc.encode(STREAM_ERROR + (aiProviderDown(e) ? "ai_busy" : e instanceof Error ? e.message : "error")));
          }
          ctrl.close();
        },
      });
      reserved = null; // the stream owns the quota from here
      return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" } });
    }
    const reading = await interpret({ role: "astrology", language, verifiedData: chart, question });
    const saved = await safeSave(() => saveReading(user.id, "astrology", `${birth.date}${birth.time ? " " + birth.time : ""}`, { birth, question }, reading.text));
    return NextResponse.json({ chart, reading, saved });
  } catch (e) {
    if (reserved) await releaseQuota(reserved);
    return errorResponse(e);
  }
}
