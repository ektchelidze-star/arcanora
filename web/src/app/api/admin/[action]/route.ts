import { NextResponse } from "next/server";
import { z } from "zod";
import { errorResponse } from "@/lib/http";
import { adminDeleteReading, adminRecentReadings, adminSignOutUser, adminStats, adminUserDetail, adminUsers, requireAdmin, systemStatus } from "@/lib/admin";
import { deleteUser } from "@/lib/db/users";
import { adminLog, logAdmin } from "@/lib/settings";
import { aiAllowance } from "@/lib/ai/usage";
import { grantSubscription, isPlan } from "@/lib/billing/subscription";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";
const forbidden = () => NextResponse.json({ error: "forbidden" }, { status: 403 });

/** Read-only admin views. Request bodies are never logged. */
export async function GET(req: Request, { params }: { params: Promise<{ action: string }> }) {
  try {
    const me = await requireAdmin(); if (!me) return forbidden();
    const { action } = await params;
    const url = new URL(req.url);
    switch (action) {
      case "me": return NextResponse.json({ email: me.email });
      case "stats": return NextResponse.json(await adminStats());
      case "users": return NextResponse.json(await adminUsers(url.searchParams.get("q") ?? "", 50, Number(url.searchParams.get("offset") ?? 0)));
      case "user": {
        const d = await adminUserDetail(url.searchParams.get("id") ?? "");
        return d ? NextResponse.json({ ...d, billing: await aiAllowance(d.user.id) }) : NextResponse.json({ error: "not_found" }, { status: 404 });
      }
      case "readings": return NextResponse.json({ rows: await adminRecentReadings(100) });
      case "system": return NextResponse.json(systemStatus());
      case "log": return NextResponse.json({ rows: await adminLog() });
      case "library": {
        // Raw catalogue (admins see internal statuses such as summary-only, invalid-file, scan-needs-ocr).
        const file = path.resolve(process.env.KB_DIR ?? path.resolve(process.cwd(), "..", "public-kb"), "library", "catalog.json");
        const books = (JSON.parse(fs.readFileSync(file, "utf8")) as { books: Record<string, unknown>[] }).books;
        const byDomain: Record<string, Record<string, number>> = {};
        for (const b of books) { const d = String(b.domain ?? "other"), st = String(b.researchStatus ?? "new"); byDomain[d] ??= {}; byDomain[d][st] = (byDomain[d][st] ?? 0) + 1; }
        return NextResponse.json({ total: books.length, byDomain, books: books.map((b) => ({ id: String(b.id), title: String(b.title ?? b.id), author: String(b.author ?? ""), domain: String(b.domain ?? "other"), status: String(b.researchStatus ?? "new"), language: String(b.language ?? "") })) });
      }
      default: return NextResponse.json({ error: "unknown_action" }, { status: 404 });
    }
  } catch (e) { return errorResponse(e); }
}

const Body = z.object({ id: z.string().min(1).max(64), plan: z.string().max(4).optional() });

/** Actions. Admins cannot delete or sign out their own account from here (use /account). */
export async function POST(req: Request, { params }: { params: Promise<{ action: string }> }) {
  try {
    const me = await requireAdmin(); if (!me) return forbidden();
    const { action } = await params;
    const { id, plan } = Body.parse(await req.json());
    if (action === "grant-subscription") {
      // Manual grant (e.g. after a bank transfer). Logged; the period is added after any active subscription.
      if (!isPlan(plan)) return NextResponse.json({ error: "bad_plan" }, { status: 400 });
      const r = await grantSubscription(id, plan, "admin", null);
      await logAdmin(me.email, `grant-subscription:${plan}`, id);
      return NextResponse.json({ ok: true, endsAt: r.endsAt });
    }
    if ((action === "delete-user" || action === "signout-user") && id === me.id) return NextResponse.json({ error: "self" }, { status: 400 });
    if (action === "delete-user") { await deleteUser(id); await logAdmin(me.email, action, id); return NextResponse.json({ ok: true }); }
    if (action === "signout-user") { await adminSignOutUser(id); await logAdmin(me.email, action, id); return NextResponse.json({ ok: true }); }
    if (action === "delete-reading") { await adminDeleteReading(id); await logAdmin(me.email, action, id); return NextResponse.json({ ok: true }); }
    return NextResponse.json({ error: "unknown_action" }, { status: 404 });
  } catch (e) { return errorResponse(e); }
}
