"use client";
import { useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { LoginPrompt } from "./LoginPrompt";
import { ReadingPanel } from "./ReadingPanel";
import { ReadingActions } from "./ReadingActions";
import { postStream } from "@/lib/client";
import { splitSaved } from "@/lib/stream";
import type { Lang } from "@/lib/i18n";

type T3 = Record<Lang, string>;

/**
 * "Full individual analysis" block placed under a calculation (owner 2026-12-01): one explained AI reading,
 * streamed as it is written, then saved — with a link to open it on its own page.
 */
export function AiReadingSection({ endpoint, body, title, lead }: { endpoint: string; body: unknown; title: T3; lead: T3 }) {
  const { lang, user } = useLang();
  const [text, setText] = useState<string | null>(null), [savedId, setSavedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false), [error, setError] = useState<unknown>(null);
  const ref = useRef<HTMLDivElement>(null);
  const L = {
    go: { ka: "მიიღე ერთიანი ინდივიდუალური ანალიზი", en: "Get your full individual analysis", ru: "Получить полный индивидуальный анализ" },
    wait: { ka: "ანალიზი იწერება — პირველი სიტყვები დაახლოებით ნახევარ წუთში გამოჩნდება, სრული ტექსტი 1–2 წუთში.", en: "The analysis is being written — the first words appear in about half a minute, the full text in 1–2 minutes.", ru: "Анализ пишется — первые слова появятся примерно через полминуты, полный текст — через 1–2 минуты." },
  };
  async function go() {
    setBusy(true); setError(null); setText(null); setSavedId(null);
    let first = true;
    try {
      await postStream(endpoint, body, (full) => {
        const s = splitSaved(full);
        if (!s.text) return;
        setText(s.text); setBusy(false);
        if (s.savedId) setSavedId(s.savedId);
        if (first) { first = false; setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60); }
      });
    } catch (e) { setError(e); }
    finally { setBusy(false); }
  }
  return (
    <section className="card stack ai-reading" style={{ ["--stack-gap" as string]: "var(--space-3)" }} aria-labelledby="ai-h">
      <h2 id="ai-h" style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{title[lang]}</h2>
      <p style={{ margin: 0 }}>{lead[lang]}</p>
      {!user ? <LoginPrompt /> : <>
        <button type="button" className="btn btn--primary btn--lg" onClick={go} disabled={busy} style={{ justifySelf: "start" }}>{L.go[lang]}</button>
        {busy && <p className="caption" role="status">{L.wait[lang]}</p>}
      </>}
      <div ref={ref} style={{ scrollMarginTop: "80px" }} className="stack">
        <ReadingPanel text={text} error={error} loading={busy} />
        <ReadingActions savedId={savedId} />
      </div>
    </section>
  );
}
