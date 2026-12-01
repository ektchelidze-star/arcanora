import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";

/**
 * Card recognition from a photo of the client's own spread (owner 2026-12-01). The client lays the cards physically;
 * the AI only reads what is in the photo, position by position, and the client confirms or corrects every card
 * before any interpretation. Unclear cards come back as null — never guessed.
 */
const MODEL = process.env.CLAUDE_MODEL ?? "claude-opus-5-5";
let client: Anthropic | null = null;
const getClient = () => (client ??= new Anthropic());

const Result = z.object({ cards: z.array(z.object({ position: z.number().int().min(1), cardId: z.string().nullable(), reversed: z.boolean().optional(), confidence: z.enum(["high", "low"]).optional() })) });
export type Recognized = z.infer<typeof Result>["cards"];

export async function recognizeCards(opts: {
  image: { mediaType: "image/jpeg" | "image/png" | "image/webp"; base64: string };
  system: "tarot" | "lenormand"; deckNote: string;
  positions: { position: number; x: number; y: number; label: string }[];
  vocabulary: { id: string; name: string }[];
  readsReversals: boolean;
}): Promise<Recognized> {
  const prompt = [
    `This photo shows a ${opts.system === "tarot" && opts.deckNote.startsWith("Elder") ? "rune" : opts.system} spread that a person laid out by hand. Set: ${opts.deckNote}.`,
    `Positions (x, y on a 0–100 grid of the layout, read as the person sees the table; 1 = first card dealt):`,
    ...opts.positions.map((p) => `${p.position}: (${p.x.toFixed(0)}, ${p.y.toFixed(0)}) ${p.label}`),
    `Identify the card in each position. Use ONLY these ids:`,
    opts.vocabulary.map((v) => `${v.id}=${v.name}`).join("; "),
    opts.readsReversals ? `Say reversed=true if a card lies upside down.` : `Reversals are not used.`,
    `If a card is unclear, hidden or the position is empty, use cardId null and confidence "low". Never guess. Never repeat a card unless the photo really shows two copies.`,
    `Reply with JSON only: {"cards":[{"position":1,"cardId":"…","reversed":false,"confidence":"high"}, …]} — one entry per position.`,
  ].join("\n");
  const msg = await getClient().messages.create({
    model: MODEL, max_tokens: 6000,
    messages: [{ role: "user", content: [
      { type: "image", source: { type: "base64", media_type: opts.image.mediaType, data: opts.image.base64 } },
      { type: "text", text: prompt },
    ] }],
  });
  const text = msg.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("\n");
  const json = text.match(/\{[\s\S]*\}/)?.[0];
  if (!json) return [];
  const parsed = Result.safeParse(JSON.parse(json));
  if (!parsed.success) return [];
  const ids = new Set(opts.vocabulary.map((v) => v.id));
  return parsed.data.cards.filter((c) => c.position <= opts.positions.length).map((c) => (c.cardId && ids.has(c.cardId) ? c : { ...c, cardId: null, confidence: "low" as const }));
}
