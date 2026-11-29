"use client";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { PlaceField } from "@/components/PlaceField";
import { ReadingPanel } from "@/components/ReadingPanel";
import { LoginPrompt } from "@/components/LoginPrompt";
import { postJson } from "@/lib/client";
import type { Lang } from "@/lib/i18n";
import type { Place } from "@/data/places";
import type { BaziChart } from "@/lib/engines/bazi/bazi";

type Res = (BaziChart & { access: "member" }) | (Pick<BaziChart, "settings" | "dayMaster" | "elements" | "timeSensitive" | "pillars"> & { access: "guest" });
type PillarView = NonNullable<BaziChart["pillars"]["hour"]>;

const L = (ka: string, en: string, ru: string): Record<Lang, string> => ({ ka, en, ru });
const T = {
  title: L("ბაძი — ოთხი სვეტი", "BaZi — the Four Pillars of Destiny", "Ба-цзы — четыре столпа судьбы"),
  lead: L("ჩინური ასტროლოგია (ძი პინის სკოლა): წელი, თვე, დღე და საათი — ზეციური ღეროები და მიწიერი ტოტები. წელი იწყება ლი ჩუნით, თვეები — მზის სეზონებით.",
    "Chinese astrology (Zi Ping school): year, month, day and hour as heavenly stems and earthly branches. The year begins at Li Chun and months follow the solar terms.",
    "Китайская астрология (школа Цзы Пин): год, месяц, день и час как небесные стволы и земные ветви. Год начинается с Ли Чунь, месяцы — по солнечным сезонам."),
  date: L("დაბადების თარიღი", "Birth date", "Дата рождения"), time: L("დაბადების დრო", "Birth time", "Время рождения"),
  unknown: L("დრო უცნობია", "Time unknown", "Время неизвестно"), sex: L("სქესი", "Sex", "Пол"),
  male: L("მამრობითი", "Male", "Мужской"), female: L("მდედრობითი", "Female", "Женский"),
  sexWhy: L("საჭიროა ბედის სვეტების მიმართულებისთვის.", "Needed for the direction of the luck pillars.", "Нужен для направления столпов удачи."),
  timeMode: L("დრო", "Time", "Время"), meanSolar: L("ადგილობრივი მზის დრო (რეკომენდებული)", "Local mean solar time (recommended)", "Местное среднее солнечное время (рекомендуется)"),
  clock: L("საათის დრო", "Clock time", "Часовое время"),
  boundary: L("ვირთხის საათი", "Rat hour", "Час Крысы"),
  lateRat: L("გვიანი ვირთხა (ჯოი იაპი)", "Late Rat (Joey Yap)", "Поздняя Крыса (Джой Яп)"),
  b23: L("23:00 — ახალი დღე", "23:00 starts the day", "23:00 — новый день"), b00: L("შუაღამე", "Midnight", "Полночь"),
  calc: L("გამოთვლა", "Calculate", "Рассчитать"), working: L("ითვლება…", "Calculating…", "Расчёт…"),
  hour: L("საათი", "Hour", "Час"), day: L("დღე", "Day", "День"), month: L("თვე", "Month", "Месяц"), year: L("წელი", "Year", "Год"),
  dm: L("დღის ოსტატი", "Day Master", "Хозяин дня"), elements: L("ხუთი ფაზა (ხილული 8 ნიშანი)", "Five phases (8 visible characters)", "Пять фаз (8 видимых знаков)"),
  hidden: L("ფარული ღეროები", "Hidden stems", "Скрытые стволы"), interactions: L("ურთიერთქმედებები", "Interactions", "Взаимодействия"),
  none: L("არ არის", "None", "Нет"), stars: L("სიმბოლური ვარსკვლავები", "Symbolic stars", "Символические звёзды"),
  luck: L("ბედის სვეტები (大運)", "Luck pillars (大運)", "Столпы удачи (大運)"), from: L("ასაკიდან", "from age", "с возраста"),
  forward: L("პირდაპირი მიმართულება", "forward", "прямое направление"), backward: L("უკუ მიმართულება", "backward", "обратное направление"),
  annual: L("მიმდინარე წლის სვეტი", "This year's pillar", "Столп текущего года"), now: L("ახლა", "now", "сейчас"),
  noHour: L("დრო უცნობია — საათის სვეტი არ გამოითვლება.", "Time unknown — no hour pillar.", "Время неизвестно — часовой столп не рассчитан."),
  settings: L("პარამეტრები", "Settings", "Параметры"),
  naYin: L("ნა-ინი", "Na Yin", "На Инь"),
};
const EL: Record<string, Record<Lang, string>> = {
  Wood: L("ხე", "Wood", "Дерево"), Fire: L("ცეცხლი", "Fire", "Огонь"), Earth: L("მიწა", "Earth", "Земля"), Metal: L("ლითონი", "Metal", "Металл"), Water: L("წყალი", "Water", "Вода"),
};
// Design tokens only (theme.css is the design law); Wood and Metal reuse the nearest existing tokens.
const EL_COLOR: Record<string, string> = { Wood: "var(--success)", Fire: "var(--fire)", Earth: "var(--earth)", Metal: "var(--text-muted)", Water: "var(--water)" };
const GOD: Record<string, Record<Lang, string>> = {
  "Friend": L("მეგობარი", "Friend", "Друг"), "Rob Wealth": L("სიმდიდრის მძარცველი", "Rob Wealth", "Грабитель богатства"),
  "Eating God": L("მჭამელი ღმერთი", "Eating God", "Бог еды"), "Hurting Officer": L("მავნე ოფიცერი", "Hurting Officer", "Ранящий чиновник"),
  "Indirect Wealth": L("არაპირდაპირი სიმდიდრე", "Indirect Wealth", "Косвенное богатство"), "Direct Wealth": L("პირდაპირი სიმდიდრე", "Direct Wealth", "Прямое богатство"),
  "Seven Killings": L("შვიდი მკვლელობა", "Seven Killings", "Семь убийств"), "Direct Officer": L("პირდაპირი ოფიცერი", "Direct Officer", "Прямой чиновник"),
  "Indirect Resource": L("არაპირდაპირი რესურსი", "Indirect Resource", "Косвенный ресурс"), "Direct Resource": L("პირდაპირი რესურსი", "Direct Resource", "Прямой ресурс"),
};
const KIND: Record<string, Record<Lang, string>> = {
  "stem-combination": L("ღეროების შერწყმა", "Stem combination", "Соединение стволов"), "stem-clash": L("ღეროების დაჯახება", "Stem clash", "Столкновение стволов"),
  "six-combination": L("ექვსი შერწყმა", "Six combination", "Шесть соединений"), clash: L("დაჯახება", "Clash", "Столкновение"),
  harm: L("ზიანი", "Harm", "Вред"), destruction: L("ნგრევა", "Destruction", "Разрушение"), punishment: L("სასჯელი", "Punishment", "Наказание"),
  "self-punishment": L("თვითსასჯელი", "Self-punishment", "Самонаказание"), "three-harmony": L("სამი ჰარმონია", "Three harmony", "Тройная гармония"),
  "half-three-harmony": L("ნახევარი სამი ჰარმონია", "Half three harmony", "Половина тройной гармонии"), directional: L("მიმართულების შერწყმა", "Directional combination", "Сезонное соединение"),
};
const STAR: Record<string, Record<Lang, string>> = {
  nobleman: L("კეთილშობილი (天乙貴人)", "Nobleman (天乙貴人)", "Благородный (天乙貴人)"), academic: L("სწავლის ვარსკვლავი (文昌)", "Academic star (文昌)", "Звезда учёности (文昌)"),
  "peach-blossom": L("ატმის ყვავილი (桃花)", "Peach Blossom (桃花)", "Цветок персика (桃花)"), "travelling-horse": L("მოგზაური ცხენი (驛馬)", "Travelling Horse (驛馬)", "Странствующая лошадь (驛馬)"),
};
const POS: Record<string, Record<Lang, string>> = { year: T.year, month: T.month, day: T.day, hour: T.hour };

