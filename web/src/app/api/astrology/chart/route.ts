import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { z } from "zod";
import { BirthSchema } from "@/lib/validation";
import { computeDualChart, forGuest } from "@/lib/services/astrology";
import { errorResponse } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";

export const runtime = "nodejs";

const Body = z.object({ birth: BirthSchema, name: z.string().trim().max(200).optional() });

export async function POST(req: Request) {
  const closed = await moduleClosed("astrology"); if (closed) return closed;
  try {
    const { birth, name } = Body.parse(await req.json());
    const user = await currentUser();
    const chart = computeDualChart(birth, { name: user ? name : undefined });
    return NextResponse.json(user ? { ...chart, access: "member" } : forGuest(chart));
  } catch (e) {
    return errorResponse(e);
  }
}
