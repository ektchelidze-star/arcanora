"use client";
import type { ReactNode } from "react";
import type { LayoutSlot, SpreadDef } from "@/data/spreads";

/**
 * Illustrated step-by-step instructions (owner 2026-12-01, after the sample from the Claude app): every step is a card
 * with a short title, one or two sentences and a small diagram — empty places dashed, placed cards coloured by batch
 * and numbered, the Significator marked, side piles labelled. Colours come from the site's tokens.
 */
export const BATCH = ["var(--success)", "var(--accent)", "var(--warning)", "var(--water)", "var(--fire)", "var(--air)", "var(--earth)"];
const fillOf = (b: number) => `color-mix(in oklab, ${BATCH[b % BATCH.length]} 34%, var(--surface))`;
const strokeOf = (b: number) => BATCH[b % BATCH.length];
const inkOf = (b: number) => `color-mix(in oklab, ${BATCH[b % BATCH.length]} 55%, var(--text))`;
const cardW = (n: number) => (n <= 1 ? 22 : n <= 3 ? 17 : n <= 5 ? 14 : n <= 8 ? 12 : n <= 12 ? 9.5 : n <= 21 ? 8.4 : 8.2);

export type Cell = null | "down" | { b: number; label?: string };
export interface MiniBoardProps {
  slots: LayoutSlot[]; aspect: number; cells: Cell[];
  sig?: { x: number; y: number; label: string };
  piles?: { label: string; b: number | null }[];
  top?: string; bottom?: string;
  /** Override the card width (dense rings). */ cardWidth?: number;
}

export function MiniBoard({ slots, aspect, cells, sig, piles, top, bottom, cardWidth }: MiniBoardProps) {
  const n = slots.length, w = cardWidth ?? cardW(n), h = w * 1.45;
  const pad = top ? 6 : 2, extra = piles?.length ? 26 : 0;
  const H = aspect * 100 + pad + (bottom ? 6 : 2);
  return (
    <svg viewBox={`0 0 ${100 + extra} ${H}`} className="mini-board" aria-hidden>
      {top && <text x={50} y={4} textAnchor="middle" fontSize={3.2} fill="var(--text-muted)">{top}</text>}
      {slots.map((s, i) => {
        const c = cells[i], x = s.x - w / 2, y = s.y * aspect + pad - h / 2;
        if (c === null) return <rect key={i} x={x} y={y} width={w} height={h} rx={1.2} fill="none" stroke="var(--border)" strokeDasharray="1.4 1" strokeWidth={0.4} />;
        if (c === "down") return <rect key={i} x={x} y={y} width={w} height={h} rx={1.2} style={{ fill: "var(--bg-sunken)", stroke: "var(--chart-line-bold, var(--border))" }} strokeWidth={0.4} />;
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} rx={1.2} style={{ fill: fillOf(c.b), stroke: strokeOf(c.b) }} strokeWidth={0.45} />
            {c.label && <text x={s.x} y={s.y * aspect + pad} textAnchor="middle" dominantBaseline="central" fontSize={Math.min(3.6, w * 0.42)} fontWeight={600} style={{ fill: inkOf(c.b) }}>{c.label}</text>}
          </g>
        );
      })}
      {sig && (() => { const sx = sig.x - w / 2, sy = sig.y * aspect + pad - h / 2; return (
        <g><rect x={sx} y={sy} width={w} height={h} rx={1.2} style={{ fill: "color-mix(in oklab, var(--danger) 14%, var(--surface))", stroke: "color-mix(in oklab, var(--danger) 70%, transparent)" }} strokeWidth={0.45} />
          <text x={sig.x} y={sig.y * aspect + pad} textAnchor="middle" dominantBaseline="central" fontSize={Math.min(3.2, w * 0.38)} style={{ fill: "var(--danger)" }}>{sig.label}</text></g>); })()}
      {piles?.map((p, i) => (
        <g key={i}>
          <rect x={104} y={pad + 2 + i * 11} width={20} height={8} rx={1.2} style={p.b === null ? { fill: "var(--bg-sunken)", stroke: "var(--border)" } : { fill: fillOf(p.b), stroke: strokeOf(p.b) }} strokeWidth={0.4} />
          <text x={114} y={pad + 6 + i * 11} textAnchor="middle" dominantBaseline="central" fontSize={3} style={{ fill: p.b === null ? "var(--text-muted)" : strokeOf(p.b) }}>{p.label}</text>
        </g>
      ))}
      {bottom && <text x={50} y={H - 1.5} textAnchor="middle" fontSize={3.2} fill="var(--text-muted)">{bottom}</text>}
    </svg>
  );
}

export function StepCards({ steps }: { steps: { title: string; text: ReactNode; figure?: ReactNode }[] }) {
  return (
    <ol className="step-cards">
      {steps.map((s, i) => (
        <li key={i} className="step-card">
          <h4><span>{i + 1}.</span> {s.title}</h4>
          <p>{s.text}</p>
          {s.figure && <div className="step-card__fig">{s.figure}</div>}
        </li>
      ))}
    </ol>
  );
}

/** Splits a spread's cards (in draw order) into the batches the instructions lay out one step at a time. */
export function batchesOf(def: SpreadDef): number[][] {
  const n = def.layout.length, idx = Array.from({ length: n }, (_, i) => i);
  if (n <= 5) return idx.map((i) => [i]);
  if (def.piles) { const per = Math.ceil(def.piles.length / 3); return Array.from({ length: Math.ceil(def.piles.length / per) }, (_, k) => def.piles!.slice(k * per, k * per + per).flat().map((p) => p - 1)); }
  // rows: consecutive cards sharing the same height
  const rows: number[][] = [];
  for (const i of idx) { const last = rows[rows.length - 1]; if (last && Math.abs(def.layout[last[0]].y - def.layout[i].y) < 0.5) last.push(i); else rows.push([i]); }
  if (rows.length <= 7 && rows.every((r) => r.length >= 2)) return rows;
  const per = Math.ceil(n / 4);
  return Array.from({ length: Math.ceil(n / per) }, (_, k) => idx.slice(k * per, k * per + per));
}
