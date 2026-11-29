"use client";
import { useState } from "react";
import { BODY_GLYPH, type BodyId } from "@/data/correspondences";
import { ASPECT_GLYPH, ASPECT_LAYER_NAME, ASPECT_NAME, BODY_NAME } from "@/data/names";
import { useLang } from "@/components/LangProvider";
import type { Aspect } from "@/lib/engines/astro/western";

const ORDER = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
const id = (n: string) => n.toLowerCase() as BodyId;
const colour = (a: Aspect) =>
  a.type === "trine" || a.type === "sextile" ? "var(--aspect-harmonious)"
    : a.type === "square" || a.type === "opposition" ? "var(--aspect-tense)"
      : a.type === "conjunction" ? "var(--accent)" : "var(--text-muted)";

/**
 * Aspect grid (aspectarian): every pair once, all calculated aspects including conjunctions and the minor layer.
 * Available to guests (general information). Cells are buttons; the list below repeats the same data as text.
 */
export function Aspectarian({ aspects }: { aspects: Aspect[] }) {
  const { t, lang } = useLang();
  const [showMinor, setShowMinor] = useState(true);
  const [sel, setSel] = useState<Aspect | null>(null);
  const shown = aspects.filter((a) => showMinor || a.layer !== "minor");
  const find = (r: string, c: string) => shown.find((a) => (a.a === r && a.b === c) || (a.a === c && a.b === r));
  const cell = "2.1rem";

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <label className="small" style={{ display: "flex", gap: "var(--space-2)", alignItems: "center", minHeight: 44 }}>
        <input type="checkbox" checked={showMinor} onChange={(e) => setShowMinor(e.target.checked)} /> {ASPECT_LAYER_NAME.minor[lang]}
      </label>
      <div style={{ overflowX: "auto" }}>
        <table role="grid" aria-label={t("aspects")} style={{ borderCollapse: "collapse" }}>
          <tbody>
            {ORDER.map((r, i) => (
              <tr key={r}>
                {ORDER.slice(0, i).map((c) => {
                  const a = find(r, c);
                  return (
                    <td key={c} style={{ width: cell, height: cell, border: "var(--hairline) solid var(--border)", padding: 0, textAlign: "center" }}>
                      {a && (
                        <button type="button" onClick={() => setSel(a)} aria-pressed={sel === a}
                          aria-label={`${BODY_NAME[id(a.a)][lang]} ${ASPECT_NAME[a.type][lang]} ${BODY_NAME[id(a.b)][lang]}, ${a.orb.toFixed(1)}°`}
                          className="glyph" style={{ width: "100%", height: "100%", minWidth: cell, minHeight: cell, background: sel === a ? "var(--accent-soft)" : "transparent",
                            border: 0, cursor: "pointer", color: colour(a), fontSize: a.layer === "minor" ? "0.8rem" : "1rem" }}>
                          {ASPECT_GLYPH[a.type]}
                        </button>
                      )}
                    </td>
                  );
                })}
                <th scope="row" className="glyph" title={BODY_NAME[id(r)][lang]} style={{ width: cell, height: cell, color: "var(--text)", fontWeight: 400, borderBottom: "var(--hairline) solid var(--border)" }}>
                  {BODY_GLYPH[id(r)]}
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sel && (
        <p className="small" role="status" style={{ margin: 0 }}>
          <span className="glyph">{BODY_GLYPH[id(sel.a)]}</span> {BODY_NAME[id(sel.a)][lang]} · <strong>{ASPECT_NAME[sel.type][lang]}</strong> · <span className="glyph">{BODY_GLYPH[id(sel.b)]}</span> {BODY_NAME[id(sel.b)][lang]}
          {" — "}<span className="tabular">{sel.orb.toFixed(2)}° / {sel.allowedOrb}°</span> · {ASPECT_NAME[sel.applying ? "applying" : "separating"][lang]} · {ASPECT_LAYER_NAME[sel.layer][lang]}
        </p>
      )}
      <ul className="small" style={{ margin: 0, paddingInlineStart: "var(--space-5)", columns: "16rem" }}>
        {shown.map((a, i) => (
          <li key={i} style={{ breakInside: "avoid" }}>
            {BODY_NAME[id(a.a)][lang]} <span className="glyph" style={{ color: colour(a) }}>{ASPECT_GLYPH[a.type]}</span> {BODY_NAME[id(a.b)][lang]}
            <span className="tabular" style={{ color: "var(--text-muted)" }}> {a.orb.toFixed(1)}° · {ASPECT_NAME[a.applying ? "applying" : "separating"][lang]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
