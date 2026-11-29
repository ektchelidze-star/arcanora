"use client";
import { useMemo, useState } from "react";
import { BODY_GLYPH, SIGN_ELEMENT, SIGN_GLYPH, SIGN_IDS, SIGN_TRUMP, type BodyId } from "@/data/correspondences";
import { BODY_NAME, SIGN_NAME, trumpName } from "@/data/names";
import { useLang } from "@/components/LangProvider";
import { formatDegMin, norm360, screenAngle, spreadLongitudes, toXY } from "./geometry";

/** Input contract (DIAGRAMS-SPEC §1). Everything drawn comes from this object. */
export interface WheelBody {
  id: BodyId; lon: number; retro?: boolean; house?: number | null; dignity?: string; siderealLon?: number; modern?: boolean;
}
export interface WheelAspect { a: BodyId; b: BodyId; type: "conj" | "sext" | "square" | "trine" | "opp"; orb: number; allowed?: number }
export interface WheelChart {
  /** null when the birth time is unknown: no houses or axes, 0° Aries at 9 o'clock. */
  asc: number | null; mc: number | null; cusps: number[] | null;
  bodies: WheelBody[]; aspects?: WheelAspect[];
}

const S = 400, C = S / 2;
const R = { outer: 196, signInner: 162, planet: 136, degree: 112, houseInner: 96, aspect: 92 };

