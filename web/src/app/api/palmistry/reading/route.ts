import { NextResponse } from "next/server";
import { z } from "zod";
import { reserveQuota, releaseQuota, quotaResponse, safeSave } from "@/lib/ai/usage";
import { IMAGE_TYPES, LangSchema, MAX_IMAGE_BYTES, QuestionSchema } from "@/lib/validation";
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
const MAX_HANDS = 2;
const Hand = z.enum(["left", "right"]);
const Dominant = z.enum(["left", "right", "unknown"]).default("unknown");

/** Palm photo reading (character only). Photos are held in memory for this request and never stored. */
export async function POST(req: Request) {
  let reserved: string | null = null;
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const user = await currentUser();
    if (!user) return loginRequired();
    if (!aiConfigured()) return aiUnavailable();
    if (!(await reserveQuota(user.id))) return quotaResponse();
    reserved = user.id;
    const form = await req.formData();
    const language = LangSchema.parse(form.get("language"));
    const question = QuestionSchema.parse(form.get("question") || undefined);
    const dominant = Dominant.parse(form.get("dominant") || undefined);
    const files = form.getAll("photos").filter((f): f is File => f instanceof File);
    const hands = form.getAll("hands").map((h) => Hand.parse(h));
    if (files.length < 1 || files.length > MAX_HANDS || hands.length !== files.length) {
      return NextResponse.json({ error: "invalid_photos", message: `Upload 1–${MAX_HANDS} palm photos.` }, { status: 400 });
    }
    const images = [];
    for (const f of files) {
      if (f.size > MAX_IMAGE_BYTES) return NextResponse.json({ error: "photo_too_large" }, { status: 400 });
      const buf = Buffer.from(await f.arrayBuffer());
      const type = sniff(buf);
      if (!type) return NextResponse.json({ error: "unsupported_photo_type" }, { status: 400 });
      images.push({ mediaType: type, base64: buf.toString("base64") });
    }
    const reading = await interpret({
      role: "palmistry", language, question, images,
      verifiedData: { photos: hands.map((h, i) => `photo ${i + 1}: ${h} hand, palm side (as stated by the client)`), dominantHand: dominant },
    });
    let savedId: string | null = null;
    const saved = await safeSave(async () => { savedId = await saveReading(user.id, "palm", question?.slice(0, 120) ?? "", { hands, dominant, question }, reading.text); });
    return NextResponse.json({ reading, saved, savedId });
  } catch (e) {
    if (reserved) await releaseQuota(reserved);
    return errorResponse(e);
  }
}
