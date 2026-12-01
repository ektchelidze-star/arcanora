import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/lib/auth/session";
import { deleteDream, listDreams, saveDream } from "@/lib/db/dreams";
import { errorResponse, loginRequired, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";

const Tag = z.string().trim().min(1).max(40);
const Body = z.object({
  id: z.string().uuid().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), title: z.string().trim().min(1).max(120), body: z.string().trim().min(1).max(6000),
  symbols: z.array(Tag).max(20), emotions: z.array(Tag).max(12), recurring: z.boolean(),
});
const out = (r: Awaited<ReturnType<typeof listDreams>>[number]) => ({ id: r.id, date: r.dream_date, title: r.title, body: r.body,
  symbols: JSON.parse(r.symbols) as string[], emotions: JSON.parse(r.emotions) as string[], recurring: Boolean(r.recurring), reading: r.reading });

export async function GET() {
  const u = await currentUser();
  if (!u) return loginRequired();
  return NextResponse.json({ dreams: (await listDreams(u.id)).map(out) });
}
export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    const b = Body.parse(await req.json());
    const id = await saveDream(u.id, b, b.id);
    return NextResponse.json({ id });
  } catch (e) { return errorResponse(e); }
}
export async function DELETE(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    await deleteDream(u.id, z.object({ id: z.string().uuid() }).parse(await req.json()).id);
    return NextResponse.json({ ok: true });
  } catch (e) { return errorResponse(e); }
}
