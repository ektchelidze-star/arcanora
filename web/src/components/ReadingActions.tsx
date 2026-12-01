"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";

/** Shown under a finished AI reading: where it was saved, open it on its own page, see all readings (owner 2026-12-01). */
export function ReadingActions({ savedId }: { savedId: string | null }) {
  const { lang } = useLang();
  if (!savedId) return null;
  const T = {
    saved: { ka: "✓ შენახულია შენს ანგარიშში — ნებისმიერ დროს ხელახლა წაიკითხავ.", en: "✓ Saved to your account — you can read it again at any time.", ru: "✓ Сохранено в твоём аккаунте — можно перечитать в любое время." },
    open: { ka: "გახსენი ცალკე გვერდზე", en: "Open on its own page", ru: "Открыть на отдельной странице" },
    all: { ka: "ყველა ჩემი წაკითხვა", en: "All my readings", ru: "Все мои прочтения" },
  };
  return (
    <div className="card reading-actions" role="status">
      <p style={{ margin: 0 }}>{T.saved[lang]}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
        <Link href={`/readings/${savedId}`} className="btn btn--primary btn--sm" target="_blank" rel="noopener" style={{ textDecoration: "none" }}>{T.open[lang]} ↗</Link>
        <Link href="/account#rd" className="btn btn--secondary btn--sm" style={{ textDecoration: "none" }}>{T.all[lang]}</Link>
      </div>
    </div>
  );
}
