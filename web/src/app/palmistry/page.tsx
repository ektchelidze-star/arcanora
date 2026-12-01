"use client";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { HAND_TYPES, LINES, MOUNTS } from "@/data/palmistry";
import { PalmPhoto } from "./PalmPhoto";

/** Palmistry atlas (Phase II): hand types, mounts and lines on an interactive hand — character only. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const T = {
  title: L("ქირომანტია — ხელის ატლასი", "Palmistry — an atlas of the hand", "Хиромантия — атлас руки"),
  lead: L("ხელის წაკითხვის კლასიკური სისტემა ქეიროს „ხელის ენის“ (1894) და დ'არპანტინის „ხელის მეცნიერების“ მიხედვით: შვიდი ტიპი, რვა ბორცვი და მთავარი ხაზები. დააჭირე ბორცვს ან ხაზს ნახატზე. ხელს ვკითხულობთ მხოლოდ ხასიათისთვის — ავადმყოფობას, სიკვდილს ან „ბედისწერას“ ხელიდან არ ვწინასწარმეტყველებთ.",
    "The classical system of hand reading after Cheiro's Language of the Hand (1894) and d'Arpentigny's Science of the Hand: seven types, eight mounts and the principal lines. Tap a mount or a line on the drawing. We read the hand for character only — we do not predict illness, death or “destiny” from it.",
    "Классическая система чтения руки по «Языку руки» Кейро (1894) и «Науке о руке» д'Арпантиньи: семь типов, восемь холмов и главные линии. Нажми на холм или линию на рисунке. Мы читаем руку только для характера — болезни, смерть или «судьбу» по руке не предсказываем."),
  types: L("ხელის შვიდი ტიპი", "The seven types of hand", "Семь типов руки"),
  typesHelp: L("ჯერ ხელის ფორმა: ხელისგულისა და თითების პროპორცია და თითის წვერების ფორმა. ქეიროს წესით, ხაზები ყოველთვის ტიპთან ერთად იკითხება.", "First the shape of the hand: the proportion of palm and fingers and the shape of the fingertips. By Cheiro's rule, lines are always read together with the type.", "Сначала форма руки: пропорция ладони и пальцев и форма кончиков пальцев. По правилу Кейро линии всегда читаются вместе с типом."),
  shape: L("ფორმა", "Shape", "Форма"), nature: L("ბუნება", "Nature", "Натура"),
  map: L("ბორცვები და ხაზები", "Mounts and lines", "Холмы и линии"),
  mounts: L("ბორცვები", "Mounts", "Холмы"), lines: L("ხაზები", "Lines", "Линии"), where: L("სად", "Where", "Где"), course: L("მიმართულება", "Course", "Ход"),
  leaning: L("ქეიროს წესი: როცა ბორცვები ერთმანეთისკენ „იხრება“, მათი თვისებები ერწყმის — მაგ., სატურნი იუპიტერისკენ იუპიტერს თავის სიფრთხილესა და სერიოზულობას აძლევს.", "Cheiro's rule: when mounts “lean” towards one another, their qualities blend — e.g. Saturn leaning to Jupiter lends it prudence and seriousness.", "Правило Кейро: когда холмы «наклоняются» друг к другу, их качества смешиваются — напр., Сатурн, склонённый к Юпитеру, придаёт ему осторожность и серьёзность."),
  src: L("წყარო: Cheiro, Cheiro's Language of the Hand (1894; საჯარო დომენი) — ჩვენი გადმოცემით; შვიდი ტიპის სისტემა — C. S. d'Arpentigny, La science de la main (ინგლ. Heron-Allen, 1886). ქეიროს მტკიცებები სიკვდილზე, ავადმყოფობაზე, სიგიჟესა და დანაშაულზე განზრახ არ გამოიყენება.", "Source: Cheiro, Cheiro's Language of the Hand (1894; public domain) — in our words; the seven-type system — C. S. d'Arpentigny, La science de la main (tr. Heron-Allen, 1886). Cheiro's claims about death, illness, insanity and crime are deliberately not used.", "Источник: Cheiro, Cheiro's Language of the Hand (1894; общественное достояние) — нашими словами; система семи типов — C. S. d'Arpentigny, La science de la main (пер. Heron-Allen, 1886). Утверждения Кейро о смерти, болезнях, безумии и преступлениях сознательно не используются."),
};

function Hand({ sel, onSel }: { sel: string; onSel: (id: string) => void }) {
  return (
    <svg viewBox="0 0 200 260" className="palm-svg" role="img" aria-label="hand">
      <path d="M45 250 C 30 200, 30 160, 40 130 L 38 70 C 38 60, 52 60, 52 70 L 55 112 L 62 40 C 63 30, 77 30, 76 40 L 80 105 L 88 28 C 89 18, 103 18, 102 28 L 104 102 L 114 36 C 115 26, 129 27, 128 37 L 126 108 L 140 58 C 142 49, 155 52, 153 61 L 150 125 C 168 140, 172 190, 160 250 Z"
        fill="var(--surface)" stroke="var(--border-strong, var(--border))" strokeWidth="1.5" />
      <path d="M40 130 C 25 125, 10 110, 8 95 C 6 85, 18 80, 24 90 L 45 120" fill="var(--surface)" stroke="var(--border-strong, var(--border))" strokeWidth="1.5" />
      {LINES.map((l) => (
        <path key={l.id} d={l.path} fill="none" stroke={sel === l.id ? "var(--accent)" : "var(--text-muted)"} strokeWidth={sel === l.id ? 3.2 : 1.6}
          strokeDasharray={l.id === "mercury" || l.id === "sun" ? "4 3" : undefined} style={{ cursor: "pointer" }} onClick={() => onSel(l.id)}>
          <title>{l.id}</title>
        </path>
      ))}
      {MOUNTS.map((m) => (
        <g key={m.id} onClick={() => onSel(m.id)} style={{ cursor: "pointer" }}>
          <circle cx={m.x} cy={m.y} r={sel === m.id ? 10 : 8} fill={sel === m.id ? "var(--accent)" : "color-mix(in srgb, var(--accent) 22%, transparent)"} stroke="var(--accent)" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

export default function PalmistryPage() {
  const { lang } = useLang();
  const [sel, setSel] = useState("life");
  const m = MOUNTS.find((x) => x.id === sel), l = LINES.find((x) => x.id === sel);
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header>
        <p className="overline">ARCANORA</p>
        <h1>{T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
      </header>

      <section className="card palm-map" aria-labelledby="pm-h">
        <div><h2 id="pm-h" style={{ fontSize: "var(--fs-h3)", marginTop: 0 }}>{T.map[lang]}</h2><Hand sel={sel} onSel={setSel} /></div>
        <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
          {m && <><h3 style={{ margin: 0 }}>{m.name[lang]}</h3><p className="caption" style={{ margin: 0 }}>{T.where[lang]}: {m.where[lang]}</p><p style={{ margin: 0 }}>{m.meaning[lang]}</p></>}
          {l && <><h3 style={{ margin: 0 }}>{l.name[lang]}</h3><p className="caption" style={{ margin: 0 }}>{T.course[lang]}: {l.course[lang]}</p><p style={{ margin: 0 }}>{l.meaning[lang]}</p></>}
          <p className="caption" style={{ margin: 0 }}><strong>{T.lines[lang]}:</strong></p>
          <div className="palm-chips">{LINES.map((x) => <button key={x.id} type="button" className="btn btn--secondary btn--sm" aria-pressed={sel === x.id} onClick={() => setSel(x.id)} style={sel === x.id ? { outline: "2px solid var(--accent)" } : undefined}>{x.name[lang]}</button>)}</div>
          <p className="caption" style={{ margin: 0 }}><strong>{T.mounts[lang]}:</strong></p>
          <div className="palm-chips">{MOUNTS.map((x) => <button key={x.id} type="button" className="btn btn--secondary btn--sm" aria-pressed={sel === x.id} onClick={() => setSel(x.id)} style={sel === x.id ? { outline: "2px solid var(--accent)" } : undefined}>{x.name[lang]}</button>)}</div>
          <p className="caption" style={{ margin: 0 }}>{T.leaning[lang]}</p>
        </div>
      </section>

      <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h2 style={{ fontSize: "var(--fs-h3)" }}>{T.types[lang]}</h2>
        <p className="caption">{T.typesHelp[lang]}</p>
        <div className="palm-types">
          {HAND_TYPES.map((h) => (
            <article key={h.id} className="card stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
              <h3 style={{ margin: 0 }}>{h.name[lang]}</h3>
              <p className="caption" style={{ margin: 0 }}><strong>{T.shape[lang]}:</strong> {h.shape[lang]}</p>
              <p style={{ margin: 0 }}><strong>{T.nature[lang]}:</strong> {h.nature[lang]}</p>
            </article>
          ))}
        </div>
      </section>
      <PalmPhoto />
      <p className="caption">{T.src[lang]}</p>
    </div>
  );
}
