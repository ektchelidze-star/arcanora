import { moduleClosed } from "@/lib/settings";
import { NextResponse } from "next/server";
import { reserveQuota, releaseQuota, quotaResponse, safeSave } from "@/lib/ai/usage";
import { IMAGE_TYPES, LangSchema, MAX_CUP_IMAGES, MAX_IMAGE_BYTES, QuestionSchema } from "@/lib/validation";
import { aiConfigured, interpret } from "@/lib/ai/reader";
import { aiUnavailable, errorResponse, loginRequired, sameOrigin } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";
import { saveReading } from "@/lib/db/readings";

export const runtime = "nodejs";
export const maxDuration = 300;

/** Magic-byte check so the declared type matches the actual file (charter §12.3). */
function sniff(buf: Buffer): (typeof IMAGE_TYPES)[number] | null {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
  return null;
}

export async function POST(req: Request) {
  const closed = await moduleClosed("coffee"); if (closed) return closed;
  let reserved: string | null = null;
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const user = await currentUser();
    if (!user) return loginRequired();
    // Reject early, before reading the photos (audit fix).
    if (!aiConfigured()) return aiUnavailable();
    if (!(await reserveQuota(user.id))) return quotaResponse();
    reserved = user.id;
    const form = await req.formData();
    const language = LangSchema.parse(form.get("language"));
    const question = QuestionSchema.parse(form.get("question") || undefined);
    const files = form.getAll("photos").filter((f): f is File => f instanceof File);
    if (files.length < 1 || files.length > MAX_CUP_IMAGES) {
      return NextResponse.json({ error: "invalid_photos", message: `Upload 1–${MAX_CUP_IMAGES} photos.` }, { status: 400 });
    }
    const images = [];
    for (const f of files) {
      if (f.size > MAX_IMAGE_BYTES) return NextResponse.json({ error: "photo_too_large" }, { status: 400 });
      const buf = Buffer.from(await f.arrayBuffer());
      const type = sniff(buf);
      if (!type) return NextResponse.json({ error: "unsupported_photo_type" }, { status: 400 });
      images.push({ mediaType: type, base64: buf.toString("base64") });
    }
    // Photos are held in memory for this request only and never stored (README-ARCHITECTURE §3).
    const reading = await interpret({
      role: "tasseography", language, question, images,
      verifiedData: { photoCount: images.length, readingKind: "new cup — separate reading" },
    });
    // Only the text is kept in the client's history; the photos are discarded with this request.
    let savedId: string | null = null;
    const saved = await safeSave(async () => { savedId = await saveReading(user.id, "coffee", question?.slice(0, 120) ?? "", { photoCount: images.length, question }, reading.text); });
    return NextResponse.json({ reading, saved, savedId });
  } catch (e) {
    if (reserved) await releaseQuota(reserved);
    return errorResponse(e);
  }
}
