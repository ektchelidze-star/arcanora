"use client";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ReadingPanel } from "@/components/ReadingPanel";
import { postJson } from "@/lib/client";
import type { Lang } from "@/lib/i18n";
import { ALPHABETS, ELDER, toElderFuthark, type AlphabetId } from "@/lib/engines/runes/alphabets";
import { SPREADS, type SpreadId } from "@/lib/engines/runes/spreads";
import { BLANK_RUNE, RUNE_MEANINGS } from "@/data/runes";
import { RuneGlyph } from "@/components/runes/RuneGlyph";
import { MiniBoard, StepCards } from "@/components/diagrams/tarot/StepGuide";
import { PhotoRecognize } from "@/components/PhotoRecognize";

type Casting = { spread: SpreadId; mode: "physical"; reversals: boolean; blank: boolean; method: string; runes: { position: string; runeId: string; reversed: boolean }[] };
type Tab = "cast" | "alphabets" | "translit";

const L = (ka: string, en: string, ru: string): Record<Lang, string> => ({ ka, en, ru });
const T = {
  title: L("რუნები", "Runes", "Руны"),
  lead: L("უფროსი ფუტარკის 24 რუნა: ისტორიული სახელები, რუნების ლექსები და ორი განმარტების სკოლა — ერთმანეთში არ ირევა.",
    "The 24 runes of the Elder Futhark: historical names, rune poems and two schools of interpretation, kept apart.",
    "24 руны Старшего Футарка: исторические имена, рунические поэмы и две школы толкования — без смешения."),
  cast: L("რუნების გაშლა", "Casting", "Расклад"), alphabets: L("ანბანები", "Alphabets", "Алфавиты"), translit: L("ტრანსლიტერაცია", "Transliteration", "Транслитерация"),
  spread: L("გაშლა", "Spread", "Расклад"), single: L("ოდინის რუნა (1)", "Odin's Rune (1)", "Руна Одина (1)"), three: L("სამი რუნა", "Three runes", "Три руны"), five: L("ხუთი რუნა", "Five runes", "Пять рун"),
  mode: L("როგორ", "How", "Как"), digital: L("საიტი ამოიღებს", "The site draws", "Тянет сайт"), physical: L("ჩემი რუნებიდან", "From my own set", "Из моего набора"),
  reversals: L("შებრუნებული რუნები (ბლუმის კონვენცია)", "Reversed runes (Blum's convention)", "Перевёрнутые руны (условность Блюма)"),
  blank: L("ცარიელი რუნა (არაისტორიული)", "Blank rune (non-historical)", "Пустая руна (неисторическая)"),
  draw: L("რუნების ამოღება", "Draw the runes", "Вытянуть руны"), show: L("გაშლის ჩვენება", "Show the casting", "Показать расклад"),
  pick: L("აირჩიეთ რუნა", "Choose a rune", "Выберите руну"), rev: L("შებრუნებული", "reversed", "перевёрнута"),
  how: L("თქვენ ამოიღებთ რუნებს საკუთარი ნაკრებიდან — საიტი არ ამოიღებს. ჩვენ გაჩვენებთ, როგორ დაალაგოთ და რას ნიშნავს თითოეული.",
    "You draw the runes from your own set; the site never draws. We show you how to lay them out and what each one means.",
    "Вы тянете руны из своего набора — сайт не тянет. Мы покажем, как их разложить и что означает каждая."),
  steps: L("1. ჩაიფიქრეთ ერთი მკაფიო კითხვა. 2. რუნები ტომსიკში აურიეთ. 3. სათითაოდ, დაუხედავად ამოიღეთ საჭირო რაოდენობა და დადეთ ქვემოთ მითითებული წესით. 4. შეიყვანეთ, რომელი რუნა რომელ ადგილას ამოვიდა.",
    "1. Hold one clear question in mind. 2. Mix the runes in their bag. 3. Without looking, draw them one at a time and lay them out as shown below. 4. Enter which rune came up in each place.",
    "1. Держите в уме один ясный вопрос. 2. Перемешайте руны в мешочке. 3. Не глядя, вытягивайте по одной и раскладывайте, как указано ниже. 4. Укажите, какая руна выпала на каждом месте."),
  layout: L("განლაგება", "Layout", "Раскладка"),
  layThree: L("დაალაგეთ მარჯვნიდან მარცხნივ: პირველი რუნა მარჯვნივ (ბლუმი).", "Lay them right to left: the first rune on the right (Blum).", "Кладите справа налево: первая руна справа (Блюм)."),
  layFive: L("დაალაგეთ ერთმანეთის ქვემოთ, ზემოდან ქვემოთ (ბლუმი).", "Lay them one below the other, top to bottom (Blum).", "Кладите одну под другой, сверху вниз (Блюм)."),
  norns: L("ნორნები (თორსონი)", "The Norns (Thorsson)", "Норны (Торссон)"),
  layNorns: L("სამი რუნა რიგით 1-2-3: ურდი, ვერდანდი, სკულდი (თორსონი, გვ. 104–105).", "Three runes laid 1-2-3: Urdhr, Verdhandi, Skuld (Thorsson, pp. 104–105).", "Три руны по порядку 1-2-3: Урд, Верданди, Скульд (Торссон, с. 104–105)."),
  laySingle: L("ერთი რუნა — მთელი სიტუაციის მიმოხილვა (ბლუმი).", "One rune, an overview of the whole situation (Blum).", "Одна руна — обзор всей ситуации (Блюм)."),
  thorsson: L("თორსონი (ეზოთერული, რუნ-გილდია)", "Thorsson (esoteric, Rune-Gild)", "Торссон (эзотерический, Рунная гильдия)"),
  blum: L("ბლუმი (თანამედროვე მკითხაობა)", "Blum (modern divination)", "Блюм (современное гадание)"),
  revNote: L("შებრუნებული — ბლუმის მიხედვით არა საფრთხე, არამედ ყურადღების მოთხოვნა.", "Reversed: in Blum's reading not a danger, but a call for attention.", "Перевёрнута: у Блюма не угроза, а призыв к вниманию."),
  method: L("მეთოდი", "Method", "Метод"),
  aett: L("ეტი", "ætt", "ætt"), sym: L("სიმეტრიული — შებრუნება არ აქვს", "symmetric — no reversal", "симметрична — без переворота"),
  elder: L("უფროსი ფუტარკი (24)", "Elder Futhark (24)", "Старший Футарк (24)"), younger: L("უმცროსი ფუტარკი (16)", "Younger Futhark (16)", "Младший Футарк (16)"),
  futhorc: L("ანგლოსაქსური ფუტორკი (29)", "Anglo-Saxon Futhorc (29)", "Англосаксонский футорк (29)"),
  onlyElder: L("მკითხაობა ჩართულია მხოლოდ უფროს ფუტარკზე — სხვა რიგებისთვის დოკუმენტირებული მეთოდი ბიბლიოთეკაში ჯერ არ გვაქვს.",
    "Divination is enabled for the Elder Futhark only: the library has no documented method for the other rows yet.",
    "Гадание включено только для Старшего Футарка: для других рядов в библиотеке пока нет документированного метода."),
  translitIn: L("ტექსტი ლათინური ასოებით", "Text in Latin letters", "Текст латиницей"),
  translitNote: L("ეს ტრანსლიტერაციაა და არა თარგმანი: თანამედროვე სიტყვა რუნული ასოებით. ის არ არის ძველნორვეგიული ან პროტოგერმანული ტექსტი.",
    "This is transliteration, not translation: a modern word written in runic letters. It is not Old Norse or Proto-Germanic.",
    "Это транслитерация, а не перевод: современное слово рунными буквами. Это не древнескандинавский и не прагерманский текст."),
  sources: L("წყაროები: ე. თორსონი, „ფუტარკი“ (1984); რ. ბლუმი, „რუნების ახალი წიგნი“. გვერდები მითითებულია.", "Sources: E. Thorsson, Futhark (1984); R. Blum, The New Book of Runes. Pages cited.", "Источники: Э. Торссон, «Футарк» (1984); Р. Блюм, «Новая книга рун». Страницы указаны."),
};

