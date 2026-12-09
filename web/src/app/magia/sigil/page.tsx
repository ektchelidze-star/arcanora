"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { chamberCell, sigilMarks, type SigilMark } from "@/lib/engines/magia/sigil";
import { GEORGIAN_VALUES } from "@/data/correspondences";

/** MAGIA — Sigil Studio: Agrippa III.30, the nine chambers, adapted to the Georgian alphabet (project convention). */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const T = {
  back: L("← საკურთხეველი", "← Sanctuary", "← Святилище"),
  title: L("სიგილის სტუდია", "Sigil Studio", "Студия сигилов"),
  lead: L("აგრიპა (III.30) კაბალისტების ხერხს აღწერს: სახელის ასოები „ცხრა კამერის“ ბადეზე ნაწილდება და ყოველი ასოს ნიშანი მისი კამერის მოხაზულობაა, წერტილებით. შემდეგ ნიშნები ერთ ფიგურად ერთიანდება — ეს სახელის სიგილია. ჩაწერე სახელი ქართულად.",
    "Agrippa (III.30) describes a Cabalists' method: the letters of a name are spread over a grid of “nine chambers”, and each letter's mark is the outline of its chamber, with points. The marks are then joined into one figure — the sigil of the name. Write a name in Georgian.",
    "Агриппа (III.30) описывает приём каббалистов: буквы имени распределяются по сетке «девяти камер», и знак каждой буквы — очертание её камеры с точками. Затем знаки соединяются в одну фигуру — сигил имени. Напиши имя по-грузински."),
  name: L("სახელი (ქართული ასოებით)", "Name (in Georgian letters)", "Имя (грузинскими буквами)"),
  step1: L("1. ნიშნები წერტილებით", "1. The marks with their points", "1. Знаки с точками"),
  step1h: L("ყოველი ასო: მისი რიცხვი → კამერა (რიცხვის ციფრი) → წერტილები (1 — ერთეული, 2 — ათეული, 3 — ასეული, 4 — ათასეული).",
    "Each letter: its number → chamber (the number's digit) → points (1 unit, 2 ten, 3 hundred, 4 thousand).",
    "Каждая буква: её число → камера (цифра числа) → точки (1 — единица, 2 — десяток, 3 — сотня, 4 — тысяча)."),
  step2: L("2. ერთ ფიგურად — სიგილი", "2. Joined into one figure — the sigil", "2. В одну фигуру — сигил"),
  step2h: L("აგრიპასთან ნიშნები ჯერ ცალ-ცალკე იხატება, მერე ერთ ფიგურად იკუმშება და წერტილები, როგორც წესი, ქრება. წიგნი შეერთების ზუსტ წესს არ იძლევა, ამიტომ აქ ნიშნები ერთ ხაზად, უწყვეტად ებმის ერთმანეთს — ეს ჩვენი პირობითობაა. სურვილისამებრ ხელით შეგიძლია უფრო მჭიდროდ შეკრა.",
    "In Agrippa the marks are first drawn apart, then contracted into one figure, and the points are usually left out. The book gives no exact rule for the joining, so here the marks are set together in one unbroken line — our convention. You may draw a tighter join by hand.",
    "У Агриппы знаки сначала рисуются отдельно, затем сжимаются в одну фигуру, и точки обычно опускаются. Точного правила соединения книга не даёт, поэтому здесь знаки соединяются в одну непрерывную линию — это наше условие. По желанию можно соединить их плотнее от руки."),
  download: L("ჩამოტვირთე (SVG)", "Download (SVG)", "Скачать (SVG)"),
  step3: L("3. ცხრა კამერა", "3. The nine chambers", "3. Девять камер"),
  step3h: L("ორი ჰორიზონტალური და ორი ვერტიკალური ხაზი მართი კუთხით იკვეთება. აგრიპას ფიგურა ებრაულად, მარჯვნიდან იკითხება: პირველი კამერა ზედა მარჯვენაა. ყოველ კამერაში ერთი ციფრის ასოებია — 1, 10, 100, 1000 …",
    "Two horizontal and two vertical lines cross at right angles. Agrippa's figure reads Hebrew-wise, from the right: the first chamber is top right. Each chamber holds the letters of one digit — 1, 10, 100, 1000 …",
    "Две горизонтальные и две вертикальные линии пересекаются под прямым углом. Фигура Агриппы читается по-еврейски, справа: первая камера — верхняя правая. В каждой камере — буквы одной цифры: 1, 10, 100, 1000 …"),
  step4: L("4. აგრიპას მაგალითი — მიქაელი", "4. Agrippa's example — Michael", "4. Пример Агриппы — Михаил"),
  step4h: L("წიგნში ებრაული სახელი מיכאל (მ-ი-კ-ა-ლ) ჯერ ხუთ ნიშნად იშლება, შემდეგ სამად, ბოლოს ერთად. ქვემოთ ის ხუთი ნიშანი ჩვენი ძრავითაა დახატული — შეგიძლია შეადარო.",
    "In the book the Hebrew name מיכאל (M-I-K-A-L) is first laid out as five marks, then three, then one. Below are those five marks drawn by our engine, so you can compare.",
    "В книге еврейское имя מיכאל (М-И-К-А-Л) сначала раскладывается на пять знаков, затем на три, наконец на один. Ниже эти пять знаков нарисованы нашим движком — можно сравнить."),
  adapt: L("ქართული ადაპტაცია ჩვენია (არა ძველი ქართული ტრადიცია): ასოებს ტრადიციული რიცხვითი მნიშვნელობა აქვს; ათასეულებს (ჩ … ჰ) ოთხი წერტილი, ჵ-ს — ხუთი; „უ“ ისტორიული ორასოიანი ჩაწერით (ႭჃ) ორ ნიშნად იშლება: ო (70) და ჳ (400).",
    "The Georgian adaptation is ours (not an old Georgian tradition): the letters take their traditional numeral values; thousands (ჩ … ჰ) get four points, ჵ five; „უ“ follows its historical two-letter spelling (ႭჃ) and becomes two marks: ო (70) and ჳ (400).",
    "Грузинская адаптация — наша (а не старая грузинская традиция): буквы берут традиционные числовые значения; тысячи (ჩ … ჰ) получают четыре точки, ჵ — пять; „უ“ по историческому двухбуквенному написанию (ႭჃ) даёт два знака: ო (70) и ჳ (400)."),
  meaning: L("აგრიპას აზრით, ასეთი ნიშნები სულებს არ „აიძულებს“: სულები სხეულს მოკლებულნი არიან და ნიშნით არ აღინიშნებიან. ნიშანს ჩვენ ვუძღვნით, რათა ყურადღება და გონება მათკენ ავამაღლოთ.",
    "In Agrippa's view such marks do not compel spirits: spirits are bodiless and carry no marks. We dedicate the mark to them so as to raise our attention and mind towards them.",
    "По мысли Агриппы, такие знаки не «принуждают» духов: духи бестелесны и знаками не отмечены. Мы посвящаем им знак, чтобы поднять к ним внимание и ум."),
  ignored: L("გამოტოვებული (რიცხვი არ აქვს)", "Skipped (no number)", "Пропущено (нет числа)"),
  empty: L("ჩაწერე სახელი ქართული ასოებით.", "Write a name in Georgian letters.", "Напиши имя грузинскими буквами."),
  chamber: L("კამერა", "chamber", "камера"),
  src: L("წყარო: აგრიპა, „ოკულტური ფილოსოფიის სამი წიგნი“, III.30 (ინგლ. თარგმ. J.F., 1651; ტრანსკრიფცია — J. H. Peterson). ტექსტი ჩვენი სიტყვებითაა.",
    "Source: Agrippa, Three Books of Occult Philosophy III.30 (Eng. tr. J.F., 1651; transcription by J. H. Peterson). Told in our own words.",
    "Источник: Агриппа, «Три книги оккультной философии» III.30 (англ. пер. J.F., 1651; транскрипция J. H. Peterson). Изложено своими словами."),
};

