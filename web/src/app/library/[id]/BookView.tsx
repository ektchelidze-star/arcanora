"use client";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import type { Book } from "@/lib/library";
import { DOMAIN_INFO, LIB_TEXT } from "@/data/library";
import { StatusBadge } from "../LibraryView";

const human = (s: string) => s.replace(/[-_]/g, " ").replace(/^\w/, (c) => c.toUpperCase());

export function BookView({ book: b }: { book: Book }) {
  const { lang } = useLang();
  const d = DOMAIN_INFO[b.domain];
  const meta = [b.published, b.period, b.tradition, b.language?.toUpperCase(), b.pages ? `${b.pages} ${LIB_TEXT.pages[lang]}` : undefined].filter(Boolean);
  return (
    <article className="stack" style={{ maxWidth: "var(--container-md)", ["--stack-gap" as string]: "var(--space-5)" }}>
      <Link href="/library" className="small">{LIB_TEXT.back[lang]}</Link>
      <header>
        <p className="overline">{d.name[lang]}</p>
        <h1 style={{ marginBottom: "var(--space-2)" }}>{b.title}</h1>
        <p className="lead" style={{ color: "var(--accent)", margin: 0 }}>{b.author}</p>
      </header>
      <div className="card stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
        <p className="small" style={{ margin: 0 }}>{meta.join(" · ")}</p>
        <StatusBadge status={b.researchStatus} />
      </div>
      {!!b.techniques?.length && (
        <section>
          <h2 style={{ fontSize: "var(--fs-h4)" }}>{LIB_TEXT.techniques[lang]}</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
            {b.techniques.map((x) => <span key={x} className="badge">{human(x)}</span>)}
          </div>
        </section>
      )}
      {!!b.related?.length && (
        <section>
          <h2 style={{ fontSize: "var(--fs-h4)" }}>{LIB_TEXT.related[lang]}</h2>
          <ul className="small">{b.related.map((r) => <li key={r}>{human(r)}</li>)}</ul>
        </section>
      )}
      <p className="small">{d.about[lang]} {d.href && <Link href={d.href}>{LIB_TEXT.used_in[lang]} →</Link>}</p>
      <p className="caption">{LIB_TEXT.no_text[lang]}</p>
    </article>
  );
}
