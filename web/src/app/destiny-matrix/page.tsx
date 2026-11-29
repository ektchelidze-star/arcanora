"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLang } from "@/components/LangProvider";
import { LoginPrompt } from "@/components/LoginPrompt";
import { destinyMatrix, type DestinyMatrix } from "@/lib/engines/numerology/destiny-matrix";
import { TRUMP_ORDER } from "@/data/correspondences";
import { trumpName, type T3 } from "@/data/names";
import { CODE, ESSENCE, PURPOSE } from "@/data/matrix-texts";
import type { Lang } from "@/lib/i18n";

const t3 = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
/** Arcanum for a matrix number: 1–21 as numbered, 22 = the Fool (as the matrix books count it). */
const arcanum = (n: number, lang: Lang) => trumpName(TRUMP_ORDER[n === 22 ? 0 : n], lang);

const T: Record<string, T3> = {
  title: t3("ბედის მატრიცა", "Destiny Matrix", "Матрица судьбы"),
  lead: t3(
    "22 არკანის რვაკუთხა სქემა დაბადების თარიღიდან. ეს თანამედროვე სისტემაა (XXI ს.), არა ისტორიული ტრადიცია. აქ მოცემულია მისი გამოთვლა წყაროს მიხედვით და პოზიციების მნიშვნელობა, როგორც ამ სისტემაში არის აღწერილი.",
    "The 22-arcana octagram from the birth date. This is a modern system (21st c.), not a historical tradition. Shown here: its calculation from the source and the meaning of each position as this system describes it.",
    "Восьмиугольная схема 22 арканов по дате рождения. Это современная система (XXI в.), не историческая традиция. Здесь — её расчёт по источнику и значение позиций так, как их описывает эта система."),
  date: t3("დაბადების თარიღი", "Date of birth", "Дата рождения"),
  calc: t3("მატრიცის აგება", "Build the matrix", "Построить матрицу"),
  source: t3("წყარო: ა. მატრიქსი, „ბედის მატრიცა ა-დან ჰ-მდე“ (2022), გვ. 13–36.", "Source: A. Matrix, “The Destiny Matrix from A to Z” (2022), pp. 13–36.", "Источник: А. Матрикс, «Матрица судьбы от А до Я» (2022), с. 13–36."),
  keys: t3("გასაღებები (გარე · შუა · შიდა)", "Keys (outer · middle · inner)", "Ключи (внешний · средний · внутренний)"),
  purposes: t3("დანიშნულებები", "Purposes", "Предназначения"),
  lines: t3("ხაზები", "Lines", "Линии"),
  noReading: t3("ამ ენერგიისთვის წყარო დანიშნულების განმარტებას არ იძლევა.", "The source gives no purpose reading for this energy.", "Источник не даёт трактовки предназначения для этой энергии."),
  readingsSource: t3(
    "განმარტებები ჩვენი მოკლე გადმოცემაა: ცენტრი — ნ. ლადინი, „Destiny Matrix: The 22 Codes“; უმაღლესი არსი და დანიშნულებები — ა. მატრიქსი (2022), გვ. 46–48, 51–56. ეს ამ სისტემის საკუთარი ჩარჩოა და არა პროგნოზი.",
    "Readings are our short paraphrase: centre — N. Ladini, Destiny Matrix: The 22 Codes; higher essence and purposes — A. Matrix (2022), pp. 46–48, 51–56. They are this system's own framework, not predictions.",
    "Трактовки — наш краткий пересказ: центр — Н. Ладини, «Destiny Matrix: The 22 Codes»; высшая суть и предназначения — А. Матрикс (2022), с. 46–48, 51–56. Это собственная рамка системы, а не прогноз."),
};

