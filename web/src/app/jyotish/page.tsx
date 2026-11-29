"use client";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { PlaceField } from "@/components/PlaceField";
import { ReadingPanel } from "@/components/ReadingPanel";
import { LoginPrompt } from "@/components/LoginPrompt";
import { SouthIndianChart, GRAHA_SHORT } from "@/components/diagrams/SouthIndianChart";
import { postJson } from "@/lib/client";
import type { Lang } from "@/lib/i18n";
import type { Place } from "@/data/places";
import { SIGN_NAME } from "@/data/names";
import { GANA_NAME, MOTIVATION_NAME, NAKSHATRA_INFO } from "@/data/nakshatras";
import type { JyotishChart, Varga } from "@/lib/engines/astro/jyotish";

// Same order as VARGAS in the engine (kept here so the engine is not bundled into the page).
const VARGAS: Varga[] = ["D1", "D2", "D3", "D4", "D7", "D9", "D10", "D12", "D16", "D20", "D24", "D27", "D30", "D40", "D45", "D60"];

type Res = (JyotishChart & { access: "member" }) | (Pick<JyotishChart, "settings" | "lagna" | "panchanga" | "timeSensitive"> & {
  access: "guest"; grahas: Pick<JyotishChart["grahas"][number], "name" | "sidLon" | "sign" | "degree" | "retrograde" | "nakshatra" | "houseFromLagna">[];
  vargas: Pick<JyotishChart["vargas"], "D1">;
});

