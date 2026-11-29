"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { clockToXY, type Zone } from "./geometry";

/** Observation contract (DIAGRAMS-SPEC §3) — produced by the reader's first, observation-only step. */
export interface CupObservation {
  id: string;
  zone: Zone;
  clock: number;      // 1–12, relative to the cup (handle at 3 by default)
  radius: number;     // 0 (centre/bottom) – 1 (rim)
  shape: string;      // description in the reader's language
  clarity: "clear" | "probable" | "ambiguous";
  photoIndex: number;
  direction?: "toward" | "away";
  bbox?: { x: number; y: number; w: number; h: number }; // fractions of the photo
}

const S = 400, C = S / 2, R = 160;

export function CupMap({ observations, selected, onSelect, handleClock = 3, onRotate, stagger = true }: {
  observations: CupObservation[]; selected?: string | null; onSelect?: (o: CupObservation) => void;
  handleClock?: number; onRotate?: (clock: number) => void; stagger?: boolean;
}) {
  const { t } = useLang();
  const [shown, setShown] = useState(stagger ? 0 : observations.length);
  useEffect(() => {
    if (!stagger) { setShown(observations.length); return; }
    setShown(0);
    const id = window.setInterval(() => setShown((n) => (n >= observations.length ? (window.clearInterval(id), n) : n + 1)), 120);
    return () => window.clearInterval(id);
  }, [observations, stagger]);

  // The map is drawn so the handle is always at 3 o'clock on screen; observations rotate with it.
  const halfLine1 = clockToXY(12, 1, R, C, C, 3), halfLine2 = clockToXY(6, 1, R, C, C, 3);

  return (
    <figure style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label={t("stage1")} style={{ width: "100%", maxWidth: 480, height: "auto", marginInline: "auto" }}>
        <rect width={S} height={S} rx={16} fill="var(--chart-bg)" />
        {/* zone D: left and right halves, lightly tinted */}
        <path d={`M${C},${C - R} A${R},${R} 0 0 0 ${C},${C + R} Z`} fill="var(--accent-soft)" opacity={0.35} />
        <path d={`M${C},${C - R} A${R},${R} 0 0 1 ${C},${C + R} Z`} fill="var(--accent-soft)" opacity={0.18} />
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--chart-line-bold)" strokeWidth={1.5} />
        <circle cx={C} cy={C} r={R * 0.7} fill="none" stroke="var(--chart-line)" strokeDasharray="2 4" />
        <circle cx={C} cy={C} r={R * 0.3} fill="none" stroke="var(--chart-line)" strokeDasharray="2 4" />
        <line x1={halfLine1.x} y1={halfLine1.y} x2={halfLine2.x} y2={halfLine2.y} stroke="var(--chart-line)" strokeWidth={1} />
        {/* zone labels */}
        <text x={C} y={C} textAnchor="middle" dominantBaseline="central" fontSize={10} fill="var(--chart-label)">A</text>
        <text x={C} y={C - R * 0.5} textAnchor="middle" dominantBaseline="central" fontSize={10} fill="var(--chart-label)">B</text>
        <text x={C} y={C - R * 0.86} textAnchor="middle" dominantBaseline="central" fontSize={10} fill="var(--chart-label)">C</text>
        {/* handle (always drawn at 3 o'clock on screen) */}
        <path d={`M${C + R},${C - 26} C${C + R + 42},${C - 30} ${C + R + 42},${C + 30} ${C + R},${C + 26}`} fill="none" stroke="var(--chart-axis)" strokeWidth={6} strokeLinecap="round" />
        {/* clock ticks */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = clockToXY(i + 1, 1.04, R, C, C, 3), b = clockToXY(i + 1, 1, R, C, C, 3);
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--chart-line-bold)" strokeWidth={1} />;
        })}

        {observations.slice(0, shown).map((o) => {
          // observations are recorded relative to the cup; the screen is rotated so the handle is at 3
          const p = clockToXY(o.clock, Math.max(0.04, Math.min(0.96, o.radius)), R, C, C, handleClock);
          const on = selected === o.id;
          const style = o.clarity === "clear"
            ? { fill: "var(--marker-clear)", stroke: "var(--marker-clear)", dash: undefined }
            : o.clarity === "probable"
              ? { fill: "transparent", stroke: "var(--marker-probable)", dash: undefined }
              : { fill: "transparent", stroke: "var(--marker-ambiguous)", dash: "3 2" };
          const toward = o.direction === "toward";
          const hx = C + R, hy = C;
          const vx = (toward ? hx - p.x : p.x - hx), vy = (toward ? hy - p.y : p.y - hy);
          const len = Math.hypot(vx, vy) || 1;
          const ax = p.x + (vx / len) * 20, ay = p.y + (vy / len) * 20;
          const label = `${o.shape} · ${t(o.clarity)} · ${t(`zone_${o.zone.startsWith("D") ? "D" : o.zone}` as "zone_A")}`;
          return (
            <g key={o.id} className="svg-focus rise" tabIndex={0} role="button" aria-label={label} aria-pressed={on}
              onClick={() => onSelect?.(o)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect?.(o); } }} style={{ cursor: "pointer" }}>
              {o.direction && (
                <>
                  <defs>
                    <marker id={`arr-${o.id}`} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M0,0 L6,3 L0,6 Z" fill="var(--chart-label)" />
                    </marker>
                  </defs>
                  <line x1={p.x} y1={p.y} x2={ax} y2={ay} stroke="var(--chart-label)" strokeWidth={1} markerEnd={`url(#arr-${o.id})`} />
                </>
              )}
              <circle className="focus-target" cx={p.x} cy={p.y} r={on ? 10 : 8} fill={style.fill} stroke={on ? "var(--accent)" : style.stroke}
                strokeWidth={1.5} strokeDasharray={style.dash} />
              <title>{label}</title>
            </g>
          );
        })}
      </svg>
      {onRotate && (
        <div style={{ display: "flex", justifyContent: "center", gap: "var(--space-2)", marginTop: "var(--space-2)" }}>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => onRotate(((handleClock + 10) % 12) + 1)} aria-label={`${t("rotate_handle")} −`}>↺</button>
          <span className="caption" style={{ alignSelf: "center" }}>{t("rotate_handle")} · {handleClock}</span>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => onRotate((handleClock % 12) + 1)} aria-label={`${t("rotate_handle")} +`}>↻</button>
        </div>
      )}
    </figure>
  );
}
