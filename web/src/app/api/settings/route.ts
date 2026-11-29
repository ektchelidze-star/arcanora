import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth/session";
import { isAdmin } from "@/lib/admin";
import { getSettings } from "@/lib/settings";

export const runtime = "nodejs";

/** Public, read-only: the announcement and which modules are switched off. */
export async function GET() {
  try {
    const s = await getSettings();
    return NextResponse.json({ announcement: s.announcement.enabled ? s.announcement : null, disabled: s.disabled, admin: isAdmin(await currentUser()) });
  } catch {
    return NextResponse.json({ announcement: null, disabled: [], admin: false });
  }
}