const S = 44; // one mark's square
function MarkLines({ m, x, y, points }: { m: SigilMark; x: number; y: number; points: boolean }) {
  const p = 6, a = x + p, b = x + S - p, c = y + p, d = y + S - p;
  const r = 2.6, gap = 7.5, w = (m.points - 1) * gap;
  return (
    <g>
      {m.sides.left && <line x1={a} y1={c} x2={a} y2={d} />}
      {m.sides.right && <line x1={b} y1={c} x2={b} y2={d} />}
      {m.sides.top && <line x1={a} y1={c} x2={b} y2={c} />}
      {m.sides.bottom && <line x1={a} y1={d} x2={b} y2={d} />}
      {points && Array.from({ length: m.points }, (_, i) => (
        <circle key={i} cx={x + S / 2 - w / 2 + i * gap} cy={y + S / 2} r={r} fill="currentColor" stroke="none" />
      ))}
    </g>
  );
}

function Marks({ marks, rtl = false }: { marks: SigilMark[]; rtl?: boolean }) {
  return (
    <ul className="mg-sig-marks" dir={rtl ? "rtl" : undefined}>
      {marks.map((m, i) => (
        <li key={i}>
          <svg viewBox={`0 0 ${S} ${S}`} width={S * 1.3} height={S * 1.3} className="mg-sig-svg" aria-hidden><MarkLines m={m} x={0} y={0} points /></svg>
          <strong>{m.char}</strong><span className="caption">{m.value}</span>
        </li>
      ))}
    </ul>
  );
}

