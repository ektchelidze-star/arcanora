import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { GUEST_MODULES, LabSchema, runLab } from "@/lib/services/lab";
import { errorResponse, loginRequired } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";

export const runtime = "nodejs";
export const maxDuration = 60;

/** Astrology Lab: one endpoint, module-specific calculations. Guests get the general modules only. */
export async function POST(req: Request) {
  const closed = await moduleClosed("astrology"); if (closed) return closed;
  try {
    const body = LabSchema.parse(await req.json());
    const user = await currentUser();
    if (!user && !GUEST_MODULES.has(body.module)) return loginRequired();
    return NextResponse.json(runLab(body, !!user));
  } catch (e) {
    return errorResponse(e);
  }
}