const L = (ka: string, en: string, ru: string): Record<Lang, string> => ({ ka, en, ru });
const T = {
  title: L("ვედური ასტროლოგია — ჯიოტიში", "Vedic Astrology — Jyotish", "Ведическая астрология — Джйотиш"),
  lead: L("სიდერალური ზოდიაქო (ლაჰირი აიანამშა), მთლიანი ნიშნის სახლები, ნაქშატრები, დაშები და ვარგები — ცალკე, დასავლური რუკისგან დამოუკიდებლად.",
    "Sidereal zodiac (Lahiri ayanamsa), whole-sign houses, nakshatras, dashas and divisional charts — computed on its own, independently of the Western chart.",
    "Сидерический зодиак (аянамша Лахири), дома по целым знакам, накшатры, даши и варги — отдельно и независимо от западной карты."),
  date: L("დაბადების თარიღი", "Birth date", "Дата рождения"),
  time: L("დაბადების დრო", "Birth time", "Время рождения"),
  unknown: L("დრო უცნობია", "Time unknown", "Время неизвестно"),
  calc: L("გამოთვლა", "Calculate", "Рассчитать"),
  working: L("ითვლება…", "Calculating…", "Расчёт…"),
  rasi: L("რაშის რუკა (D1)", "Rasi chart (D1)", "Карта раши (D1)"),
  panchanga: L("პანჩანგა დაბადებისას", "Panchanga at birth", "Панчанга рождения"),
  tithi: L("თითხი", "Tithi", "Титхи"), vara: L("ვარა", "Vara", "Вара"), nak: L("ნაქშატრა", "Nakshatra", "Накшатра"),
  yoga: L("იოგა", "Yoga", "Йога"), karana: L("კარანა", "Karana", "Карана"),
  grahas: L("გრაჰები", "Grahas", "Грахи"), sign: L("ნიშანი", "Sign", "Знак"), house: L("სახლი", "House", "Дом"),
  dignity: L("ღირსება", "Dignity", "Достоинство"), pada: L("პადა", "pada", "пада"),
  vargas: L("ვარგები (დაყოფითი რუკები)", "Vargas (divisional charts)", "Варги (дробные карты)"),
  vim: L("ვიმშოტარი დაშა", "Vimshottari dasha", "Вимшоттари-даша"),
  yogini: L("იოგინი დაშა", "Yogini dasha", "Йогини-даша"),
  yogasT: L("იოგები რუკაში", "Yogas in the chart", "Йоги в карте"),
  none: L("ჩამოთვლილთაგან არცერთი არ არის.", "None of the listed yogas is present.", "Ни одна из перечисленных йог не найдена."),
  now: L("ახლა", "now", "сейчас"),
  settings: L("პარამეტრები", "Settings", "Параметры"),
  timeWarn: L("დრო ზუსტი არ არის: ლაგნა, სახლები და ვარგები შეიძლება შეიცვალოს.", "The time is not exact: Lagna, houses and vargas may differ.", "Время неточное: лагна, дома и варги могут отличаться."),
  lagna: L("ლაგნა", "Lagna", "Лагна"),
};
const DIG: Record<string, Record<Lang, string>> = {
  exalted: L("ექზალტაცია", "exalted", "экзальтация"), moolatrikona: L("მულატრიკონა", "moolatrikona", "мулатрикона"), own: L("საკუთარი", "own sign", "свой знак"),
  friend: L("მეგობრის", "friend's sign", "знак друга"), neutral: L("ნეიტრალური", "neutral", "нейтральный"), enemy: L("მტრის", "enemy's sign", "знак врага"),
  debilitated: L("დაცემა", "debilitated", "падение"),
};
const VARGA_NAME: Record<Varga, Record<Lang, string>> = {
  D1: L("D1 რაში", "D1 Rasi", "D1 Раши"), D2: L("D2 ჰორა — სიმდიდრე", "D2 Hora — wealth", "D2 Хора — богатство"),
  D3: L("D3 დრეკანა — და-ძმები", "D3 Drekkana — siblings", "D3 Дреккана — братья и сёстры"), D7: L("D7 საპტამშა — შვილები", "D7 Saptamsa — children", "D7 Саптамша — дети"),
  D9: L("D9 ნავამშა — ქორწინება, დჰარმა", "D9 Navamsa — marriage, dharma", "D9 Навамша — брак, дхарма"), D10: L("D10 დაშამშა — კარიერა", "D10 Dasamsa — career", "D10 Дашамша — карьера"),
  D12: L("D12 დვადაშამშა — მშობლები", "D12 Dwadasamsa — parents", "D12 Двадашамша — родители"),
  D4: L("D4 ჩატურთამშა — სახლი, ქონება", "D4 Chaturthamsa — home, property", "D4 Чатуртхамша — дом, имущество"),
  D16: L("D16 შოდაშამშა — კომფორტი, ტრანსპორტი", "D16 Shodasamsa — comforts, vehicles", "D16 Шодашамша — комфорт, транспорт"),
  D20: L("D20 ვიმშამშა — სულიერი ცხოვრება", "D20 Vimsamsa — spiritual life", "D20 Вимшамша — духовная жизнь"),
  D24: L("D24 ჩატურვიმშამშა — განათლება", "D24 Chaturvimsamsa — learning", "D24 Чатурвимшамша — образование"),
  D27: L("D27 ნაქშატრამშა — ძლიერი და სუსტი მხარეები", "D27 Nakshatramsa — strengths and weaknesses", "D27 Накшатрамша — сильные и слабые стороны"),
  D30: L("D30 ტრიმშამშა — სირთულეები", "D30 Trimsamsa — difficulties", "D30 Тримшамша — трудности"),
  D40: L("D40 ხავედამშა — მოვლენების ფონი", "D40 Khavedamsa — auspicious and difficult events", "D40 Хаведамша — благие и трудные события"),
  D45: L("D45 აკშავედამშა — ყველა სფერო", "D45 Akshavedamsa — all matters", "D45 Акшаведамша — все сферы"),
  D60: L("D60 შაშტიამშა — წარსული კარმა, ყველა სფერო", "D60 Shashtyamsa — past karma, all matters", "D60 Шаштьямша — прошлая карма, все сферы"),
};
const SIGN_IDS = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"] as const;
const signName = (s: string | number, lang: Lang) => SIGN_NAME[typeof s === "number" ? SIGN_IDS[s] : (s.toLowerCase() as (typeof SIGN_IDS)[number])][lang];
const dm = (deg: number) => `${Math.floor(deg)}°${String(Math.floor((deg % 1) * 60)).padStart(2, "0")}′`;
const ymd = (iso: string) => iso.slice(0, 10);

