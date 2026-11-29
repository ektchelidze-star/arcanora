import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { z } from "zod";
import { BirthSchema } from "@/lib/validation";
import { errorResponse } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";
import { localToUtc } from "@/lib/engines/astro/ephemeris";
import { jyotishChart } from "@/lib/engines/astro/jyotish";

export const runtime = "nodejs";
const Body = z.object({ birth: BirthSchema });

/** Jyotish chart. Guests: D1 + Panchanga (general layer). Members: vargas, dashas, yogas, dignities. */
export async function POST(req: Request) {
  const closed = await moduleClosed("jyotish"); if (closed) return closed;
  try {
    const { birth: b } = Body.parse(await req.json());
    const [y, m, d] = b.date.split("-").map(Number);
    const [hh, mm] = (b.timeAccuracy === "unknown" ? "12:00" : b.time!).split(":").map(Number);
    const utc = localToUtc({ year: y, month: m, day: d, hour: hh, minute: mm }, b.timeZone);
    const chart = jyotishChart({ utc, latitude: b.latitude, longitude: b.longitude, timeAccuracy: b.timeAccuracy, localWeekday: new Date(Date.UTC(y, m - 1, d)).getUTCDay() });
    if (await currentUser()) return NextResponse.json({ ...chart, access: "member" });
    return NextResponse.json({
      access: "guest", settings: chart.settings, lagna: chart.lagna, panchanga: chart.panchanga, timeSensitive: chart.timeSensitive,
      grahas: chart.grahas.map((g) => ({ name: g.name, sidLon: g.sidLon, sign: g.sign, degree: g.degree, retrograde: g.retrograde, nakshatra: g.nakshatra, houseFromLagna: g.houseFromLagna })),
      vargas: { D1: chart.vargas.D1 },
    });
  } catch (e) {
    return errorResponse(e);
  }
}
