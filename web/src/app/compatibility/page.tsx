"use client";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ClassicalNumber } from "@/components/NumberMeaning";
import type { Lang } from "@/lib/i18n";
import { validDate } from "@/lib/engines/numerology/cycles";
import { compare, profileOf, type NameMethod } from "@/lib/engines/numerology/compat";

/** Numerological compatibility (Phase II module 07). Deterministic, in the browser; nothing is stored. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const REL = {
  love: { name: L("სასიყვარულო", "Romantic", "Романтические"), q: L("რას სწავლობთ ერთმანეთისგან და რას ასწავლით ერთმანეთს?", "What do you learn from each other, and what do you teach?", "Чему вы учитесь друг у друга и чему учите?") },
  friendship: { name: L("მეგობრული", "Friendship", "Дружба"), q: L("რა გაკავშირებთ მაშინაც, როცა ერთმანეთს არ ეთანხმებით?", "What holds you together even when you disagree?", "Что связывает вас, даже когда вы не согласны?") },
  family: { name: L("ოჯახური", "Family", "Семейные"), q: L("რომელ საერთო თემას ატარებთ თაობიდან თაობაში?", "Which shared theme do you carry across generations?", "Какую общую тему вы несёте из поколения в поколение?") },
  work: { name: L("პროფესიული", "Professional", "Профессиональные"), q: L("ვინ იწყებს და ვინ ასრულებს? როგორ ავსებთ ერთმანეთს საქმეში?", "Who begins and who completes? How do you complement each other at work?", "Кто начинает, а кто завершает? Как вы дополняете друг друга в деле?") },
  general: { name: L("ზოგადი", "General", "Общие"), q: L("სად ემთხვევა თქვენი რიტმი და სად — არა?", "Where does your rhythm match, and where not?", "Где ваш ритм совпадает, а где нет?") },
};
const KEY_NAME: Record<string, T3> = {
  birthNumber: L("დაბადების რიცხვი (დღე)", "Birth number (day)", "Число рождения (день)"), lifePath: L("ცხოვრების გზა", "Life path", "Жизненный путь"),
  nameNumber: L("სახელის რიცხვი", "Name number", "Число имени"), personalYear: L("პირადი წელი", "Personal year", "Личный год"),
};
const T = {
  title: L("რიცხვების თავსებადობა", "Numerological compatibility", "Нумерологическая совместимость"),
  lead: L("ორი თარიღი, ორი სახელი, ორი რიცხვითი სამყარო. აქ ნახავ, სად ემთხვევა ისინი, სად ავსებენ ერთმანეთს და სად განსხვავდებიან — ტრადიციის ენით და პროცენტების გარეშე.",
    "Two dates, two names, two worlds of numbers. See where they meet, where they complete each other and where they differ — in the tradition's own terms, with no percentages.",
    "Две даты, два имени, два мира чисел. Посмотри, где они совпадают, где дополняют друг друга и где различаются — языком традиции и без процентов."),
  rel: L("ურთიერთობა", "Relationship", "Отношения"), method: L("სახელის მეთოდი", "Name method", "Метод имени"),
  a: L("პირველი ადამიანი", "First person", "Первый человек"), b: L("მეორე ადამიანი", "Second person", "Второй человек"),
  name: L("სახელი (არასავალდებულო)", "Name (optional)", "Имя (необязательно)"), birth: L("დაბადების თარიღი", "Birth date", "Дата рождения"),
  equal: L("ერთნაირი რიცხვი — საერთო თემა", "The same number — a shared theme", "Одинаковое число — общая тема"),
  parityC: L("კენტი და ლუწი: კლასიკური ურთიერთშემავსებელი წყვილი", "Odd and even: the classical complementary pair", "Нечётное и чётное: классическая взаимодополняющая пара"),
  parityS: L("ორივე ერთი ბუნებისაა (ორივე კენტი ან ორივე ლუწი)", "Both of one nature (both odd or both even)", "Оба одной природы (оба нечётные или оба чётные)"),
  cheiroSame: L("კეირო: ერთი რიცხვის ადამიანები ერთმანეთს კარგად უგებენ", "Cheiro: people of the same number get on well", "Хейро: люди одного числа хорошо ладят"),
  cheiroStated: L("კეირო ამ ორ რიცხვს შორის თანაგრძნობასა და მიზიდულობას აღწერს", "Cheiro describes sympathy and attraction between these two numbers", "Хейро описывает симпатию и притяжение между этими числами"),
  cheiroNone: L("კეირო ამ წყვილზე განსაკუთრებულ კავშირს არ ასახელებს", "Cheiro names no special bond for this pair", "Хейро не называет особой связи для этой пары"),
  question: L("კითხვა ორივესთვის", "A question for both of you", "Вопрос для вас обоих"),
  method_note: L("მეთოდი: დაბადების რიცხვების თანაგრძნობა — კეირო, „Cheiro's Book of Numbers“ (1926), თავები „რიცხვი 1–9“. ცხოვრების გზისა და სახელის რიცხვებისთვის კეირო მსგავს წესს არ იძლევა, ამიტომ მათ მხოლოდ ტოლობითა და კენტ-ლუწობით ვადარებთ. ყველა რიცხვი 1–9-მდე მცირდება.",
    "Method: sympathy of birth numbers — Cheiro, Cheiro's Book of Numbers (1926), chapters 'The Number 1–9'. Cheiro gives no such rule for life path or name numbers, so these are compared only by equality and odd/even. All numbers reduce to 1–9.",
    "Метод: симпатия чисел рождения — Хейро, «Книга чисел» (1926), главы «Число 1–9». Для чисел пути и имени Хейро такого правила не даёт, поэтому они сравниваются только по равенству и чётности. Все числа сводятся к 1–9."),
  note: L("ეს ტრადიციის სიმბოლური ენაა. ის არ ამბობს, შედგება თუ არა ურთიერთობა — ამას თქვენ წყვეტთ.", "This is the symbolic language of a tradition. It does not say whether a relationship will work — that is yours to decide.", "Это символический язык традиции. Он не говорит, сложатся ли отношения, — это решаете вы."),
};
const parse = (s: string) => { const [y, m, d] = s.split("-").map(Number); return y && m && d && validDate(y, m, d) ? { y, m, d } : null; };

export default function CompatibilityPage() {
  const { lang } = useLang();
  const [rel, setRel] = useState<keyof typeof REL>("general");
  const [method, setMethod] = useState<NameMethod>(lang === "ka" ? "georgian" : "pythagorean");
  const [p, setP] = useState({ an: "", ab: "", bn: "", bb: "" });
  const A = parse(p.ab), B = parse(p.bb);
  const year = new Date().getFullYear();
  const res = useMemo(() => {
    if (!A || !B) return null;
    const pa = profileOf({ name: p.an, birth: A }, method, year), pb = profileOf({ name: p.bn, birth: B }, method, year);
    return { pa, pb, pairs: compare(pa, pb) };
  }, [p, method, year]); // eslint-disable-line react-hooks/exhaustive-deps
  const M: Record<NameMethod, T3> = { georgian: L("ქართული ანბანი", "Georgian alphabet", "Грузинский алфавит"), pythagorean: L("პითაგორასეული", "Pythagorean", "Пифагорейская"), chaldean: L("ქალდეური", "Chaldean", "Халдейская") };

  const person = (k: "a" | "b") => (
    <fieldset className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)", margin: 0 }}>
      <legend className="overline" style={{ padding: "0 4px" }}>{T[k][lang]}</legend>
      <label className="field"><span className="label">{T.name[lang]}</span>
        <input className="input" value={p[`${k}n`]} onChange={(e) => setP({ ...p, [`${k}n`]: e.target.value })} /></label>
      <label className="field"><span className="label">{T.birth[lang]}</span>
        <input className="input" type="date" value={p[`${k}b`]} onChange={(e) => setP({ ...p, [`${k}b`]: e.target.value })} /></label>
    </fieldset>
  );

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h1>{T.title[lang]}</h1><p className="lead">{T.lead[lang]}</p>
      </header>
      <div className="cmp-opts">
        <div className="cmp-opt"><span className="label">{T.rel[lang]}</span>
        <div className="seg" role="radiogroup" style={{ justifySelf: "start", flexWrap: "wrap" }}>
          {(Object.keys(REL) as (keyof typeof REL)[]).map((r) => <label key={r}><input type="radio" name="rel" checked={rel === r} onChange={() => setRel(r)} />{REL[r].name[lang]}</label>)}
        </div></div>
        <div className="cmp-opt"><span className="label">{T.method[lang]}</span>
        <div className="seg" role="radiogroup" style={{ justifySelf: "start" }}>
          {(["georgian", "pythagorean", "chaldean"] as NameMethod[]).map((m) => <label key={m}><input type="radio" name="cm" checked={method === m} onChange={() => setMethod(m)} />{M[m][lang]}</label>)}
        </div></div>
      </div>
      <div className="cyc-cal">{person("a")}{person("b")}</div>

      {res && (
        <section className="stack rise" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
          {res.pairs.map((x) => (
            <div key={x.key} className="card cmp-row">
              <p className="overline" style={{ gridColumn: "1 / -1" }}>{KEY_NAME[x.key][lang]}</p>
              <div className="cmp-num"><b>{x.a}</b><span><ClassicalNumber n={x.a} /></span></div>
              <div className="cmp-num"><b>{x.b}</b><span><ClassicalNumber n={x.b} /></span></div>
              <ul className="cmp-notes">
                {x.equal && <li>{T.equal[lang]}</li>}
                {!x.equal && <li>{x.parity === "complementary" ? T.parityC[lang] : T.parityS[lang]}</li>}
                {x.key === "birthNumber" && <li>{x.cheiro === "same" ? T.cheiroSame[lang] : x.cheiro === "stated" ? T.cheiroStated[lang] : T.cheiroNone[lang]}</li>}
              </ul>
            </div>
          ))}
          <div className="card"><p className="overline">{T.question[lang]}</p><p style={{ margin: 0 }}>{REL[rel].q[lang]}</p></div>
          <p className="caption">{T.method_note[lang]}</p>
          <p className="caption">{T.note[lang]}</p>
        </section>
      )}
    </div>
  );
}