/** The joined figure: marks set edge to edge (shared sides merge), no points. */
function Joined({ marks, svgRef }: { marks: SigilMark[]; svgRef?: React.Ref<SVGSVGElement> }) {
  const step = S - 12, W = step * marks.length + 12;
  return (
    <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" viewBox={`-4 -4 ${W + 8} ${S + 8}`} className="mg-sig-svg mg-sig-joined" role="img" aria-label="sigil">
      <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        {marks.map((m, i) => <MarkLines key={i} m={m} x={i * step} y={0} points={false} />)}
      </g>
    </svg>
  );
}

const BY_VALUE = Object.entries(GEORGIAN_VALUES).reduce<Record<number, string>>((o, [k, v]) => ((o[v] = k), o), {});

export default function SigilPage() {
  const { lang } = useLang();
  const [name, setName] = useState("მიქაელ");
  const r = useMemo(() => sigilMarks(name), [name]);
  const michael = useMemo(() => sigilMarks("מיכאל"), []);
  const svgRef = useRef<SVGSVGElement>(null);
  const download = () => {
    const el = svgRef.current; if (!el) return;
    const blob = new Blob([el.outerHTML.replace(/currentColor/g, "black")], { type: "image/svg+xml" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `sigil-${name.trim() || "name"}.svg`; a.click();
    URL.revokeObjectURL(a.href);
  };
  const cells = Array.from({ length: 9 }, (_, i) => i + 1).sort((p, q) => {
    const a = chamberCell(p), b = chamberCell(q); return a.row - b.row || a.col - b.col;
  });
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <p><Link href="/magia">{T.back[lang]}</Link></p>
      <h1>{T.title[lang]}</h1>
      <p className="lead">{T.lead[lang]}</p>

      <label className="stack" style={{ ["--stack-gap" as string]: "var(--space-1)", maxWidth: 360 }}>
        <span>{T.name[lang]}</span>
        <input className="input" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} lang="ka" />
      </label>

      {r.marks.length === 0 ? <p>{T.empty[lang]}</p> : <>
        <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
          <h2 style={{ margin: 0 }}>{T.step1[lang]}</h2>
          <p className="caption">{T.step1h[lang]}</p>
          <Marks marks={r.marks} />
          {r.ignored.length > 0 && <p className="caption">{T.ignored[lang]}: {r.ignored.join(" ")}</p>}
        </section>
        <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
          <h2 style={{ margin: 0 }}>{T.step2[lang]}</h2>
          <p className="caption">{T.step2h[lang]}</p>
          <Joined marks={r.marks} svgRef={svgRef} />
          <p><button type="button" className="btn btn--secondary btn--sm" onClick={download}>{T.download[lang]}</button></p>
        </section>
      </>}

      <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h2 style={{ margin: 0 }}>{T.step3[lang]}</h2>
        <p className="caption">{T.step3h[lang]}</p>
        <div className="mg-sig-grid">
          {cells.map((n) => (
            <div key={n}>
              <span className="caption">{T.chamber[lang]} {n}</span>
              <strong>{[1, 10, 100, 1000].map((k) => BY_VALUE[n * k]).filter(Boolean).join(" ")}{n === 1 ? " ჵ" : ""}</strong>
            </div>
          ))}
        </div>
        <p className="caption">{T.adapt[lang]}</p>
      </section>

      <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h2 style={{ margin: 0 }}>{T.step4[lang]}</h2>
        <p className="caption">{T.step4h[lang]}</p>
        <Marks marks={michael.marks} rtl />
      </section>

      <p>{T.meaning[lang]}</p>
      <p className="caption">{T.src[lang]}</p>
    </div>
  );
}
