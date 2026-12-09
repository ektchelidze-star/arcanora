"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { planetaryDay, type MagicPlanet } from "@/lib/engines/magia/planetary-hours";
import { KAMEAS, magicConstant, kameaTotal } from "@/lib/engines/magia/kamea";
import { MANSIONS, mansionOf, mansionRange } from "@/lib/engines/magia/mansions";
import { bodyEcliptic } from "@/lib/engines/astro/ephemeris";

/** MAGIA: The Art of Ritual. Sanctuary (entry hall). Everything here is deterministic and computed in the browser; nothing is stored. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

const PL: Record<MagicPlanet, { g: string; t: T3 }> = {
  Saturn: { g: "♄", t: L("სატურნი", "Saturn", "Сатурн") }, Jupiter: { g: "♃", t: L("იუპიტერი", "Jupiter", "Юпитер") },
  Mars: { g: "♂", t: L("მარსი", "Mars", "Марс") }, Sun: { g: "☉", t: L("მზე", "Sun", "Солнце") },
  Venus: { g: "♀", t: L("ვენერა", "Venus", "Венера") }, Mercury: { g: "☿", t: L("მერკური", "Mercury", "Меркурий") },
  Moon: { g: "☽", t: L("მთვარე", "Moon", "Луна") },
};

const T = {
  title: L("მაგია — რიტუალის ხელოვნება", "MAGIA — The Art of Ritual", "МАГИЯ — искусство ритуала"),
  lead: L("აქ რიტუალს ისე შეისწავლი, როგორც ის ძველ წყაროებშია: ბერძნულ მაგიურ პაპირუსებში, „სეფერ ჰა-რაზიმში“, „სოლომონის გასაღებში“, აგრიპასთან. ყოველ რიტუალს ახლავს წყარო, გვერდი და სანდოობის კლასი. რაც წყაროში არ წერია, იმას არ ვიგონებთ და არ „ვავსებთ“.",
    "Here you study ritual as the old sources give it: the Greek Magical Papyri, Sepher ha-Razim, the Key of Solomon, Agrippa. Every ritual comes with its source, page and an authenticity class. What the source does not say, we do not invent or “fill in”.",
    "Здесь ты изучаешь ритуал так, как его дают старые источники: греческие магические папирусы, «Сефер ха-Разим», «Ключ Соломона», Агриппа. У каждого ритуала есть источник, страница и класс достоверности. Чего нет в источнике, мы не придумываем и не «дополняем»."),
  classes: L("სანდოობის კლასები: A — ძველი პირველწყარო; B — პირველწყაროს გვიანდელი ასლი ან გამოცემა; C — ფსევდოეპიგრაფული გრიმუარი (სოლომონს, მოსეს ან პაპს მიწერილი); D — XIX–XX საუკუნის რეკონსტრუქცია; E — თანამედროვე ან გადაუმოწმებელი.",
    "Authenticity classes: A — ancient primary source; B — later copy or edition of a primary source; C — pseudepigraphic grimoire (attributed to Solomon, Moses or a Pope); D — 19th–20th-century reconstruction; E — modern or unverified.",
    "Классы достоверности: A — древний первоисточник; B — поздняя копия или издание первоисточника; C — псевдоэпиграфический гримуар (приписан Соломону, Моисею или папе); D — реконструкция XIX–XX вв.; E — современное или непроверенное."),
  hours: L("პლანეტარული საათები — დღეს", "Planetary hours — today", "Планетарные часы — сегодня"),
  hoursHelp: L("ძველ ტრადიციაში დღე (მზის ამოსვლიდან ჩასვლამდე) და ღამე (ჩასვლიდან ამოსვლამდე) ცალ-ცალკე 12 ნაწილად იყოფა. ამიტომ ზამთარში დღის „საათი“ 60 წუთზე მოკლეა, ღამისა — გრძელი. პირველი საათი კვირის დღის მმართველ პლანეტას ეკუთვნის, შემდეგ ქალდეური რიგი მიდის: სატურნი, იუპიტერი, მარსი, მზე, ვენერა, მერკური, მთვარე (ჰეპტამერონი; აგრიპა II.34). დრო შენი მოწყობილობის საათობრივი სარტყელითაა.",
    "In the old tradition the day (sunrise to sunset) and the night (sunset to sunrise) are each split into 12 parts, so in winter a day “hour” is shorter than 60 minutes and a night one longer. The first hour belongs to the ruler of the weekday; then the Chaldean order follows: Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon (Heptameron; Agrippa II.34). Times are in your device's time zone.",
    "В старой традиции день (от восхода до заката) и ночь (от заката до восхода) делятся каждый на 12 частей, поэтому зимой дневной «час» короче 60 минут, а ночной длиннее. Первый час принадлежит управителю дня недели, далее идёт халдейский порядок: Сатурн, Юпитер, Марс, Солнце, Венера, Меркурий, Луна (Гептамерон; Агриппа II.34). Время — в часовом поясе твоего устройства."),
  place: L("ადგილი", "Place", "Место"), here: L("ჩემი ადგილმდებარეობა", "My location", "Моё местоположение"),
  lat: L("განედი", "Latitude", "Широта"), lon: L("გრძედი", "Longitude", "Долгота"),
  day: L("დღე", "Day", "День"), night: L("ღამე", "Night", "Ночь"), now: L("ახლა", "now", "сейчас"),
  ruler: L("დღის მმართველი", "Ruler of the day", "Управитель дня"),
  polar: L("ამ განედზე დღეს მზე არ ამოდის ან არ ჩადის — პლანეტარული საათები ვერ ითვლება.", "At this latitude the Sun does not rise or set today — planetary hours cannot be computed.", "На этой широте Солнце сегодня не восходит или не заходит — планетарные часы не вычисляются."),
  mansion: L("მთვარის სადგომი ახლა", "Lunar mansion now", "Лунная стоянка сейчас"),
  mansionHelp: L("არაბული ტრადიციის 28 „სადგომი“ (მანაზილ ალ-ყამარ): ზოდიაქო 0° ვერძიდან 28 თანაბარ რკალად, თითო 12°51′26″ (აგრიპა II.33; პიკატრიქსი I.4). ეს ინდური ნაკშატრები არ არის — ისინი 27-ია და სიდერულ ზოდიაქოში ითვლება.",
    "The 28 “mansions” of the Arabic tradition (manāzil al-qamar): the zodiac from 0° Aries in 28 equal arcs of 12°51′26″ each (Agrippa II.33; Picatrix I.4). These are not the Indian nakshatras, which are 27 and counted in the sidereal zodiac.",
    "28 «стоянок» арабской традиции (манāзиль аль-камар): зодиак от 0° Овна в 28 равных дугах по 12°51′26″ (Агриппа II.33; Пикатрикс I.4). Это не индийские накшатры — их 27 и они считаются в сидерическом зодиаке."),
  moonAt: L("მთვარე", "Moon at", "Луна на"),
  kameas: L("შვიდი პლანეტარული კვადრატი (კამეა)", "The seven planetary squares (kameas)", "Семь планетарных квадратов (камеа)"),
  kameaHelp: L("მაგიური კვადრატი: ყოველი სტრიქონის, სვეტისა და ორივე დიაგონალის ჯამი ერთნაირია. აგრიპამ (II.22) შვიდი კვადრატი შვიდ პლანეტას მიაკუთვნა: სატურნს 3×3, იუპიტერს 4×4 … მთვარეს 9×9. ჯამებს ჩვენი ძრავა ყოველ ჯერზე ამოწმებს.",
    "A magic square: every row, column and both diagonals have the same sum. Agrippa (II.22) assigned seven squares to the seven planets: Saturn 3×3, Jupiter 4×4 … Moon 9×9. Our engine checks the sums every time.",
    "Магический квадрат: сумма каждой строки, столбца и обеих диагоналей одинакова. Агриппа (II.22) отнёс семь квадратов к семи планетам: Сатурн 3×3, Юпитер 4×4 … Луна 9×9. Наш движок каждый раз проверяет суммы."),
  constant: L("ჯამი სტრიქონში", "Line sum", "Сумма линии"), total: L("სულ", "Total", "Всего"),
  verify: L("შენიშვნა: აგრიპას II წიგნი ჯერ ჩვენს ბიბლიოთეკაში არ არის, ამიტომ კვადრატების განლაგება ფაქსიმილესთან ჯერ არ შეგვიმოწმებია. ჯამები მათემატიკურად სწორია.",
    "Note: Agrippa's Book II is not yet in our library, so the arrangement has not been checked against a facsimile. The sums are mathematically correct.",
    "Примечание: второй книги Агриппы пока нет в нашей библиотеке, поэтому расположение не сверено с факсимиле. Суммы математически верны."),
  rooms: L("სივრცეები", "Environments", "Пространства"), soon: L("ეს კარი მალე გაიღება", "This door opens soon", "Эта дверь скоро откроется"),
  open: L("ღიაა", "Open", "Открыто"),
};

const ROOMS: { t: T3; open?: boolean; href?: string }[] = [
  { t: L("საკურთხეველი (ეს გვერდი)", "Sanctuary (this page)", "Святилище (эта страница)"), open: true },
  { t: L("პლანეტარული მაგია: საათები", "Planetary Magic: hours", "Планетарная магия: часы"), open: true },
  { t: L("მთვარის მაგია: სადგომები", "Lunar Magic: mansions", "Лунная магия: стоянки"), open: true },
  { t: L("კამეა", "Kamea", "Камеа"), open: true },
  { t: L("სოლომონის 44 პენტაკლი", "The 44 Pentacles of Solomon", "44 пентакля Соломона"), open: true, href: "/magia/pentacles" },
  { t: L("„შავი ქათმის“ 22 თალისმანი", "The 22 Talismans of the Black Pullet", "22 талисмана «Чёрной курочки»"), open: true, href: "/magia/talismans" },
  { t: L("რიტუალების არქივი", "Ritual Archive", "Архив ритуалов"), open: true, href: "/magia/archive" },
  { t: L("გრიმუარების ბიბლიოთეკა", "Grimoire Library", "Библиотека гримуаров") },
  { t: L("მკვლევარი", "Explorer", "Исследователь") },
  { t: L("მართული პრაქტიკა", "Guided Practice", "Практика с проводником") },
  { t: L("რიტუალის კონსტრუქტორი", "Ritual Builder", "Конструктор ритуала") },
  { t: L("სტიქიური მაგია", "Elemental Magic", "Стихийная магия") },
  { t: L("ბუნების მაგია", "Natural Magic", "Природная магия") },
  { t: L("ცერემონიული მაგია", "Ceremonial Magic", "Церемониальная магия") },
  { t: L("ჰერმეტული მაგია", "Hermetic Magic", "Герметическая магия") },
  { t: L("სიგილის სტუდია", "Sigil Studio", "Студия сигилов"), open: true, href: "/magia/sigil" },
  { t: L("თალისმანის სახელოსნო", "Talisman Atelier", "Мастерская талисманов"), open: true, href: "/magia/atelier" },
  { t: L("შესაბამისობათა ატლასი", "Correspondence Atlas", "Атлас соответствий"), open: true, href: "/magia/atlas" },
  { t: L("საკრალური კალენდარი", "Sacred Calendar", "Священный календарь"), open: true, href: "/magia/calendar" },
  { t: L("ელექციური დრო", "Electional timing", "Элективное время") },
  { t: L("საკურთხევლის არქიტექტორი", "Altar Architect", "Архитектор алтаря") },
  { t: L("პირადი გრიმუარი", "Personal Grimoire", "Личный гримуар"), open: true, href: "/magia/grimoire" },
  { t: L("აკადემია", "Academy", "Академия") },
];

const hm = (d: Date) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const dms = (x: number) => { const d = Math.floor(x % 30), m = Math.floor((x % 1) * 60); return `${d}°${String(m).padStart(2, "0")}′`; };
const SIGNS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

export default function MagiaPage() {
  const { lang } = useLang();
  const [lat, setLat] = useState(41.7151), [lon, setLon] = useState(44.8271);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), 60_000); return () => clearInterval(t); }, []);
  const day = useMemo(() => {
    if (!now) return null;
    let d = planetaryDay(now.getFullYear(), now.getMonth() + 1, now.getDate(), lat, lon);
    if (d && now < d.sunrise) { const y = new Date(now.getTime() - 86400_000); d = planetaryDay(y.getFullYear(), y.getMonth() + 1, y.getDate(), lat, lon); }
    return d;
  }, [now, lat, lon]);
  const moon = useMemo(() => (now ? bodyEcliptic("Moon", now).lon : null), [now]);
  const locate = () => navigator.geolocation?.getCurrentPosition((p) => { setLat(+p.coords.latitude.toFixed(4)); setLon(+p.coords.longitude.toFixed(4)); });

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <h1>{T.title[lang]}</h1>
      <p className="lead">{T.lead[lang]}</p>
      <p className="caption">{T.classes[lang]}</p>

      <section className="card" style={{ marginTop: "1.5rem" }}>
        <h2>{T.hours[lang]}</h2>
        <p className="caption">{T.hoursHelp[lang]}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".75rem", alignItems: "end", margin: "1rem 0" }}>
          <label>{T.lat[lang]}<input className="input" type="number" step="0.0001" value={lat} onChange={(e) => setLat(Math.max(-89, Math.min(89, +e.target.value)))} /></label>
          <label>{T.lon[lang]}<input className="input" type="number" step="0.0001" value={lon} onChange={(e) => setLon(Math.max(-180, Math.min(180, +e.target.value)))} /></label>
          <button className="btn btn--secondary btn--sm" type="button" onClick={locate}>{T.here[lang]}</button>
        </div>
        {now && !day && <p>{T.polar[lang]}</p>}
        {day && <>
          <p><strong>{T.ruler[lang]}:</strong> {PL[day.dayRuler].g} {PL[day.dayRuler].t[lang]} · ☀ {hm(day.sunrise)} – {hm(day.sunset)}</p>
          <div className="mg-hours">
            {[false, true].map((night) => (
              <div key={String(night)}>
                <h3>{night ? T.night[lang] : T.day[lang]}</h3>
                <ol>{day.hours.filter((h) => h.night === night).map((h) => {
                  const cur = now! >= h.start && now! < h.end;
                  return <li key={h.index} className={cur ? "mg-cur" : undefined}>
                    <span>{hm(h.start)}–{hm(h.end)}</span> <span>{PL[h.ruler].g} {PL[h.ruler].t[lang]}</span>{cur && <em> · {T.now[lang]}</em>}
                  </li>;
                })}</ol>
              </div>
            ))}
          </div>
        </>}
      </section>

      <section className="card" style={{ marginTop: "1.5rem" }}>
        <h2>{T.mansion[lang]}</h2>
        <p className="caption">{T.mansionHelp[lang]}</p>
        {moon !== null && (() => { const i = mansionOf(moon), [a, b] = mansionRange(i); return (
          <p style={{ fontSize: "1.15rem" }}><strong>{i + 1}. {MANSIONS[i]}</strong> · {T.moonAt[lang]} {SIGNS[Math.floor(moon / 30)]} {dms(moon)} <span className="caption">({SIGNS[Math.floor(a / 30)]} {dms(a)} – {SIGNS[Math.floor(b / 30) % 12]} {dms(b % 360)})</span></p>
        ); })()}
      </section>

      <section className="card" style={{ marginTop: "1.5rem" }}>
        <h2>{T.kameas[lang]}</h2>
        <p className="caption">{T.kameaHelp[lang]}</p>
        <div className="mg-kameas">
          {KAMEAS.map((k) => (
            <figure key={k.planet}>
              <figcaption>{PL[k.planet].g} {PL[k.planet].t[lang]} · {k.order}×{k.order}</figcaption>
              <div className="mg-grid" style={{ gridTemplateColumns: `repeat(${k.order}, 1fr)` }}>
                {k.grid.flat().map((v, i) => <span key={i}>{v}</span>)}
              </div>
              <p className="caption">{T.constant[lang]}: {magicConstant(k.order)} · {T.total[lang]}: {kameaTotal(k.order)}</p>
            </figure>
          ))}
        </div>
        <p className="caption">{T.verify[lang]}</p>
      </section>

      <section style={{ marginTop: "1.5rem" }}>
        <h2>{T.rooms[lang]}</h2>
        <ul className="mg-rooms">
          {ROOMS.map((r, i) => <li key={i} className="card"><strong>{r.href ? <Link href={r.href}>{r.t[lang]} →</Link> : r.t[lang]}</strong><span className="caption">{r.open ? T.open[lang] : T.soon[lang]}</span></li>)}
        </ul>
      </section>
    </div>
  );
}
