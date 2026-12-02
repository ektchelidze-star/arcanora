import { NextResponse } from "next/server";
import { z } from "zod";
import { reserveHelper, releaseHelper } from "@/lib/ai/usage";
import { IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/lib/validation";
import { aiConfigured } from "@/lib/ai/reader";
import { recognizeCards } from "@/lib/ai/recognize";
import { aiUnavailable, errorResponse, loginRequired, sameOrigin } from "@/lib/http";
import { currentUser } from "@/lib/auth/session";
import { SPREAD_IDS, SPREADS, type SpreadId } from "@/data/spreads";
import { POSITION_TEXT } from "@/data/spread-texts";
import { positionKeys } from "@/lib/tarot/manual";
import { fullDeck, cardName, type DeckId } from "@/lib/engines/tarot/deck";
import { LAYOUTS, type LayoutId } from "@/lib/engines/lenormand/geometry";
import { LENORMAND } from "@/data/lenormand";
import { ELDER } from "@/lib/engines/runes/alphabets";
import { SPREADS as RUNE_SPREADS, type SpreadId as RuneSpreadId } from "@/lib/engines/runes/spreads";

export const runtime = "nodejs";
export const maxDuration = 120;

/** Reads the cards from a photo of the client's own spread; the client confirms before any reading. Photo not stored. */
function sniff(buf: Buffer): (typeof IMAGE_TYPES)[number] | null {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
  return null;
}

export async function POST(req: Request) {
  let reserved: string | null = null;
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "bad_origin" }, { status: 403 });
    const user = await currentUser();
    if (!user) return loginRequired();
    if (!aiConfigured()) return aiUnavailable();
    { const denied = await reserveHelper(user.id); if (denied) return denied; }
    reserved = user.id;
    const form = await req.formData();
    const kind = z.enum(["tarot", "lenormand", "runes"]).parse(form.get("kind"));
    const photo = form.get("photo");
    if (!(photo instanceof File) || photo.size > MAX_IMAGE_BYTES) return NextResponse.json({ error: "invalid_photos" }, { status: 400 });
    const buf = Buffer.from(await photo.arrayBuffer());
    const type = sniff(buf);
    if (!type) return NextResponse.json({ error: "unsupported_photo_type" }, { status: 400 });
    const image = { mediaType: type, base64: buf.toString("base64") };

    let cards;
    if (kind === "tarot") {
      const spread = z.enum(SPREAD_IDS as [SpreadId, ...SpreadId[]]).parse(form.get("spread"));
      const deck = z.enum(["rws", "marseille", "thoth"]).parse(form.get("deck")) as DeckId;
      const def = SPREADS[spread], keys = positionKeys(spread);
      cards = await recognizeCards({
        image, system: "tarot", deckNote: deck === "rws" ? "Rider–Waite–Smith" : deck === "thoth" ? "Crowley Thoth" : "Tarot de Marseille",
        positions: keys.map((k, i) => ({ position: i + 1, x: def.layout[i].x, y: def.layout[i].y, label: POSITION_TEXT[k]?.en ?? k })),
        vocabulary: fullDeck().map((c) => ({ id: c.id, name: cardName(deck, c) })), readsReversals: def.reversals,
      });
    } else if (kind === "runes") {
      const sp = RUNE_SPREADS[z.enum(Object.keys(RUNE_SPREADS) as [RuneSpreadId, ...RuneSpreadId[]]).parse(form.get("spread"))];
      cards = await recognizeCards({
        image, system: "tarot", deckNote: `Elder Futhark rune set (staves or stones); layout: ${sp.layout}`,
        positions: sp.positions.map((p, i) => ({ position: i + 1, x: 0, y: 0, label: p.en })),
        vocabulary: [...ELDER.map((x) => ({ id: x.id, name: `${x.char} ${x.name}` })), { id: "blank", name: "blank rune" }], readsReversals: true,
      });
    } else {
      const layout = z.enum(Object.keys(LAYOUTS) as [LayoutId, ...LayoutId[]]).parse(form.get("layout"));
      const L = LAYOUTS[layout];
      cards = await recognizeCards({
        image, system: "lenormand", deckNote: "Petit Lenormand, 36 numbered cards",
        positions: Array.from({ length: L.size }, (_, i) => ({ position: i + 1, x: ((i % L.cols) + 0.5) * (100 / L.cols), y: Math.floor(i / L.cols) * 25 + 12, label: `row ${Math.floor(i / L.cols) + 1}, card ${(i % L.cols) + 1}` })),
        vocabulary: LENORMAND.map((c) => ({ id: String(c.n), name: c.name.en })), readsReversals: false,
      });
    }
    return NextResponse.json({ cards });
  } catch (e) {
    if (reserved) await releaseHelper(reserved);
    return errorResponse(e);
  }
}
