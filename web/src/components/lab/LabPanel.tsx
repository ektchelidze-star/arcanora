"use client";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { LoginPrompt } from "@/components/LoginPrompt";
import { ApiError, postJson } from "@/lib/client";
import { BODY_NAME, SIGN_NAME, ASPECT_NAME, type T3 } from "@/data/names";
import { SIGN_IDS, BODY_GLYPH, type BodyId } from "@/data/correspondences";
import type { Lang } from "@/lib/i18n";

type Birth = Record<string, unknown>;
const t3 = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

const MODULES = ["houses", "transits", "solar-return", "lunar-return", "progressions", "profections", "zodiacal-releasing", "synastry"] as const;
type Module = (typeof MODULES)[number];
const GUEST: Module[] = ["houses", "transits", "profections"];

/** What each lab module is for (owner 2026-12-01: more explanation). */
const HELP: Record<string, T3> = {
  houses: t3("სახლები ცას თორმეტ ნაწილად ყოფს — ცხოვრების თორმეტ სფეროდ (სხეული, ფული, სახლი, ურთიერთობა…). სხვადასხვა სისტემა ამ საზღვრებს სხვადასხვაგვარად ითვლის: მთლიანი ნიშნები — ყველაზე ძველი, პლაციდუსი — ყველაზე გავრცელებული, რეგიომონტანუსი — ჰორარული ასტროლოგიის კლასიკა. შეადარე, რომელ სახლში ხვდება პლანეტა სხვადასხვა სისტემით.", "Houses divide the sky into twelve parts — twelve areas of life (body, money, home, partners…). Systems draw these borders differently: whole sign is the oldest, Placidus the most common, Regiomontanus the classic of horary. Compare which house a planet falls in under each.", "Дома делят небо на двенадцать частей — двенадцать сфер жизни (тело, деньги, дом, партнёрство…). Системы проводят границы по-разному: целые знаки — самая древняя, Плацидус — самая распространённая, Региомонтан — классика хорара. Сравни, в какой дом попадает планета в каждой."),
  transits: t3("ტრანზიტები ახლანდელი ცის პლანეტების ასპექტებია შენს ნატალურ რუკასთან. ისინი აჩვენებს, რომელი თემა აქტიურდება ამ პერიოდში: ნელი პლანეტები (იუპიტერი, სატურნი) — გრძელვადიან ეტაპებს, სწრაფები — დღეებსა და კვირებს.", "Transits are aspects of today's planets to your birth chart. They show which themes are activated now: slow planets (Jupiter, Saturn) mark long phases, fast ones days and weeks.", "Транзиты — аспекты нынешних планет к твоей натальной карте. Они показывают, какие темы активны сейчас: медленные планеты (Юпитер, Сатурн) — долгие этапы, быстрые — дни и недели."),
  "solar-return": t3("მზის დაბრუნება ის მომენტია, როცა მზე ზუსტად შენი დაბადების გრადუსს უბრუნდება — წელიწადში ერთხელ, დაბადების დღესთან ახლოს. ამ მომენტის რუკა ტრადიციულად მომავალი წლის მთავარ თემებს აჩვენებს.", "The solar return is the moment the Sun comes back to its exact birth degree — once a year, near your birthday. Its chart traditionally shows the main themes of the coming year.", "Соляр — момент, когда Солнце возвращается в точный градус рождения, раз в год около дня рождения. Его карта традиционно показывает главные темы наступающего года."),
  "lunar-return": t3("მთვარის დაბრუნება ყოველ ~27 დღეში ხდება, როცა მთვარე დაბადების გრადუსს უბრუნდება. ის თვის ემოციურ ტონსა და ყოველდღიურ თემებს აჩვენებს.", "The lunar return happens every ~27 days when the Moon returns to its birth degree. It shows the month's emotional tone and everyday themes.", "Лунар наступает каждые ~27 дней, когда Луна возвращается в градус рождения. Он показывает эмоциональный тон месяца и бытовые темы."),
  progressions: t3("მეორადი პროგრესიები სიმბოლური დროა: დაბადების შემდეგ ყოველი დღე ცხოვრების ერთ წელს უდრის. პროგრესირებული მთვარე და მზე შინაგან ზრდასა და პიროვნების ნელ ცვლილებებს აჩვენებს.", "Secondary progressions are symbolic time: each day after birth equals one year of life. The progressed Moon and Sun show inner growth and slow changes of the personality.", "Вторичные прогрессии — символическое время: каждый день после рождения равен году жизни. Прогрессивные Луна и Солнце показывают внутренний рост и медленные перемены личности."),
  profections: t3("წლიური პროფექცია ელინისტური ტექნიკაა: ყოველ წელს ასცენდენტი ერთი ნიშნით წინ „გადადის“. ნიშანი, რომელზეც წელი მოდის, და მისი მმართველი („წლის მმართველი“) ამ წლის მთავარ თემასა და პლანეტას აჩვენებს.", "Annual profections are a Hellenistic technique: each year the Ascendant moves on one sign. The sign the year falls on and its ruler (the “lord of the year”) show the year's main theme and planet.", "Годовые профекции — эллинистическая техника: каждый год асцендент сдвигается на один знак. Знак года и его управитель («управитель года») показывают главную тему и планету года."),
  "zodiacal-releasing": t3("ზოდიაქოს გათავისუფლება ველენსის (II ს.) მეთოდია, რომელიც ცხოვრებას თავებად ყოფს ბედისა და სულის ლოტებიდან. ის აჩვენებს, როდის იწყება და მთავრდება ცხოვრების დიდი პერიოდები და როდის დგება მათი პიკი.", "Zodiacal releasing is Vettius Valens' (2nd c.) method that divides life into chapters from the Lots of Fortune and Spirit. It shows when the great periods of life begin, end and peak.", "Зодиакальное освобождение — метод Веттия Валента (II в.), делящий жизнь на главы от Жребиев Фортуны и Духа. Он показывает, когда начинаются, заканчиваются и достигают пика большие периоды жизни."),
  synastry: t3("სინასტრია ორი რუკის შედარებაა: ერთი ადამიანის პლანეტები მეორის რუკაში. კომპოზიტი ორი რუკის შუა წერტილებიდან აგებული ერთი რუკაა — თავად ურთიერთობის რუკა.", "Synastry compares two charts: one person's planets in the other's chart. The composite is a single chart built from the midpoints of both — the chart of the relationship itself.", "Синастрия сравнивает две карты: планеты одного человека в карте другого. Композит — единая карта из средних точек обеих — карта самих отношений."),
};
const L: Record<string, T3> = {
  title: t3("ასტროლოგიის ლაბორატორია", "Astrology Lab", "Астрологическая лаборатория"),
  houses: t3("სახლების სისტემები", "House systems", "Системы домов"),
  transits: t3("ტრანზიტები", "Transits", "Транзиты"),
  "solar-return": t3("მზის დაბრუნება", "Solar return", "Соляр"),
  "lunar-return": t3("მთვარის დაბრუნება", "Lunar returns", "Лунары"),
  progressions: t3("პროგრესიები", "Progressions", "Прогрессии"),
  profections: t3("პროფექციები", "Profections", "Профекции"),
  "zodiacal-releasing": t3("ზოდიაქოს გათავისუფლება", "Zodiacal releasing", "Зодиакальное освобождение"),
  synastry: t3("სინასტრია და კომპოზიტი", "Synastry & composite", "Синастрия и композит"),
  run: t3("გამოთვლა", "Calculate", "Рассчитать"),
  from: t3("დან", "From", "С"), to: t3("მდე", "To", "По"), year: t3("წელი", "Year", "Год"), at: t3("თარიღი", "Date", "Дата"),
  system: t3("სისტემა", "System", "Система"), method: t3("მეთოდი", "Method", "Метод"),
  fortune: t3("ბედის ლოტი", "Lot of Fortune", "Жребий Фортуны"), spirit: t3("სულის ლოტი", "Lot of Spirit", "Жребий Духа"),
  peak: t3("პიკი", "peak", "пик"), lb: t3("კავშირის გახსნა", "loosing of the bond", "освобождение связи"),
  stations: t3("სტაციები", "Stations", "Стационары"), retro: t3("რეტროგრადი", "retrograde", "ретроградный"), direct: t3("პირდაპირი", "direct", "директный"),
  moment: t3("ზუსტი მომენტი", "Exact moment", "Точный момент"), lord: t3("წლის პატრონი", "Lord of the year", "Управитель года"),
  partner: t3("პარტნიორის მონაცემები: თარიღი, დრო (UTC-ის ზონა იგივე)", "Partner: date, time (same time zone)", "Партнёр: дата, время (тот же пояс)"),
  composite: t3("კომპოზიტი (შუა წერტილები)", "Composite (midpoints)", "Композит (средние точки)"),
  intercepted: t3("ჩაკეტილი ნიშნები", "Intercepted signs", "Перехваченные знаки"),
  none: t3("არ არის", "none", "нет"), limited: t3("სტუმრისთვის: მომდევნო 30 დღე. სრული დიაპაზონი ანგარიშით.", "Guests: the next 30 days. Full ranges with an account.", "Для гостей: ближайшие 30 дней. Полный диапазон — с учётной записью."),
};

