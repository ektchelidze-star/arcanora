"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { calendar, triplicity, type CalEvent, type MoonState } from "@/lib/engines/magia/calendar";
import { MANSIONS } from "@/lib/engines/magia/mansions";
import type { MagicPlanet } from "@/lib/engines/magia/planetary-hours";

/** MAGIA — Sacred Calendar: 30 days of planetary days, Moon phase/sign/mansion and astronomical events,
 *  read through the Key of Solomon I.2 (Mathers 1889, pp. 10–12). Uses aimed at harm are deliberately omitted. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const PL: Record<MagicPlanet, { g: string; t: T3 }> = {
  Saturn: { g: "♄", t: L("სატურნი", "Saturn", "Сатурн") }, Jupiter: { g: "♃", t: L("იუპიტერი", "Jupiter", "Юпитер") },
  Mars: { g: "♂", t: L("მარსი", "Mars", "Марс") }, Sun: { g: "☉", t: L("მზე", "Sun", "Солнце") },
  Venus: { g: "♀", t: L("ვენერა", "Venus", "Венера") }, Mercury: { g: "☿", t: L("მერკური", "Mercury", "Меркурий") },
  Moon: { g: "☽", t: L("მთვარე", "Moon", "Луна") },
};
/** Key of Solomon I.2, p. 11 — only the non-harmful purposes. */
const USE: Record<MagicPlanet, T3> = {
  Saturn: L("ცოდნის შეძენა; შენობების, ქონებისა და თესლის ბედი", "acquiring learning; the fortune of buildings, possessions and seeds", "приобретение знаний; судьба зданий, имущества и посевов"),
  Jupiter: L("პატივი, სიმდიდრე, მეგობრობა, ჯანმრთელობის შენარჩუნება", "honours, riches, friendships, preserving health", "почести, богатство, дружба, сохранение здоровья"),
  Mars: L("სიმამაცე, სამხედრო პატივი", "courage, military honour", "мужество, воинская честь"),
  Sun: L("სიმდიდრე, იმედი, მოგება, ბედი, მკითხაობა, მმართველთა კეთილგანწყობა, მტრობის დაშლა, მეგობრობა", "wealth, hope, gain, fortune, divination, the favour of princes, dissolving hostility, making friends", "богатство, надежда, прибыль, удача, гадание, благосклонность властителей, устранение вражды, дружба"),
  Venus: L("მეგობრობა, სიკეთე და სიყვარული, სასიამოვნო საქმეები, მოგზაურობა", "friendship, kindness and love, pleasant undertakings, travel", "дружба, доброта и любовь, приятные начинания, путешествия"),
  Mercury: L("მჭევრმეტყველება, გონება, საქმიანობა, მეცნიერება, მკითხაობა, პასუხები მომავალზე", "eloquence, intelligence, business, science, divination, answers about the future", "красноречие, ум, деловитость, наука, гадание, ответы о будущем"),
  Moon: L("ელჩობა, მოგზაურობა, წერილები, ნაოსნობა, შერიგება, სიყვარული, ღამის ხილვები", "embassies, voyages, messages, navigation, reconciliation, love, nocturnal visions", "посольства, путешествия, послания, мореплавание, примирение, любовь, ночные видения"),
};
const MOON: Record<MoonState, { g: string; t: T3; rule: T3 }> = {
  conjunction: { g: "●", t: L("მზესთან შეერთება", "Conjunct the Sun", "Соединение с Солнцем"), rule: L("„არაფერი დაიწყო“ — წყარო ამ დროს „უკიდურესად უიღბლოდ“ თვლის.", "“Commence nothing” — the source calls this time “extremely unfortunate”.", "«Ничего не начинай» — источник считает это время «крайне неблагоприятным».") },
  waxing: { g: "◐", t: L("მზარდი", "Waxing", "Растущая"), rule: L("ახალი მთვარიდან სავსემდე — წყაროს მიხედვით, შესაფერისია ყველა ოპერაციისთვის.", "From New to Full — according to the source, proper for all operations.", "От новолуния до полнолуния — по источнику, подходит для всех операций.") },
  full: { g: "○", t: L("სავსე", "Full", "Полная"), rule: L("მზარდი პერიოდის დასასრული.", "The end of the waxing period.", "Конец периода роста.") },
  waning: { g: "◑", t: L("კლებადი", "Waning", "Убывающая"), rule: L("წყარო კლებად მთვარეს შუღლისა და ომისთვის განიხილავს; ასეთ გამოყენებებს აქ არ ვასახელებთ.", "The source assigns the waning Moon to discord and war; we do not list such uses here.", "Источник относит убывающую Луну к раздору и войне; такие применения здесь не приводим.") },
};
const TRIP: Record<ReturnType<typeof triplicity>, { t: T3; rule: T3 }> = {
  fire: { t: L("ცეცხლის ნიშანი", "fire sign", "огненный знак"), rule: L("სიყვარული, მადლი, უხილავობა", "love, grace, invisibility", "любовь, благодать, невидимость") },
  earth: { t: L("მიწის ნიშანი", "earth sign", "земной знак"), rule: L("სულების მოხმობა, მოპარულის დაბრუნება", "invocation of spirits, recovering stolen property", "призывание духов, возвращение украденного") },
  air: { t: L("ჰაერის ნიშანი", "air sign", "воздушный знак"), rule: L("„განსაკუთრებული ბუნების“ ოპერაციები; სულებთან საუბარი (მერკურის დღესა და საათზე)", "operations “of a peculiar nature”; conversing with spirits (on Mercury's day and hour)", "операции «особой природы»; беседа с духами (в день и час Меркурия)") },
  water: { t: L("წყლის ნიშანი", "water sign", "водный знак"), rule: L("წყარო მას მავნე ოპერაციებს მიაკუთვნებს — აქ არ ვასახელებთ", "the source assigns harmful operations — not listed here", "источник относит сюда вредоносные операции — здесь не приводим") },
};
const EV: Record<CalEvent["kind"], T3> = {
  new: L("● ახალი მთვარე", "● New Moon", "● Новолуние"), firstQuarter: L("◐ პირველი მეოთხედი", "◐ First quarter", "◐ Первая четверть"),
  full: L("○ სავსე მთვარე", "○ Full Moon", "○ Полнолуние"), lastQuarter: L("◑ ბოლო მეოთხედი", "◑ Last quarter", "◑ Последняя четверть"),
  marchEquinox: L("☀ გაზაფხულის ბუნიობა", "☀ March equinox", "☀ Мартовское равноденствие"), juneSolstice: L("☀ ზაფხულის მზებუდობა", "☀ June solstice", "☀ Июньское солнцестояние"),
  septemberEquinox: L("☀ შემოდგომის ბუნიობა", "☀ September equinox", "☀ Сентябрьское равноденствие"), decemberSolstice: L("☀ ზამთრის მზებუდობა", "☀ December solstice", "☀ Декабрьское солнцестояние"),
};
const SIGN: T3[] = ["ვერძი|Aries|Овен", "კურო|Taurus|Телец", "ტყუპები|Gemini|Близнецы", "კირჩხიბი|Cancer|Рак", "ლომი|Leo|Лев", "ქალწული|Virgo|Дева", "სასწორი|Libra|Весы", "მორიელი|Scorpio|Скорпион", "მშვილდოსანი|Sagittarius|Стрелец", "თხის რქა|Capricorn|Козерог", "მერწყული|Aquarius|Водолей", "თევზები|Pisces|Рыбы"].map((s) => { const [ka, en, ru] = s.split("|"); return { ka, en, ru }; });
const MON = { ka: ["იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი", "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ru: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"] };
const WD = { ka: ["კვირა", "ორშაბათი", "სამშაბათი", "ოთხშაბათი", "ხუთშაბათი", "პარასკევი", "შაბათი"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ru: ["вс", "пн", "вт", "ср", "чт", "пт", "сб"] };
const T = {
  title: L("საკრალური კალენდარი", "Sacred Calendar", "Священный календарь"), back: L("← საკურთხეველი", "← Sanctuary", "← Святилище"),
  lead: L("მომდევნო 30 დღე ძველი წესით: ყოველ დღეს ჰყავს მმართველი პლანეტა, მთვარე კი იზრდება ან კლებულობს და ნიშნიდან ნიშანში გადადის. „სოლომონის გასაღები“ (I.2, გვ. 10–12) ამბობს, რომელი საქმე რომელ დღესა და მთვარეს შეეფერება. აქ მოცემულია ის, რასაც წყარო ამბობს — გარდა ზიანის მიყენებისთვის განკუთვნილი გამოყენებებისა. ეს ისტორიული წესია და არა რჩევა.",
    "The next 30 days by the old rule: each day has a ruling planet, and the Moon waxes or wanes and moves from sign to sign. The Key of Solomon (I.2, pp. 10–12) says which work suits which day and Moon. Shown here is what the source says — except the uses meant to cause harm. This is a historical rule, not advice.",
    "Следующие 30 дней по старому правилу: у каждого дня есть планета-управитель, а Луна растёт или убывает и переходит из знака в знак. «Ключ Соломона» (I.2, с. 10–12) говорит, какое дело подходит какому дню и Луне. Здесь — то, что говорит источник, кроме применений во вред. Это историческое правило, а не совет."),
  today: L("დღეს", "today", "сегодня"), moon: L("მთვარე", "Moon", "Луна"), mansion: L("სადგომი", "Mansion", "Стоянка"),
  dayUse: L("დღის საქმეები", "Works of the day", "Дела дня"), moonRule: L("მთვარის ნიშნის მიხედვით", "By the Moon's sign", "По знаку Луны"),
  times: L("მოვლენების დრო შენი მოწყობილობის საათობრივი სარტყლითაა; მთვარის მდებარეობა — შუადღისთვის.", "Event times are in your device's time zone; the Moon's position is for noon.", "Время событий — в часовом поясе твоего устройства; положение Луны — на полдень."),
};
const hm = (d: Date) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

export default function CalendarPage() {
  const { lang } = useLang();
  const [start, setStart] = useState<Date | null>(null);
  useEffect(() => { const n = new Date(); setStart(new Date(n.getFullYear(), n.getMonth(), n.getDate())); }, []);
  const days = useMemo(() => (start ? calendar(start, 30) : []), [start]);
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <p><Link href="/magia">{T.back[lang]}</Link></p>
      <h1>{T.title[lang]}</h1>
      <p className="lead">{T.lead[lang]}</p>
      <p className="caption">{T.times[lang]}</p>
      <ol className="mg-cal">
        {days.map((d, i) => {
          const tr = TRIP[triplicity(d.moonSign)];
          return (
            <li key={i} className="card">
              <div className="mg-cal-head">
                <strong>{d.date.getDate()} {MON[lang][d.date.getMonth()]} · {WD[lang][d.weekday]}{i === 0 && <em> · {T.today[lang]}</em>}</strong>
                <span>{PL[d.ruler].g} {PL[d.ruler].t[lang]}</span>
              </div>
              {d.events.length > 0 && <p className="mg-cal-ev">{d.events.map((e) => `${EV[e.kind][lang]} ${hm(e.at)}`).join(" · ")}</p>}
              <p className="caption"><strong>{T.dayUse[lang]}:</strong> {USE[d.ruler][lang]}</p>
              <p className="caption"><strong>{T.moon[lang]}:</strong> {MOON[d.moon].g} {MOON[d.moon].t[lang]} · {SIGN[d.moonSign][lang]} ({tr.t[lang]}) · {T.mansion[lang]} {d.mansion + 1}. {MANSIONS[d.mansion]}</p>
              <p className="caption">{MOON[d.moon].rule[lang]} <strong>{T.moonRule[lang]}:</strong> {tr.rule[lang]}.</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