export function NatalWheel({ data, selected, onSelect }: { data: WheelChart; selected?: BodyId | null; onSelect?: (id: BodyId) => void }) {
  const { lang, t } = useLang();
  const [hoverSign, setHoverSign] = useState<number | null>(null);
  const [hoverBody, setHoverBody] = useState<BodyId | null>(null);
  const asc = data.asc ?? 0;
  const p = (lon: number, r: number) => toXY(lon, r, asc, C, C);

  const placed = useMemo(() => spreadLongitudes(data.bodies, 7), [data.bodies]);
  const focus = hoverBody ?? selected ?? null;

  return (
    <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label={t("wheel_label")} style={{ width: "100%", height: "auto", maxWidth: 560, marginInline: "auto" }}>
      <style>{`
        .ring-signs{animation:fade-in 300ms var(--ease-enter) both}
        .ring-houses{animation:fade-in 300ms var(--ease-enter) 200ms both}
        .ring-planets{animation:fade-in 300ms var(--ease-enter) 400ms both}
        .ring-aspects{animation:fade-in 300ms var(--ease-enter) 600ms both}
        @media (max-width: 480px){ .deg-label{display:none} }
      `}</style>
      <circle cx={C} cy={C} r={R.outer} fill="var(--chart-bg)" stroke="var(--chart-line-bold)" strokeWidth={1} />

      {/* ---------- Sign ring ---------- */}
      <g className="ring-signs">
        {SIGN_IDS.map((sign, i) => {
          const a = p(i * 30, R.outer), b = p(i * 30, R.signInner), g = p(i * 30 + 15, (R.outer + R.signInner) / 2);
          const el = SIGN_ELEMENT[sign];
          const hovered = hoverSign === i;
          const trump = trumpName(SIGN_TRUMP[sign], lang);
          return (
            <g key={sign} onMouseEnter={() => setHoverSign(i)} onMouseLeave={() => setHoverSign(null)}>
              <path d={sector(i * 30, (i + 1) * 30, R.signInner, R.outer, asc)} fill={hovered ? "var(--accent-soft)" : "transparent"} />
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--chart-line)" strokeWidth={1} />
              <text x={g.x} y={g.y} textAnchor="middle" dominantBaseline="central" fontSize={17} fill={`var(--${el})`} className="glyph">
                <title>{`${SIGN_NAME[sign][lang]} · ${trump}`}</title>{SIGN_GLYPH[sign]}
              </text>
            </g>
          );
        })}
        <circle cx={C} cy={C} r={R.signInner} fill="none" stroke="var(--chart-line-bold)" strokeWidth={1} />
      </g>

      {/* ---------- House lines ---------- */}
      {data.cusps && data.asc !== null && (
        <g className="ring-houses">
          {data.cusps.map((cu, i) => {
            const axis = i % 3 === 0; // 1, 4, 7, 10
            const a = p(cu, R.signInner), b = p(cu, R.houseInner);
            const next = data.cusps![(i + 1) % 12];
            const mid = cu + norm360(next - cu) / 2;
            const n = p(mid, R.houseInner - 9);
            return (
              <g key={i}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={axis ? "var(--chart-axis)" : "var(--chart-line)"} strokeWidth={axis ? 1.5 : 1} />
                <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize={8.5} fill="var(--chart-label)" className="tabular">{i + 1}</text>
              </g>
            );
          })}
          {[{ lon: data.asc, l: "AC" }, ...(data.mc !== null ? [{ lon: data.mc, l: "MC" }] : [])].map(({ lon, l }) => {
            const q = p(lon, R.outer + 0.1);
            const lbl = p(lon, R.signInner - 7);
            return (
              <g key={l}>
                <circle cx={q.x} cy={q.y} r={2} fill="var(--chart-axis)" />
                <text x={lbl.x} y={lbl.y} textAnchor="middle" dominantBaseline="central" fontSize={8} fill="var(--chart-axis)" fontWeight={600}>{l}</text>
              </g>
            );
          })}
        </g>
      )}
      <circle cx={C} cy={C} r={R.houseInner} fill="none" stroke="var(--chart-line)" strokeWidth={1} />

      {/* ---------- Aspect web (conjunctions omitted) ---------- */}
      <g className="ring-aspects">
        {(data.aspects ?? []).filter((x) => x.type !== "conj").map((x, i) => {
          const A = data.bodies.find((b) => b.id === x.a), B = data.bodies.find((b) => b.id === x.b);
          if (!A || !B) return null;
          const a = p(A.lon, R.aspect), b = p(B.lon, R.aspect);
          const tense = x.type === "square" || x.type === "opp";
          const strength = x.allowed ? Math.max(0, 1 - x.orb / x.allowed) : 0.5;
          const involved = focus && (focus === x.a || focus === x.b);
          return (
            <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke={tense ? "var(--aspect-tense)" : "var(--aspect-harmonious)"} strokeWidth={involved ? 1.5 : 1}
              opacity={focus ? (involved ? 0.95 : 0.12) : 0.25 + 0.6 * strength} />
          );
        })}
      </g>

      {/* ---------- Planet layer ---------- */}
      <g className="ring-planets">
        {placed.map((b) => {
          const glyphPos = p(b.displayLon, R.planet);
          const t1 = p(b.lon, R.signInner), t2 = p(b.lon, R.signInner - 7);
          const lead1 = p(b.lon, R.signInner - 7), lead2 = p(b.displayLon, R.planet + 11);
          const on = selected === b.id, hot = hoverBody === b.id;
          const name = BODY_NAME[b.id]?.[lang] ?? b.id;
          const signIdx = Math.floor(norm360(b.lon) / 30);
          const label = `${name}, ${SIGN_NAME[SIGN_IDS[signIdx]][lang]} ${formatDegMin(b.lon)}${b.house ? `, ${t("house")} ${b.house}` : ""}${b.retro ? ` ℞` : ""}`;
          const deg = p(b.displayLon, R.degree);
          const ang = screenAngle(b.displayLon, asc);
          const flip = ang > 90 && ang < 270; // keep radial labels readable
          return (
            <g key={b.id} className="svg-focus" tabIndex={0} role="button" aria-label={label} aria-pressed={on}
              onClick={() => onSelect?.(b.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect?.(b.id); } }}
              onMouseEnter={() => setHoverBody(b.id)} onMouseLeave={() => setHoverBody(null)} style={{ cursor: "pointer" }}>
              <line x1={t1.x} y1={t1.y} x2={t2.x} y2={t2.y} stroke={on ? "var(--accent)" : "var(--chart-line-bold)"} strokeWidth={1.5} />
              {Math.abs(norm360(b.displayLon - b.lon + 180) - 180) > 0.5 && (
                <line x1={lead1.x} y1={lead1.y} x2={lead2.x} y2={lead2.y} stroke="var(--chart-line)" strokeWidth={1} />
              )}
              <circle className="focus-target" cx={glyphPos.x} cy={glyphPos.y} r={12} fill={on || hot ? "var(--accent-soft)" : "transparent"}
                stroke={on ? "var(--accent)" : "none"} strokeWidth={1} />
              <text x={glyphPos.x} y={glyphPos.y} textAnchor="middle" dominantBaseline="central" fontSize={b.modern ? 13 : 16} className="glyph"
                fill={on ? "var(--accent)" : b.modern ? "var(--chart-label)" : "var(--chart-glyph)"}>{BODY_GLYPH[b.id]}</text>
              <text className="deg-label tabular" x={deg.x} y={deg.y} fontSize={8} fill="var(--chart-label)" textAnchor="middle" dominantBaseline="central"
                transform={`rotate(${-(flip ? ang - 180 : ang)} ${deg.x} ${deg.y})`}>
                {formatDegMin(b.lon)}{b.retro ? " ℞" : ""}
              </text>
              <title>{label}</title>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** Annular sector path between two longitudes. */
function sector(lon1: number, lon2: number, r1: number, r2: number, asc: number) {
  const a1 = toXY(lon1, r2, asc, C, C), a2 = toXY(lon2, r2, asc, C, C);
  const b1 = toXY(lon2, r1, asc, C, C), b2 = toXY(lon1, r1, asc, C, C);
  // Increasing longitude runs counter-clockwise on screen → sweep-flag 0 on the outer arc.
  return `M${a1.x},${a1.y} A${r2},${r2} 0 0 0 ${a2.x},${a2.y} L${b1.x},${b1.y} A${r1},${r1} 0 0 1 ${b2.x},${b2.y} Z`;
}
