import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/lib/auth/session";
import { deleteGrimoire, listGrimoire, saveGrimoire } from "@/lib/db/grimoire";
import { errorResponse, loginRequired, sameOrigin } from "@/lib/http";
import { RITUALS } from "@/data/magia-rituals";

export const runtime = "nodejs";

/** MAGIA — Personal Grimoire (private notes). Owner-only; nothing is shared or used for AI. */
const GRIMOIRE_KINDS = ["study", "practice", "observation", "reflection"] as const;
const ritualIds = new Set(RITUALS.map((r) => r.id));
const Body = z.object({
  id: z.string().uuid().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  kind: z.enum(GRIMOIRE_KINDS),
  title: z.string().trim().min(1).max(120),
  body: z.string().trim().min(1).max(8000),
  sourceRef: z.string().trim().max(200),
  ritualId: z.string().refine((v) => ritualIds.has(v), "unknown ritual").nullable().optional(),
  sky: z.record(z.string().max(40), z.union([z.string().max(60), z.number()])).refine((o) => Object.keys(o).length <= 8),
});
const out = (r: Awaited<ReturnType<typeof listGrimoire>>[number]) => ({ id: r.id, date: r.entry_date, kind: r.kind, title: r.title, body: r.body,
  sourceRef: r.source_ref, ritualId: r.ritual_id, sky: JSON.parse(r.sky) as Record<string, string | number> });

export async function GET() {
  const u = await currentUser();
  if (!u) return loginRequired();
  return NextResponse.json({ entries: (await listGrimoire(u.id)).map(out) });
}
export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    const b = Body.parse(await req.json());
    return NextResponse.json({ id: await saveGrimoire(u.id, b, b.id) });
  } catch (e) { return errorResponse(e); }
}
export async function DELETE(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    await deleteGrimoire(u.id, z.object({ id: z.string().uuid() }).parse(await req.json()).id);
    return NextResponse.json({ ok: true });
  } catch (e) { return errorResponse(e); }
}