export default function JyotishPage() {
  const { lang, t: tr } = useLang();
  const [date, setDate] = useState(""); const [time, setTime] = useState(""); const [unknown, setUnknown] = useState(false);
  const [place, setPlace] = useState<Place | "other" | null>(null);
  const [lat, setLat] = useState(""); const [lon, setLon] = useState(""); const [tz, setTz] = useState("");
  const [res, setRes] = useState<Res | null>(null); const [busy, setBusy] = useState(false); const [error, setError] = useState<unknown>(null);
  const [varga, setVarga] = useState<Varga>("D9");

  const birth = useMemo(() => ({
    date, time: unknown ? undefined : time, timeAccuracy: unknown ? "unknown" : "exact",
    latitude: place && place !== "other" ? place.lat : Number(lat), longitude: place && place !== "other" ? place.lon : Number(lon),
    timeZone: place && place !== "other" ? place.tz : tz.trim(),
  }), [date, time, unknown, place, lat, lon, tz]);
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(date) && (unknown || /^\d{2}:\d{2}$/.test(time)) && !!place && (place !== "other" || (lat !== "" && lon !== "" && tz !== ""));

  async function calc(e: React.FormEvent) {
    e.preventDefault(); if (!valid) return;
    setBusy(true); setError(null);
    try { setRes(await postJson<Res>("/api/jyotish/chart", { birth })); } catch (err) { setError(err); setRes(null); } finally { setBusy(false); }
  }

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">Jyotiṣa</p>
        <h1>{T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
      </header>

      <form className="card" onSubmit={calc} noValidate style={{ display: "grid", gap: "var(--space-5)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))" }}>
        <div className="field"><label className="label" htmlFor="jd">{T.date[lang]}</label>
          <input id="jd" type="date" className="input" min="1800-01-01" max="2100-12-31" value={date} onChange={(e) => setDate(e.target.value)} /></div>
        <div className="field"><label className="label" htmlFor="jt">{T.time[lang]}</label>
          <input id="jt" type="time" className="input" value={time} disabled={unknown} onChange={(e) => setTime(e.target.value)} />
          <label className="check"><input type="checkbox" checked={unknown} onChange={(e) => setUnknown(e.target.checked)} /> {T.unknown[lang]}</label></div>
        <div><PlaceField value={place} onChange={setPlace} /></div>
        {place === "other" && (<>
          <div className="field"><label className="label" htmlFor="jla">Lat</label><input id="jla" className="input tabular" inputMode="decimal" value={lat} onChange={(e) => setLat(e.target.value)} /></div>
          <div className="field"><label className="label" htmlFor="jlo">Lon</label><input id="jlo" className="input tabular" inputMode="decimal" value={lon} onChange={(e) => setLon(e.target.value)} /></div>
          <div className="field"><label className="label" htmlFor="jtz">TZ</label><input id="jtz" className="input" value={tz} onChange={(e) => setTz(e.target.value)} /></div>
        </>)}
        <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
          <button className="btn btn--primary btn--lg" type="submit" disabled={busy || !valid}>{busy ? T.working[lang] : T.calc[lang]}</button>
        </div>
      </form>

      {error != null && <ReadingPanel error={error} />}
      {res && <p className="caption" style={{ margin: 0 }}>{tr("result_note")}</p>}
      {res && <Result res={res} lang={lang} varga={varga} setVarga={setVarga} />}
    </div>
  );
}

const NT = {
  title: L("დაბადების ნაქშატრები", "Birth nakshatras", "Накшатры рождения"),
  moon: L("მთვარის ნაქშატრა (ჯანმა)", "Moon's nakshatra (janma)", "Накшатра Луны (джанма)"),
  lagna: L("ლაგნის ნაქშატრა", "Lagna's nakshatra", "Накшатра лагны"),
  symbol: L("სიმბოლო", "Symbol", "Символ"), deity: L("ღვთაება", "Deity", "Божество"), lord: L("მმართველი", "Lord", "Управитель"),
  gana: L("ბუნება", "Nature", "Природа"), motive: L("მოტივაცია", "Motivation", "Мотивация"), animal: L("ცხოველი", "Animal", "Животное"),
  source: L("წყარო: დ. ჰარნესი, „ნაქშატრები“ (1999)", "Source: D. M. Harness, The Nakshatras (1999)", "Источник: Д. Харнесс, «Накшатры» (1999)"),
};

