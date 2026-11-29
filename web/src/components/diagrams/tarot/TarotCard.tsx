"use client";
import Image from "next/image";
import { SUIT_ELEMENT, TRUMP, type SuitId, type TrumpId } from "@/data/correspondences";
import { cardLabel } from "@/data/names";
import type { DeckId } from "@/lib/engines/tarot/deck";
import { useLang } from "@/components/LangProvider";

/** Alchemical element glyphs used on typographic faces (decks without licensed art). */
export const ELEMENT_GLYPH = { fire: "🜂", water: "🜄", air: "🜁", earth: "🜃" } as const;

/** Decks with public-domain artwork available locally (public/cards/<deck>/<cardId>.jpg). */
const HAS_ART: Partial<Record<DeckId, true>> = { rws: true };

/**
 * Card face: Rider–Waite–Smith artwork (public domain, see public/cards/rws/SOURCE.md); Marseille and Thoth
 * use a typographic face (Thoth art is under copyright).
 */
export function CardFace({ cardId, deck, small, reversed }: { cardId: string; deck: DeckId; small?: boolean; reversed?: boolean }) {
  const { lang } = useLang();
  const label = cardLabel(cardId, lang, deck);
  if (HAS_ART[deck]) {
    return (
      <Image src={`/cards/${deck}/${cardId}.jpg`} alt={label.title} width={320} height={540} sizes={small ? "90px" : "180px"}
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: reversed ? "rotate(180deg)" : undefined, borderRadius: "var(--radius-sm)" }} />
    );
  }
  const isMajor = cardId.startsWith("major-");
  const glyph = isMajor ? TRUMP[cardId.slice(6) as TrumpId].letter : ELEMENT_GLYPH[SUIT_ELEMENT[cardId.split("-")[0] as SuitId]];
  return (
    <span style={{ display: "grid", gap: small ? 2 : "var(--space-1)", justifyItems: "center", alignContent: "center", height: "100%", padding: "var(--space-1)",
      transform: reversed ? "rotate(180deg)" : undefined, background: "var(--surface-raised)", borderRadius: "var(--radius-sm)" }}>
      {label.number && <span className="tabular" style={{ fontSize: small ? "0.6rem" : "var(--fs-caption)", color: "var(--text-muted)" }}>{label.number}</span>}
      <span className="glyph" style={{ fontSize: small ? "0.9rem" : "1.6rem", color: "var(--accent)", lineHeight: 1 }}>{glyph}</span>
      {!small && <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--fs-caption)", lineHeight: 1.2, textAlign: "center" }}>{label.title}</span>}
    </span>
  );
}
