"use client";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { RITUALS, type RitualCategory, type RitualClass } from "@/data/magia-rituals";

/** MAGIA — Ritual Archive: rituals exactly as their sources give them, with page and authenticity class. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const T = {
  title: L("რიტუალების არქივი", "Ritual Archive", "Архив ритуалов"),
  back: L("← საკურთხეველი", "← Sanctuary", "← Святилище"),
  lead: L("ყოველი ჩანაწერი ერთ წყაროს მისდევს: ნაბიჯები გადმოცემულია ჩვენი სიტყვებით, ხოლო „სიტყვები“ — სიტყვასიტყვით, მხოლოდ საჯარო დომენის გამოცემიდან. „ხარვეზებში“ წერია, რას ტოვებს წყარო დაუზუსტებლად — ამას ჩვენ არ ვავსებთ. ეს ისტორიული არქივია, არა რეცეპტი.",
    "Each entry follows one source: the steps are in our words, and the “words” are verbatim, only from public-domain editions. “Gaps” lists what the source leaves unspecified — we do not fill it in. This is a historical archive, not a recipe.",
    "Каждая запись следует одному источнику: шаги — нашими словами, а «слова» — дословно, только из изданий в общественном достоянии. В «пробелах» — то, что источник оставляет неуточнённым; мы этого не дополняем. Это исторический архив, а не рецепт."),
  all: L("ყველა", "All", "Все"), cls: L("კლასი", "Class", "Класс"),
  purpose: L("დანიშნულება", "Purpose", "Назначение"), timing: L("დრო", "Timing", "Время"),
  materials: L("მასალა", "Materials", "Материалы"), steps: L("ნაბიჯები (წყაროს მიხედვით)", "Steps (as the source gives them)", "Шаги (по источнику)"),
  words: L("სიტყვები (ორიგინალი)", "Words (original)", "Слова (оригинал)"), gaps: L("ხარვეზები და მითითებები", "Gaps and cross-references", "Пробелы и отсылки"),
  pages: L("გვ.", "pp.", "с."), archival: L("მხოლოდ ისტორიული ჩანაწერი — ნაბიჯები არ ქვეყნდება.", "Historical record only — steps are not published.", "Только историческая запись — шаги не публикуются."),
  classHelp: L("A — ძველი პირველწყარო · B — გვიანდელი ასლი/გამოცემა · C — ფსევდოეპიგრაფული გრიმუარი · D — XIX–XX ს. რეკონსტრუქცია · E — თანამედროვე/გადაუმოწმებელი",
    "A — ancient primary source · B — later copy/edition · C — pseudepigraphic grimoire · D — 19th–20th c. reconstruction · E — modern/unverified",
    "A — древний первоисточник · B — поздняя копия/издание · C — псевдоэпиграфический гримуар · D — реконструкция XIX–XX вв. · E — современное/непроверенное"),
  growing: L("არქივი ივსება: შემდეგია „მოსეს მახვილი“, „არბატელი“, ჰეპტამერონი და „ჰონორიუსის ნაფიცი წიგნი“.", "The archive is growing: next come the Sword of Moses, the Arbatel, the Heptameron and the Sworn Book of Honorius.", "Архив пополняется: далее — «Меч Моисея», «Арбатель», Гептамерон и «Клятвенная книга Гонория»."),
};
const CAT: Record<RitualCategory, T3> = {
  purification: L("განწმენდა", "Purification", "Очищение"), preparation: L("მომზადება", "Preparation", "Подготовка"),
  consecration: L("კურთხევა", "Consecration", "Освящение"), divination: L("მკითხაობა", "Divination", "Гадание"),
  protection: L("დაცვა", "Protection", "Защита"), invocation: L("მოხმობა", "Invocation", "Призывание"),
  favour: L("წარმატება და კეთილგანწყობა", "Success and favour", "Успех и благосклонность"), love: L("სიყვარული", "Love", "Любовь"),
};

export default function ArchivePage() {
  const { lang } = useLang();
  const [cls, setCls] = useState<RitualClass | "all">("all");
  const [cat, setCat] = useState<RitualCategory | "all">("all");
  const list = RITUALS.filter((r) => (cls === "all" || r.cls === cls) && (cat === "all" || r.category === cat));
  const cats = [...new Set(RITUALS.map((r) => r.category))];
  const classes = [...new Set(RITUALS.map((r) => r.cls))].sort();
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <p><Link href="/magia">{T.back[lang]}</Link></p>
      <h1>{T.title[lang]}</h1>
      <p className="lead">{T.lead[lang]}</p>
      <p className="caption">{T.classHelp[lang]}</p>
      <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", margin: "1rem 0" }}>
        {(["all", ...classes] as const).map((c) => (
          <button key={c} type="button" className="btn btn--secondary btn--sm" aria-pressed={cls === c} onClick={() => setCls(c)}
            style={cls === c ? { outline: "2px solid var(--accent)" } : undefined}>{c === "all" ? T.all[lang] : `${T.cls[lang]} ${c}`}</button>
        ))}
      </div>
      <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
        {(["all", ...cats] as const).map((c) => (
          <button key={c} type="button" className="btn btn--secondary btn--sm" aria-pressed={cat === c} onClick={() => setCat(c)}
            style={cat === c ? { outline: "2px solid var(--accent)" } : undefined}>{c === "all" ? T.all[lang] : CAT[c][lang]}</button>
        ))}
      </div>
      <div style={{ display: "grid", gap: "1.25rem" }}>
        {list.map((r) => (
          <article key={r.id} id={r.id} className="card">
            <p className="caption">{CAT[r.category][lang]} · {T.cls[lang]} {r.cls}</p>
            <h2 style={{ marginTop: 0 }}>{r.title[lang]}</h2>
            <p className="caption"><em>{r.source.work}</em>, {r.source.edition} — {r.source.ref}, {T.pages[lang]} {r.source.pages}</p>
            <p><strong>{T.purpose[lang]}:</strong> {r.purpose[lang]}</p>
            {r.timing && <p><strong>{T.timing[lang]}:</strong> {r.timing[lang]}</p>}
            {r.materials && <p><strong>{T.materials[lang]}:</strong> {r.materials[lang]}</p>}
            {r.archival ? <p><em>{T.archival[lang]}</em></p> : <>
              <h3>{T.steps[lang]}</h3>
              <ol style={{ listStyle: "decimal", paddingInlineStart: "1.4rem" }}>{r.steps.map((s, i) => <li key={i} style={{ marginBottom: ".4rem" }}>{s[lang]}</li>)}</ol>
              {r.words && r.source.publicDomain && <details>
                <summary style={{ cursor: "pointer" }}><strong>{T.words[lang]}</strong></summary>
                {r.words.map((w, i) => <div key={i} style={{ marginTop: ".6rem" }}><p className="caption">{w.label[lang]}</p><blockquote lang="en" style={{ margin: 0, paddingInlineStart: "1rem", borderInlineStart: "2px solid var(--accent)" }}>{w.text}</blockquote></div>)}
              </details>}
            </>}
            {r.gaps.length > 0 && <><h3>{T.gaps[lang]}</h3><ul>{r.gaps.map((g, i) => <li key={i} className="caption">{g[lang]}</li>)}</ul></>}
          </article>
        ))}
      </div>
      <p className="caption" style={{ marginTop: "1.5rem" }}>{T.growing[lang]}</p>
    </div>
  );
}
