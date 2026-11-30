"use client";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ClassicalNumber } from "@/components/NumberMeaning";
import type { Lang } from "@/lib/i18n";
import { monthCalendar, personalCycles, validDate, yearCalendar, type CycleStep } from "@/lib/engines/numerology/cycles";

/** Personal year, month and day (Phase II module 06). Deterministic, runs in the browser; nothing is stored. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

// Stage names of the nine-year cycle: a modern numerological convention (20th c.), not an ancient rule.
const STAGE: Record<number, { name: T3; q: T3 }> = {
  1: { name: L("დასაწყისი", "Beginning", "Начало"), q: L("რა იწყება შენში ახლა?", "What is beginning in you now?", "Что сейчас начинается в тебе?") },
  2: { name: L("თანამშრომლობა", "Cooperation", "Сотрудничество"), q: L("ვისთან ერთად იზრდება შენი საქმე?", "With whom does your work grow?", "С кем растёт твоё дело?") },
  3: { name: L("გამოხატვა", "Expression", "Выражение"), q: L("რისი თქმა გინდა ხმამაღლა?", "What do you want to say out loud?", "Что ты хочешь сказать вслух?") },
  4: { name: L("საფუძველი", "Foundation", "Основание"), q: L("რას აშენებ, რაც დიდხანს გაძლებს?", "What are you building that will last?", "Что ты строишь надолго?") },
  5: { name: L("ცვლილება", "Change", "Перемена"), q: L("რისგან გინდა გათავისუფლება?", "What do you want to be free of?", "От чего ты хочешь освободиться?") },
  6: { name: L("პასუხისმგებლობა", "Responsibility", "Ответственность"), q: L("ვისზე და რაზე ზრუნავ?", "Whom and what do you care for?", "О ком и о чём ты заботишься?") },
  7: { name: L("ჩაღრმავება", "Inward study", "Углубление"), q: L("რა კითხვას უნდა მოუსმინო მარტომ?", "Which question needs you alone?", "Какой вопрос требует тишины?") },
  8: { name: L("ძალა", "Power", "Сила"), q: L("როგორ იყენებ შენს ძალასა და რესურსს?", "How do you use your strength and means?", "Как ты используешь силу и ресурсы?") },
  9: { name: L("დასრულება", "Completion", "Завершение"), q: L("რა უნდა დაასრულო, რომ ახალს ადგილი მისცე?", "What must you finish to make room for the new?", "Что нужно завершить, чтобы освободить место новому?") },
};
const T = {
  title: L("პირადი წელი, თვე და დღე", "Personal year, month and day", "Личный год, месяц и день"),
  lead: L("ნუმეროლოგიაში დრო წრეებად მოძრაობს: ცხრა წელი, ცხრა ეტაპი. შენი დაბადების დღე და თვე ამ წრეში შენს ადგილს აჩვენებს.",
    "In numerology time moves in circles: nine years, nine stages. Your birth day and month show your place on that circle.",
    "В нумерологии время движется кругами: девять лет, девять этапов. День и месяц рождения показывают твоё место в этом круге."),
  birth: L("დაბადების თარიღი", "Birth date", "Дата рождения"), date: L("რომელი დღე გაინტერესებს", "Which date", "Какая дата"),
  year: L("პირადი წელი", "Personal year", "Личный год"), month: L("პირადი თვე", "Personal month", "Личный месяц"), day: L("პირადი დღე", "Personal day", "Личный день"),
  calc: L("გამოთვლა", "Calculation", "Расчёт"), classical: L("კლასიკური ახსნა", "Classical meaning", "Классическое значение"),
  question: L("კითხვა საფიქრელად", "A question to reflect on", "Вопрос для размышления"),
  cycle: L("ცხრაწლიანი წრე", "The nine-year circle", "Девятилетний круг"), months: L("თვეები", "Months", "Месяцы"), days: L("დღეები", "Days", "Дни"),
  universal: L("საერთო რიცხვები (ყველასთვის ერთი)", "Universal numbers (the same for everyone)", "Универсальные числа (общие для всех)"),
  method: L("მეთოდი: თანამედროვე პითაგორასეული, კალენდარული წლით. წელი 1 იანვარს იცვლება. ყველა ჯამი 1–9-მდე მცირდება, ოსტატის რიცხვების (11, 22) გარეშე — ისევე, როგორც ცხოვრების გზის რიცხვში. ეტაპების სახელები მე-20 საუკუნის კონვენციაა და არა ძველი წესი.",
    "Method: modern Pythagorean, calendar year. The year changes on 1 January. Every total is reduced to 1–9 without master numbers (11, 22), as in the life path. Stage names are a 20th-century convention, not an ancient rule.",
    "Метод: современный пифагорейский, по календарному году. Год меняется 1 января. Все суммы сводятся к 1–9 без мастер-чисел (11, 22), как и число жизненного пути. Названия этапов — условность XX века, а не древнее правило."),
  note: L("ეს რიცხვები ფიქრის თემებს გთავაზობს და არა მოვლენების პროგნოზს. მნიშვნელოვანი ფინანსური, სამართლებრივი ან სამედიცინო გადაწყვეტილება მათზე ნუ დააფუძნე.",
    "These numbers offer themes to reflect on, not forecasts of events. Do not base important financial, legal or medical decisions on them.",
    "Эти числа предлагают темы для размышления, а не прогноз событий. Не основывай на них важные финансовые, юридические или медицинские решения."),
  invalid: L("შეიყვანე სწორი თარიღები.", "Enter valid dates.", "Введи корректные даты."),
};
const MONTHS: T3[] = [L("იან", "Jan", "Янв"), L("თებ", "Feb", "Фев"), L("მარ", "Mar", "Мар"), L("აპრ", "Apr", "Апр"), L("მაი", "May", "Май"), L("ივნ", "Jun", "Июн"),
  L("ივლ", "Jul", "Июл"), L("აგვ", "Aug", "Авг"), L("სექ", "Sep", "Сен"), L("ოქტ", "Oct", "Окт"), L("ნოე", "Nov", "Ноя"), L("დეკ", "Dec", "Дек")];

const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const parse = (s: string) => { const [y, m, d] = s.split("-").map(Number); return y && m && d && validDate(y, m, d) ? { y, m, d } : null; };

export default function PersonalCyclesPage() {
  const { lang } = useLang();
  const [birth, setBirth] = useState("");
  const [date, setDate] = useState(todayIso);
  const b = parse(birth), t = parse(date);
  const res = useMemo(() => (b && t ? personalCycles(b.m, b.d, t.y, t.m, t.d) : null), [b?.m, b?.d, t?.y, t?.m, t?.d]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="stack cyc" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h1>{T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
      </header>

      <div className="card cyc-form">
        <label className="field"><span className="label">{T.birth[lang]}</span>
          <input className="input" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} /></label>
        <label className="field"><span className="label">{T.date[lang]}</span>
          <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
      </div>
      {birth && !res && <p className="caption">{T.invalid[lang]}</p>}

      {res && b && t && (
        <>
          <div className="cyc-trio">
            {([[T.year, res.personalYear], [T.month, res.personalMonth], [T.day, res.personalDay]] as [T3, CycleStep][]).map(([label, s]) => (
              <section key={s.label} className="card cyc-card">
                <p className="overline">{label[lang]}</p>
                <div className="cyc-num">{s.value}</div>
                <h2 className="cyc-stage">{STAGE[s.value].name[lang]}</h2>
                <p className="caption tabular">{T.calc[lang]}: {s.parts.join(" + ")} = {s.path.join(" → ")}</p>
                <p style={{ margin: 0 }}><strong>{T.classical[lang]}:</strong> <ClassicalNumber n={s.value} /></p>
                <p style={{ margin: 0 }}><strong>{T.question[lang]}:</strong> {STAGE[s.value].q[lang]}</p>
              </section>
            ))}
          </div>

          <section className="card stack">
            <h2 style={{ fontSize: "var(--fs-h4, 1.2rem)" }}>{T.cycle[lang]}</h2>
            <ol className="cyc-strip">{res.nineYear.map((x) => (
              <li key={x.year} data-on={x.year === t.y || undefined}><b>{x.value}</b><span>{x.year}</span><i>{STAGE[x.value].name[lang]}</i></li>))}</ol>
          </section>

          <div className="cyc-cal">
            <section className="card stack">
              <h2 style={{ fontSize: "var(--fs-h4, 1.2rem)" }}>{T.months[lang]} · {t.y}</h2>
              <ol className="cyc-grid cyc-grid--m">{yearCalendar(b.m, b.d, t.y).map((x) => (
                <li key={x.month} data-on={x.month === t.m || undefined}><span>{MONTHS[x.month - 1][lang]}</span><b>{x.value}</b></li>))}</ol>
            </section>
            <section className="card stack">
              <h2 style={{ fontSize: "var(--fs-h4, 1.2rem)" }}>{T.days[lang]} · {MONTHS[t.m - 1][lang]} {t.y}</h2>
              <ol className="cyc-grid cyc-grid--d">{monthCalendar(b.m, b.d, t.y, t.m).map((x) => (
                <li key={x.day} data-on={x.day === t.d || undefined}><span>{x.day}</span><b>{x.value}</b></li>))}</ol>
            </section>
          </div>

          <p className="caption tabular">{T.universal[lang]}: {res.universal.year} · {res.universal.month} · {res.universal.day}</p>
          <p className="caption">{T.method[lang]}</p>
          <p className="caption">{T.note[lang]}</p>
        </>
      )}
    </div>
  );
}
