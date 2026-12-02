import { NextResponse } from "next/server";
import { z } from "zod";
import { errorResponse } from "@/lib/http";
import { requireAdmin } from "@/lib/admin";
import { MODULES, getSettings, saveSettings } from "@/lib/settings";

export const runtime = "nodejs";
const T = z.string().max(400);
const Body = z.object({
  announcement: z.object({ enabled: z.boolean(), ka: T, en: T, ru: T }).optional(),
  disabled: z.array(z.enum(MODULES)).optional(),
  prices: z.object({ m1: z.number().positive().max(10000).nullable(), m3: z.number().positive().max(10000).nullable(), m6: z.number().positive().max(10000).nullable() }).optional(),
  starsPrices: z.object({ m1: z.number().int().min(1).max(100000).nullable(), m3: z.number().int().min(1).max(100000).nullable(), m6: z.number().int().min(1).max(100000).nullable() }).optional(),
});

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  return NextResponse.json({ ...(await getSettings()), modules: MODULES });
}

export async function POST(req: Request) {
  try {
    const me = await requireAdmin(); if (!me) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    await saveSettings(Body.parse(await req.json()), me.email);
    return NextResponse.json({ ok: true, ...(await getSettings()) });
  } catch (e) { return errorResponse(e); }
}