/** Position meanings — our own wording of the source's definitions (pp. 13–36). */
const POS: Record<string, T3> = {
  day: t3("დღე: პიროვნების პორტრეტი, როგორ გხედავენ სხვები", "Day: the portrait of the personality, how others see you", "День: портрет личности, каким вас видят люди"),
  month: t3("თვე: უმაღლესი არსი, რა გაძლიერებთ ან გასუსტებთ", "Month: the higher essence, what inspires or drains you", "Месяц: высшая суть, что вдохновляет или угнетает"),
  year: t3("წელი: განმეორებადი მოვლენების ენერგია", "Year: the energy of recurring events", "Год: энергия повторяющихся событий"),
  bottom: t3("ქვედა წერტილი: მთავარი გაკვეთილი", "Bottom point: the main lesson", "Нижняя точка: главный урок"),
  centre: t3("ცენტრი: ხასიათი, კომფორტის ზონა, მატრიცის შეკრების წერტილი", "Centre: character, comfort zone, the assembly point of the matrix", "Центр: характер, зона комфорта, точка сборки матрицы"),
  talents: t3("ნიჭები და ინტუიციის არხი (ზედა გასაღები)", "Talents and the channel of intuition (upper key)", "Таланты и канал интуиции (верхний ключ)"),
  karmicTail: t3("„კარმული კუდი“: სისტემის მიხედვით წარსულიდან მოტანილი ტვირთი (ქვედა გასაღები)", "“Karmic tail”: in this system, baggage carried from the past (lower key)", "«Кармический хвост»: по этой системе, багаж из прошлого (нижний ключ)"),
  materialKarma: t3("მატერიალური კარმა: ფულის წყარო და ბლოკები წარსულში (მარჯვენა გასაღები)", "Material karma: past sources of money and blocks (right key)", "Материальная карма: прошлые источники денег и блоки (правый ключ)"),
  personality: t3("მშობელი–შვილის არხი (მარცხენა გასაღები)", "Parent–child channel (left key)", "Детско-родительский канал (левый ключ)"),
  relations: t3("ურთიერთობების ზონა", "Relationship zone", "Зона отношений"),
  finance: t3("ფინანსების ზონა", "Finance zone", "Зона финансов"),
  father: t3("მამის გვარის ხაზი", "Father's line", "Линия рода отца"),
  mother: t3("დედის გვარის ხაზი", "Mother's line", "Линия рода матери"),
  sky: t3("ცის ხაზი (სულიერი)", "Sky line (spiritual)", "Линия Неба (духовное)"),
  earth: t3("მიწის ხაზი (მატერიალური)", "Earth line (material)", "Линия Земли (материальное)"),
  personal: t3("პირადი დანიშნულება", "Personal purpose", "Личное предназначение"),
  social: t3("სოციალური დანიშნულება", "Social purpose", "Социальное предназначение"),
  spiritual: t3("სულიერი დანიშნულება", "Spiritual purpose", "Духовное предназначение"),
  planetary: t3("პლანეტარული დანიშნულება", "Planetary purpose", "Планетарное предназначение"),
};

export default function DestinyMatrixPage() {
  return <Suspense><MatrixInner /></Suspense>;
}

function MatrixInner() {
  const { lang, user } = useLang();
  // ?date=YYYY-MM-DD opens a matrix directly (shareable link).
  const initial = useSearchParams().get("date") ?? "";
  const [date, setDate] = useState(/^\d{4}-\d{2}-\d{2}$/.test(initial) ? initial : "");
  const [submitted, setSubmitted] = useState(/^\d{4}-\d{2}-\d{2}$/.test(initial));
  const m = useMemo<DestinyMatrix | null>(() => {
    if (!submitted || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
    const [y, mo, d] = date.split("-").map(Number);
    try { return destinyMatrix(y, mo, d); } catch { return null; }
  }, [date, submitted]);

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">ARCANORA</p>
        <h1>{T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
      </header>
      <form className="card" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
        style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)", alignItems: "end" }}>
        <div className="field" style={{ flex: "1 1 14rem" }}>
          <label className="label" htmlFor="dm-date">{T.date[lang]}</label>
          <input id="dm-date" type="date" className="input" value={date} onChange={(e) => { setDate(e.target.value); setSubmitted(false); }} />
        </div>
        <button className="btn btn--primary btn--lg" disabled={!date}>{T.calc[lang]}</button>
      </form>

      {m && (
        <section className="rise" style={{ display: "grid", gap: "var(--space-6)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))", alignItems: "start" }}>
          <div className="card" style={{ background: "var(--bg-sunken)" }}>
            <MatrixDiagram m={m} full={!!user} />
            <p className="caption" style={{ textAlign: "center", marginInline: "auto" }}>{T.source[lang]}</p>
          </div>
          <div className="stack">
            <dl style={{ display: "grid", gap: "var(--space-3)", margin: 0 }}>
              {([["day", m.personal.day], ["month", m.personal.month], ["year", m.personal.year], ["bottom", m.personal.bottom], ["centre", m.personal.centre]] as const).map(([k, n]) => (
                <Row key={k} label={POS[k][lang]} n={n} lang={lang} note={!user ? undefined : k === "month" ? ESSENCE[n]?.[lang] : k === "centre" ? CODE[n]?.[lang] : undefined} />
              ))}
            </dl>
            {user ? (
              <>
                <h3 style={{ fontSize: "var(--fs-h4)", margin: 0 }}>{T.keys[lang]}</h3>
                <dl style={{ display: "grid", gap: "var(--space-3)", margin: 0 }}>
                  {(["talents", "karmicTail", "materialKarma", "personality"] as const).map((k) => (
                    <KeyRow key={k} label={POS[k][lang]} keyv={[m.keys[k].outer, m.keys[k].middle, m.keys[k].inner]} lang={lang} />
                  ))}
                  <KeyRow label={POS.relations[lang]} keyv={[...m.relations.key]} lang={lang} />
                  <KeyRow label={POS.finance[lang]} keyv={[...m.finance.key]} lang={lang} />
                  <KeyRow label={POS.father[lang]} keyv={[m.keys.fatherUpper.outer, m.keys.fatherUpper.middle, m.keys.fatherUpper.inner]} lang={lang} />
                  <KeyRow label={POS.mother[lang]} keyv={[m.keys.motherUpper.outer, m.keys.motherUpper.middle, m.keys.motherUpper.inner]} lang={lang} />
                </dl>
                <h3 style={{ fontSize: "var(--fs-h4)", margin: 0 }}>{T.lines[lang]} · {T.purposes[lang]}</h3>
                <dl style={{ display: "grid", gap: "var(--space-3)", margin: 0 }}>
                  <Row label={POS.sky[lang]} n={m.lines.sky} lang={lang} />
                  <Row label={POS.earth[lang]} n={m.lines.earth} lang={lang} />
                  {(["personal", "social", "spiritual", "planetary"] as const).map((k) => <Row key={k} label={POS[k][lang]} n={m.purposes[k]} lang={lang} note={purposeNote(m.purposes[k], lang)} />)}
                </dl>
                <p className="caption">{T.readingsSource[lang]}</p>
              </>
            ) : <LoginPrompt />}
          </div>
        </section>
      )}
    </div>
  );
}

