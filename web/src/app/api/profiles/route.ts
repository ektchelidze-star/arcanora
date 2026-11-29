import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/lib/auth/session";
import { addProfile, deleteProfile, listProfiles, setPrimaryProfile } from "@/lib/db/readings";
import { errorResponse, loginRequired, sameOrigin } from "@/lib/http";
import { BirthSchema } from "@/lib/validation";

export const runtime = "nodejs";

const Create = z.object({ label: z.string().trim().min(1).max(60), birth: BirthSchema, placeLabel: z.string().max(100).optional(), name: z.string().trim().max(200).optional(), primary: z.boolean().optional() });
const Patch = z.object({ id: z.string().uuid(), primary: z.literal(true) });
const Del = z.object({ id: z.string().uuid() });

export async function GET() {
  const u = await currentUser();
  if (!u) return loginRequired();
  return NextResponse.json({ profiles: await listProfiles(u.id) });
}

export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    const b = Create.parse(await req.json());
    if ((await listProfiles(u.id)).length >= 20) return NextResponse.json({ error: "too_many_profiles" }, { status: 400 });
    const id = await addProfile(u.id, {
      label: b.label, date: b.birth.date, time: b.birth.time ?? null, time_accuracy: b.birth.timeAccuracy,
      latitude: b.birth.latitude, longitude: b.birth.longitude, time_zone: b.birth.timeZone, place_label: b.placeLabel ?? null, name: b.name ?? null, is_primary: b.primary,
    });
    return NextResponse.json({ id });
  } catch (e) { return errorResponse(e); }
}

export async function PATCH(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    const b = Patch.parse(await req.json());
    await setPrimaryProfile(u.id, b.id);
    return NextResponse.json({ ok: true });
  } catch (e) { return errorResponse(e); }
}

export async function DELETE(req: Request) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const u = await currentUser();
    if (!u) return loginRequired();
    await deleteProfile(u.id, Del.parse(await req.json()).id);
    return NextResponse.json({ ok: true });
  } catch (e) { return errorResponse(e); }
}
