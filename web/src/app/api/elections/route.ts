import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { z } from "zod";
import { errorResponse } from "@/lib/http";
import { ACTIVITIES, BODY_PARTS, electDays, FACTOR_SOURCE, natalFrom, weightsFor } from "@/lib/engines/astro/elections";
import { localToUtc } from "@/lib/engines/astro/ephemeris";

export const runtime = "nodejs";

/** Best days for an undertaking (electional astrology). Deterministic; nothing is stored. */
const Body = z.object({
  activity: z.enum(ACTIVITIES),
  from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  days: z.number().int().min(1).max(60),
  timeZone: z.string().min(1).max(64),
  bodyPart: z.enum(BODY_PARTS).optional(),
  /** Optional natal chart: date required; time and place make the ascendant available. */
  natal: z.object({
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    time: z.string().regex(/^\d{2}:\d{2}$/).optional(),
    place: z.object({ lat: z.number().min(-90).max(90), lon: z.number().min(-180).max(180), tz: z.string().min(1).max(64) }).optional(),
  }).optional(),
});

export async function POST(req: Request) {
  const closed = await moduleClosed("astrology"); if (closed) return closed;
  try {
    const b = Body.parse(await req.json());
    try { new Intl.DateTimeFormat("en", { timeZone: b.timeZone }); } catch { throw new z.ZodError([{ code: "custom", path: ["timeZone"], message: "unknown time zone" }]); }
    let natal = null;
    if (b.natal) {
      const [y, m, d] = b.natal.date.split("-").map(Number);
      const [hh, mm] = (b.natal.time ?? "12:00").split(":").map(Number);
      const utc = localToUtc({ year: y, month: m, day: d, hour: hh, minute: mm }, b.natal.place?.tz ?? b.timeZone);
      natal = natalFrom(utc, b.natal.time && b.natal.place ? b.natal.place : null);
    }
    const days = electDays(b.activity, b.from, b.days, b.timeZone, b.bodyPart, natal);
    return NextResponse.json({ days, weights: weightsFor(b.activity), sources: FACTOR_SOURCE });
  } catch (e) {
    return errorResponse(e);
  }
}
