import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { z } from "zod";
import { BirthSchema } from "@/lib/validation";
import { errorResponse } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";
import { localToUtc, tzOffsetMinutes } from "@/lib/engines/astro/ephemeris";
import { baziChart } from "@/lib/engines/bazi/bazi";

export const runtime = "nodejs";
const Body = z.object({
  birth: BirthSchema,
  sex: z.enum(["male", "female"]),
  timeMode: z.enum(["mean-solar", "clock"]).default("mean-solar"),
  dayBoundary: z.enum(["late-rat", "23:00", "00:00"]).default("late-rat"),
});

/** BaZi chart. Guests: four pillars, Day Master, element count. Members: hidden stems, Ten Gods, interactions, stars, luck. */
export async function POST(req: Request) {
  const closed = await moduleClosed("bazi"); if (closed) return closed;
  try {
    const { birth: b, sex, timeMode, dayBoundary } = Body.parse(await req.json());
    const [y, m, d] = b.date.split("-").map(Number);
    const [hh, mm] = (b.timeAccuracy === "unknown" ? "12:00" : b.time!).split(":").map(Number);
    const utc = localToUtc({ year: y, month: m, day: d, hour: hh, minute: mm }, b.timeZone);
    const chart = baziChart({ utc, longitude: b.longitude, timeKnown: b.timeAccuracy !== "unknown", sex, timeMode, dayBoundary, clockOffsetMinutes: tzOffsetMinutes(utc, b.timeZone) });
    if (await currentUser()) return NextResponse.json({ ...chart, access: "member" });
    const strip = <T extends { hidden: unknown; stemGod: unknown }>(p: T | null) => p && { ...p, hidden: [], stemGod: null };
    return NextResponse.json({
      access: "guest", settings: chart.settings, dayMaster: chart.dayMaster, elements: chart.elements, timeSensitive: chart.timeSensitive,
      pillars: { year: strip(chart.pillars.year), month: strip(chart.pillars.month), day: strip(chart.pillars.day), hour: strip(chart.pillars.hour) },
    });
  } catch (e) {
    return errorResponse(e);
  }
}
