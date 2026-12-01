"use client";
import { useMemo, useState } from "react";
import { fullDeck, type DeckId } from "@/lib/engines/tarot/deck";
import { cardLabel, SUIT_NAME } from "@/data/names";
import { useLang } from "@/components/LangProvider";
import type { SuitId } from "@/data/correspondences";
import { CardFace } from "./TarotCard";

const TABS = ["majors", "wands", "cups", "swords", "pentacles"] as const;
type Tab = (typeof TABS)[number];

/**
 * Lets the client enter the card that came up in one position: grid of all 78 cards by group,
 * search, "reversed" switch. Cards already used or not allowed in this position are disabled.
 */
export function CardPicker({ deck, current, used, allowed, onPick, onClear }: {
  deck: DeckId; current: { cardId: string; reversed: boolean } | null; used: Set<string>;
  allowed: (cardId: string) => boolean; onPick: (cardId: string, reversed: boolean) => void; onClear: () => void;
}) {
  const { lang, t } = useLang();
  const all = useMemo(() => fullDeck(), []);
  const firstAllowedTab: Tab = (TABS.find((tab) => all.some((c) => groupOf(c.id) === tab && allowed(c.id))) ?? "majors");
  const [tab, setTab] = useState<Tab>(current ? groupOf(current.cardId) : firstAllowedTab);
  const [reversed, setReversed] = useState(current?.reversed ?? false);
  const [q, setQ] = useState("");
  // Tap selects, the "Choose" button confirms (owner 2026-12-01: people did not know what to press).
  const [pending, setPending] = useState<string | null>(null);

  const list = all.filter((c) => {
    if (q.trim()) return cardLabel(c.id, lang, deck).title.toLowerCase().includes(q.trim().toLowerCase());
    return groupOf(c.id) === tab;
  });

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <label className="small" style={{ display: "flex", gap: "var(--space-3)", alignItems: "center", minHeight: 44 }}>
        <input type="checkbox" checked={reversed} onChange={(e) => { setReversed(e.target.checked); if (current) onPick(current.cardId, e.target.checked); }} />
        {t("is_reversed")}
      </label>
      <input className="input" placeholder={t("search_card")} aria-label={t("search_card")} value={q} onChange={(e) => setQ(e.target.value)} />
      {!q.trim() && (
        <div role="tablist" style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-1)" }}>
          {TABS.map((tb) => (
            <button key={tb} role="tab" aria-selected={tab === tb} type="button" onClick={() => setTab(tb)}
              className={`btn btn--sm ${tab === tb ? "btn--secondary" : "btn--ghost"}`}>
              {tb === "majors" ? t("majors_tab") : SUIT_NAME[tb as SuitId][lang]}
            </button>
          ))}
        </div>
      )}
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "var(--space-2)", gridTemplateColumns: "repeat(auto-fill, minmax(72px, 1fr))" }}>
        {list.map((c) => {
          const isUsed = used.has(c.id) && current?.cardId !== c.id;
          const ok = allowed(c.id) && !isUsed;
          const on = (pending ?? current?.cardId) === c.id;
          const title = cardLabel(c.id, lang, deck).title;
          return (
            <li key={c.id}>
              <button type="button" disabled={!ok} onClick={() => setPending(c.id)} title={!ok ? (isUsed ? t("already_used") : t("not_allowed_here")) : title}
                aria-label={`${title}${isUsed ? ` — ${t("already_used")}` : !allowed(c.id) ? ` — ${t("not_allowed_here")}` : ""}`} aria-pressed={on}
                style={{ width: "100%", padding: 0, background: "none", border: 0, cursor: ok ? "pointer" : "not-allowed", opacity: ok ? 1 : 0.3, display: "grid", gap: 4 }}>
                <span style={{ display: "block", aspectRatio: "7 / 12", borderRadius: "var(--radius-sm)", overflow: "hidden",
                  outline: on ? "2px solid var(--accent)" : "none", outlineOffset: 2 }}>
                  <CardFace cardId={c.id} deck={deck} small />
                </span>
                <span style={{ fontSize: "0.68rem", lineHeight: 1.25, color: on ? "var(--accent)" : "var(--text-muted)", textAlign: "center" }}>{title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="pick-bar">
        {pending ? (
          <button type="button" className="btn btn--primary" onClick={() => { onPick(pending, reversed); setPending(null); }}>
            {({ ka: "აირჩიე", en: "Choose", ru: "Выбрать" } as Record<string, string>)[lang]}: {cardLabel(pending, lang, deck).title}{reversed ? " ↻" : ""}
          </button>
        ) : <span className="caption">{({ ka: "დააჭირე ბარათს, რომელიც ამოვიდა, მერე — „აირჩიე“", en: "Tap the card that came up, then “Choose”", ru: "Нажми на выпавшую карту, затем «Выбрать»" } as Record<string, string>)[lang]}</span>}
        {current && <button type="button" className="btn btn--ghost btn--sm" onClick={onClear}>{t("clear_card")}</button>}
      </div>
    </div>
  );
}

function groupOf(cardId: string): Tab {
  return cardId.startsWith("major-") ? "majors" : (cardId.split("-")[0] as Tab);
}