const SYS: Record<string, T3> = {
  placidus: t3("პლაციდუსი", "Placidus", "Плацидус"), "whole-sign": t3("მთლიანი ნიშანი", "Whole sign", "Целый знак"),
  equal: t3("თანაბარი", "Equal", "Равнодомная"), porphyry: t3("პორფირიოსი", "Porphyry", "Порфирий"),
  regiomontanus: t3("რეგიომონტანუსი", "Regiomontanus", "Региомонтан"), campanus: t3("კამპანუსი", "Campanus", "Кампанус"),
  koch: t3("კოხი", "Koch", "Кох"), alcabitius: t3("ალკაბიციუსი", "Alcabitius", "Алькабиций"),
};

const bodyName = (n: string, lang: Lang) => BODY_NAME[n.toLowerCase()]?.[lang] ?? n;
const signName = (en: string, lang: Lang) => { const id = SIGN_IDS.find((s) => SIGN_NAME[s].en === en); return id ? SIGN_NAME[id][lang] : en; };
const signOfLon = (lon: number, lang: Lang) => SIGN_NAME[SIGN_IDS[Math.floor(((lon % 360) + 360) % 360 / 30)]][lang];
const dm = (lon: number) => { const d = (((lon % 360) + 360) % 360) % 30; const g = Math.floor(d); return `${g}°${String(Math.floor((d - g) * 60)).padStart(2, "0")}′`; };
const fmtDate = (iso: string, lang: Lang, time = true) => new Date(iso).toLocaleString(lang === "ka" ? "ka-GE" : lang === "ru" ? "ru-RU" : "en-GB", { dateStyle: "medium", ...(time ? { timeStyle: "short" } : {}) });

