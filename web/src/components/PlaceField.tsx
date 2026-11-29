"use client";
import { useEffect, useId, useMemo, useState } from "react";
import { PLACES, type Place } from "@/data/places";
import { useLang } from "./LangProvider";

/** Accessible combobox over the built-in place list (WAI-ARIA combobox pattern). */
export function PlaceField({ value, onChange }: { value: Place | "other" | null; onChange: (p: Place | "other" | null) => void }) {
  const { lang, t } = useLang();
  const id = useId();
  const [query, setQuery] = useState(value && value !== "other" ? value[lang] : "");
  // Keep the visible text in step when the place is set from outside (saved profile) or the language changes.
  useEffect(() => { if (value && value !== "other") setQuery(value[lang]); }, [value, lang]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const options = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? PLACES.filter((p) => [p.ka, p.en, p.ru].some((n) => n.toLowerCase().includes(q))) : PLACES;
    return [...list.slice(0, 8).map((p) => ({ kind: "place" as const, p })), { kind: "other" as const }];
  }, [query]);

  const choose = (i: number) => {
    const o = options[i];
    if (!o) return;
    if (o.kind === "other") { onChange("other"); setQuery(t("other_place")); }
    else { onChange(o.p); setQuery(o.p[lang]); }
    setOpen(false);
  };

  return (
    <div className="field" style={{ position: "relative" }}>
      <label className="label" htmlFor={id}>{t("birthplace")}</label>
      <input id={id} className="input" role="combobox" aria-expanded={open} aria-controls={`${id}-list`} aria-autocomplete="list"
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined} autoComplete="off" value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); onChange(null); }}
        onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, options.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
          else if (e.key === "Enter" && open) { e.preventDefault(); choose(active); }
          else if (e.key === "Escape") setOpen(false);
        }} />
      <span className="hint">{t("place_hint")}</span>
      {open && (
        <ul id={`${id}-list`} role="listbox" className="card" style={{ position: "absolute", top: "calc(100% - 1.2rem)", insetInline: 0, zIndex: "var(--z-raised)",
          margin: 0, padding: "var(--space-1)", listStyle: "none", maxHeight: 280, overflowY: "auto", boxShadow: "var(--shadow-2)" }}>
          {options.map((o, i) => (
            <li key={o.kind === "place" ? o.p.id : "other"} id={`${id}-opt-${i}`} role="option" aria-selected={i === active}
              onMouseDown={(e) => { e.preventDefault(); choose(i); }} onMouseEnter={() => setActive(i)}
              style={{ padding: "var(--space-2) var(--space-3)", borderRadius: "var(--radius-sm)", cursor: "pointer",
                background: i === active ? "var(--accent-soft)" : "transparent", color: o.kind === "other" ? "var(--text-muted)" : "var(--text)" }}>
              {o.kind === "place" ? <>{o.p[lang]} <span className="caption">{o.p.tz}</span></> : t("other_place")}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
