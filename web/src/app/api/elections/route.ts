import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { z } from "zod";
import { errorResponse } from "@/lib/http";
import { ACTIVITIES, BODY_PARTS, electDays, FACTOR_SOURCE, weightsFor } from "@/lib/engines/astro/elections";

export const runtime = "nodejs";

/** Best days for an undertaking (electional astrology). Deterministic; nothing is stored. */
const Body = z.object({
  activity: z.enum(ACTIVITIES),
  from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  days: z.number().int().min(1).max(60),
  timeZone: z.string().min(1).max(64),
  bodyPart: z.enum(BODY_PARTS).optional(),
});

export async function POST(req: Request) {
  const closed = await moduleClosed("astrology"); if (closed) return closed;
  try {
    const b = Body.parse(await req.json());
    try { new Intl.DateTimeFormat("en", { timeZone: b.timeZone }); } catch { throw new z.ZodError([{ code: "custom", path: ["timeZone"], message: "unknown time zone" }]); }
    const days = electDays(b.activity, b.from, b.days, b.timeZone, b.bodyPart);
    return NextResponse.json({ days, weights: weightsFor(b.activity), sources: FACTOR_SOURCE });
  } catch (e) {
    return errorResponse(e);
  }
}