export function LabPanel({ birth }: { birth: Birth }) {
  const { lang, user } = useLang();
  const [mod, setMod] = useState<Module>("houses");
  const [params, setParams] = useState<Record<string, string>>({ system: "regiomontanus", year: String(new Date().getFullYear()), at: new Date().toISOString().slice(0, 10), lot: "fortune" });
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const locked = !user && !GUEST.includes(mod);
  const set = (k: string, v: string) => setParams((p) => ({ ...p, [k]: v }));

  async function run() {
    setBusy(true); setErr(null); setResult(null);
    const body: Record<string, unknown> = { module: mod, birth };
    if (mod === "houses") body.system = params.system;
    if (mod === "transits") { if (params.from) body.from = params.from; if (params.to) body.to = params.to; }
    if (mod === "solar-return") body.year = Number(params.year);
    if (mod === "lunar-return") { body.from = params.from || new Date().toISOString().slice(0, 10); body.to = params.to || new Date(Date.now() + 120 * 86400_000).toISOString().slice(0, 10); }
    if (mod === "progressions") body.at = params.at;
    if (mod === "zodiacal-releasing") body.lot = params.lot;
    if (mod === "synastry") body.partner = { ...birth, date: params.pdate, time: params.ptime || undefined, timeAccuracy: params.ptime ? "exact" : "unknown" };
    try { setResult(await postJson<Record<string, unknown>>("/api/lab", body)); }
    catch (e) { setErr(e instanceof ApiError ? e.code : String(e)); }
    finally { setBusy(false); }
  }

  const input = (k: string, type = "date", label: T3 = L[k]) => (
    <div className="field"><label className="label" htmlFor={`lab-${k}`}>{label[lang]}</label>
      <input id={`lab-${k}`} type={type} className="input" value={params[k] ?? ""} onChange={(e) => set(k, e.target.value)} /></div>
  );

  return (
    <section className="card stack" aria-labelledby="lab-h" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
      <h2 id="lab-h" style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{L.title[lang]}</h2>
      <div role="tablist" style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-1)" }}>
        {MODULES.map((m) => (
          <button key={m} role="tab" aria-selected={mod === m} className={`btn btn--sm ${mod === m ? "btn--secondary" : "btn--ghost"}`}
            onClick={() => { setMod(m); setResult(null); setErr(null); }} style={mod === m ? { borderColor: "var(--accent)", color: "var(--accent)" } : undefined}>
            {L[m][lang]}{!user && !GUEST.includes(m) ? " ✦" : ""}
          </button>
        ))}
      </div>

      {HELP[mod] && <p style={{ margin: 0 }}>{HELP[mod][lang]}</p>}
      {locked ? <LoginPrompt /> : (
        <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 12rem), 1fr))", alignItems: "end" }}>
          {mod === "houses" && (
            <div className="field"><label className="label" htmlFor="lab-sys">{L.system[lang]}</label>
              <select id="lab-sys" className="select" value={params.system} onChange={(e) => set("system", e.target.value)}>
                {Object.keys(SYS).map((s) => <option key={s} value={s}>{SYS[s][lang]}</option>)}
              </select></div>
          )}
          {mod === "transits" && user && <>{input("from")}{input("to")}</>}
          {mod === "solar-return" && input("year", "number")}
          {mod === "lunar-return" && <>{input("from")}{input("to")}</>}
          {mod === "progressions" && input("at")}
          {mod === "zodiacal-releasing" && (
            <div className="field"><span className="label">{L.fortune[lang]} / {L.spirit[lang]}</span>
              <div style={{ display: "flex", gap: "var(--space-2)" }}>
                {(["fortune", "spirit"] as const).map((l) => <button key={l} type="button" className={`btn btn--sm ${params.lot === l ? "btn--secondary" : "btn--ghost"}`} onClick={() => set("lot", l)}>{L[l][lang]}</button>)}
              </div></div>
          )}
          {mod === "synastry" && <>{input("pdate", "date", L.partner)}{input("ptime", "time", t3("დრო", "Time", "Время"))}</>}
          <div><button className="btn btn--primary" onClick={run} disabled={busy || (mod === "synastry" && !params.pdate)}>{busy ? "…" : L.run[lang]}</button></div>
        </div>
      )}

      {err && <p role="alert" style={{ color: "var(--danger)", margin: 0 }}>{err}</p>}
      {result && <LabResult mod={mod} r={result} />}
    </section>
  );
}

