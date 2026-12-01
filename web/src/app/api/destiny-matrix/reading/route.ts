import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { z } from "zod";
import { reserveQuota, releaseQuota, quotaResponse } from "@/lib/ai/usage";
import { LangSchema } from "@/lib/validation";
import { aiConfigured } from "@/lib/ai/reader";
import { streamReading } from "@/lib/ai/stream-reading";
import { aiUnavailable, errorResponse, loginRequired, sameOrigin } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";
import { destinyMatrix } from "@/lib/engines/numerology/destiny-matrix";
import { CODE, ESSENCE, PURPOSE } from "@/data/matrix-texts";

export const runtime = "nodejs";
export const maxDuration = 300;

const Body = z.object({ birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), language: LangSchema });

function numbers(x: unknown, out: number[] = []): number[] {
  if (typeof x === "number") out.push(x);
  else if (Array.isArray(x)) x.forEach((v) => numbers(v, out));
  else if (x && typeof x === "object") Object.values(x).forEach((v) => numbers(v, out));
  return out;
}

/** Destiny Matrix: one explained, individual AI reading of the whole matrix (members). Recomputed on the server. */
export async function POST(req: Request) {
  const closed = await moduleClosed("numerology"); if (closed) return closed;
  let reserved: string | null = null;
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const user = await currentUser();
    if (!user) return loginRequired();
    const { birthDate, language } = Body.parse(await req.json());
    if (!aiConfigured()) return aiUnavailable();
    const [y, m, d] = birthDate.split("-").map(Number);
    const matrix = destinyMatrix(y, m, d);
    if (!(await reserveQuota(user.id))) return quotaResponse();
    reserved = user.id;
    const used = [...new Set(numbers(matrix))].filter((n) => n >= 1 && n <= 22).sort((a, b) => a - b);
    const counts = new Map<number, number>(); numbers(matrix).forEach((n) => counts.set(n, (counts.get(n) ?? 0) + 1));
    const dominant = [...counts.entries()].filter(([n, c]) => n >= 1 && n <= 22 && c >= 3).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const texts = Object.fromEntries(used.map((n) => [n, { code: CODE[n]?.[language] ?? null, essence: ESSENCE[n]?.[language] ?? null, purpose: PURPOSE[n]?.[language] ?? null }]));
    const res = streamReading({
      userId: user.id, role: "matrix", language, kind: "matrix", title: birthDate, input: { birthDate },
      verifiedData: { system: "Destiny Matrix (modern, 21st century)", birthDate, matrix, dominantEnergies: dominant.map(([n, c]) => ({ arcanum: n, times: c })), arcanumTexts: texts },
    });
    reserved = null; // the stream owns the quota from here
    return res;
  } catch (e) {
    if (reserved) await releaseQuota(reserved);
    return errorResponse(e);
  }
}
