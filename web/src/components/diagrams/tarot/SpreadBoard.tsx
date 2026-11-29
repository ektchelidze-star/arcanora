"use client";
import type { SpreadDef } from "@/data/spreads";
import { cardLabel, MONTH_NAME } from "@/data/names";
import { POSITION_TEXT } from "@/data/spread-texts";
import type { DeckId } from "@/lib/engines/tarot/deck";
import { useLang } from "@/components/LangProvider";
import { CardFace } from "./TarotCard";

export interface BoardEntry { cardId: string; reversed: boolean }

const cardWidth = (n: number) => (n <= 1 ? 24 : n <= 3 ? 18 : n <= 5 ? 15 : n <= 8 ? 12.5 : n <= 10 ? 11.5 : n <= 12 ? 10 : n <= 19 ? 8.8 : 8.6);

/** Localised label for a position (month labels for the year-ahead spread). */
export function positionLabel(def: SpreadDef, key: string, lang: "ka" | "en" | "ru", startMonth?: number) {
  if (def.dynamicLabels === "months" && key.startsWith("month-")) {
    const k = Number(key.slice(6)) - 1;
    return MONTH_NAME[((startMonth ?? 1) - 1 + k) % 12][lang];
  }
  return POSITION_TEXT[key]?.[lang] ?? key;
}

/**
 * Spread board (DIAGRAMS-SPEC §2): places from the spread definition's 0–100 grid.
 * Each place is empty (numbered) or holds the card the client entered; reversed cards are shown upside down.
 */
export function SpreadBoard({ def, keys, entries, deck, selected, onSlot, significator, startMonth }: {
  def: SpreadDef; keys: string[]; entries: (BoardEntry | null)[]; deck: DeckId; selected: number | null;
  onSlot: (position: number) => void; significator?: string | null; startMonth?: number;
}) {
  const { lang, t } = useLang();
  const w = cardWidth(keys.length);

  return (
    <div style={{ display: "grid", gap: "var(--space-5)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", alignItems: "start" }}>
      <div style={{ position: "relative", width: "100%", paddingTop: `${def.aspect * 100}%` }} role="group" aria-label={t("enter_cards")}>
        {def.significator && significator && (
          <Slot x={def.significator.slot.x} y={def.significator.slot.y} w={w * 0.9}>
            <div style={{ aspectRatio: "7 / 12", border: "var(--hairline) solid var(--accent)", borderRadius: "var(--radius-sm)", overflow: "hidden" }}
              role="img" aria-label={`${POSITION_TEXT.significator[lang]}: ${cardLabel(significator, lang, deck).title}`}>
              <CardFace cardId={significator} deck={deck} small />
            </div>
          </Slot>
        )}
        {keys.map((key, i) => {
          const pos = i + 1;
          const slot = def.layout[i];
          const e = entries[i];
          const lbl = positionLabel(def, key, lang, startMonth);
          const name = e ? cardLabel(e.cardId, lang, deck).title : null;
          return (
            <Slot key={pos} x={slot.x} y={slot.y} w={w} rotate={slot.rotate} z={slot.rotate ? 2 : 1}>
              <button type="button" onClick={() => onSlot(pos)}
                aria-label={e ? `${pos}. ${lbl}: ${name}${e.reversed ? `, ${t("reversed")}` : ""}` : `${pos}. ${lbl}: ${t("choose_card")}`}
                className="card--interactive"
                style={{ display: "block", width: "100%", aspectRatio: "7 / 12", padding: 0, borderRadius: "var(--radius-sm)", overflow: "hidden", cursor: "pointer",
                  background: e ? "transparent" : "var(--accent-soft)",
                  border: selected === pos ? "var(--hairline) solid var(--accent)" : e ? "var(--hairline) solid var(--border)" : "var(--hairline) dashed var(--border-strong)",
                  boxShadow: selected === pos ? "var(--glow-accent)" : "var(--shadow-1)" }}>
                {e ? <CardFace cardId={e.cardId} deck={deck} small reversed={e.reversed} />
                  : <span style={{ display: "grid", placeItems: "center", height: "100%", color: "var(--text-muted)", fontSize: "0.75rem" }} className="tabular">{pos}<br />+</span>}
              </button>
            </Slot>
          );
        })}
      </div>

      <ol style={{ margin: 0, paddingInlineStart: 0, listStyle: "none", display: "grid", gap: "var(--space-1)" }} className="small">
        {(def.readingOrder ?? keys.map((_, i) => i + 1)).map((pos) => {
          const e = entries[pos - 1];
          return (
            <li key={pos}>
              <button type="button" onClick={() => onSlot(pos)} className="btn btn--ghost btn--sm btn--text"
                style={{ width: "100%", minHeight: 36, paddingBlock: "var(--space-2)", color: selected === pos ? "var(--accent)" : "var(--text)" }}>
                <span className="tabular" style={{ color: "var(--text-muted)", minWidth: "1.8em" }}>{pos}.</span>
                <span>{positionLabel(def, keys[pos - 1], lang, startMonth)}
                  {e ? <span style={{ color: "var(--text-muted)" }}> · {cardLabel(e.cardId, lang, deck).title}{e.reversed ? ` (${t("reversed")})` : ""}</span>
                    : <span style={{ color: "var(--accent)" }}> · {t("choose_card")}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Slot({ x, y, w, rotate, z = 1, children }: { x: number; y: number; w: number; rotate?: 0 | 90; z?: number; children: React.ReactNode }) {
  return (
    <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: `${w}%`, zIndex: z,
      transform: `translate(-50%, -50%)${rotate ? ` rotate(${rotate}deg)` : ""}` }}>
      {children}
    </div>
  );
}

/** Mini layout preview for the spread chooser. */
export function SpreadPreview({ def }: { def: SpreadDef }) {
  const n = def.layout.length;
  const w = cardWidth(n) * 0.9, h = w * (12 / 7);
  return (
    <svg viewBox={`0 0 100 ${def.aspect * 100}`} style={{ width: "100%", height: "auto" }} aria-hidden>
      {def.significator && <rect x={def.significator.slot.x - w / 2} y={def.significator.slot.y * def.aspect - h / 2} width={w} height={h} rx={1.5} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={0.6} />}
      {def.layout.map((s, i) => (
        <rect key={i} x={s.x - w / 2} y={s.y * def.aspect - h / 2} width={w} height={h} rx={1.5}
          transform={s.rotate ? `rotate(90 ${s.x} ${s.y * def.aspect})` : undefined}
          fill="var(--surface)" stroke="var(--chart-line-bold)" strokeWidth={0.6} />
      ))}
    </svg>
  );
}
