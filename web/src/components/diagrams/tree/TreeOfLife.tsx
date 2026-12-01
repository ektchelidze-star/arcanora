"use client";
import { useState } from "react";
import { DAATH, paths, SEPHIROT, TRUMP, type PathSystem } from "@/data/correspondences";
import { SEPHIRA_NAME, trumpName } from "@/data/names";
import { useLang } from "@/components/LangProvider";
import type { DeckId } from "@/lib/engines/tarot/deck";

/**
 * Tree of Life (DIAGRAMS-SPEC §4): 10 sephirot on a 3-column grid (Binah left, Chokmah right),
 * 22 paths with Golden Dawn numbering (Thoth variant swaps Emperor/Star). `highlight` lights the
 * sephirot of numbered minors and the paths of the majors drawn in a spread.
 */
const X = (x: number) => 150 + x * 80;
const Y = (y: number) => 28 + y * 44;
// Label position along each path (fraction from the upper sephira), adjusted where midpoints would collide.
const LABEL_T: Record<number, number> = { 25: 0.35 };

export function TreeOfLife({ highlight, system = "gd", deck = "rws", showDaath = false, onSelect }: {
  highlight?: { sephirot?: number[]; paths?: number[] }; system?: PathSystem; deck?: DeckId; showDaath?: boolean;
  /** Makes each sephira a button (Kabbalah page). */ onSelect?: (n: number) => void;
}) {
  const { lang } = useLang();
  const [hover, setHover] = useState<number | null>(null);
  const hs = new Set(highlight?.sephirot ?? []);
  const hp = new Set(highlight?.paths ?? []);
  const s = (n: number) => SEPHIROT[n - 1];
  const any = hs.size > 0 || hp.size > 0;

  return (
    <svg viewBox="0 0 300 410" role="img" aria-label="Tree of Life" style={{ width: "100%", maxWidth: 360, height: "auto", marginInline: "auto" }}>
      <rect x={0} y={0} width={300} height={410} rx={16} fill="var(--chart-bg)" />
      {paths(system).map((p) => {
        const a = s(p.from), b = s(p.to);
        const on = hp.has(p.path), hot = hover === p.path;
        const tt = LABEL_T[p.path] ?? 0.5;
        const lx = X(a.x + (b.x - a.x) * tt), ly = Y(a.y + (b.y - a.y) * tt);
        const trump = trumpName(p.trump, lang, deck);
        return (
          <g key={p.path} tabIndex={0} className="svg-focus" role="img" aria-label={`${p.path} · ${TRUMP[p.trump].letter} · ${trump}`}
            onMouseEnter={() => setHover(p.path)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(p.path)} onBlur={() => setHover(null)}>
            <line x1={X(a.x)} y1={Y(a.y)} x2={X(b.x)} y2={Y(b.y)}
              stroke={on || hot ? "var(--accent)" : "var(--chart-line)"} strokeWidth={on || hot ? 2 : 1} opacity={any && !on && !hot ? 0.45 : 1} />
            <circle className="focus-target" cx={lx} cy={ly} r={8} fill="var(--chart-bg)" stroke={on || hot ? "var(--accent)" : "var(--chart-line)"} strokeWidth={1} />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="central" fontSize={9} className="glyph" fill={on || hot ? "var(--accent)" : "var(--chart-label)"}>{TRUMP[p.trump].letter}</text>
            <title>{`${p.path} · ${TRUMP[p.trump].letter} · ${trump}`}</title>
          </g>
        );
      })}
      {showDaath && <circle cx={X(DAATH.x)} cy={Y(DAATH.y)} r={16} fill="none" stroke="var(--chart-line)" strokeDasharray="3 3" />}
      {SEPHIROT.map((q) => {
        const on = hs.has(q.n);
        const side = q.x < 0 ? "end" : "start";
        const lx = q.x < 0 ? X(q.x) - 22 : X(q.x) + 22;
        return (
          <g key={q.n} {...(onSelect ? { role: "button", tabIndex: 0, className: "svg-focus", style: { cursor: "pointer" }, "aria-label": `${q.n} · ${SEPHIRA_NAME[q.id][lang]}`,
            onClick: () => onSelect(q.n), onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(q.n); } } } : {})}>
            <circle cx={X(q.x)} cy={Y(q.y)} r={16} fill={on ? "var(--accent-soft)" : "var(--surface)"} stroke={on ? "var(--accent)" : "var(--chart-line-bold)"} strokeWidth={on ? 1.5 : 1} />
            <text x={X(q.x)} y={Y(q.y)} textAnchor="middle" dominantBaseline="central" fontSize={10} fontWeight={600} className="tabular" fill={on ? "var(--accent)" : "var(--chart-glyph)"}>{q.n}</text>
            <text x={lx} y={Y(q.y)} textAnchor={side} dominantBaseline="central" fontSize={9} fill={on ? "var(--accent)" : "var(--chart-label)"}>{SEPHIRA_NAME[q.id][lang]}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Tree with a live caption for the hovered/focused path (kept outside the SVG so it never overlaps). */
export function TreeOfLifeFigure(props: Parameters<typeof TreeOfLife>[0] & { caption: string }) {
  return (
    <figure style={{ margin: 0 }}>
      <TreeOfLife {...props} />
      <figcaption className="caption" style={{ textAlign: "center", marginTop: "var(--space-2)", marginInline: "auto" }}>{props.caption}</figcaption>
    </figure>
  );
}
