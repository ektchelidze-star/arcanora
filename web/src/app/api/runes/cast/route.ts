import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { z } from "zod";
import { errorResponse } from "@/lib/http";
import { physicalCast } from "@/lib/engines/runes/casting";

export const runtime = "nodejs";

const Body = z.object({
  spread: z.enum(["single", "three", "five", "norns"]),
  reversals: z.boolean().default(false),
  blank: z.boolean().default(false),
  entered: z.array(z.object({ runeId: z.string().max(20), reversed: z.boolean() })).max(9),
});

/**
 * Owner rule (2026-11-29, as for tarot): the querent casts with their own runes and enters the result;
 * the site never draws. The entry is validated, then shown and explained.
 */
export async function POST(req: Request) {
  const closed = await moduleClosed("runes"); if (closed) return closed;
  try {
    const b = Body.parse(await req.json());
    const casting = physicalCast(b.spread, b.entered, { reversals: b.reversals, blank: b.blank });
    return NextResponse.json({ casting, castAt: new Date().toISOString() });
  } catch (e) {
    if (e instanceof Error && !(e instanceof z.ZodError)) return NextResponse.json({ error: "invalid_casting", message: e.message }, { status: 400 });
    return errorResponse(e);
  }
}
