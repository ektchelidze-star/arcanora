"use client";
import { MiniBoard, StepCards } from "@/components/diagrams/tarot/StepGuide";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ReadingPanel } from "@/components/ReadingPanel";
import { LoginPrompt } from "@/components/LoginPrompt";
import { postJson } from "@/lib/client";
import type { Lang } from "@/lib/i18n";
import type { FigureInfo, ShieldChart } from "@/lib/engines/geomancy/geomancy";

type Res = (ShieldChart & { access: "member" }) | (Omit<ShieldChart, "houses" | "passing"> & { houses: null; passing: null; access: "guest" });
type Mode = "tablet" | "paper" | "figures";

const L = (ka: string, en: string, ru: string): Record<Lang, string> => ({ ka, en, ru });
const T = {
  title: L("გეომანტია", "Geomancy", "Геомантия"),
  lead: L("მიწის მკითხაობა: თექვსმეტი ფიგურა, ფარის რუკა და თორმეტი სახლი — არაბული ტრადიციიდან შუასაუკუნეების ლათინურ და რენესანსულ პრაქტიკამდე.",
    "Divination by earth: sixteen figures, the shield chart and the twelve houses, from the Arabic tradition to medieval Latin and Renaissance practice.",
    "Гадание по земле: шестнадцать фигур, щит и двенадцать домов — от арабской традиции до средневековой латинской и ренессансной практики."),
  stepsTitle: L("როგორ კეთდება", "How it is done", "Как это делается"),
  s1t: L("კითხვა", "The question", "Вопрос"),
  s1: L("ჩამოაყალიბეთ ერთი მკაფიო კითხვა და გონებაში დაიჭირეთ. ერთი რუკა — ერთი კითხვა.", "Frame one clear question and hold it in mind. One chart, one question.", "Сформулируйте один ясный вопрос и держите его в уме. Одна карта — один вопрос."),
  s2t: L("თექვსმეტი მწკრივი", "Sixteen lines", "Шестнадцать рядов"),
  s2: L("სწრაფად, დაუთვლელად გააკეთეთ 16 მწკრივი ნიშნებისა — ოთხ-ოთხად. ძველად ქვიშაზე ხატავდნენ; აქ შეგიძლიათ ქვიშის დაფაზე დააჭიროთ, ან ქაღალდზე დახატოთ.", "Quickly, without counting, make 16 lines of marks, in four groups of four. Once drawn in sand; here you can tap the sand tablet or draw on paper.", "Быстро, не считая, сделайте 16 рядов отметок — четыре группы по четыре. Раньше чертили на песке; здесь можно касаться песочной доски или рисовать на бумаге."),
  s3t: L("კენტი და ლუწი", "Odd and even", "Нечёт и чёт"),
  s3: L("კენტი რაოდენობა → ერთი წერტილი ●, ლუწი → ორი ● ●. ყოველი ოთხი მწკრივი ქმნის ერთ ფიგურას — „დედას“.", "An odd count gives one point ●, an even count two ● ●. Each group of four lines makes one figure, a \"Mother\".", "Нечётное число даёт одну точку ●, чётное — две ● ●. Каждые четыре ряда образуют фигуру — «Мать»."),
  s4t: L("ფარი", "The shield", "Щит"),
  s4: L("ოთხი დედიდან გამოიყვანება ქალიშვილები, დისშვილები, ორი მოწმე და მსაჯული — ის პასუხობს კითხვას.", "From the four Mothers come the Daughters, Nieces, two Witnesses and the Judge, who answers the question.", "Из четырёх Матерей выводятся Дочери, Племянницы, два Свидетеля и Судья, который отвечает на вопрос."),
  tablet: L("ქვიშის დაფა", "Sand tablet", "Песочная доска"), paper: L("ქაღალდიდან", "From paper", "С бумаги"), figures: L("ფიგურების არჩევა", "Choose figures", "Выбор фигур"),
  tabletHelp: L("დააჭირეთ თითოეულ ზოლს იმდენჯერ, რამდენჯერაც მოგინდებათ — არ დაითვალოთ. ↺ ასუფთავებს ზოლს.", "Tap each strip as many times as you feel to — do not count. ↺ clears a strip.", "Касайтесь каждой полосы сколько захочется — не считайте. ↺ очищает полосу."),
  paperHelp: L("ჩაწერეთ, რამდენი წერტილია ქაღალდის თითოეულ მწკრივში.", "Enter how many marks each line on your paper has.", "Введите, сколько отметок в каждом ряду на бумаге."),
  figuresHelp: L("თუ ფიგურები უკვე იცით (მაგ. სხვაგან გააკეთეთ), აირჩიეთ ოთხი დედა.", "If you already know your figures (e.g. cast elsewhere), choose the four Mothers.", "Если фигуры уже известны (например, построены в другом месте), выберите четырёх Матерей."),
  mother: L("დედა", "Mother", "Мать"), line: L("მწკრივი", "line", "ряд"),
  cast: L("ფარის აგება", "Raise the shield", "Построить щит"), clearAll: L("ყველას გასუფთავება", "Clear all", "Очистить всё"),
  daughter: L("ქალიშვილი", "Daughter", "Дочь"), niece: L("დისშვილი", "Niece", "Племянница"),
  right: L("მარჯვენა მოწმე", "Right Witness", "Правый свидетель"), left: L("მარცხენა მოწმე", "Left Witness", "Левый свидетель"),
  judge: L("მსაჯული", "Judge", "Судья"), reconciler: L("შემრიგებელი", "Reconciler", "Примиритель"),
  houses: L("სახლების რუკა", "House chart", "Карта домов"), house: L("სახლი", "House", "Дом"),
  passing: L("განმეორებული ფიგურები", "Figures that repeat", "Повторяющиеся фигуры"),
  judgeCheck: L("შემოწმება: მსაჯულს ყოველთვის ლუწი რაოდენობის წერტილი აქვს.", "Check: the Judge always has an even number of points.", "Проверка: у Судьи всегда чётное число точек."),
  fav: L("ხელსაყრელი", "favourable", "благоприятная"), unfav: L("არახელსაყრელი", "unfavourable", "неблагоприятная"),
  source: L("პლანეტები: სკინერი, 1980, ნახ. 14; ხელსაყრელობა: ბართლომე პარმელი (1288) სკინერის ცხრილით.", "Planets: Skinner 1980, fig. 14; favourable/unfavourable: Bartholomew of Parma (1288) as tabulated by Skinner.", "Планеты: Скиннер 1980, рис. 14; благоприятность: Варфоломей Пармский (1288) по таблице Скиннера."),
  incomplete: L("თითოეულ მწკრივს ერთი ნიშანი მაინც სჭირდება.", "Every line needs at least one mark.", "В каждом ряду нужна хотя бы одна отметка."),
  cautionTitle: L("ტრადიციული გაფრთხილება", "Traditional caution", "Традиционное предостережение"),
  "rubeus-first": L("რუბეუსი პირველ სახლში: ძველი წესით, კითხვა შეიძლება გულწრფელად არ იყოს დასმული.", "Rubeus in the first house: by the old rule, the question may not have been asked sincerely.", "Рубеус в первом доме: по старому правилу вопрос мог быть задан неискренне."),
  "cauda-first": L("დრაკონის კუდი პირველ სახლში: შესაძლოა, გადაწყვეტილება უკვე მიღებულია და პასუხი არ მოისმინება.", "Cauda Draconis in the first house: the decision may already be made, and the answer may not be heard.", "Хвост дракона в первом доме: решение, возможно, уже принято, и ответ не будет услышан."),
  "populus-first-rubeus-eleventh": L("პოპულუსი პირველში და რუბეუსი მეთერთმეტეში: ტრადიციით — კითხვა შესაძლოა გამოგონილია.", "Populus in the first and Rubeus in the eleventh: by tradition, the question may be a made-up one.", "Популус в первом и Рубеус в одиннадцатом: по традиции вопрос может быть выдуманным."),
  cautionNote: L("გრირის რჩევით, კითხვა არ წყდება — ეს თავის თავთან გულწრფელობის შემოწმების საბაბია (გრირი 2009, გვ. 102–103).", "Greer advises the reading need not stop; treat it as a prompt for honesty with yourself (Greer 2009, pp. 102–103).", "По совету Грира чтение не прерывается — это повод проверить честность с собой (Грир 2009, с. 102–103)."),
  readRtl: L("ფარი იკითხება მარჯვნიდან მარცხნივ: პირველი დედა მარჯვნივ დგას.", "The shield reads right to left: the First Mother stands on the right.", "Щит читается справа налево: Первая Мать стоит справа."),
};
const FIGURE_NAME: Record<string, Record<Lang, string>> = {
  via: L("გზა", "The Way", "Путь"), populus: L("ხალხი", "The People", "Народ"), conjunctio: L("შეერთება", "Conjunction", "Соединение"),
  carcer: L("საპყრობილე", "Prison", "Темница"), "fortuna-major": L("დიდი ბედი", "Greater Fortune", "Большая удача"),
  "fortuna-minor": L("მცირე ბედი", "Lesser Fortune", "Малая удача"), acquisitio: L("შეძენა", "Gain", "Приобретение"),
  amissio: L("დანაკარგი", "Loss", "Утрата"), laetitia: L("სიხარული", "Joy", "Радость"), tristitia: L("მწუხარება", "Sorrow", "Печаль"),
  puella: L("გოგონა", "Girl", "Девушка"), puer: L("ბიჭი", "Boy", "Юноша"), rubeus: L("წითელი", "Red", "Красный"),
  albus: L("თეთრი", "White", "Белый"), "caput-draconis": L("დრაკონის თავი", "Dragon's Head", "Голова дракона"),
  "cauda-draconis": L("დრაკონის კუდი", "Dragon's Tail", "Хвост дракона"),
};
const ALL_IDS = Object.keys(FIGURE_NAME);
const latinOf = (id: string) => id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/** Figure drawn as points; `rows` may be partial (null = line not yet made). */
function Dots({ rows, size = 1 }: { rows: (1 | 2 | null)[]; size?: number }) {
  const d = 7 * size;
  return (
    <div aria-hidden style={{ display: "grid", gap: 3 * size, justifyItems: "center", margin: "var(--space-1) 0" }}>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "flex", gap: 10 * size, height: d }}>
          {r === null ? <span style={{ width: d * 2 + 10 * size, borderBottom: "1px dashed var(--border)" }} />
            : Array.from({ length: r }, (_, k) => <span key={k} style={{ width: d, height: d, borderRadius: "50%", background: "var(--accent)" }} />)}
        </div>
      ))}
    </div>
  );
}

