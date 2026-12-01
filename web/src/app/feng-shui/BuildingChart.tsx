"use client";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { natalChart, periodOf, type Dir, type Palace } from "@/lib/engines/fengshui/fengshui";

/** The building's natal Flying Star chart (Skinner ch. 9, Full Method), South at the top as in Chinese practice. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const GRID: Palace[][] = [["SE", "S", "SW"], ["E", "C", "W"], ["NE", "N", "NW"]];
const DIR: Record<Dir, T3> = { N: L("ჩრდ.", "N", "С"), NE: L("ჩრდ.-აღმ.", "NE", "СВ"), E: L("აღმ.", "E", "В"), SE: L("სამხ.-აღმ.", "SE", "ЮВ"), S: L("სამხ.", "S", "Ю"), SW: L("სამხ.-დას.", "SW", "ЮЗ"), W: L("დას.", "W", "З"), NW: L("ჩრდ.-დას.", "NW", "СЗ") };
const T = {
  title: L("შენობის მფრინავი ვარსკვლავების რუკა", "Your building's Flying Star chart", "Карта Летящих звёзд твоего дома"),
  lead: L("შეიყვანე აშენების (ან ბოლო სრული რემონტის/შესახლების) წელი და ფასადის (Facing) მიმართულება კომპასით გრადუსებში. რუკა სკინერის „სრული მეთოდით“ აიგება: ცენტრში პერიოდის ვარსკვლავი, ზედა მარცხნივ — მთის (Sitting) ვარსკვლავი (ურთიერთობები, ჯანმრთელობა), ზედა მარჯვნივ — წყლის (Facing) ვარსკვლავი (ფინანსები, კარიერა).",
    "Enter the year of construction (or of the last full renovation / moving in) and the facing direction in compass degrees. The chart is built by Skinner's “Full Method”: the Period Star in the centre, the Mountain (Sitting) Star top left (relationships, health), the Water (Facing) Star top right (money, career).",
    "Введи год постройки (или последнего капремонта / заселения) и направление фасада (Facing) в градусах по компасу. Карта строится «полным методом» Скиннера: в центре звезда периода, слева вверху — звезда Горы (Sitting; отношения, здоровье), справа вверху — звезда Воды (Facing; деньги, карьера)."),
  year: L("წელი", "Year", "Год"), deg: L("ფასადი, გრადუსი", "Facing, degrees", "Фасад, градусы"),
  period: L("პერიოდი", "Period", "Период"), facing: L("ფასადი", "Facing", "Фасад"), sitting: L("ზურგი", "Sitting", "Тыл"),
  fwd: L("წინ", "forward", "вперёд"), back: L("უკუსვლით", "backward", "назад"), mountain: L("მთის ვარსკვლავი", "Mountain star", "Звезда Горы"), water: L("წყლის ვარსკვლავი", "Water star", "Звезда Воды"),
  prominent: L("მიმდინარე პერიოდის (9) ვარსკვლავი — „გამორჩეული“, ძლიერი", "The current period's star (9) — “prominent”, strong", "Звезда текущего периода (9) — «выдающаяся», сильная"),
  dbl: L("ორივე {n} ფასადის სასახლეშია — „ორმაგი ფასადი“ (წყლისთვის ხელსაყრელი, თუ წინ ღია სივრცე ან წყალია).", "Both {n}s meet in the facing palace — “double facing” (good for wealth if there is open space or water in front).", "Обе {n} во дворце фасада — «двойной фасад» (благоприятно для денег, если впереди открытое пространство или вода)."),
  dbls: L("ორივე {n} ზურგის სასახლეშია — „ორმაგი ზურგი“ (ხელსაყრელია, თუ უკან მაღალი შენობა ან მთაა).", "Both {n}s meet in the sitting palace — “double sitting” (good if there is a tall building or hill behind).", "Обе {n} во дворце тыла — «двойной тыл» (благоприятно, если сзади высокое здание или холм)."),
  rule: L("წესები: სკინერი, Flying Star Feng Shui, თ. 9 („სრული მეთოდი“): კენტი ვარსკვლავი 1-ელ ქვესექტორში წინ მიფრინავს, 2-ე და მე-3-ში უკან; ლუწი — პირიქით; 5 პერიოდის ლუწ-კენტობას იღებს. ქვესექტორები — 24 მთა, თითო 15°.", "Rules: Skinner, Flying Star Feng Shui, ch. 9 (“Full Method”): an odd star flies forward in sub-sector 1 and backward in 2 and 3; an even star the reverse; a 5 takes the period's parity. Sub-sectors are the 24 Mountains, 15° each.", "Правила: Скиннер, Flying Star Feng Shui, гл. 9 («полный метод»): нечётная звезда в 1-м подсекторе летит вперёд, во 2-м и 3-м — назад; чётная — наоборот; 5 берёт чётность периода. Подсекторы — 24 Горы по 15°."),
};

const DIRS8: Dir[] = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
const P = {
  title: L("ბინის გეგმა ბა-გუით", "Floor plan with the bagua", "План квартиры с багуа"),
  lead: L("ატვირთე ბინის ან სახლის გეგმა (სურათი რჩება მხოლოდ შენს ბრაუზერში და არსად იგზავნება) და მიუთითე, რომელ მხარეს უყურებს გეგმის ზედა კიდე კომპასით. გეგმაზე დაიდება ცხრა სასახლის ბადე იმავე ვარსკვლავებით. ბადე გეგმის მთელ მართკუთხედზეა გაწელილი — რთული ფორმის ბინაში დახატე ძირითადი მართკუთხედი.", "Upload a floor plan of your flat or house (the image stays in your browser and is sent nowhere) and say which compass direction the top edge of the plan faces. The nine-palace grid with the same stars is laid over the plan. The grid spans the whole rectangle of the image — for an irregular plan, crop to the main rectangle.", "Загрузи план квартиры или дома (изображение остаётся только в твоём браузере и никуда не отправляется) и укажи, куда по компасу смотрит верхний край плана. На план ляжет сетка девяти дворцов с теми же звёздами. Сетка растягивается на весь прямоугольник изображения — для сложной формы обрежь основной прямоугольник."),
  file: L("გეგმის სურათი", "Plan image", "Изображение плана"), top: L("გეგმის ზედა კიდე უყურებს", "Top edge of the plan faces", "Верхний край плана смотрит на"),
};
/** Lo Shu over an uploaded plan: each cell's compass direction follows from the direction the plan's top edge faces. */
function PlanOverlay({ chart }: { chart: ReturnType<typeof natalChart> }) {
  const { lang } = useLang();
  const [url, setUrl] = useState<string | null>(null), [top, setTop] = useState<Dir>("N");
  const topDeg = DIRS8.indexOf(top) * 45;
  const cells = [0, 1, 2].flatMap((r) => [0, 1, 2].map((col) => {
    const dx = col - 1, dy = 1 - r;
    if (!dx && !dy) return "C" as Palace;
    const theta = (Math.atan2(dx, dy) * 180) / Math.PI;
    return DIRS8[Math.round((((topDeg + theta) % 360) + 360) % 360 / 45) % 8] as Palace;
  }));
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)", borderTop: "1px solid var(--border)", paddingTop: "var(--space-4)" }}>
      <h3 style={{ margin: 0 }}>{P.title[lang]}</h3>
      <p className="caption" style={{ margin: 0 }}>{P.lead[lang]}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", alignItems: "end" }}>
        <label className="field"><span className="label">{P.file[lang]}</span>
          <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) { if (url) URL.revokeObjectURL(url); setUrl(URL.createObjectURL(f)); } }} /></label>
        <label className="field" style={{ minWidth: 160 }}><span className="label">{P.top[lang]}</span>
          <select className="input" value={top} onChange={(e) => setTop(e.target.value as Dir)}>{DIRS8.map((d) => <option key={d} value={d}>{DIR[d][lang]}</option>)}</select></label>
      </div>
      {url && <div className="fs-plan">
        <img src={url} alt="" />
        <div className="fs-plan__grid">{cells.map((p, i) => (
          <div key={i} className={p === chart.facing.palace ? "fs-facing" : undefined}>
            <span><b>{chart.mountain[p]}</b> {chart.base[p]} <b>{chart.water[p]}</b></span>
            <small>{p === "C" ? "·" : DIR[p as Dir][lang]}</small>
          </div>))}</div>
      </div>}
    </div>
  );
}