export default function BaziPage() {
  const { lang, t: tr } = useLang();
  const [date, setDate] = useState(""); const [time, setTime] = useState(""); const [unknown, setUnknown] = useState(false);
  const [place, setPlace] = useState<Place | "other" | null>(null);
  const [lat, setLat] = useState(""); const [lon, setLon] = useState(""); const [tz, setTz] = useState("");
  const [sex, setSex] = useState<"male" | "female" | "">("");
  const [timeMode, setTimeMode] = useState<"mean-solar" | "clock">("mean-solar");
  const [dayBoundary, setDayBoundary] = useState<"late-rat" | "23:00" | "00:00">("late-rat");
  const [res, setRes] = useState<Res | null>(null); const [busy, setBusy] = useState(false); const [error, setError] = useState<unknown>(null);

  const birth = useMemo(() => ({
    date, time: unknown ? undefined : time, timeAccuracy: unknown ? "unknown" : "exact",
    latitude: place && place !== "other" ? place.lat : Number(lat), longitude: place && place !== "other" ? place.lon : Number(lon),
    timeZone: place && place !== "other" ? place.tz : tz.trim(),
  }), [date, time, unknown, place, lat, lon, tz]);
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(date) && (unknown || /^\d{2}:\d{2}$/.test(time)) && !!sex && !!place && (place !== "other" || (lat !== "" && lon !== "" && tz !== ""));

  async function calc(e: React.FormEvent) {
    e.preventDefault(); if (!valid) return;
    setBusy(true); setError(null);
    try { setRes(await postJson<Res>("/api/bazi/chart", { birth, sex, timeMode, dayBoundary })); } catch (err) { setError(err); setRes(null); } finally { setBusy(false); }
  }
  const radio = (name: string, value: string, cur: string, set: (v: never) => void, label: string) => (
    <label key={value}><input type="radio" name={name} checked={cur === value} onChange={() => set(value as never)} />{label}</label>
  );

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">八字 · 子平</p>
        <h1>{T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
      </header>

      <form className="card" onSubmit={calc} noValidate style={{ display: "grid", gap: "var(--space-5)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))" }}>
        <div className="field"><label className="label" htmlFor="bzd">{T.date[lang]}</label>
          <input id="bzd" type="date" className="input" min="1800-01-01" max="2100-12-31" value={date} onChange={(e) => setDate(e.target.value)} /></div>
        <div className="field"><label className="label" htmlFor="bzt">{T.time[lang]}</label>
          <input id="bzt" type="time" className="input" value={time} disabled={unknown} onChange={(e) => setTime(e.target.value)} />
          <label className="check"><input type="checkbox" checked={unknown} onChange={(e) => setUnknown(e.target.checked)} /> {T.unknown[lang]}</label></div>
        <div><PlaceField value={place} onChange={setPlace} /></div>
        {place === "other" && (<>
          <div className="field"><label className="label" htmlFor="bla">Lat</label><input id="bla" className="input tabular" inputMode="decimal" value={lat} onChange={(e) => setLat(e.target.value)} /></div>
          <div className="field"><label className="label" htmlFor="blo">Lon</label><input id="blo" className="input tabular" inputMode="decimal" value={lon} onChange={(e) => setLon(e.target.value)} /></div>
          <div className="field"><label className="label" htmlFor="btz">TZ</label><input id="btz" className="input" value={tz} onChange={(e) => setTz(e.target.value)} /></div>
        </>)}
        <div className="field" role="radiogroup" aria-label={T.sex[lang]}>
          <span className="label">{T.sex[lang]}</span>
          <div className="seg seg--block">{radio("sex", "male", sex, setSex, T.male[lang])}{radio("sex", "female", sex, setSex, T.female[lang])}</div>
          <span className="hint">{T.sexWhy[lang]}</span>
        </div>
        <div className="form-options">
          <div className="field" role="radiogroup" aria-label={T.timeMode[lang]}>
            <span className="label">{T.timeMode[lang]}</span>
            <div className="seg">{radio("tm", "mean-solar", timeMode, setTimeMode, T.meanSolar[lang])}{radio("tm", "clock", timeMode, setTimeMode, T.clock[lang])}</div>
          </div>
          <div className="field" role="radiogroup" aria-label={T.boundary[lang]}>
            <span className="label">{T.boundary[lang]}</span>
            <div className="seg">{radio("db", "late-rat", dayBoundary, setDayBoundary, T.lateRat[lang])}{radio("db", "23:00", dayBoundary, setDayBoundary, T.b23[lang])}{radio("db", "00:00", dayBoundary, setDayBoundary, T.b00[lang])}</div>
          </div>
        </div>
        <div className="form-actions">
          <button className="btn btn--primary btn--lg" type="submit" disabled={busy || !valid}>{busy ? T.working[lang] : T.calc[lang]}</button>
        </div>
      </form>

      {error != null && <ReadingPanel error={error} />}
      {res && <p className="caption" style={{ margin: 0 }}>{tr("result_note")}</p>}
      {res && <Result res={res} lang={lang} />}
    </div>
  );
}

