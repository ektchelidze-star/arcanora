"use client";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { HERMETIC_PATH } from "@/data/hermetic-path";

/** Hermeticism — a study path from the Hellenistic Corpus to modern reception (owner's Phase II list). */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const T = {
  title: L("ჰერმეტიზმი — სასწავლო გზა", "Hermeticism — a study path", "Герметизм — путь изучения"),
  lead: L("რვა სადგური: ვინ იყო „ჰერმესი“, კორპუსის ოთხი მთავარი ტექსტი, ზურმუხტის ფირფიტა, ალქიმიური სურათები და თანამედროვე ჰერმეტიზმი. ყოველ სადგურზე — მოკლე ისტორია, ორიგინალი ფრაგმენტი (საჯარო დომენის თარგმანიდან) და კითხვები დამოუკიდებელი ფიქრისთვის. გზა ქრონოლოგიურია: ასე ჩანს, რა არის ძველი და რა — გვიანდელი.",
    "Eight stations: who “Hermes” was, four key texts of the Corpus, the Emerald Tablet, alchemical images and modern Hermeticism. At each station: a short history, an original passage (from a public-domain translation) and questions for your own reflection. The path is chronological, so you can see what is ancient and what is later.",
    "Восемь станций: кем был «Гермес», четыре главных текста Корпуса, Изумрудная скрижаль, алхимические образы и современный герметизм. На каждой — краткая история, оригинальный фрагмент (из перевода в общественном достоянии) и вопросы для самостоятельного размышления. Путь хронологический: так видно, что древнее, а что позднее."),
  passage: L("ორიგინალი", "Original passage", "Оригинал"), q: L("კითხვები ფიქრისთვის", "Questions for reflection", "Вопросы для размышления"),
  src: L("წყარო", "Source", "Источник"), station: L("სადგური", "Station", "Станция"),
};

export default function HermeticismPage() {
  const { lang } = useLang();
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
      <header>
        <p className="overline">ARCANORA</p>
        <h1>{T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
      </header>
      <ol className="herm-path">
        {HERMETIC_PATH.map((s, i) => (
          <li key={s.id} id={s.id} className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
            <p className="overline" style={{ margin: 0 }}>{T.station[lang]} {i + 1} · {s.when[lang]}</p>
            <h2 style={{ margin: 0, fontSize: "var(--fs-h3)" }}>{s.title[lang]}</h2>
            <p style={{ margin: 0 }}>{s.what[lang]}</p>
            {s.passage && <figure style={{ margin: 0 }}>
              <figcaption className="caption">{T.passage[lang]} · {s.passage.ref}</figcaption>
              <blockquote lang="en" style={{ margin: ".4rem 0 0", paddingInlineStart: "1rem", borderInlineStart: "2px solid var(--accent)", fontStyle: "italic" }}>{s.passage.text}</blockquote>
            </figure>}
            <div>
              <p className="caption" style={{ margin: 0 }}><strong>{T.q[lang]}</strong></p>
              <ul style={{ margin: ".3rem 0 0", paddingInlineStart: "1.2rem" }}>{s.questions.map((q, k) => <li key={k}>{q[lang]}</li>)}</ul>
            </div>
            <p className="caption" style={{ margin: 0 }}>{T.src[lang]}: {s.source}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
