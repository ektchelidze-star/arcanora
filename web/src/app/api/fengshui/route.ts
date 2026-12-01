import { NextResponse } from "next/server";
import { z } from "zod";
import { errorResponse } from "@/lib/http";
import { localToUtc } from "@/lib/engines/astro/ephemeris";
import { annualStar, directionsOf, fly, isEastGroup, kua, liChun, monthlyStar, periodOf, solarMonths, solarYear } from "@/lib/engines/fengshui/fengshui";

export const runtime = "nodejs";

/** Personal kua (Ba Zhai) and the Flying Star calendar for a solar year. Deterministic; nothing is stored. */
const Body = z.object({
  birth: z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), time: z.string().regex(/^\d{2}:\d{2}$/).optional(), timeZone: z.string().min(1).max(64) }).optional(),
  formula: z.enum(["male", "female"]).optional(),
  year: z.number().int().min(1900).max(2100),
});

export async function POST(req: Request) {
  try {
    const b = Body.parse(await req.json());
    let personal = null;
    if (b.birth && b.formula) {
      const [y, m, d] = b.birth.date.split("-").map(Number);
      const [hh, mm] = (b.birth.time ?? "12:00").split(":").map(Number);
      const t = localToUtc({ year: y, month: m, day: d, hour: hh, minute: mm }, b.birth.timeZone);
      const sy = solarYear(t);
      const lc = liChun(y);
      const nearLiChun = Math.abs(t.getTime() - lc.getTime()) < 36 * 3600_000; // birth within ±1.5 days of Li Chun
      const k = kua(sy, b.formula);
      personal = { solarYear: sy, liChun: lc.toISOString(), nearLiChun: nearLiChun && !b.birth.time, kua: k, east: isEastGroup(k.value), directions: directionsOf(k.value) };
    }
    const centre = annualStar(b.year);
    const months = solarMonths(b.year).map((start, i) => ({ start: start.toISOString(), centre: monthlyStar(b.year, i), chart: fly(monthlyStar(b.year, i)) }));
    return NextResponse.json({ personal, year: b.year, period: periodOf(b.year), annual: { centre, chart: fly(centre) }, months });
  } catch (e) {
    return errorResponse(e);
  }
}
