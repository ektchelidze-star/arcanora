"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { ACADEMY } from "@/data/academy";

/** Academy skeleton: departments → levels → lessons (links to the study pages), with per-browser progress. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const KEY = "arc-academy-done";
const T = {
  title: L("აკადემია", "Academy", "Академия"),
  lead: L("ARCANORA არა მკითხაობის, არამედ სწავლის ადგილია. აქ ყველა მიმართულება დონეებადაა დალაგებული: გაიარე გაკვეთილი, მონიშნე „გავიარე“ და თვალი ადევნე შენს პროგრესს.", "ARCANORA is a place of learning, not fortune-telling. Here every field is arranged in levels: take a lesson, mark it “done” and follow your progress.", "ARCANORA — место учёбы, а не гадания. Здесь каждое направление разложено по уровням: пройди урок, отметь «пройдено» и следи за прогрессом."),
  done: L("გავიარე", "Done", "Пройдено"), open: L("გაკვეთილი →", "Lesson →", "Урок →"),
  progress: L("პროგრესი", "Progress", "Прогресс"),
  note: L("პროგრესი ამ ეტაპზე ამ ბრაუზერში ინახება; მალე შენს ანგარიშში გადავა.", "For now progress is kept in this browser; it will soon move to your account.", "Пока прогресс хранится в этом браузере; скоро он перейдёт в твой аккаунт."),
};

export default function AcademyPage() {
  const { lang } = useLang();
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => { try { setDone(new Set(JSON.parse(localStorage.getItem(KEY) ?? "[]"))); } catch { /* no storage */ } }, []);
  const toggle = (id: string) => setDone((d) => {
    const n = new Set(d); if (n.has(id)) n.delete(id); else n.add(id);
    try { localStorage.setItem(KEY, JSON.stringify([...n])); } catch { /* no storage */ }
    return n;
  });
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header>
        <p className="overline">ARCANORA</p>
        <h1>{T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
        <p className="caption">{T.note[lang]}</p>
      </header>
      {ACADEMY.map((d) => {
        const all = d.levels.flatMap((l) => l.lessons), n = all.filter((x) => done.has(x.id)).length;
        return (
          <section key={d.id} id={d.id} className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", alignItems: "baseline" }}>
              <h2 style={{ margin: 0, fontSize: "var(--fs-h3)" }}><span aria-hidden style={{ color: "var(--accent)" }}>{d.glyph}</span> {d.title[lang]}</h2>
              <span className="caption">{T.progress[lang]}: {n}/{all.length}</span>
            </div>
            <div className="acad-bar" aria-hidden><span style={{ width: `${(n / all.length) * 100}%` }} /></div>
            <p style={{ margin: 0 }}>{d.lead[lang]}</p>
            <div className="acad-levels">
              {d.levels.map((lv, i) => (
                <div key={i} className="acad-level">
                  <h3 style={{ margin: 0, fontSize: "1rem" }}>{lv.title[lang]}</h3>
                  <ul>
                    {lv.lessons.map((x) => (
                      <li key={x.id} className={done.has(x.id) ? "acad-done" : undefined}>
                        <label><input type="checkbox" checked={done.has(x.id)} onChange={() => toggle(x.id)} aria-label={T.done[lang]} /> <span>{x.title[lang]}</span></label>
                        <Link href={x.href}>{T.open[lang]}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