export function BuildingChart() {
  const { lang } = useLang();
  const [year, setYear] = useState(2005), [deg, setDeg] = useState(180);
  const ok = year >= 1864 && year <= 2183 && deg >= 0 && deg < 360;
  const c = useMemo(() => (ok ? natalChart(periodOf(year), deg) : null), [year, deg, ok]);
  const notes: string[] = [];
  if (c) {
    for (const n of new Set([c.period, 9])) {
      if (c.mountain[c.facing.palace] === n && c.water[c.facing.palace] === n) notes.push(T.dbl[lang].replace("{n}", String(n)));
      if (c.mountain[c.sitting.palace] === n && c.water[c.sitting.palace] === n) notes.push(T.dbls[lang].replace("{n}", String(n)));
    }
  }
  return (
    <section className="card stack" id="building" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{T.title[lang]}</h2>
      <p style={{ margin: 0 }}>{T.lead[lang]}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", alignItems: "end" }}>
        <label className="field" style={{ minWidth: 120 }}><span className="label">{T.year[lang]}</span>
          <input className="input" type="number" min={1864} max={2183} value={year} onChange={(e) => setYear(Number(e.target.value))} /></label>
        <label className="field" style={{ minWidth: 140 }}><span className="label">{T.deg[lang]}</span>
          <input className="input" type="number" min={0} max={359.9} step={0.5} value={deg} onChange={(e) => setDeg(Number(e.target.value))} /></label>
      </div>
      {c && <>
        <p style={{ margin: 0 }}>{T.period[lang]}: <strong>{c.period}</strong> · {T.facing[lang]}: <strong>{DIR[c.facing.palace][lang]}{c.facing.sub}</strong> · {T.sitting[lang]}: <strong>{DIR[c.sitting.palace][lang]}{c.sitting.sub}</strong></p>
        <p className="caption" style={{ margin: 0 }}>{T.mountain[lang]} {c.mountain.C} ({c.mountainYang ? T.fwd[lang] : T.back[lang]}) · {T.water[lang]} {c.water.C} ({c.waterYang ? T.fwd[lang] : T.back[lang]})</p>
        <div className="fs-natal">{GRID.flat().map((p) => (
          <div key={p} className={p === c.facing.palace ? "fs-facing" : p === c.sitting.palace ? "fs-sitting" : undefined}>
            <span className="fs-m" data-hot={c.mountain[p] === 9 || undefined}>{c.mountain[p]}</span>
            <span className="fs-w" data-hot={c.water[p] === 9 || undefined}>{c.water[p]}</span>
            <b>{c.base[p]}</b>
            <small>{p === "C" ? "·" : DIR[p as Dir][lang]}{p === c.facing.palace ? " ↑" : ""}</small>
          </div>))}</div>
        <p className="caption" style={{ margin: 0 }}><span className="fs-hot-key">9</span> {T.prominent[lang]}</p>
        {notes.map((n, i) => <p key={i} style={{ margin: 0 }}>{n}</p>)}
        <PlanOverlay chart={c} />
      </>}
      <p className="caption" style={{ margin: 0 }}>{T.rule[lang]}</p>
    </section>
  );
}
