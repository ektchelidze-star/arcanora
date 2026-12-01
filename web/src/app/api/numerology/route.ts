import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { streamReading } from "@/lib/ai/stream-reading";
import { reserveQuota, releaseQuota, quotaResponse, safeSave } from "@/lib/ai/usage";
import { z } from "zod";
import { LangSchema, NumerologySchema } from "@/lib/validation";
import { lifePath, nameNumber } from "@/lib/engines/numerology/georgian";
import { aiConfigured, interpret } from "@/lib/ai/reader";
import { aiUnavailable, errorResponse, loginRequired, sameOrigin } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";
import { saveReading } from "@/lib/db/readings";

export const runtime = "nodejs";
export const maxDuration = 300;

const Body = NumerologySchema.extend({ language: LangSchema, withReading: z.boolean().default(false) });

export async function POST(req: Request) {
  const closed = await moduleClosed("numerology"); if (closed) return closed;
  let reserved: string | null = null;
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const b = Body.parse(await req.json());
    let name;
    try { name = nameNumber(b.name, b.uStrategy); } catch (e) {
      return NextResponse.json({ error: "invalid_name", message: (e as Error).message }, { status: 400 });
    }
    let life = null;
    if (b.birthDate) {
      const [y, m, d] = b.birthDate.split("-").map(Number);
      try { life = lifePath(y, m, d); } catch { return NextResponse.json({ error: "invalid_date" }, { status: 400 }); }
    }
    const result = { name, lifePath: life };
    const user = await currentUser();
    if (!b.withReading) return NextResponse.json({ result, access: user ? "member" : "guest" });
    if (!user) return loginRequired();
    if (!aiConfigured()) return aiUnavailable();
    if (!(await reserveQuota(user.id))) return quotaResponse();
    reserved = user.id;
    if (req.headers.get("x-stream") === "1") {
      const res = streamReading({ userId: user.id, role: "numerology", language: b.language, verifiedData: result, kind: "numerology", title: b.name, input: result });
      reserved = null; // the stream owns the quota from here
      return res;
    }
    const reading = await interpret({ role: "numerology", language: b.language, verifiedData: result });
    let savedId: string | null = null;
    const saved = await safeSave(async () => { savedId = await saveReading(user.id, "numerology", b.name, result, reading.text); });
    return NextResponse.json({ result, reading, access: "member", saved, savedId });
  } catch (e) {
    if (reserved) await releaseQuota(reserved);
    return errorResponse(e);
  }
}