function RuneStone({ char, reversed, big }: { char: string; reversed?: boolean; big?: boolean }) {
  return <span className="rune-stone" data-big={big || undefined} aria-hidden style={{ transform: reversed ? "rotate(180deg)" : undefined }}><RuneGlyph char={char} /></span>;
}

export default function RunesPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>("cast");
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">ᚠᚢᚦᚨᚱᚲ · Futhark</p>
        <h1>{T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
      </header>
      <div role="tablist" className="geo-tabs" style={{ alignSelf: "start" }}>
        {(["cast", "alphabets", "translit"] as const).map((x) => (
          <button key={x} type="button" role="tab" aria-selected={tab === x} onClick={() => setTab(x)}>{T[x][lang]}</button>
        ))}
      </div>
      {tab === "cast" && <CastPanel lang={lang} />}
      {tab === "alphabets" && <AlphabetPanel lang={lang} />}
      {tab === "translit" && <TranslitPanel lang={lang} />}
      <p className="caption">{T.sources[lang]}</p>
    </div>
  );
}

function CastPanel({ lang }: { lang: Lang }) {
  const [spread, setSpread] = useState<SpreadId>("three");
  const [reversals, setReversals] = useState(false);
  const [blank, setBlank] = useState(false);
  const [entered, setEntered] = useState<{ runeId: string; reversed: boolean }[]>([]);
  const [res, setRes] = useState<Casting | null>(null);
  const [error, setError] = useState<unknown>(null); const [busy, setBusy] = useState(false);
  const positions = SPREADS[spread].positions;
  const rows = positions.map((_, i) => entered[i] ?? { runeId: "", reversed: false });
  const physicalValid = rows.every((r) => r.runeId) && new Set(rows.map((r) => r.runeId)).size === rows.length;
  const choices = [...ELDER.map((r) => ({ id: r.id, label: `${r.char}  ${r.name}` })), ...(blank ? [{ id: "blank", label: "◯  Blank" }] : [])];

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(null);
    try {
      const r = await postJson<{ casting: Casting }>("/api/runes/cast", { spread, reversals, blank, entered: rows });
      setRes(r.casting);
    } catch (err) { setError(err); setRes(null); } finally { setBusy(false); }
  }
  const seg = <V extends string>(name: string, cur: V, set: (v: V) => void, opts: [V, string][]) => (
    <div className="seg" role="radiogroup">{opts.map(([v, l]) => <label key={v}><input type="radio" name={name} checked={cur === v} onChange={() => { set(v); setRes(null); }} />{l}</label>)}</div>
  );

  return (
    <>
      <form className="card stack" onSubmit={submit} noValidate>
        <p style={{ margin: 0 }}>{T.how[lang]}</p>
        <p className="caption" style={{ margin: 0 }}>{T.steps[lang]}</p>
        <div className="field"><span className="label">{T.spread[lang]}</span>{seg("spread", spread, setSpread, [["single", T.single[lang]], ["three", T.three[lang]], ["five", T.five[lang]], ["norns", T.norns[lang]]])}</div>
        <p className="caption" style={{ margin: 0, color: "var(--accent)" }}>{T.layout[lang]}: {spread === "three" ? T.layThree[lang] : spread === "five" ? T.layFive[lang] : spread === "norns" ? T.layNorns[lang] : T.laySingle[lang]}</p>
        {(() => {
          // Illustrated steps (owner 2026-12-01). Placement follows the source: Blum's three runes right to left, five one
          // below the other; Thorsson's Norns 1-2-3; a single rune in the centre.
          const n = positions.length;
          const slots = spread === "three" ? [75, 50, 25].map((x) => ({ x, y: 50 })) : spread === "norns" ? [25, 50, 75].map((x) => ({ x, y: 50 }))
            : spread === "five" ? Array.from({ length: 5 }, (_, i) => ({ x: 50, y: 10 + i * 20 })) : [{ x: 50, y: 50 }];
          const aspect = spread === "five" ? 1.1 : 0.45;
          const S = {
            q: { ka: "კითხვა", en: "The question", ru: "Вопрос" }, qT: { ka: "ჩაიფიქრე ერთი მკაფიო კითხვა, რომელიც აწმყოს ეხება.", en: "Hold one clear question about the present.", ru: "Задай один ясный вопрос о настоящем." },
            mix: { ka: "აურიე რუნები", en: "Mix the runes", ru: "Перемешай руны" }, mixT: { ka: "რუნები ქისაში ან ქსოვილზე აურიე, თვალდახუჭული.", en: "Mix the runes in their bag or on a cloth, eyes closed.", ru: "Перемешай руны в мешочке или на ткани, с закрытыми глазами." },
            draw: { ka: "ამოიღე რუნა", en: "Draw rune", ru: "Вытяни руну" }, read: { ka: "შეიყვანე და წაიკითხე", en: "Enter and read", ru: "Введи и читай" },
            readT: { ka: "ქვემოთ მიუთითე, რომელი რუნა ამოვიდა თითოეულ ადგილზე და შებრუნებულია თუ არა.", en: "Below, enter which rune came up in each place and whether it is reversed.", ru: "Ниже укажи, какая руна легла на каждое место и перевёрнута ли она." },
          } as const;
          const steps = [
            { title: S.q[lang], text: S.qT[lang] },
            { title: S.mix[lang], text: S.mixT[lang], figure: <MiniBoard slots={[{ x: 50, y: 50 }]} aspect={0.45} cells={["down"]} /> },
            ...positions.map((p, k) => ({ title: `${S.draw[lang]} ${k + 1}`, text: p[lang],
              figure: <MiniBoard slots={slots} aspect={aspect} cells={slots.map((_, i) => (i <= k ? { b: i, label: String(i + 1) } : null))} /> })),
            { title: S.read[lang], text: S.readT[lang] },
          ];
          return n ? <StepCards steps={steps} /> : null;
        })()}
        <PhotoRecognize fields={{ kind: "runes", spread }} onResult={(cards) =>
          setEntered(positions.map((_, i) => { const c = cards.find((x) => x.position === i + 1); return { runeId: c?.cardId ?? "", reversed: Boolean(c?.reversed) }; }))} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
          <label className="check"><input type="checkbox" checked={reversals} onChange={(e) => setReversals(e.target.checked)} /> {T.reversals[lang]}</label>
          <label className="check"><input type="checkbox" checked={blank} onChange={(e) => setBlank(e.target.checked)} /> {T.blank[lang]}</label>
        </div>
        {blank && <p className="caption" style={{ margin: 0 }}>{BLANK_RUNE.note[lang]}</p>}
        {(
          <div className="geo-mothers" style={{ direction: "ltr" }}>
            {positions.map((p, i) => (
              <div key={p.key} className="field">
                <label className="label" htmlFor={`rp${i}`}>{i + 1}. {p[lang]}</label>
                <select id={`rp${i}`} className="input" value={rows[i].runeId} onChange={(e) => setEntered(rows.map((r, k) => (k === i ? { ...r, runeId: e.target.value } : r)))}>
                  <option value="">{T.pick[lang]}</option>
                  {choices.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
                {reversals && <label className="check"><input type="checkbox" checked={rows[i].reversed} onChange={(e) => setEntered(rows.map((r, k) => (k === i ? { ...r, reversed: e.target.checked } : r)))} /> {T.rev[lang]}</label>}
              </div>
            ))}
          </div>
        )}
        <div className="form-actions">
          <button className="btn btn--primary btn--lg" type="submit" disabled={busy || !physicalValid}>{T.show[lang]}</button>
        </div>
      </form>
      {error != null && <ReadingPanel error={error} />}
      {res && <CastResult res={res} lang={lang} />}
    </>
  );
}

