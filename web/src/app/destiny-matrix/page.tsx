"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLang } from "@/components/LangProvider";
import { LoginPrompt } from "@/components/LoginPrompt";
import { AiReadingSection } from "@/components/AiReadingSection";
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
  month: t3("თვე: უმაღლესი არსი — რა გაძლიერებს და რა გასუსტებს", "Month: the higher essence, what inspires or drains you", "Месяц: высшая суть, что вдохновляет или угнетает"),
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

/** What each position means — one or two sentences in our own words (A. Matrix 2022, pp. 13–36). */
const EXPLAIN: Record<string, T3> = {
  day: t3("დაბადების დღიდან გამომდინარე ენერგია: ასე გხედავენ პირველი შეხვედრისას და ასე მოქმედებ, როცა თავს თავისუფლად გრძნობ.", "The energy of your birth day: how people see you at first meeting and how you act when at ease.", "Энергия дня рождения: такой тебя видят при первой встрече и так ты действуешь, когда свободен."),
  month: t3("თვის ენერგია უმაღლეს არსს აღწერს: რა გავსებს ძალით და რა გართმევს მას.", "The month energy describes your higher essence: what fills you with strength and what takes it away.", "Энергия месяца описывает высшую суть: что наполняет силой и что её отнимает."),
  year: t3("წლის ენერგია მოვლენებში ვლინდება, რომლებიც ცხოვრებაში მეორდება, სანამ მათ გაკვეთილს არ ისწავლი.", "The year energy shows in events that keep recurring until their lesson is learned.", "Энергия года проявляется в повторяющихся событиях, пока их урок не усвоен."),
  bottom: t3("ქვედა წერტილი მთავარ გაკვეთილს აჩვენებს — თემას, რომელიც ცხოვრება ხშირად შეგახსენებს.", "The bottom point shows the main lesson — the theme life keeps bringing back.", "Нижняя точка показывает главный урок — тему, к которой жизнь возвращает снова и снова."),
  centre: t3("ცენტრი ყველა წერტილის ჯამია: შენი ბუნებრივი ხასიათი და ის, სადაც თავს ყველაზე კომფორტულად გრძნობ.", "The centre is the sum of all points: your natural character and where you feel most at home.", "Центр — сумма всех точек: твой природный характер и то, где тебе комфортнее всего."),
  talents: t3("ზედა გასაღები: ნიჭები, რომლებიც ადვილად გეძლევა, და ინტუიციის არხი.", "Upper key: the gifts that come easily and the channel of intuition.", "Верхний ключ: дары, которые даются легко, и канал интуиции."),
  karmicTail: t3("ქვედა გასაღები: სისტემის ენაზე „კარმული კუდი“ — ჩვევები და ტვირთი, რომლის გაცნობიერებაც ამ ცხოვრების ამოცანაა.", "Lower key: in the system's language the “karmic tail” — habits and burdens this life asks you to recognise.", "Нижний ключ: на языке системы «кармический хвост» — привычки и груз, которые предстоит осознать."),
  materialKarma: t3("მარჯვენა გასაღები: როგორ მოდის ფული და რა ბლოკავს მას.", "Right key: how money comes and what blocks it.", "Правый ключ: как приходят деньги и что их блокирует."),
  personality: t3("მარცხენა გასაღები: მშობლებთან და შვილებთან ურთიერთობის თემა.", "Left key: the theme of relations with parents and children.", "Левый ключ: тема отношений с родителями и детьми."),
  relations: t3("ურთიერთობების ზონა: რას ეძებ პარტნიორში და რა გეხმარება ურთიერთობის შენარჩუნებაში.", "Relationship zone: what you seek in a partner and what helps a bond last.", "Зона отношений: что ты ищешь в партнёре и что помогает сохранить связь."),
  finance: t3("ფინანსების ზონა: შემოსავლის ბუნებრივი გზა.", "Finance zone: the natural way income comes.", "Зона финансов: естественный путь дохода."),
  father: t3("მამის გვარიდან მოსული ნიჭები და ამოცანები.", "Gifts and tasks coming through the father's line.", "Дары и задачи по линии отца."),
  mother: t3("დედის გვარიდან მოსული ნიჭები და ამოცანები.", "Gifts and tasks coming through the mother's line.", "Дары и задачи по линии матери."),
};
const SUM = {
  title: t3("შენი მატრიცა მოკლედ", "Your matrix in brief", "Твоя матрица кратко"),
  centre: t3("შენი ბირთვი", "Your core", "Твоё ядро"), day: t3("როგორ გხედავენ", "How others see you", "Как тебя видят"),
  month: t3("რა გაძლიერებს და რა გასუსტებს", "What strengthens and what drains you", "Что укрепляет и что ослабляет"),
  bottom: t3("მთავარი გაკვეთილი", "The main lesson", "Главный урок"), purpose: t3("პირადი დანიშნულება", "Personal purpose", "Личное предназначение"),
  dominant: t3("ენერგიები, რომლებიც შენს მატრიცაში ყველაზე ხშირად მეორდება", "Energies that recur most often in your matrix", "Энергии, чаще всего повторяющиеся в твоей матрице"),
  times: t3("ჯერ", "times", "раз"),
  note: t3("ეს შეჯამება ამ სისტემის საკუთარ ჩარჩოს მიჰყვება და არა პროგნოზს. სრული სურათი პოზიციების ერთობლიობით იკითხება.", "This summary follows the system's own framework, not a forecast. The full picture is read from all positions together.", "Это резюме следует собственной рамке системы, а не прогнозу. Полная картина читается по всем позициям вместе."),
};
/** Every arcanum number placed in the matrix (for the "recurring energies" note). */
function allNumbers(x: unknown, out: number[] = []): number[] {
  if (typeof x === "number") { if (x >= 1 && x <= 22) out.push(x); }
  else if (Array.isArray(x)) x.forEach((v) => allNumbers(v, out));
  else if (x && typeof x === "object") Object.values(x).forEach((v) => allNumbers(v, out));
  return out;
}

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

      {m && (() => {
        const counts = new Map<number, number>(); allNumbers({ p: m.personal, k: m.keys, l: m.lines, pu: m.purposes }).forEach((n) => counts.set(n, (counts.get(n) ?? 0) + 1));
        const dominant = [...counts.entries()].filter(([, c]) => c >= 3).sort((x, y) => y[1] - x[1]).slice(0, 4);
        const keyRows: [string, number[]][] = [
          ["talents", [m.keys.talents.outer, m.keys.talents.middle, m.keys.talents.inner]], ["karmicTail", [m.keys.karmicTail.outer, m.keys.karmicTail.middle, m.keys.karmicTail.inner]],
          ["materialKarma", [m.keys.materialKarma.outer, m.keys.materialKarma.middle, m.keys.materialKarma.inner]], ["personality", [m.keys.personality.outer, m.keys.personality.middle, m.keys.personality.inner]],
          ["relations", [...m.relations.key]], ["finance", [...m.finance.key]],
          ["father", [m.keys.fatherUpper.outer, m.keys.fatherUpper.middle, m.keys.fatherUpper.inner]], ["mother", [m.keys.motherUpper.outer, m.keys.motherUpper.middle, m.keys.motherUpper.inner]],
        ];
        return (
        <section className="rise mx-grid">
          <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
            <div className="card" style={{ background: "var(--bg-sunken)" }}>
              <MatrixDiagram m={m} full={!!user} />
              <p className="caption" style={{ textAlign: "center", marginInline: "auto" }}>{T.source[lang]}</p>
            </div>
            {user && <div className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
              <h3 style={{ fontSize: "var(--fs-h4)", margin: 0 }}>{T.keys[lang]}</h3>
              <dl style={{ display: "grid", gap: "var(--space-4)", margin: 0 }}>
                {keyRows.map(([k, v]) => <KeyRow key={k} label={POS[k][lang]} keyv={v} lang={lang} explain={EXPLAIN[k]?.[lang]} />)}
              </dl>
            </div>}
          </div>
          <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
            {user && <div className="card stack mx-sum" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
              <h3 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{SUM.title[lang]}</h3>
              <p><strong>{SUM.centre[lang]} — {m.personal.centre}, {arcanum(m.personal.centre, lang)}.</strong> {CODE[m.personal.centre]?.[lang]}</p>
              <p><strong>{SUM.day[lang]} — {m.personal.day}, {arcanum(m.personal.day, lang)}.</strong> {CODE[m.personal.day]?.[lang]}</p>
              <p><strong>{SUM.month[lang]} — {m.personal.month}, {arcanum(m.personal.month, lang)}.</strong> {ESSENCE[m.personal.month]?.[lang]}</p>
              <p><strong>{SUM.bottom[lang]} — {m.personal.bottom}, {arcanum(m.personal.bottom, lang)}.</strong> {ESSENCE[m.personal.bottom]?.[lang]}</p>
              <p><strong>{SUM.purpose[lang]} — {m.purposes.personal}, {arcanum(m.purposes.personal, lang)}.</strong> {purposeNote(m.purposes.personal, lang)}</p>
              {dominant.length > 0 && <p><strong>{SUM.dominant[lang]}:</strong> {dominant.map(([n, c]) => `${n} ${arcanum(n, lang)} (${c} ${SUM.times[lang]})`).join(" · ")}. {dominant[0] && CODE[dominant[0][0]]?.[lang]}</p>}
              <p className="caption" style={{ margin: 0 }}>{SUM.note[lang]}</p>
            </div>}
            <div className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
              <dl style={{ display: "grid", gap: "var(--space-4)", margin: 0 }}>
                {([["day", m.personal.day], ["month", m.personal.month], ["year", m.personal.year], ["bottom", m.personal.bottom], ["centre", m.personal.centre]] as const).map(([k, n]) => (
                  <Row key={k} label={POS[k][lang]} n={n} lang={lang} explain={EXPLAIN[k]?.[lang]}
                    note={!user ? undefined : k === "month" || k === "bottom" ? ESSENCE[n]?.[lang] : CODE[n]?.[lang]} />
                ))}
              </dl>
              {!user && <LoginPrompt />}
            </div>
            {user && <div className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
              <h3 style={{ fontSize: "var(--fs-h4)", margin: 0 }}>{T.lines[lang]} · {T.purposes[lang]}</h3>
              <dl style={{ display: "grid", gap: "var(--space-4)", margin: 0 }}>
                <Row label={POS.sky[lang]} n={m.lines.sky} lang={lang} note={CODE[m.lines.sky]?.[lang]} />
                <Row label={POS.earth[lang]} n={m.lines.earth} lang={lang} note={CODE[m.lines.earth]?.[lang]} />
                {(["personal", "social", "spiritual", "planetary"] as const).map((k) => <Row key={k} label={POS[k][lang]} n={m.purposes[k]} lang={lang} note={purposeNote(m.purposes[k], lang)} />)}
              </dl>
              <p className="caption">{T.readingsSource[lang]}</p>
            </div>}
          </div>
        </section>
        );
      })()}
      {m && <AiReadingSection endpoint="/api/destiny-matrix/reading" body={{ birthDate: date, language: lang }}
        title={{ ka: "შენი მატრიცის ერთიანი განმარტება", en: "Your matrix explained as a whole", ru: "Твоя матрица — единое толкование" }}
        lead={{ ka: "ყველა წერტილი, გასაღები და დანიშნულება ერთ ინდივიდუალურ ანალიზად: რას ნიშნავს თითოეული შენთვის, როგორ ვლინდება ცხოვრებაში და როგორ უკავშირდება ერთმანეთს. ანალიზი შენს ანგარიშში შეინახება.", en: "All points, keys and purposes as one individual analysis: what each means for you, how it shows in life and how they connect. The analysis is saved to your account.", ru: "Все точки, ключи и предназначения — в одном индивидуальном анализе: что каждое значит для тебя, как проявляется в жизни и как они связаны. Анализ сохранится в твоём аккаунте." }} />}
    </div>
  );
}