function FigureTile({ f, label, lang, big }: { f: FigureInfo; label: string; lang: Lang; big?: boolean }) {
  return (
    <div className="geo-tile" data-big={big || undefined} title={`${f.latin} — ${FIGURE_NAME[f.id][lang]} · ${f.planet} · ${f.sign}`}>
      <div className="geo-tile__label">{label}</div>
      <Dots rows={f.rows} size={big ? 1.5 : 0.9} />
      <div className="geo-tile__name">{f.latin}</div>
      <div className="geo-tile__sub">{FIGURE_NAME[f.id][lang]}</div>
      {big && <div className="geo-tile__sub">{f.planet} · {f.sign}</div>}
    </div>
  );
}

// Visual only: where a tap mark sits in the strip (deterministic, so nothing here is random).
const markPos = (k: number) => ({ left: `${6 + ((k * 37) % 88)}%`, top: `${20 + ((k * 53) % 55)}%`, rotate: `${(k * 71) % 50 - 25}deg` });

export default function GeomancyPage() {
  const { lang } = useLang();
  const [mode, setMode] = useState<Mode>("tablet");
  const [taps, setTaps] = useState<number[]>(Array(16).fill(0));
  const [counts, setCounts] = useState<string[]>(Array(16).fill(""));
  const [mothers, setMothers] = useState<string[]>(["via", "via", "via", "via"]);
  const [res, setRes] = useState<Res | null>(null); const [busy, setBusy] = useState(false); const [error, setError] = useState<unknown>(null);

  const values = mode === "tablet" ? taps : counts.map((c) => (/^\d{1,2}$/.test(c) ? +c : 0));
  const linesValid = values.every((v) => v >= 1);
  const rowOf = (v: number): 1 | 2 | null => (v < 1 ? null : v % 2 === 1 ? 1 : 2);

  async function cast(e: React.FormEvent) {
    e.preventDefault();
    if (mode !== "figures" && !linesValid) return;
    setBusy(true); setError(null);
    try {
      setRes(await postJson<Res>("/api/geomancy/chart", mode === "figures" ? { mothers } : { counts: values }));
      setTimeout(() => document.getElementById("geo-result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    } catch (err) { setError(err); setRes(null); } finally { setBusy(false); }
  }

  const steps = [[T.s1t, T.s1, "?"], [T.s2t, T.s2, "⁙"], [T.s3t, T.s3, "●"], [T.s4t, T.s4, "⛉"]] as const;

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">Geomantia · ʿilm al-raml</p>
        <h1>{T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
      </header>

      <section aria-labelledby="geo-steps">
        <h2 id="geo-steps" className="overline" style={{ marginBottom: "var(--space-3)" }}>{T.stepsTitle[lang]}</h2>
        {(() => {
          // Illustrated steps (owner 2026-12-01): dots, odd/even, and the shield chart built from the four Mothers.
          const dots = (
            <svg viewBox="0 0 100 70" className="mini-board" aria-hidden>{Array.from({ length: 16 }, (_, r) => {
              const n = [7, 4, 9, 6, 5, 8, 3, 10, 6, 7, 4, 5, 9, 8, 6, 3][r];
              return <g key={r}>{Array.from({ length: n }, (_, k) => <circle key={k} cx={10 + k * 4} cy={4 + r * 4 + Math.floor(r / 4) * 0.8} r={1.1} fill="var(--accent)" />)}
                <text x={60} y={5.1 + r * 4 + Math.floor(r / 4) * 0.8} fontSize={3} fill="var(--text-muted)">{n} → {n % 2 ? "●" : "● ●"}</text></g>;
            })}</svg>);
          const fig = (
            <svg viewBox="0 0 100 40" className="mini-board" aria-hidden>{[1, 2, 1, 2].map((v, r) => (
              <g key={r}>{v === 1 ? <circle cx={50} cy={6 + r * 9} r={2.4} fill="var(--accent)" /> : <><circle cx={44} cy={6 + r * 9} r={2.4} fill="var(--accent)" /><circle cx={56} cy={6 + r * 9} r={2.4} fill="var(--accent)" /></>}</g>))}</svg>);
          const row = (n: number, y: number) => Array.from({ length: n }, (_, i) => ({ x: 50 + (i - (n - 1) / 2) * (88 / 8), y }));
          const shield = [...row(8, 14), ...row(4, 38), ...row(2, 62), ...row(1, 86)];
          const grp = (i: number) => (i < 4 ? 1 : i < 8 ? 0 : i < 12 ? 2 : i < 14 ? 3 : 4);
          const lab = ["IV", "III", "II", "I", "VIII", "VII", "VI", "V", "XII", "XI", "X", "IX", "B", "A", "⚖"];
          // Mothers I–IV sit on the right, Daughters V–VIII on the left (right-to-left, as the shield is drawn).
          const order = [4, 5, 6, 7, 0, 1, 2, 3, 8, 9, 10, 11, 12, 13, 14];
          const figs = [undefined, dots, fig,
            <MiniBoard key="s" slots={shield} aspect={0.62} cells={order.map((o) => ({ b: grp(o), label: lab[o] }))} bottom={({ ka: "დედები · ქალიშვილები · შვილიშვილები · მოწმეები · მსაჯული", en: "Mothers · Daughters · Nieces · Witnesses · Judge", ru: "Матери · Дочери · Племянницы · Свидетели · Судья" } as Record<string, string>)[lang]} />];
          return <StepCards steps={steps.map(([t, d], i) => ({ title: t[lang], text: d[lang], figure: figs[i] }))} />;
        })()}
      </section>

      <form className="card stack" onSubmit={cast} noValidate>
        <div role="tablist" className="geo-tabs">
          {(["tablet", "paper", "figures"] as const).map((m) => (
            <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => setMode(m)}>{T[m][lang]}</button>
          ))}
        </div>
        <p className="caption">{mode === "tablet" ? T.tabletHelp[lang] : mode === "paper" ? T.paperHelp[lang] : T.figuresHelp[lang]}</p>

        {mode !== "figures" ? (
          <div className="geo-mothers">
            {[0, 1, 2, 3].map((m) => (
              <fieldset key={m} className="geo-mother">
                <legend>{T.mother[lang]} {m + 1}</legend>
                <div className="geo-mother__body">
                  <div className="geo-lines">
                    {[0, 1, 2, 3].map((r) => {
                      const i = m * 4 + r;
                      return mode === "tablet" ? (
                        <div key={r} className="geo-strip-row">
                          <button type="button" className="geo-strip" aria-label={`${T.line[lang]} ${i + 1}`}
                            onClick={() => setTaps((x) => x.map((v, k) => (k === i ? Math.min(v + 1, 99) : v)))}>
                            {Array.from({ length: taps[i] }, (_, k) => <span key={k} className="geo-mark" style={markPos(k + i * 7)} />)}
                          </button>
                          <button type="button" className="geo-clear" aria-label={`↺ ${T.line[lang]} ${i + 1}`} disabled={!taps[i]}
                            onClick={() => setTaps((x) => x.map((v, k) => (k === i ? 0 : v)))}>↺</button>
                        </div>
                      ) : (
                        <label key={r} className="geo-count">
                          <span>{i + 1}</span>
                          <input className="input tabular" inputMode="numeric" value={counts[i]} aria-label={`${T.line[lang]} ${i + 1}`}
                            onChange={(e) => setCounts((c) => c.map((x, k) => (k === i ? e.target.value.replace(/\D/g, "").slice(0, 2) : x)))} />
                        </label>
                      );
                    })}
                  </div>
                  <Dots rows={[0, 1, 2, 3].map((r) => rowOf(values[m * 4 + r]))} size={1.1} />
                </div>
              </fieldset>
            ))}
          </div>
        ) : (
          <div className="geo-mothers">
            {[0, 1, 2, 3].map((m) => (
              <div className="field" key={m}>
                <label className="label" htmlFor={`gm${m}`}>{T.mother[lang]} {m + 1}</label>
                <select id={`gm${m}`} className="input" value={mothers[m]} onChange={(e) => setMothers((x) => x.map((v, k) => (k === m ? e.target.value : v)))}>
                  {ALL_IDS.map((id) => <option key={id} value={id}>{latinOf(id)} — {FIGURE_NAME[id][lang]}</option>)}
                </select>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "var(--space-3)", alignItems: "center" }}>
          <span>
            {mode === "tablet" && <button type="button" className="btn btn--ghost btn--sm" onClick={() => setTaps(Array(16).fill(0))}>{T.clearAll[lang]}</button>}
          </span>
          <span style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
            {mode !== "figures" && !linesValid && <span className="caption">{T.incomplete[lang]}</span>}
            <button className="btn btn--primary btn--lg" type="submit" disabled={busy || (mode !== "figures" && !linesValid)}>{T.cast[lang]}</button>
          </span>
        </div>
      </form>

      {error != null && <ReadingPanel error={error} />}
      {res && <Shield res={res} lang={lang} />}
    </div>
  );
}

function Shield({ res, lang }: { res: Res; lang: Lang }) {
  // Right to left, as on a geomantic shield: Mothers 1–4 then Daughters 1–4 across the top.
  const top = [...res.mothers.map((f, i) => [f, `${T.mother[lang]} ${i + 1}`] as const), ...res.daughters.map((f, i) => [f, `${T.daughter[lang]} ${i + 1}`] as const)];
  return (
    <section id="geo-result" className="stack" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
      <div className="geo-shield-wrap">
        <div className="geo-shield">
          <div className="geo-shield__row geo-shield__row--8">{top.map(([f, l], i) => <FigureTile key={i} f={f} label={l} lang={lang} />)}</div>
          <div className="geo-shield__row geo-shield__row--4">{res.nieces.map((f, i) => <FigureTile key={i} f={f} label={`${T.niece[lang]} ${i + 1}`} lang={lang} />)}</div>
          <div className="geo-shield__row geo-shield__row--2">
            <FigureTile f={res.rightWitness} label={T.right[lang]} lang={lang} />
            <FigureTile f={res.leftWitness} label={T.left[lang]} lang={lang} />
          </div>
          <div className="geo-shield__row geo-shield__row--1">
            <FigureTile f={res.judge} label={`${T.judge[lang]} · ${res.judge.bartholomew === "favourable" ? T.fav[lang] : T.unfav[lang]}`} lang={lang} big />
          </div>
        </div>
        <aside className="geo-reconciler"><FigureTile f={res.reconciler} label={T.reconciler[lang]} lang={lang} /></aside>
      </div>
      {res.cautions.length > 0 && (
        <div className="card" role="note" style={{ borderColor: "color-mix(in srgb, var(--fire) 50%, transparent)" }}>
          <strong>{T.cautionTitle[lang]}</strong>
          <ul style={{ margin: "var(--space-2) 0 0" }}>{res.cautions.map((c) => <li key={c}>{T[c][lang]}</li>)}</ul>
          <p className="caption" style={{ margin: "var(--space-2) 0 0" }}>{T.cautionNote[lang]}</p>
        </div>
      )}
      <p className="caption">{T.readRtl[lang]} {T.judgeCheck[lang]} {res.checks.judgeEven ? "✓" : "✗"} · {T.source[lang]}</p>

      {res.access === "guest" ? <LoginPrompt /> : (
        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>{T.houses[lang]}</h2>
          <div className="geo-houses">
            {res.houses.map((f, i) => <FigureTile key={i} f={f} label={`${T.house[lang]} ${i + 1}`} lang={lang} />)}
          </div>
          {res.passing.length > 0 && (
            <p style={{ marginTop: "var(--space-3)" }}>{T.passing[lang]}: {res.passing.map((p) => `${FIGURE_NAME[p.figure][lang]} (${p.houses.join(", ")})`).join(" · ")}</p>
          )}
        </section>
      )}
    </section>
  );
}