function PillarCard({ p, title, lang, isDay }: { p: PillarView | null; title: string; lang: Lang; isDay?: boolean }) {
  return (
    <div className="card" style={{ textAlign: "center", display: "grid", gap: "var(--space-2)", borderColor: isDay ? "var(--accent)" : undefined }}>
      <div className="overline">{title}</div>
      {!p ? <p className="caption">—</p> : (<>
        <div className="caption">{isDay ? T.dm[lang] : p.stemGod ? GOD[p.stemGod][lang] : " "}</div>
        <div style={{ fontSize: "2.2rem", lineHeight: 1.1, color: EL_COLOR[p.stemElement] }} lang="zh">{p.label[0]}</div>
        <div className="small">{p.stemPinyin} · {p.stemYang ? "+" : "−"}{EL[p.stemElement][lang]}</div>
        <div style={{ fontSize: "2.2rem", lineHeight: 1.1, color: EL_COLOR[p.branchElement] }} lang="zh">{p.label[1]}</div>
        <div className="small">{p.branchPinyin} · {p.animal}</div>
        {p.hidden.length > 0 && (
          <div className="caption" title={T.hidden[lang]}>
            {p.hidden.map((h) => <div key={h.stem}><span lang="zh" style={{ color: EL_COLOR[h.element] }}>{h.label}</span> {GOD[h.god][lang]}</div>)}
          </div>
        )}
        {p.naYin && <div className="caption">{T.naYin[lang]}: <span lang="zh">{p.naYin.zh}</span> {p.naYin.en}</div>}
      </>)}
    </div>
  );
}