function Row({ label, n, lang, note, explain }: { label: string; n: number; lang: Lang; note?: string; explain?: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "2.5rem 1fr", gap: "var(--space-3)", alignItems: "baseline" }}>
      <dd style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "var(--fs-h4)", color: "var(--accent)" }} className="tabular">{n}</dd>
      <dt style={{ margin: 0 }}>{label}<br /><span className="caption">{arcanum(n, lang)}</span>
        {explain && <span style={{ display: "block", marginTop: "var(--space-1)", fontSize: "var(--fs-small)" }}>{explain}</span>}
        {note && <span style={{ display: "block", marginTop: "var(--space-1)", fontSize: "var(--fs-small)", color: "var(--text-muted)" }}>{note}</span>}
      </dt>
    </div>
  );
}
/** Member-only reading of an energy in a purpose (pp. 51–56); the source gives none for 1 and 2. */
const purposeNote = (n: number, lang: Lang) => PURPOSE[n]?.[lang] ?? T.noReading[lang];
function KeyRow({ label, keyv, lang, explain }: { label: string; keyv: readonly number[]; lang: Lang; explain?: string }) {
  return (
    <div className="mx-key">
      <dt style={{ fontWeight: 600 }}>{label}</dt>
      {explain && <dd style={{ margin: 0, fontSize: "var(--fs-small)", color: "var(--text-muted)" }}>{explain}</dd>}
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