function Row({ label, n, lang, note }: { label: string; n: number; lang: Lang; note?: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "2.5rem 1fr", gap: "var(--space-3)", alignItems: "baseline" }}>
      <dd style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "var(--fs-h4)", color: "var(--accent)" }} className="tabular">{n}</dd>
      <dt style={{ margin: 0 }}>{label}<br /><span className="caption">{arcanum(n, lang)}</span>
        {note && <span style={{ display: "block", marginTop: "var(--space-1)", fontSize: "var(--fs-small)", color: "var(--text-muted)" }}>{note}</span>}
      </dt>
    </div>
  );
}
/** Member-only reading of an energy in a purpose (pp. 51–56); the source gives none for 1 and 2. */
const purposeNote = (n: number, lang: Lang) => PURPOSE[n]?.[lang] ?? T.noReading[lang];
function KeyRow({ label, keyv, lang }: { label: string; keyv: readonly number[]; lang: Lang }) {
  return (
    <div>
      <dt className="caption">{label}</dt>
      <dd style={{ margin: 0 }}><span className="tabular" style={{ color: "var(--accent)", fontFamily: "var(--font-display)" }}>{keyv.join(" – ")}</span>
        <span className="caption"> · {keyv.map((n) => arcanum(n, lang)).join(" · ")}</span></dd>
    </div>
  );
}

/** Octagram: personal square (diamond) + ancestral square, each spoke with outer · middle · inner circles. */
function MatrixDiagram({ m, full }: { m: DestinyMatrix; full: boolean }) {
  const C = 200, R = 168;
  const at = (angleDeg: number, r: number) => ({ x: C + r * Math.cos((angleDeg * Math.PI) / 180), y: C - r * Math.sin((angleDeg * Math.PI) / 180) });
  const spokes: { a: number; k: keyof DestinyMatrix["keys"]; personal: boolean }[] = [
    { a: 180, k: "personality", personal: true }, { a: 90, k: "talents", personal: true },
    { a: 0, k: "materialKarma", personal: true }, { a: 270, k: "karmicTail", personal: true },
    { a: 135, k: "fatherUpper", personal: false }, { a: 45, k: "motherUpper", personal: false },
    { a: 315, k: "fatherLower", personal: false }, { a: 225, k: "motherLower", personal: false },
  ];
  const poly = (angles: number[]) => angles.map((a) => { const p = at(a, R); return `${p.x},${p.y}`; }).join(" ");
  const dot = (x: number, y: number, n: number | null, r: number, key: string, accent = false) => (
    <g key={key}>
      <circle cx={x} cy={y} r={r} fill="var(--surface-raised)" stroke={accent ? "var(--accent)" : "var(--chart-line-bold)"} strokeWidth={accent ? 1.5 : 1} />
      {n !== null && <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={r * 0.95} fill={accent ? "var(--accent)" : "var(--text)"} className="tabular">{n}</text>}
    </g>
  );
  const rel = at(300, 70), fin = at(330, 92), cross = at(315, 58);
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Destiny Matrix" style={{ width: "100%", maxWidth: 480, marginInline: "auto" }}>
      <polygon points={poly([180, 90, 0, 270])} fill="none" stroke="var(--chart-line-bold)" />
      <polygon points={poly([135, 45, 315, 225])} fill="none" stroke="var(--chart-line)" />
      {spokes.map((s) => { const p = at(s.a, R); return <line key={s.k} x1={C} y1={C} x2={p.x} y2={p.y} stroke="var(--chart-line)" />; })}
      {spokes.map((s) => {
        const k = m.keys[s.k];
        const show = full; // guests see the five base points only
        const o = at(s.a, R), mid = at(s.a, R - 38), inn = at(s.a, R - 70);
        return (
          <g key={`d-${s.k}`}>
            {dot(o.x, o.y, s.personal || full ? k.outer : null, 18, `o-${s.k}`, s.personal)}
            {dot(mid.x, mid.y, show ? k.middle : null, 12, `m-${s.k}`)}
            {dot(inn.x, inn.y, show ? k.inner : null, 12, `i-${s.k}`)}
          </g>
        );
      })}
      {full && <>{dot(cross.x, cross.y, m.cross, 11, "cross")}{dot(rel.x, rel.y, m.relations.centre, 10, "rel")}{dot(fin.x, fin.y, m.finance.centre, 10, "fin")}</>}
      {dot(C, C, m.personal.centre, 24, "centre", true)}
    </svg>
  );
}
