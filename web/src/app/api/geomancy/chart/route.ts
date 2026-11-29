import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { z } from "zod";
import { errorResponse } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";
import { figureById, mothersFromCounts, shieldChart, type Figure } from "@/lib/engines/geomancy/geomancy";

export const runtime = "nodejs";

/** Input: either 16 hand-made dot counts, or the four Mothers by id. No random casting (as with tarot). */
const Body = z.union([
  z.object({ counts: z.array(z.number().int().min(1).max(99)).length(16) }),
  z.object({ mothers: z.array(z.string()).length(4) }),
]);

export async function POST(req: Request) {
  const closed = await moduleClosed("geomancy"); if (closed) return closed;
  try {
    const body = Body.parse(await req.json());
    const mothers: Figure[] = "counts" in body
      ? mothersFromCounts(body.counts)
      : body.mothers.map((id) => { const f = figureById(id); if (!f) throw new z.ZodError([{ code: "custom", path: ["mothers"], message: "unknown figure" }]); return f.rows; });
    const chart = shieldChart(mothers);
    if (await currentUser()) return NextResponse.json({ ...chart, access: "member" });
    // Guests: the shield chart (Judge, Witnesses, Reconciler). House chart and passing figures need an account.
    const { houses: _h, passing: _p, ...shield } = chart;
    void _h; void _p;
    return NextResponse.json({ ...shield, houses: null, passing: null, access: "guest" });
  } catch (e) {
    return errorResponse(e);
  }
}
