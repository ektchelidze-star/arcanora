"use client";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ClassicalNumber } from "@/components/NumberMeaning";
import { BODY_NAME } from "@/data/names";
import { CHEIRO_COMPOUND } from "@/data/cheiro-compound";
import type { Lang } from "@/lib/i18n";
import { lifePath, reduceToDigit } from "@/lib/engines/numerology/georgian";
import { CHEIRO_PLANET, cheiroEntry, hasGeorgian, nameNumbers, transliterateGeorgian, type WesternMethod } from "@/lib/engines/numerology/western";

/** Pythagorean and Chaldean name numerology (module 05). Deterministic, in the browser; nothing is stored. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const T = {
  name: L("სახელი და გვარი", "First name and surname", "Имя и фамилия"),
  nameHint: L("ლათინური ან კირილიცა. ქართულ სახელს ლათინურად გადავწერთ — შეგიძლია შეასწორო.", "Latin or Cyrillic. A Georgian name is transliterated; you can correct it.", "Латиница или кириллица. Грузинское имя транслитерируется — его можно исправить."),
  translit: L("ლათინური ჩანაწერი (შეასწორე, თუ საჭიროა)", "Latin spelling (correct it if needed)", "Латинское написание (исправь при необходимости)"),
  translitNote: L("სხვადასხვა ჩანაწერი სხვადასხვა შედეგს იძლევა — აირჩიე ის, როგორც სახელს რეალურად წერ.", "Different spellings give different results — use the one you actually write.", "Разные написания дают разные результаты — выбери то, которым реально пишешь имя."),
  birth: L("დაბადების თარიღი (არასავალდებულო)", "Birth date (optional)", "Дата рождения (необязательно)"),
  total: L("სახელის რიცხვი", "Name number", "Число имени"), compound: L("შედგენილი რიცხვი", "Compound number", "Составное число"),
  vowels: L("ხმოვნები — სულის სწრაფვა", "Vowels — soul urge", "Гласные — стремление души"),
  consonants: L("თანხმოვნები — პიროვნება", "Consonants — personality", "Согласные — личность"),
  lifePath: L("ცხოვრების გზა", "Life path", "Жизненный путь"), birthNo: L("დაბადების რიცხვი (დღე)", "Birth number (day)", "Число рождения (день)"),
  planet: L("კეიროს პლანეტა", "Cheiro's planet", "Планета по Хейро"), classical: L("კლასიკური ახსნა", "Classical meaning", "Классическое значение"),
  sameAs: L("კეიროს თქმით, მნიშვნელობა იგივეა, რაც", "Cheiro gives it the same meaning as", "По Хейро, значение то же, что у"),
  beyond: L("კეირო 52-ზე მაღლა შედგენილ რიცხვებს არ განმარტავს; იკითხება მხოლოდ შემცირებული რიცხვი.", "Cheiro does not read compound numbers above 52; only the reduced number is read.", "Хейро не толкует составные числа выше 52; читается только сведённое число."),
  ignored: L("გამოტოვებული სიმბოლოები", "Ignored characters", "Пропущенные символы"),
  pyMethod: L("პითაგორასეული მეთოდი: თანამედროვე თანმიმდევრული ცხრილი (A–I = 1–9 …; რუსულად А=1 … Я=6). Y თანხმოვნად ითვლება. ყველა ჯამი 1–9-მდე მცირდება, ოსტატის რიცხვების გარეშე.",
    "Pythagorean method: the modern sequential table (A–I = 1–9 …; Russian А=1 … Я=6). Y counts as a consonant. Totals reduce to 1–9 without master numbers.",
    "Пифагорейский метод: современная последовательная таблица (A–I = 1–9 …; по-русски А=1 … Я=6). Y считается согласной. Суммы сводятся к 1–9 без мастер-чисел."),
  chMethod: L("ქალდეური მეთოდი: კეიროს ცხრილი („Cheiro's Book of Numbers“, 1926, გვ. 64). არცერთ ასოს 9 არ აქვს. ეს თანამედროვე ცხრილია და არა ძველი ქალდეური დოკუმენტი. კეირო ამბობს, რომ სახელი და გვარი ის უნდა იყოს, რომლითაც ყველაზე ხშირად მოგმართავენ.",
    "Chaldean method: Cheiro's table (Cheiro's Book of Numbers, 1926, p. 64). No letter carries 9. It is a modern table, not a document preserved from ancient Chaldea. Cheiro says to use the name you are most often called by.",
    "Халдейский метод: таблица Хейро («Книга чисел», 1926, с. 64). Ни одной букве не присвоено 9. Это современная таблица, а не документ древней Халдеи. Хейро советует брать имя, которым тебя чаще всего называют."),
};

export function WesternMethods({ method }: { method: WesternMethod }) {
  const { lang } = useLang();
  const [name, setName] = useState("");
  const [latin, setLatin] = useState<string | null>(null);
  const [birth, setBirth] = useState("");
  const isGe = hasGeorgian(name);
  const spelled = isGe ? (latin ?? transliterateGeorgian(name)) : name;
  const res = useMemo(() => (spelled.trim() ? nameNumbers(spelled, method) : null), [spelled, method]);
  const bd = /^\d{4}-\d{2}-\d{2}$/.test(birth) ? birth.split("-").map(Number) : null;
  const lp = useMemo(() => { try { return bd ? lifePath(bd[0], bd[1], bd[2]) : null; } catch { return null; } }, [birth]); // eslint-disable-line react-hooks/exhaustive-deps
  const entry = res && method === "chaldean" ? cheiroEntry(res.total) : null;

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
      <div className="card" style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))" }}>
        <label className="field"><span className="label">{T.name[lang]}</span>
          <input className="input" value={name} onChange={(e) => { setName(e.target.value); setLatin(null); }} autoComplete="name" />
          <span className="hint">{T.nameHint[lang]}</span></label>
        {isGe && <label className="field"><span className="label">{T.translit[lang]}</span>
          <input className="input" value={spelled} onChange={(e) => setLatin(e.target.value)} />
          <span className="hint">{T.translitNote[lang]}</span></label>}
        <label className="field"><span className="label">{T.birth[lang]}</span>
          <input className="input" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} /></label>
      </div>

      {res && res.words.length > 0 && (
        <section className="stack rise" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
          <div className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
            {res.words.map((w, i) => (
              <div key={i} className="wn-word">
                {w.letters.map((l, j) => <span key={j} className="wn-letter" data-vowel={l.vowel || undefined}><b>{l.char}</b><i>{l.value}</i></span>)}
                <span className="wn-sum tabular">= {w.total}{w.total > 9 ? ` → ${w.reduced}` : ""}</span>
              </div>
            ))}
            {res.ignored.length > 0 && <p className="caption" style={{ color: "var(--danger)", margin: 0 }}>{T.ignored[lang]}: {res.ignored.join(" ")}</p>}
          </div>

          <div className="cyc-trio">
            <section className="card cyc-card">
              <p className="overline">{method === "chaldean" ? T.compound[lang] : T.total[lang]}</p>
              <div className="cyc-num">{res.total}{res.total > 9 && <span style={{ fontSize: "1.6rem", color: "var(--text-muted)" }}> → {res.reduced}</span>}</div>
              {method === "chaldean" && entry && CHEIRO_COMPOUND[entry] && <>
                <h2 className="cyc-stage">{CHEIRO_COMPOUND[entry].symbol[lang]}</h2>
                {entry !== res.total && <p className="caption" style={{ margin: 0 }}>{T.sameAs[lang]} {entry}.</p>}
                <p style={{ margin: 0 }}>{CHEIRO_COMPOUND[entry].text[lang]}</p>
              </>}
              {method === "chaldean" && res.total > 52 && <p className="caption" style={{ margin: 0 }}>{T.beyond[lang]}</p>}
              <p style={{ margin: 0 }}><strong>{res.reduced}</strong> · {T.classical[lang]}: <ClassicalNumber n={res.reduced} /></p>
              {method === "chaldean" && <p className="caption" style={{ margin: 0 }}>{T.planet[lang]}: {BODY_NAME[CHEIRO_PLANET[res.reduced]][lang]}</p>}
            </section>
            {method === "pythagorean" && <>
              <section className="card cyc-card"><p className="overline">{T.vowels[lang]}</p><div className="cyc-num">{res.vowels.reduced}</div>
                <p className="caption tabular" style={{ margin: 0 }}>{res.vowels.total} → {res.vowels.reduced}</p>{res.vowels.reduced > 0 && <p style={{ margin: 0 }}><ClassicalNumber n={res.vowels.reduced} /></p>}</section>
              <section className="card cyc-card"><p className="overline">{T.consonants[lang]}</p><div className="cyc-num">{res.consonants.reduced}</div>
                <p className="caption tabular" style={{ margin: 0 }}>{res.consonants.total} → {res.consonants.reduced}</p>{res.consonants.reduced > 0 && <p style={{ margin: 0 }}><ClassicalNumber n={res.consonants.reduced} /></p>}</section>
            </>}
            {lp && <section className="card cyc-card"><p className="overline">{T.lifePath[lang]}</p><div className="cyc-num">{lp.lifePath}</div>
              <p className="caption tabular" style={{ margin: 0 }}>{lp.reductionPath.join(" → ")}</p><p style={{ margin: 0 }}><ClassicalNumber n={lp.lifePath} /></p></section>}
            {bd && method === "chaldean" && <section className="card cyc-card"><p className="overline">{T.birthNo[lang]}</p><div className="cyc-num">{reduceToDigit(bd[2])}</div>
              <p className="caption" style={{ margin: 0 }}>{T.planet[lang]}: {BODY_NAME[CHEIRO_PLANET[reduceToDigit(bd[2])]][lang]}</p></section>}
          </div>
          <p className="caption">{method === "chaldean" ? T.chMethod[lang] : T.pyMethod[lang]}</p>
        </section>
      )}
    </div>
  );
}
