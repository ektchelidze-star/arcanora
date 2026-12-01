"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { atelierSlots } from "@/lib/engines/magia/atelier";
import { KAMEAS, magicConstant } from "@/lib/engines/magia/kamea";
import type { MagicPlanet } from "@/lib/engines/magia/planetary-hours";
import { PENTACLE_MATTER, PENTACLES } from "@/data/pentacles";

/** MAGIA — Talisman Atelier: purpose → planet → matter, square, pentacles and the next proper days and hours (all sourced). */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const ORDER: MagicPlanet[] = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"];
const PL: Record<MagicPlanet, { g: string; t: T3 }> = {
  Saturn: { g: "♄", t: L("სატურნი", "Saturn", "Сатурн") }, Jupiter: { g: "♃", t: L("იუპიტერი", "Jupiter", "Юпитер") },
  Mars: { g: "♂", t: L("მარსი", "Mars", "Марс") }, Sun: { g: "☉", t: L("მზე", "Sun", "Солнце") },
  Venus: { g: "♀", t: L("ვენერა", "Venus", "Венера") }, Mercury: { g: "☿", t: L("მერკური", "Mercury", "Меркурий") },
  Moon: { g: "☽", t: L("მთვარე", "Moon", "Луна") },
};
/** Key of Solomon I.2 (p. 11) — non-harmful purposes only. */
const USE: Record<MagicPlanet, T3> = {
  Saturn: L("ცოდნის შეძენა; შენობების, ქონებისა და თესლის ბედი", "acquiring learning; the fortune of buildings, possessions and seeds", "приобретение знаний; судьба зданий, имущества и посевов"),
  Jupiter: L("პატივი, სიმდიდრე, მეგობრობა, ჯანმრთელობის შენარჩუნება", "honours, riches, friendships, preserving health", "почести, богатство, дружба, сохранение здоровья"),
  Mars: L("სიმამაცე, სამხედრო პატივი", "courage, military honour", "мужество, воинская честь"),
  Sun: L("სიმდიდრე, იმედი, მოგება, ბედი, მკითხაობა, მმართველთა კეთილგანწყობა, მეგობრობა", "wealth, hope, gain, fortune, divination, the favour of princes, making friends", "богатство, надежда, прибыль, удача, гадание, благосклонность властителей, дружба"),
  Venus: L("მეგობრობა, სიკეთე და სიყვარული, სასიამოვნო საქმეები, მოგზაურობა", "friendship, kindness and love, pleasant undertakings, travel", "дружба, доброта и любовь, приятные начинания, путешествия"),
  Mercury: L("მჭევრმეტყველება, გონება, საქმიანობა, მეცნიერება, მკითხაობა", "eloquence, intelligence, business, science, divination", "красноречие, ум, деловитость, наука, гадание"),
  Moon: L("მოგზაურობა, წერილები, ნაოსნობა, შერიგება, სიყვარული, ღამის ხილვები", "voyages, messages, navigation, reconciliation, love, nocturnal visions", "путешествия, послания, мореплавание, примирение, любовь, ночные видения"),
};
const T = {
  title: L("თალისმანის სახელოსნო", "Talisman Atelier", "Мастерская талисманов"), back: L("← საკურთხეველი", "← Sanctuary", "← Святилище"),
  lead: L("აირჩიე მიზანი — სახელოსნო გაჩვენებს, რომელ პლანეტას მიაკუთვნებს მას „სოლომონის გასაღები“, რა მასალა და ფერი სჭირდება, რომელი კამეა და პენტაკლებია ამ პლანეტისა და როდის არის მომდევნო შესაფერისი დღე და საათი. ყველაფერი წყაროებიდანაა; სახელოსნო არაფერს „იგონებს“.",
    "Choose a purpose — the atelier shows which planet the Key of Solomon assigns to it, what matter and colour it needs, which square and pentacles belong to that planet, and when the next proper day and hour fall. Everything comes from the sources; the atelier invents nothing.",
    "Выбери цель — мастерская покажет, какой планете её относит «Ключ Соломона», какой материал и цвет нужны, какой квадрат и пентакли принадлежат планете и когда ближайшие подходящие день и час. Всё — из источников; мастерская ничего не «придумывает»."),
  step1: L("1. მიზანი და პლანეტა", "1. Purpose and planet", "1. Цель и планета"),
  step2: L("2. მასალა, ფერი და კვადრატი", "2. Matter, colour and square", "2. Материал, цвет и квадрат"),
  step3: L("3. ამ პლანეტის პენტაკლები", "3. This planet's pentacles", "3. Пентакли этой планеты"),
  step4: L("4. როდის — მომდევნო 30 დღე", "4. When — the next 30 days", "4. Когда — ближайшие 30 дней"),
  step5: L("5. როგორ — ნაბიჯ-ნაბიჯ", "5. How — step by step", "5. Как — шаг за шагом"),
  metal: L("მეტალი", "Metal", "Металл"), colour: L("ფერი ქაღალდზე", "Colour on paper", "Цвет на бумаге"),
  square: L("კამეა", "Square", "Квадрат"), line: L("ჯამი", "line sum", "сумма"),
  rules: L("ორი წესი: (ა) „გასაღები“ I.18 — პლანეტის პენტაკლი მისივე დღესა და საათზე; (ბ) I.8 — მთვარე მზარდი და ჰაეროვან ან მიწიერ ნიშანში. ✓ აჩვენებს, რომელი პირობა სრულდება.",
    "Two rules: (a) Key I.18 — a planet's pentacle in its own day and hour; (b) I.8 — the Moon waxing and in an airy or earthy sign. ✓ shows which conditions are met.",
    "Два правила: (а) «Ключ» I.18 — пентакль планеты в её день и час; (б) I.8 — Луна растущая и в воздушном или земном знаке. ✓ показывает, какие условия выполнены."),
  waxing: L("მთვარე მზარდი", "Moon waxing", "Луна растёт"), airEarth: L("მთვარე ჰაერის/მიწის ნიშანში", "Moon in air/earth sign", "Луна в знаке воздуха/земли"),
  best: L("საუკეთესო", "best", "лучшее"), day: L("დღის", "day", "дневной"), night: L("ღამის", "night", "ночной"), hour: L("საათი", "hour", "час"),
  lat: L("განედი", "Latitude", "Широта"), lon: L("გრძედი", "Longitude", "Долгота"), here: L("ჩემი ადგილმდებარეობა", "My location", "Моё местоположение"),
  howText: L("დამზადებისა და კურთხევის სრული წესი (დრო, ოთახი, მასალა, ფერები, წრე, საკმეველი, ფსალმუნები, ლოცვა) ილუსტრირებული ნაბიჯებითაა პენტაკლების გვერდზე.", "The full rule for making and consecrating (time, chamber, matter, colours, circle, incense, psalms, oration) is on the pentacles page as illustrated steps.", "Полное правило изготовления и освящения (время, комната, материал, цвета, круг, благовония, псалмы, молитва) — на странице пентаклей в виде иллюстрированных шагов."),
  howLink: L("ნაბიჯები →", "The steps →", "Шаги →"),
  none: L("ამ 30 დღეში შესაფერისი დრო არ მოიძებნა (ან ამ განედზე მზე არ ამოდის).", "No proper time in these 30 days (or the Sun does not rise at this latitude).", "За эти 30 дней подходящего времени нет (или на этой широте Солнце не восходит)."),
};
const MON = { ka: ["იან", "თებ", "მარ", "აპრ", "მაი", "ივნ", "ივლ", "აგვ", "სექ", "ოქტ", "ნოე", "დეკ"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ru: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"] };
const hourLabel = (night: boolean, n: number, lang: Lang) => lang === "ka" ? `${night ? "ღამის" : "დღის"} ${n === 1 ? "1-ლი" : `მე-${n}`} საათი`
  : lang === "ru" ? `${n}-й ${night ? "ночной" : "дневной"} час` : `${night ? "night" : "day"} hour ${n}`;
const hm = (d: Date) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

export default function AtelierPage() {
  const { lang } = useLang();
  const [planet, setPlanet] = useState<MagicPlanet>("Venus");
  const [lat, setLat] = useState(41.7151), [lon, setLon] = useState(44.8271);
  const [start, setStart] = useState<Date | null>(null);
  useEffect(() => { const n = new Date(); setStart(new Date(n.getFullYear(), n.getMonth(), n.getDate())); }, []);
  const slots = useMemo(() => (start ? atelierSlots(planet, start, 30, lat, lon).filter((s) => s.end > new Date()) : []), [planet, start, lat, lon]);
  const k = KAMEAS.find((x) => x.planet === planet)!;
  const m = PENTACLE_MATTER[planet];
  const pents = PENTACLES.filter((p) => p.planet === planet);
  const locate = () => navigator.geolocation?.getCurrentPosition((p) => { setLat(+p.coords.latitude.toFixed(4)); setLon(+p.coords.longitude.toFixed(4)); });
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <p><Link href="/magia">{T.back[lang]}</Link></p>
      <h1>{T.title[lang]}</h1>
      <p className="lead">{T.lead[lang]}</p>

      <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h2 style={{ margin: 0 }}>{T.step1[lang]}</h2>
        <div className="mg-purpose">
          {ORDER.map((p) => (
            <button key={p} type="button" aria-pressed={planet === p} onClick={() => setPlanet(p)}>
              <strong>{PL[p].g} {PL[p].t[lang]}</strong><span>{USE[p][lang]}</span>
            </button>
          ))}
        </div>
        <p className="caption">„სოლომონის გასაღები“ I.2, გვ. 11 · Key of Solomon I.2, p. 11</p>
      </section>

      <section className="card mg-atelier-2">
        <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
          <h2 style={{ margin: 0 }}>{T.step2[lang]}</h2>
          <p><span aria-hidden className="mg-swatch" style={{ background: m.css }} /> <strong>{T.metal[lang]}:</strong> {m.metal[lang]}</p>
          <p><strong>{T.colour[lang]}:</strong> {m.colour[lang]}</p>
          <p className="caption">Key of Solomon I.18, p. 56 · Agrippa II.22 ({T.square[lang]})</p>
        </div>
        <figure style={{ margin: 0 }}>
          <figcaption className="caption">{T.square[lang]} {k.order}×{k.order} · {T.line[lang]} {magicConstant(k.order)}</figcaption>
          <div className="mg-grid" style={{ gridTemplateColumns: `repeat(${k.order}, 1fr)`, maxWidth: 260 }}>{k.grid.flat().map((v, i) => <span key={i}>{v}</span>)}</div>
        </figure>
      </section>

      <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h2>{T.step3[lang]}</h2>
        <ul className="mg-pent-grid">
          {pents.map((p) => (
            <li key={p.fig}><Link href="/magia/pentacles" className="mg-pent-link">
              <img src={`/magia/pentacles/fig${p.fig}.png`} alt={`Fig. ${p.fig}`} loading="lazy" />
              <span className="caption">{(lang === "en" ? p.virtue : p[lang].virtue).slice(0, 110)}…</span>
            </Link></li>
          ))}
        </ul>
      </section>

      <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h2 style={{ margin: 0 }}>{T.step4[lang]}</h2>
        <p className="caption">{T.rules[lang]}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".75rem", alignItems: "end" }}>
          <label>{T.lat[lang]}<input className="input" type="number" step="0.0001" value={lat} onChange={(e) => setLat(Math.max(-89, Math.min(89, +e.target.value)))} /></label>
          <label>{T.lon[lang]}<input className="input" type="number" step="0.0001" value={lon} onChange={(e) => setLon(Math.max(-180, Math.min(180, +e.target.value)))} /></label>
          <button type="button" className="btn btn--secondary btn--sm" onClick={locate}>{T.here[lang]}</button>
        </div>
        {start && !slots.length ? <p>{T.none[lang]}</p> : (
          <ol className="mg-slots">
            {slots.map((s, i) => {
              const best = s.waxing && s.moonAirOrEarth;
              return (
                <li key={i} className={best ? "mg-best" : undefined}>
                  <strong>{s.start.getDate()} {MON[lang][s.start.getMonth()]} · {hm(s.start)}–{hm(s.end)}</strong>
                  <span className="caption">{hourLabel(s.night, s.night ? s.hourIndex - 11 : s.hourIndex + 1, lang)}</span>
                  <span className="caption">{s.waxing ? "✓" : "✗"} {T.waxing[lang]} · {s.moonAirOrEarth ? "✓" : "✗"} {T.airEarth[lang]}{best && <> · <em>{T.best[lang]}</em></>}</span>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
        <h2 style={{ margin: 0 }}>{T.step5[lang]}</h2>
        <p>{T.howText[lang]}</p>
        <p><Link href="/magia/pentacles">{T.howLink[lang]}</Link></p>
      </section>
    </div>
  );
}