function NakshatraCards({ res, lang }: { res: Res; lang: Lang }) {
  const moon = res.grahas.find((g) => g.name === "Moon")!.nakshatra;
  const cards = [{ title: NT.moon[lang], n: moon }, ...(res.lagna ? [{ title: NT.lagna[lang], n: res.lagna.nakshatra }] : [])];
  return (
    <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
      <h2 style={{ fontSize: "1.2rem" }}>{NT.title[lang]}</h2>
      <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))" }}>
        {cards.map(({ title, n }) => {
          const info = NAKSHATRA_INFO[n.index - 1];
          return (
            <article key={title} className="card" style={{ display: "grid", gap: "var(--space-2)" }}>
              <div className="overline">{title}</div>
              <h3 style={{ margin: 0 }}>{n.index}. {n.name} <span className="caption">· {n.pada} {T.pada[lang]}</span></h3>
              <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "var(--space-1) var(--space-4)", margin: 0 }}>
                <dt className="caption">{NT.symbol[lang]}</dt><dd style={{ margin: 0 }}>{info.symbol[lang]}</dd>
                <dt className="caption">{NT.deity[lang]}</dt><dd style={{ margin: 0 }}>{info.deity[lang]}</dd>
                <dt className="caption">{NT.lord[lang]}</dt><dd style={{ margin: 0 }}>{GRAHA_SHORT[lang][n.lord]} · {n.lord}</dd>
                <dt className="caption">{NT.gana[lang]}</dt><dd style={{ margin: 0 }}>{GANA_NAME[info.gana][lang]}</dd>
                <dt className="caption">{NT.motive[lang]}</dt><dd style={{ margin: 0 }}>{MOTIVATION_NAME[info.motivation][lang]}</dd>
                <dt className="caption">{NT.animal[lang]}</dt><dd style={{ margin: 0 }}>{info.animal[lang]}</dd>
              </dl>
              <p className="caption" style={{ margin: 0 }}>{NT.source[lang]}, p. {info.page}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Result({ res, lang, varga, setVarga }: { res: Res; lang: Lang; varga: Varga; setVarga: (v: Varga) => void }) {
  const p = res.panchanga;
  const member = res.access === "member" ? res : null;
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      {res.timeSensitive.length > 0 && <p className="caption" style={{ color: "var(--warning, var(--accent))" }}>{T.timeWarn[lang]}</p>}
      <div style={{ display: "grid", gap: "var(--space-6)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))", alignItems: "start" }}>
        <SouthIndianChart lang={lang} title={T.rasi[lang]} lagna={res.vargas.D1.lagna} grahas={res.vargas.D1.grahas} />
        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>{T.panchanga[lang]}</h2>
          <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "var(--space-2) var(--space-4)", margin: 0 }}>
            {res.lagna && (<><dt>{T.lagna[lang]}</dt><dd>{signName(res.lagna.sign, lang)} {dm(res.lagna.sidLon % 30)} · {res.lagna.nakshatra.name}</dd></>)}
            <dt>{T.tithi[lang]}</dt><dd>{p.tithi.number}. {p.tithi.name} ({p.tithi.paksha})</dd>
            <dt>{T.vara[lang]}</dt><dd>{p.vara.name}</dd>
            <dt>{T.nak[lang]}</dt><dd>{p.nakshatra}</dd>
            <dt>{T.yoga[lang]}</dt><dd>{p.yoga.name}</dd>
            <dt>{T.karana[lang]}</dt><dd>{p.karana}</dd>
          </dl>
          <p className="caption" style={{ marginTop: "var(--space-3)" }}>{T.settings[lang]}: Lahiri {res.settings.ayanamsaValue.toFixed(4)}° · whole-sign · mean node</p>
        </section>
      </div>

      <NakshatraCards res={res} lang={lang} />

      <section>
        <h2 style={{ fontSize: "1.2rem" }}>{T.grahas[lang]}</h2>
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead><tr><th></th><th>{T.sign[lang]}</th><th>{T.nak[lang]}</th><th>{T.house[lang]}</th>{member && <th>{T.dignity[lang]}</th>}{member && <th>D9</th>}</tr></thead>
            <tbody>
              {res.grahas.map((g) => {
                const full = member?.grahas.find((x) => x.name === g.name);
                return (
                  <tr key={g.name}>
                    <td>{GRAHA_SHORT[lang][g.name]} {g.retrograde && g.name !== "Rahu" && g.name !== "Ketu" ? "ᴿ" : ""}</td>
                    <td className="tabular">{signName(g.sign, lang)} {dm(g.degree)}</td>
                    <td>{g.nakshatra.name} · {g.nakshatra.pada} {T.pada[lang]}</td>
                    <td className="tabular">{g.houseFromLagna ?? "—"}</td>
                    {member && <td>{full?.dignity ? DIG[full.dignity][lang] : "—"}</td>}
                    {member && <td>{full ? signName(full.navamsa, lang) : ""}{full?.vargottama ? " ★" : ""}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {!member && <LoginPrompt />}
      {member && (<>
        <section className="stack">
          <h2 style={{ fontSize: "1.2rem" }}>{T.vargas[lang]}</h2>
          <div role="tablist" style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
            {VARGAS.filter((v) => v !== "D1").map((v) => (
              <button key={v} role="tab" aria-selected={varga === v} className="btn btn--sm" onClick={() => setVarga(v)}
                style={{ background: "transparent", color: varga === v ? "var(--accent)" : "var(--text-muted)", borderColor: varga === v ? "var(--accent)" : "var(--border)" }}>{v}</button>
            ))}
          </div>
          <SouthIndianChart lang={lang} title={VARGA_NAME[varga][lang]} lagna={member.vargas[varga].lagna} grahas={member.vargas[varga].grahas} />
        </section>

        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>{T.yogasT[lang]}</h2>
          {member.yogas.filter((y) => y.present).length === 0 ? <p>{T.none[lang]}</p> : (
            <ul>{member.yogas.filter((y) => y.present).map((y) => <li key={y.id}><strong>{y.name}</strong> — <span className="caption">{y.basis}</span></li>)}</ul>
          )}
        </section>

        <div style={{ display: "grid", gap: "var(--space-6)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))", alignItems: "start" }}>
          <section className="card">
            <h2 style={{ fontSize: "1.1rem" }}>{T.vim[lang]}</h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "var(--space-2)" }}>
              {member.vimshottari.map((d) => {
                const cur = member.current.mahadasha?.start === d.start;
                return (
                  <li key={d.start} style={{ color: cur ? "var(--accent)" : undefined }}>
                    <strong>{GRAHA_SHORT[lang][d.lord]}</strong> <span className="tabular">{ymd(d.start)} → {ymd(d.end)}</span>
                    {cur && member.current.antardasha && <span> · {T.now[lang]}: {GRAHA_SHORT[lang][d.lord]}/{GRAHA_SHORT[lang][member.current.antardasha.lord]} (→ {ymd(member.current.antardasha.end)})</span>}
                  </li>
                );
              })}
            </ul>
          </section>
          <section className="card">
            <h2 style={{ fontSize: "1.1rem" }}>{T.yogini[lang]}</h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "var(--space-2)" }}>
              {member.yogini.map((y) => {
                const cur = member.current.yogini?.start === y.start;
                return <li key={y.start} style={{ color: cur ? "var(--accent)" : undefined }}><strong>{y.name}</strong> ({GRAHA_SHORT[lang][y.lord]}, {y.years}) <span className="tabular">{ymd(y.start)} → {ymd(y.end)}</span>{cur ? ` · ${T.now[lang]}` : ""}</li>;
              })}
            </ul>
          </section>
        </div>
      </>)}
    </div>
  );
}