function CastResult({ res, lang }: { res: Casting; lang: Lang }) {
  const spread = SPREADS[res.spread];
  // Blum's three-rune spread is laid out right to left: the first rune drawn sits on the right.
  const ordered = res.spread === "three" ? [...res.runes].reverse() : res.runes;
  return (
    <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <div className={`rune-table rune-table--${res.spread}`}>
        {ordered.map((r, i) => {
          const pos = spread.positions.find((p) => p.key === r.position)!;
          const rune = ELDER.find((e) => e.id === r.runeId);
          const m = rune ? RUNE_MEANINGS[rune.id] : null;
          return (
            <article key={r.position} className="rune-card" style={{ animationDelay: `${i * 220}ms` }}>
              <div className="overline">{spread.positions.indexOf(pos) + 1}. {pos[lang]}</div>
              <RuneStone char={rune?.char ?? "◯"} reversed={r.reversed} big />
              <h3 style={{ margin: 0 }}>{rune ? rune.name : BLANK_RUNE.title[lang]}{r.reversed ? ` · ${T.rev[lang]}` : ""}</h3>
              {rune && m && (<>
                <p className="caption" style={{ margin: 0 }}>{m.nameMeaning[lang]} · /{rune.sound}/ · {T.aett[lang]} {rune.aett}</p>
                <div className="rune-school"><span className="rune-school__label">{T.thorsson[lang]}, p. {m.thorsson.page}</span>{m.thorsson.keys[lang]}</div>
                <div className="rune-school"><span className="rune-school__label">{T.blum[lang]} — {m.blum.title}, p. {m.blum.page}</span>{m.blum.keynote[lang]}</div>
                {r.reversed && <p className="caption" style={{ margin: 0 }}>{T.revNote[lang]}</p>}
              </>)}
              {!rune && <p className="caption">{BLANK_RUNE.note[lang]}</p>}
            </article>
          );
        })}
      </div>
      <p className="caption">{T.method[lang]}: {res.method}</p>
    </section>
  );
}

