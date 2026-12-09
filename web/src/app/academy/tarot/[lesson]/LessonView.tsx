"use client";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { LEVELS, TAROT_LESSONS, lessonById } from "@/data/tarot-academy";
import { tarotKey, useAcademyProgress } from "../progress";

type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const T = {
  back: L("← ტაროს აკადემია", "← Tarot Academy", "← Академия Таро"),
  keys: L("დაიმახსოვრე", "Remember", "Запомни"),
  exercise: L("სავარჯიშო", "Exercise", "Упражнение"),
  quiz: L("შეამოწმე თავი", "Check yourself", "Проверь себя"),
  right: L("სწორია.", "Correct.", "Верно."), wrong: L("არა.", "Not quite.", "Не совсем."),
  score: L("სწორი პასუხები", "Correct answers", "Правильные ответы"),
  done: L("გაკვეთილი გავიარე", "Lesson done", "Урок пройден"), undo: L("გავიარე ✓ (გაუქმება)", "Done ✓ (undo)", "Пройдено ✓ (отменить)"),
  prev: L("← წინა", "← Previous", "← Предыдущий"), next: L("შემდეგი →", "Next →", "Следующий →"),
  sources: L("წყაროები", "Sources", "Источники"), more: L("გააგრძელე საიტზე", "Continue on the site", "Продолжи на сайте"),
  min: L("წთ", "min", "мин"),
};

export function LessonView({ id }: { id: string }) {
  const { lang } = useLang();
  const { done, set } = useAcademyProgress();
  const lesson = lessonById(id)!;
  const i = TAROT_LESSONS.findIndex((l) => l.id === id);
  const prev = TAROT_LESSONS[i - 1], next = TAROT_LESSONS[i + 1];
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const correct = lesson.quiz.filter((q, k) => picked[k] === q.answer).length;
  const isDone = done.has(tarotKey(id));

  return (
    <article className="stack" style={{ ["--stack-gap" as string]: "var(--space-5)", maxWidth: "var(--measure-wide, 46rem)" }}>
      <header>
        <p className="overline"><Link href="/academy/tarot">{T.back[lang]}</Link> · {LEVELS[lesson.level][lang]} · {lesson.minutes} {T.min[lang]}</p>
        <h1>{lesson.title[lang]}</h1>
      </header>

      {lesson.sections.map((s, k) => (
        <section key={k} className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
          <h2 style={{ margin: 0, fontSize: "var(--fs-h3)" }}>{s.h[lang]}</h2>
          {s.p.map((p, j) => <p key={j} style={{ margin: 0 }}>{p[lang]}</p>)}
        </section>
      ))}

      <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
        <p className="overline" style={{ margin: 0 }}>{T.keys[lang]}</p>
        <ul style={{ margin: 0, paddingInlineStart: "1.2rem" }}>{lesson.keys.map((x, k) => <li key={k}>{x[lang]}</li>)}</ul>
      </section>

      <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
        <p className="overline" style={{ margin: 0 }}>{T.exercise[lang]}</p>
        <p style={{ margin: 0 }}>{lesson.exercise[lang]}</p>
      </section>

      <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
        <h2 style={{ margin: 0, fontSize: "var(--fs-h3)" }}>{T.quiz[lang]}</h2>
        {lesson.quiz.map((q, k) => {
          const p = picked[k];
          return (
            <fieldset key={k} className="ta-quiz">
              <legend>{k + 1}. {q.q[lang]}</legend>
              {q.options.map((o, j) => {
                const state = p === undefined ? "" : j === q.answer ? "ok" : j === p ? "bad" : "";
                return (
                  <button key={j} type="button" className="ta-opt" data-state={state} disabled={p !== undefined}
                    onClick={() => setPicked((x) => ({ ...x, [k]: j }))}>{o[lang]}</button>
                );
              })}
              {p !== undefined && <p className="caption" role="status" style={{ margin: 0 }}><b>{p === q.answer ? T.right[lang] : T.wrong[lang]}</b> {q.why[lang]}</p>}
            </fieldset>
          );
        })}
        {answered === lesson.quiz.length && <p style={{ margin: 0 }}><b>{T.score[lang]}: {correct}/{lesson.quiz.length}</b></p>}
      </section>

      {lesson.links && (
        <p style={{ margin: 0 }}>{T.more[lang]}: {lesson.links.map((l, k) => <span key={l.href}>{k > 0 && " · "}<Link href={l.href}>{l.label[lang]}</Link></span>)}</p>
      )}

      <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", alignItems: "center" }}>
        <button type="button" className={isDone ? "btn btn--secondary" : "btn btn--primary"} onClick={() => set(tarotKey(id), !isDone)}>{isDone ? T.undo[lang] : T.done[lang]}</button>
        <span style={{ flex: 1 }} />
        {prev && <Link href={`/academy/tarot/${prev.id}`}>{T.prev[lang]}</Link>}
        {next && <Link href={`/academy/tarot/${next.id}`}>{T.next[lang]}</Link>}
      </div>

      <p className="caption" style={{ margin: 0 }}>{T.sources[lang]}: {lesson.sources}</p>
    </article>
  );
}