function Result({ res, lang }: { res: Res; lang: Lang }) {
  const member = res.access === "member" ? res : null;
  const total = Object.values(res.elements).reduce((a, b) => a + b, 0) || 1;
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      {/* Traditional order: hour · day · month · year, read right to left */}
      <div style={{ display: "grid", gap: "var(--space-3)", gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        <PillarCard p={res.pillars.hour} title={T.hour[lang]} lang={lang} />
        <PillarCard p={res.pillars.day} title={T.day[lang]} lang={lang} isDay />
        <PillarCard p={res.pillars.month} title={T.month[lang]} lang={lang} />
        <PillarCard p={res.pillars.year} title={T.year[lang]} lang={lang} />
      </div>
      {!res.pillars.hour && <p className="caption">{T.noHour[lang]}</p>}

      <div style={{ display: "grid", gap: "var(--space-6)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))", alignItems: "start" }}>
        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>{T.dm[lang]}: <span lang="zh">{res.dayMaster.label}</span> {res.dayMaster.pinyin} — {res.dayMaster.yang ? "+" : "−"}{EL[res.dayMaster.element][lang]}</h2>
          <h3 className="small" style={{ marginTop: "var(--space-4)" }}>{T.elements[lang]}</h3>
          <div style={{ display: "grid", gap: "var(--space-2)" }}>
            {Object.entries(res.elements).map(([e, n]) => (
              <div key={e} style={{ display: "grid", gridTemplateColumns: "5rem 1fr 1.5rem", alignItems: "center", gap: "var(--space-2)" }}>
                <span className="small">{EL[e][lang]}</span>
                <span style={{ height: 8, borderRadius: 4, background: "var(--surface)" }}><span style={{ display: "block", height: 8, borderRadius: 4, width: `${(n / total) * 100}%`, background: EL_COLOR[e] }} /></span>
                <span className="tabular small">{n}</span>
              </div>
            ))}
          </div>
          <p className="caption" style={{ marginTop: "var(--space-3)" }}>{T.settings[lang]}: {res.settings.yearStart} · {res.settings.months} · {res.settings.timeMode} · Rat hour: {res.settings.dayBoundary}</p>
        </section>
        {member && (
          <section className="card">
            <h2 style={{ fontSize: "1.1rem" }}>{T.interactions[lang]}</h2>
            {member.interactions.length === 0 ? <p>{T.none[lang]}</p> : (
              <ul>{member.interactions.map((x, i) => <li key={i}>{KIND[x.kind][lang]}{x.element ? ` → ${EL[x.element][lang]}` : ""}: {x.between.map((b) => POS[b][lang]).join(" · ")}</li>)}</ul>
            )}
            <h2 style={{ fontSize: "1.1rem", marginTop: "var(--space-4)" }}>{T.stars[lang]}</h2>
            <ul>{member.stars.map((s) => <li key={s.id}>{STAR[s.id][lang]}: {s.at.length ? s.at.map((b) => POS[b][lang]).join(", ") : T.none[lang]}</li>)}</ul>
          </section>
        )}
      </div>

      {!member && <LoginPrompt />}
      {member && (
        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>{T.luck[lang]} — {member.luck.forward ? T.forward[lang] : T.backward[lang]}, {T.from[lang]} {member.luck.startAge}</h2>
          <div style={{ display: "flex", gap: "var(--space-3)", overflowX: "auto", paddingBottom: "var(--space-2)" }}>
            {member.luck.pillars.map((l) => {
              const cur = member.luck.current?.cycle === l.cycle && member.luck.current?.startAge === l.startAge;
              return (
                <div key={l.startAge} style={{ minWidth: "5.5rem", textAlign: "center", padding: "var(--space-2)", border: `1px solid ${cur ? "var(--accent)" : "var(--border)"}`, borderRadius: 8 }}>
                  <div className="caption tabular">{Math.round(l.startAge)}+{cur ? ` · ${T.now[lang]}` : ""}</div>
                  <div lang="zh" style={{ fontSize: "1.5rem" }}><span style={{ color: EL_COLOR[l.stemElement] }}>{l.label[0]}</span><span style={{ color: EL_COLOR[l.branchElement] }}>{l.label[1]}</span></div>
                  <div className="caption">{l.stemGod ? GOD[l.stemGod][lang] : ""}</div>
                  <div className="caption tabular">{Math.floor(l.startYear)}</div>
                </div>
              );
            })}
          </div>
          <p style={{ marginTop: "var(--space-4)" }}>{T.annual[lang]} ({member.annual.year}): <span lang="zh">{member.annual.label}</span> {member.annual.stemPinyin} {member.annual.branchPinyin} — {member.annual.stemGod ? GOD[member.annual.stemGod][lang] : ""}</p>
        </section>
      )}
    </div>
  );
}
