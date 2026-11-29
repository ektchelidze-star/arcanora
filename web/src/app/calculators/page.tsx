"use client";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import type { Key } from "@/lib/i18n";

/** Esoteric Calculators hub (pillar 2). Every calculator is deterministic and states its method and source. */
const ITEMS: { href: string | null; title: Key; text: Key; glyph: string }[] = [
  { href: "/numerology", title: "nav_numerology", text: "calc_numerology_text", glyph: "ა·ბ·გ" },
  { href: "/destiny-matrix", title: "calc_matrix_title", text: "calc_matrix_text", glyph: "✧" },
  { href: null, title: "calc_hours_title", text: "calc_hours_text", glyph: "♄" },
];

export default function CalculatorsPage() {
  const { t } = useLang();
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">ARCANORA</p>
        <h1>{t("calc_title")}</h1>
        <p className="lead">{t("calc_lead")}</p>
      </header>
      <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))" }}>
        {ITEMS.map((it) => {
          const body = (
            <>
              <span className="glyph" aria-hidden style={{ fontSize: "1.5rem", color: "var(--accent)" }}>{it.glyph}</span>
              <h2 style={{ fontSize: "var(--fs-h4)", margin: 0 }}>{t(it.title)}</h2>
              <p style={{ color: "var(--text-muted)", margin: 0 }}>{t(it.text)}</p>
              {!it.href && <span className="badge" style={{ justifySelf: "start" }}>{t("soon")}</span>}
            </>
          );
          return it.href
            ? <Link key={it.title} href={it.href} className="card card--interactive" style={{ textDecoration: "none", color: "inherit", display: "grid", gap: "var(--space-2)" }}>{body}</Link>
            : <div key={it.title} className="card" style={{ display: "grid", gap: "var(--space-2)", opacity: 0.8 }}>{body}</div>;
        })}
      </div>
    </div>
  );
}