function LabResult({ mod, r }: { mod: Module; r: Record<string, unknown> }) {
  const { lang } = useLang();
  const any = r as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  const methodLine = <p className="caption" style={{ margin: 0 }}>{L.method[lang]}: {String(any.method)}</p>;

  if (mod === "houses") return (
    <div className="stack">{methodLine}
      {any.cusps ? (
        <>
          <table className="data"><tbody>
            {(any.cusps as number[]).map((c, i) => <tr key={i}><td>{i + 1}</td><td className="tabular">{dm(c)} {signOfLon(c, lang)}</td>
              <td>{(any.placements as { name: string; house: number }[]).filter((p) => p.house === i + 1).map((p) => <span key={p.name} className="glyph" title={bodyName(p.name, lang)} style={{ marginInlineEnd: 6 }}>{BODY_GLYPH[p.name.toLowerCase() as BodyId]}</span>)}</td></tr>)}
          </tbody></table>
          <p className="caption">{L.intercepted[lang]}: {(any.intercepted as number[]).length ? (any.intercepted as number[]).map((s) => SIGN_NAME[SIGN_IDS[s]][lang]).join(", ") : L.none[lang]}</p>
        </>
      ) : <p>—</p>}
    </div>
  );

  if (mod === "transits") return (
    <div className="stack">{methodLine}
      {any.limited && <p className="caption">{L.limited[lang]}</p>}
      <table className="data"><tbody>
        {(any.events as any[]).map((e, i) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
          <tr key={i}><td className="tabular">{fmtDate(e.time, lang)}</td><td>{bodyName(e.transiting, lang)}{e.retrograde ? " ℞" : ""}</td><td>{ASPECT_NAME[e.aspect]?.[lang] ?? e.aspect}</td><td>{bodyName(e.natal, lang)}</td><td>{e.cycle ? <span className="badge">{e.cycle}</span> : null}</td></tr>
        ))}
      </tbody></table>
      {(any.stations as any[]).length > 0 && <> {/* eslint-disable-line @typescript-eslint/no-explicit-any */}
        <h4 style={{ margin: 0 }}>{L.stations[lang]}</h4>
        <ul className="small" style={{ margin: 0 }}>{(any.stations as any[]).map((s, i) => <li key={i}>{fmtDate(s.time, lang)} · {bodyName(s.planet, lang)} · {s.kind === "retrograde" ? L.retro[lang] : L.direct[lang]} · {dm(s.lon)} {signOfLon(s.lon, lang)}</li>)}</ul> {/* eslint-disable-line @typescript-eslint/no-explicit-any */}
      </>}
    </div>
  );

  if (mod === "solar-return") return (
    <div className="stack">{methodLine}
      <p><strong>{L.moment[lang]}:</strong> <span className="tabular">{fmtDate(any.moment, lang)}</span> (UTC {String(any.moment).slice(0, 16).replace("T", " ")})</p>
      {any.chart.angles && <p>ASC {any.chart.angles.formatted.ascendant} · MC {any.chart.angles.formatted.midheaven}</p>}
      <table className="data"><tbody>{(any.chart.planets as any[]).map((p) => <tr key={p.name}><td>{bodyName(p.name, lang)}</td><td className="tabular">{p.formatted}{p.retrograde ? " ℞" : ""}</td><td>{p.house ?? "—"}</td></tr>)}</tbody></table> {/* eslint-disable-line @typescript-eslint/no-explicit-any */}
    </div>
  );

  if (mod === "lunar-return") return (
    <div className="stack">{methodLine}
      <table className="data"><tbody>{(any.returns as any[]).map((x, i) => <tr key={i}><td className="tabular">{fmtDate(x.moment, lang)}</td><td>ASC {x.ascendant ?? "—"}</td><td>☽ {x.moonHouse ?? "—"}</td></tr>)}</tbody></table> {/* eslint-disable-line @typescript-eslint/no-explicit-any */}
    </div>
  );

  if (mod === "progressions") return (
    <div className="stack">{methodLine}
      <p className="caption">{fmtDate(any.chart.progressedDate, lang)} · ☽/☉ {Math.round(any.chart.lunarPhase.angle)}° ({any.chart.lunarPhase.phase})</p>
      <table className="data"><tbody>{(any.chart.planets as any[]).map((p) => <tr key={p.name}><td>{bodyName(p.name, lang)}</td><td className="tabular">{dm(p.lon)} {signOfLon(p.lon, lang)}{p.retrograde ? " ℞" : ""}</td></tr>)}</tbody></table> {/* eslint-disable-line @typescript-eslint/no-explicit-any */}
      {any.chart.mc !== null && <p className="small">MC {dm(any.chart.mc)} {signOfLon(any.chart.mc, lang)} · ASC {dm(any.chart.asc)} {signOfLon(any.chart.asc, lang)}</p>}
      <ul className="small" style={{ margin: 0 }}>{(any.events as any[]).map((e, i) => <li key={i}><span className="tabular">{fmtDate(e.time, lang, false)}</span> · {bodyName(e.body, lang)} · {e.kind === "ingress" ? signName(e.detail, lang) : e.detail}</li>)}</ul> {/* eslint-disable-line @typescript-eslint/no-explicit-any */}
    </div>
  );

  if (mod === "profections") return (
    <div className="stack">{methodLine}
      {any.current && <p><strong>{L.lord[lang]}:</strong> {bodyName(any.current.lordOfYear, lang)} · {signName(any.current.sign, lang)} · {any.current.house} {any.lordNatal ? `· ${any.lordNatal.formatted}` : ""}</p>}
      <table className="data"><tbody>{((any.timeline ?? []) as any[]).slice(0, 40).map((p) => <tr key={p.age} style={any.current?.age === p.age ? { color: "var(--accent)" } : undefined}><td>{p.age}</td><td className="tabular">{fmtDate(p.start, lang, false)}</td><td>{p.house}</td><td>{signName(p.sign, lang)}</td><td>{bodyName(p.lordOfYear, lang)}</td></tr>)}</tbody></table> {/* eslint-disable-line @typescript-eslint/no-explicit-any */}
    </div>
  );

  if (mod === "zodiacal-releasing") return <ZrTimeline r={any} />;

  return (
    <div className="stack">{methodLine}
      <table className="data"><tbody>{(any.aspects as any[]).slice(0, 30).map((a, i) => <tr key={i}><td>{bodyName(a.a, lang)}</td><td>{ASPECT_NAME[a.aspect]?.[lang]}</td><td>{bodyName(a.b, lang)}</td><td className="tabular">{a.orb}°</td></tr>)}</tbody></table> {/* eslint-disable-line @typescript-eslint/no-explicit-any */}
      <h4 style={{ margin: 0 }}>{L.composite[lang]}</h4>
      <p className="small">{(any.composite as any[]).map((c) => `${bodyName(c.name, lang)} ${dm(c.lon)} ${signOfLon(c.lon, lang)}`).join(" · ")}</p> {/* eslint-disable-line @typescript-eslint/no-explicit-any */}
    </div>
  );
}

