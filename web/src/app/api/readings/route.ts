import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/lib/auth/session";
import { deleteReading, listReadings } from "@/lib/db/readings";
import { errorResponse, loginRequired, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";

export async function GET() {
  const u = await currentUser();
  if (!u) return loginRequired();
  return NextResponse.json({ readings: (await listReadings(u.id)).map((r) => ({ id: r.id, kind: r.kind, title: r.title, text: r.result_text, createdAt: r.created_at })) });
}

export async function DELETE(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    await deleteReading(u.id, z.object({ id: z.string().uuid() }).parse(await req.json()).id);
    return NextResponse.json({ ok: true });
  } catch (e) { return errorResponse(e); }
}
