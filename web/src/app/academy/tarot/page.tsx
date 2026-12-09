"use client";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { LEVELS, TAROT_LESSONS } from "@/data/tarot-academy";
import { tarotKey, useAcademyProgress } from "./progress";

type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const T = {
  back: L("← აკადემია", "← Academy", "← Академия"),
  title: L("ტაროს აკადემია", "Tarot Academy", "Академия Таро"),
  lead: L("16 გაკვეთილი, ხუთი დონე: დასტის აგებულებიდან დამოუკიდებელ წაკითხვამდე. ყოველ გაკვეთილს აქვს სავარჯიშო და მოკლე ტესტი. გაკვეთილები ჩვენს ბიბლიოთეკაზეა დაფუძნებული: ლევი, პაპიუსი, ეტეია, უეიტი, კროული, ბაკლენდი, რიდი, დინი.",
    "16 lessons, five levels: from the structure of the deck to independent reading. Every lesson has an exercise and a short test. The lessons are built on our library: Lévi, Papus, Etteilla, Waite, Crowley, Buckland, Reed, Dean.",
    "16 уроков, пять уровней: от строения колоды до самостоятельного чтения. В каждом уроке есть упражнение и короткий тест. Уроки опираются на нашу библиотеку: Леви, Папюс, Эттейла, Уэйт, Кроули, Бакленд, Рид, Дин."),
  progress: L("პროგრესი", "Progress", "Прогресс"),
  min: L("წთ", "min", "мин"),
};

export default function TarotAcademyPage() {
  const { lang } = useLang();
  const { done } = useAcademyProgress();
  const n = TAROT_LESSONS.filter((l) => done.has(tarotKey(l.id))).length;
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header>
        <p className="overline"><Link href="/academy">{T.back[lang]}</Link></p>
        <h1><span aria-hidden style={{ color: "var(--accent)" }}>☥</span> {T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
        <p className="caption">{T.progress[lang]}: {n}/{TAROT_LESSONS.length}</p>
        <div className="acad-bar" aria-hidden><span style={{ width: `${(n / TAROT_LESSONS.length) * 100}%` }} /></div>
      </header>
      {([1, 2, 3, 4, 5] as const).map((lv) => (
        <section key={lv} className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
          <h2 style={{ margin: 0, fontSize: "var(--fs-h3)" }}>{LEVELS[lv][lang]}</h2>
          <ol className="ta-list">
            {TAROT_LESSONS.filter((l) => l.level === lv).map((l) => (
              <li key={l.id} className={done.has(tarotKey(l.id)) ? "ta-done" : undefined}>
                <Link href={`/academy/tarot/${l.id}`}>{l.title[lang]}</Link>
                <span className="caption">{done.has(tarotKey(l.id)) ? "✓" : `${l.minutes} ${T.min[lang]}`}</span>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
