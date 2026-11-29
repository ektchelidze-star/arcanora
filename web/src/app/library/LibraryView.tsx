"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Key } from "@/lib/i18n";
import type { Book } from "@/lib/library";
import { DOMAINS, DOMAIN_INFO, LIB_TEXT, type Domain } from "@/data/library";

const STATUS_STYLE: Record<Book["researchStatus"], { key?: Key; text?: keyof typeof LIB_TEXT; color: string }> = {
  synthesized: { key: "status_synthesized", color: "var(--success)" },
  partial: { key: "status_partial", color: "var(--warning)" },
  new: { key: "status_new", color: "var(--info)" },
  "secondary-summary": { text: "st_summary", color: "var(--text-muted)" },
  unreliable: { text: "st_unreliable", color: "var(--danger)" },
};

export function StatusBadge({ status }: { status: Book["researchStatus"] }) {
  const { t, lang } = useLang();
  const s = STATUS_STYLE[status] ?? STATUS_STYLE.new;
  return <span className="badge" style={{ justifySelf: "start", color: s.color, background: "var(--surface)" }}>{s.key ? t(s.key) : LIB_TEXT[s.text!][lang]}</span>;
}

export function LibraryView({ books }: { books: Book[] }) {
  const { t, lang } = useLang();
  const [domain, setDomain] = useState<Domain | "all">("all");
  const [query, setQuery] = useState("");
  const counts = useMemo(() => Object.fromEntries(DOMAINS.map((d) => [d, books.filter((b) => b.domain === d).length])), [books]);
  const q = query.trim().toLowerCase();
  const shown = books.filter((b) => (domain === "all" || b.domain === domain) && (!q || `${b.title} ${b.author}`.toLowerCase().includes(q)));
  const groups = DOMAINS.filter((d) => shown.some((b) => b.domain === d));

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header>
        <p className="overline">{t("nav_library")}</p>
        <h1>{t("lib_title")}</h1>
        <p className="lead">{t("lib_intro")}</p>
      </header>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }} role="group">
        {(["all", ...DOMAINS] as const).filter((d) => d === "all" || counts[d]).map((d) => (
          <button key={d} onClick={() => setDomain(d)} aria-pressed={domain === d} className={`btn btn--sm ${domain === d ? "btn--secondary" : "btn--ghost"}`}
            style={domain === d ? { borderColor: "var(--accent)", color: "var(--accent)" } : undefined}>
            {d === "all" ? t("all") : DOMAIN_INFO[d].name[lang]} <span className="caption">({d === "all" ? books.length : counts[d]})</span>
          </button>
        ))}
      </div>
      <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={LIB_TEXT.search[lang]} aria-label={LIB_TEXT.search[lang]} />

      {groups.length === 0 && <p>{LIB_TEXT.none[lang]}</p>}
      {groups.map((d) => (
        <section key={d} className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
          <div>
            <h2 style={{ marginBottom: "var(--space-1)" }}>{DOMAIN_INFO[d].name[lang]}</h2>
            <p className="small" style={{ margin: 0 }}>
              {DOMAIN_INFO[d].about[lang]}
              {DOMAIN_INFO[d].href && <> <Link href={DOMAIN_INFO[d].href!}>{LIB_TEXT.used_in[lang]} →</Link></>}
            </p>
          </div>
          <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 17rem), 1fr))" }}>
            {shown.filter((b) => b.domain === d).map((b) => (
              <Link key={b.id} href={`/library/${b.id}`} className="card" style={{ display: "grid", gap: "var(--space-2)", alignContent: "start", textDecoration: "none", color: "inherit" }}>
                <h3 style={{ fontSize: "var(--fs-h4)", margin: 0 }}>{b.title}</h3>
                <p style={{ margin: 0, color: "var(--accent)" }} className="small">{b.author}</p>
                <p className="caption" style={{ margin: 0 }}>{[b.published, b.language].filter(Boolean).join(" · ")}</p>
                <StatusBadge status={b.researchStatus} />
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
