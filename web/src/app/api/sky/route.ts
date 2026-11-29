import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth/session";
import { primaryProfile } from "@/lib/db/readings";
import { computeDualChart } from "@/lib/services/astrology";
import { loginRequired } from "@/lib/http";

export const runtime = "nodejs";

/** Personal summary for the signed-in user's primary birth profile (home page personalisation). */
export async function GET() {
  const u = await currentUser();
  if (!u) return loginRequired();
  const p = await primaryProfile(u.id);
  if (!p) return NextResponse.json({ sky: null });
  const c = computeDualChart({ date: p.date, time: p.time ?? undefined, timeAccuracy: p.time_accuracy, latitude: p.latitude, longitude: p.longitude, timeZone: p.time_zone }, { name: p.name ?? undefined });
  const sign = (n: string) => c.western.planets.find((x) => x.name === n)!.sign;
  return NextResponse.json({
    sky: {
      profileId: p.id, label: p.label,
      sun: sign("Sun"), moon: sign("Moon"),
      ascendant: c.western.angles ? Math.floor(c.western.angles.ascendant / 30) : null,
      lifePath: c.metrics.lifePath.lifePath,
      chartRuler: c.metrics.chartRuler,
      dasha: c.timing.currentDasha ? { maha: c.timing.currentDasha.mahadasha, antar: c.timing.currentDasha.antardasha, until: c.timing.currentDasha.antarEnd } : null,
      profection: c.timing.profection,
    },
  });
}
