"use client";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { gematria, HEBREW_LETTERS, LETTER_NAME, letterValue, METHODS, type GematriaMethod } from "@/lib/engines/gematria";

/** Gematria (Phase II module 01). Deterministic, in the browser; nothing is stored. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const MNAME: Record<GematriaMethod, { name: string; t: T3 }> = {
  hechrechi: { name: "Mispar Hechrechi", t: L("სტანდარტული მნიშვნელობა: ⁨א⁩=1 … ⁨ת⁩=400; ბოლო ფორმები ძირითადი ასოს ტოლია.", "Standard value: ⁨א⁩=1 … ⁨ת⁩=400; final forms equal their base letter.", "Стандартное значение: ⁨א⁩=1 … ⁨ת⁩=400; конечные формы равны основной букве.") },
  gadol: { name: "Mispar Gadol", t: L("დიდი მნიშვნელობა: ბოლო ფორმები ⁨ך ם ן ף ץ⁩ = 500–900.", "Large value: final forms ⁨ך ם ן ף ץ⁩ = 500–900.", "Большое значение: конечные формы ⁨ך ם ן ף ץ⁩ = 500–900.") },
  siduri: { name: "Mispar Siduri", t: L("რიგითი მნიშვნელობა: ასოს ადგილი ანბანში, 1–22 (ბოლო ფორმები — ძირითადი ასოს ადგილი).", "Ordinal value: the letter's place in the alphabet, 1–22 (final forms take their base letter's place).", "Порядковое значение: место буквы в алфавите, 1–22 (конечные формы — место основной буквы).") },
  katan: { name: "Mispar Katan", t: L("მცირე მნიშვნელობა: სტანდარტული რიცხვი ნულების გარეშე (⁨י⁩=1, ⁨ק⁩=1).", "Small value: the standard number without its zeros (⁨י⁩=1, ⁨ק⁩=1).", "Малое значение: стандартное число без нулей (⁨י⁩=1, ⁨ק⁩=1).") },
};
const T = {
  title: L("გემატრია", "Gematria", "Гематрия"),
  lead: L("ებრაულ ანბანში ყოველი ასო რიცხვიცაა. გემატრია სიტყვის ასოებს რიცხვებად კრებს და ეძებს, რომელ სიტყვებს აქვთ ერთი და იგივე ჯამი. აქ ნახავ ოთხ კლასიკურ მეთოდს და იმას, რატომ იძლევიან ისინი სხვადასხვა შედეგს.",
    "In the Hebrew alphabet every letter is also a number. Gematria adds the letters of a word and looks for words with the same sum. Here you see four classical methods and why they give different results.",
    "В еврейском алфавите каждая буква — ещё и число. Гематрия складывает буквы слова и ищет слова с одинаковой суммой. Здесь — четыре классических метода и то, почему они дают разные результаты."),
  expr: L("გამოთქმა", "Expression", "Выражение"), add: L("+ კიდევ ერთი გამოთქმა", "+ another expression", "+ ещё одно выражение"),
  keyboard: L("ებრაული კლავიატურა — დააჭირე ასოს", "Hebrew keyboard — tap a letter", "Еврейская клавиатура — нажми букву"),
  back: L("წაშლა", "Delete", "Удалить"), clear: L("გასუფთავება", "Clear", "Очистить"),
  foreign: L("გემატრია მხოლოდ ებრაულ ასოებს ითვლის. ქართული ან ლათინური ასოები გამოტოვებულია — მათი გადაწერა ებრაული გემატრია აღარ იქნება.",
    "Gematria counts Hebrew letters only. Georgian or Latin letters were skipped — transliterating them would no longer be Hebrew gematria.",
    "Гематрия считает только еврейские буквы. Грузинские или латинские буквы пропущены — их транслитерация уже не была бы еврейской гематрией."),
  same: L("ერთნაირი ჯამი", "Same sum", "Одинаковая сумма"),
  note: L("ერთნაირი რიცხვი ტრადიციაში ფიქრისა და შედარების საბაბია. ის არ ამტკიცებს, რომ სიტყვებს შორის ფაქტობრივი, მიზეზობრივი ან საღვთისმეტყველო კავშირია.",
    "In the tradition an equal number is an occasion for reflection and comparison. It does not prove a factual, causal or theological link between the words.",
    "В традиции одинаковое число — повод для размышления и сравнения. Оно не доказывает фактической, причинной или богословской связи между словами."),
  src: L("ასოთა მნიშვნელობები: სტანდარტული ცხრილი (არიე კაპლანი, „სეფერ იეცირა“; კროული, „777“). ქართული ანბანის რიცხვითი სისტემა ცალკეა — ნუმეროლოგიის გვერდზე — და ებრაულ გემატრიად არ ითვლება.",
    "Letter values: the standard table (Aryeh Kaplan, Sefer Yetzirah; Crowley, 777). The Georgian alphabet's number system is separate — on the numerology page — and is not Hebrew gematria.",
    "Значения букв: стандартная таблица (Арье Каплан, «Сефер Йецира»; Кроули, «777»). Числовая система грузинского алфавита отдельна — на странице нумерологии — и не является еврейской гематрией."),
};

export default function GematriaPage() {
  const { lang } = useLang();
  const [exprs, setExprs] = useState<string[]>(["אחד", "אהבה"]);
  const [active, setActive] = useState(0);
  const results = exprs.map((e) => gematria(e));
  const set = (i: number, v: string) => setExprs(exprs.map((x, j) => (j === i ? v : x)));
  const sameSum = (m: GematriaMethod, v: number) => v > 0 && results.filter((r) => r.totals[m] === v).length > 1;

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h1>{T.title[lang]}</h1><p className="lead">{T.lead[lang]}</p>
      </header>

      <div className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        {exprs.map((e, i) => (
          <label key={i} className="field"><span className="label">{T.expr[lang]} {i + 1}</span>
            <input className="input gem-input" dir="rtl" lang="he" value={e} onFocus={() => setActive(i)} onChange={(ev) => set(i, ev.target.value)} /></label>
        ))}
        {exprs.length < 6 && <button type="button" className="btn btn--ghost btn--sm" style={{ justifySelf: "start" }} onClick={() => { setExprs([...exprs, ""]); setActive(exprs.length); }}>{T.add[lang]}</button>}
        <p className="caption" style={{ margin: 0 }}>{T.keyboard[lang]} ({T.expr[lang]} {active + 1})</p>
        <div className="gem-keys" dir="rtl">
          {HEBREW_LETTERS.map((c) => (
            <button key={c} type="button" title={`${LETTER_NAME[c]} · ${letterValue(c, "hechrechi")}`} onClick={() => set(active, exprs[active] + c)}>
              <b lang="he">{c}</b><i>{letterValue(c, "hechrechi")}</i></button>))}
        </div>
        <div style={{ display: "flex", gap: "var(--space-2)" }}>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => set(active, [...exprs[active]].slice(0, -1).join(""))}>{T.back[lang]}</button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => set(active, "")}>{T.clear[lang]}</button>
        </div>
      </div>

      {results.some((r) => r.foreign) && <p className="caption" style={{ color: "var(--danger)" }}>{T.foreign[lang]}</p>}

      <section className="card" style={{ overflowX: "auto" }}>
        <table className="gem-table">
          <thead><tr><th>{T.expr[lang]}</th>{METHODS.map((m) => <th key={m}>{MNAME[m].name}</th>)}</tr></thead>
          <tbody>{results.map((r, i) => (
            <tr key={i}>
              <td><span lang="he" dir="rtl" className="gem-word">{r.input || "—"}</span>
                <span className="gem-letters" dir="rtl">{r.letters.map((l, j) => <span key={j}><b lang="he">{l.char}</b>{l.values.hechrechi}</span>)}</span></td>
              {METHODS.map((m) => <td key={m} className="tabular" data-same={sameSum(m, r.totals[m]) || undefined}>{r.totals[m] || "—"}</td>)}
            </tr>))}
          </tbody>
        </table>
        <p className="caption" style={{ marginTop: "var(--space-3)" }}><span className="gem-same-key" /> {T.same[lang]}</p>
      </section>

      <section className="cyc-trio">{METHODS.map((m) => (
        <div key={m} className="card"><p className="overline">{MNAME[m].name}</p><p style={{ margin: 0 }}>{MNAME[m].t[lang]}</p></div>))}
      </section>
      <p className="caption">{T.note[lang]}</p>
      <p className="caption">{T.src[lang]}</p>
    </div>
  );
}