/** Zodiacal releasing timeline: L1 bars across the life, L2/L3 of the current period below. */
function ZrTimeline({ r }: { r: any }) { // eslint-disable-line @typescript-eslint/no-explicit-any
  const { lang } = useLang();
  const periods = (r.periods ?? []) as any[]; // eslint-disable-line @typescript-eslint/no-explicit-any
  if (!periods.length) return <p>—</p>;
  const t0 = new Date(periods[0].start).getTime(), t1 = new Date(periods[periods.length - 1].end).getTime();
  const now = Date.now();
  const cur = periods.find((p) => new Date(p.start).getTime() <= now && new Date(p.end).getTime() > now) ?? periods[0];
  const pct = (iso: string) => ((new Date(iso).getTime() - t0) / (t1 - t0)) * 100;
  const bar = (p: any, key: string) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
    <div key={key} title={`${signName(p.sign, lang)} · ${fmtDate(p.start, lang, false)} – ${fmtDate(p.end, lang, false)}`}
      style={{ position: "absolute", left: `${pct(p.start)}%`, width: `${pct(p.end) - pct(p.start)}%`, top: 0, bottom: 0,
        background: p.peak ? "var(--accent)" : p.angularFromFortune ? "var(--accent-soft)" : "var(--surface)", borderInlineEnd: "1px solid var(--bg)" }} />
  );
  return (
    <div className="stack">
      <p className="caption" style={{ margin: 0 }}>{L.method[lang]}: {String(r.method)}</p>
      <div style={{ position: "relative", height: 28, borderRadius: "var(--radius-sm)", overflow: "hidden", border: "var(--hairline) solid var(--border)" }} aria-hidden>
        {periods.map((p, i) => bar(p, `l1-${i}`))}
        <div style={{ position: "absolute", left: `${pct(new Date(now).toISOString())}%`, top: -2, bottom: -2, width: 2, background: "var(--text)" }} />
      </div>
      <table className="data"><tbody>
        {periods.map((p, i) => (
          <tr key={i} style={p === cur ? { color: "var(--accent)" } : undefined}>
            <td>L1</td><td>{signName(p.sign, lang)}</td><td className="tabular">{fmtDate(p.start, lang, false)} – {fmtDate(p.end, lang, false)}</td>
            <td>{p.peak ? <span className="badge">{L.peak[lang]}</span> : p.angularFromFortune ? `∠${p.angularFromFortune}` : ""}</td>
          </tr>
        ))}
      </tbody></table>
      {cur.children && (
        <>
          <h4 style={{ margin: 0 }}>L2 · {signName(cur.sign, lang)}</h4>
          <table className="data"><tbody>
            {(cur.children as any[]).map((p, i) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
              <tr key={i} style={new Date(p.start).getTime() <= now && new Date(p.end).getTime() > now ? { color: "var(--accent)" } : undefined}>
                <td>L2</td><td>{signName(p.sign, lang)}</td><td className="tabular">{fmtDate(p.start, lang, false)} – {fmtDate(p.end, lang, false)}</td>
                <td>{p.loosingOfTheBond ? <span className="badge">{L.lb[lang]}</span> : null} {p.peak ? <span className="badge">{L.peak[lang]}</span> : null}</td>
              </tr>
            ))}
          </tbody></table>
        </>
      )}
    </div>
  );
}