function AlphabetPanel({ lang }: { lang: Lang }) {
  const [a, setA] = useState<AlphabetId>("elder");
  return (
    <section className="stack">
      <div className="seg" role="radiogroup">
        {(["elder", "younger", "futhorc"] as const).map((x) => <label key={x}><input type="radio" name="alpha" checked={a === x} onChange={() => setA(x)} />{T[x][lang]}</label>)}
      </div>
      {a !== "elder" && <p className="caption">{T.onlyElder[lang]}</p>}
      <div className="rune-grid">
        {ALPHABETS[a].map((r) => (
          <div key={r.index} className="rune-cell" title={r.symmetric ? T.sym[lang] : undefined}>
            <RuneStone char={r.char} />
            <strong>{r.name}</strong>
            <span className="caption">/{r.sound}/{r.aett ? ` · ${T.aett[lang]} ${r.aett}` : ""}</span>
            {a === "elder" && <span className="caption">{RUNE_MEANINGS[r.id].nameMeaning[lang]}</span>}
            {r.symmetric && <span className="caption" style={{ color: "var(--accent)" }}>⟲ {T.sym[lang]}</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

function TranslitPanel({ lang }: { lang: Lang }) {
  const [text, setText] = useState("ARCANORA");
  return (
    <section className="card stack">
      <div className="field">
        <label className="label" htmlFor="tl">{T.translitIn[lang]}</label>
        <input id="tl" className="input" value={text} maxLength={80} onChange={(e) => setText(e.target.value.replace(/[^A-Za-z\s]/g, ""))} />
      </div>
      <div className="rune-translit" aria-live="polite">{toElderFuthark(text)}</div>
      <p className="caption" style={{ margin: 0 }}>{T.translitNote[lang]}</p>
    </section>
  );
}
