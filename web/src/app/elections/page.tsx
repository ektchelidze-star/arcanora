"use client";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ReadingPanel } from "@/components/ReadingPanel";
import { PlaceField } from "@/components/PlaceField";
import type { Place } from "@/data/places";
import { BODY_NAME, SIGN_NAME } from "@/data/names";
import { SIGN_IDS } from "@/data/correspondences";
import { postJson } from "@/lib/client";
import type { Lang } from "@/lib/i18n";
import type { Activity, BodyPart, DayResult, Factor } from "@/lib/engines/astro/elections";

/** Best days for big and small decisions (electional astrology, 2026-12-01). */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const ACT: Record<Activity, { name: T3; group: "life" | "body" | "money" }> = {
  project: { name: L("ახალი საქმის ან პროექტის დაწყება", "Starting a new venture or project", "Начало нового дела или проекта"), group: "money" },
  contract: { name: L("ხელშეკრულების გაფორმება", "Signing a contract", "Подписание договора"), group: "money" },
  purchase: { name: L("დიდი შენაძენი ან ინვესტიცია", "A major purchase or investment", "Крупная покупка или инвестиция"), group: "money" },
  job: { name: L("ახალ სამსახურში გასვლა ან გასაუბრება", "Starting a job or an interview", "Выход на новую работу или собеседование"), group: "money" },
  study: { name: L("სწავლის დაწყება ან გამოცდა", "Starting studies or an exam", "Начало учёбы или экзамен"), group: "money" },
  marriage: { name: L("ქორწინება", "Marriage", "Свадьба"), group: "life" },
  divorce: { name: L("განქორწინება ან ურთიერთობის დასრულება", "Divorce or ending a relationship", "Развод или завершение отношений"), group: "life" },
  moving: { name: L("ახალ სახლში გადასვლა", "Moving into a new home", "Переезд в новый дом"), group: "life" },
  travel: { name: L("მოგზაურობის დაწყება", "Setting out on a journey", "Начало путешествия"), group: "life" },
  habit: { name: L("დიეტის დაწყება ან მავნე ჩვევაზე უარის თქმა", "Starting a diet or giving up a habit", "Начало диеты или отказ от вредной привычки"), group: "body" },
  surgery: { name: L("ოპერაცია", "Surgery", "Операция"), group: "body" },
  treatment: { name: L("მკურნალობის დაწყება", "Starting a treatment", "Начало лечения"), group: "body" },
  haircut_grow: { name: L("თმის შეჭრა — სწრაფი ზრდისთვის", "Haircut — for faster growth", "Стрижка — для быстрого роста"), group: "body" },
  haircut_keep: { name: L("თმის შეჭრა — ფორმის დიდხანს შესანარჩუნებლად", "Haircut — to keep the shape longer", "Стрижка — чтобы форма держалась дольше"), group: "body" },
  hair_colour: { name: L("თმის შეღებვა", "Hair colouring", "Окрашивание волос"), group: "body" },
};
const GROUP: Record<"money" | "life" | "body", T3> = { money: L("საქმე და ფინანსები", "Work and money", "Дело и финансы"), life: L("ცხოვრება და ურთიერთობები", "Life and relationships", "Жизнь и отношения"), body: L("სხეული და მოვლა", "Body and care", "Тело и уход") };
const PART: Record<BodyPart, T3> = {
  head: L("თავი და სახე", "Head and face", "Голова и лицо"), throat: L("ყელი და კისერი", "Throat and neck", "Горло и шея"), arms: L("მხრები, ხელები, ფილტვები", "Shoulders, arms, lungs", "Плечи, руки, лёгкие"),
  chest: L("მკერდი და კუჭი", "Chest and stomach", "Грудь и желудок"), heart: L("გული და ზურგი", "Heart and back", "Сердце и спина"), abdomen: L("მუცელი და ნაწლავები", "Abdomen and intestines", "Живот и кишечник"),
  kidneys: L("თირკმლები და წელი", "Kidneys and lower back", "Почки и поясница"), pelvis: L("მცირე მენჯი და შარდის ბუშტი", "Pelvis and bladder", "Малый таз и мочевой пузырь"), thighs: L("ბარძაყები და ღვიძლი", "Thighs and liver", "Бёдра и печень"),
  knees: L("მუხლები, ძვლები, კანი", "Knees, bones, skin", "Колени, кости, кожа"), shins: L("წვივები და კოჭები", "Shins and ankles", "Голени и лодыжки"), feet: L("ტერფები", "Feet", "Стопы"),
};
const F: Record<Factor, T3> = {
  voc: L("მთვარე „ცარიელ სვლაშია“: ნიშნის დატოვებამდე აღარცერთ პლანეტასთან არ ქმნის ასპექტს. ტრადიციით, ასეთ დროს დაწყებული საქმე შედეგს ძნელად იძლევა.", "The Moon is void of course: no more aspects before it leaves its sign. By tradition, what begins now rarely comes to anything.", "Луна без курса: до выхода из знака аспектов нет. По традиции, начатое сейчас редко приносит плоды."),
  viaCombusta: L("მთვარე „დამწვარ გზაზეა“ (სასწორის 15° — მორიელის 15°)", "The Moon is in the Via Combusta (15° Libra – 15° Scorpio)", "Луна на «Сожжённом пути» (15° Весов — 15° Скорпиона)"),
  beams: L("მთვარე მზის სხივებქვეშაა (ახალმთვარეობის დღეები)", "The Moon is under the Sun's beams (new Moon days)", "Луна под лучами Солнца (дни новолуния)"),
  full: L("სავსემთვარეობა", "Full Moon", "Полнолуние"),
  waxing: L("მზარდი მთვარე — ზრდისა და დაწყების დრო", "Waxing Moon — a time of growth and beginnings", "Растущая Луна — время роста и начинаний"),
  waning: L("კლებადი მთვარე — შემცირებისა და დასრულების დრო", "Waning Moon — a time of decrease and endings", "Убывающая Луна — время убывания и завершений"),
  helped: L("მთვარე ხელსაყრელ ასპექტს უახლოვდება", "The Moon is applying to a helpful aspect", "Луна идёт к благоприятному аспекту"),
  afflicted: L("მთვარე მძიმე ასპექტს უახლოვდება (მარსი ან სატურნი)", "The Moon is applying to a hard aspect (Mars or Saturn)", "Луна идёт к тяжёлому аспекту (Марс или Сатурн)"),
  mercuryRx: L("მერკური რეტროგრადულია — დოკუმენტები და შეთანხმებები", "Mercury is retrograde — documents and agreements", "Меркурий ретрограден — документы и договорённости"),
  venusRx: L("ვენერა რეტროგრადულია — ურთიერთობები", "Venus is retrograde — relationships", "Венера ретроградна — отношения"),
  marsRx: L("მარსი რეტროგრადულია", "Mars is retrograde", "Марс ретрограден"),
  fixed: L("მთვარე უძრავ ნიშანშია — სიმყარე და ხანგრძლივობა", "The Moon is in a fixed sign — stability and duration", "Луна в фиксированном знаке — прочность и долговечность"),
  cardinal: L("მთვარე მოძრავ ნიშანშია — სწრაფი ცვლილება", "The Moon is in a cardinal sign — quick change", "Луна в кардинальном знаке — быстрая перемена"),
  bodySign: L("მთვარე იმ ნიშანშია, რომელიც ოპერაციის ან მკურნალობის ადგილს მართავს", "The Moon is in the sign that rules the treated body part", "Луна в знаке, управляющем частью тела, где проводится операция или лечение"),
  moonDebilitated: L("მთვარე სუსტ ნიშანშია (მორიელი ან თხის რქა)", "The Moon is weak in sign (Scorpio or Capricorn)", "Луна ослаблена в знаке (Скорпион или Козерог)"),
  chandrashtama: L("მთვარე შენი ნატალური მთვარიდან მერვე ნიშანშია (ვედური ჩანდრაშტამა) — თვის ყველაზე ნაკლებად ხელსაყრელი დღეები შენთვის", "The Moon is in the 8th sign from your natal Moon (Vedic chandrashtama) — the least suitable days of the month for you", "Луна в 8-м знаке от твоей натальной Луны (ведическая чандраштама) — самые неподходящие для тебя дни месяца"),
  moonHardPlace: L("მთვარე შენი ნატალური მთვარიდან მეექვსე ან მეთორმეტე ნიშანშია", "The Moon is in the 6th or 12th sign from your natal Moon", "Луна в 6-м или 12-м знаке от твоей натальной Луны"),
  ascHardPlace: L("მთვარე შენი ასცენდენტიდან მე-6, მე-8 ან მე-12 ნიშანშია (სირთულის ადგილები)", "The Moon is in the 6th, 8th or 12th sign from your Ascendant (places of hardship)", "Луна в 6-м, 8-м или 12-м знаке от твоего асцендента (места трудностей)"),
  natalHelp: L("მთვარე შენს ნატალურ მზესთან ან მთვარესთან ჰარმონიულ კავშირშია", "The Moon is in harmony with your natal Sun or Moon", "Луна в гармонии с твоими натальными Солнцем или Луной"),
  natalHard: L("მთვარე შენს ნატალურ მზესთან ან მთვარესთან დაძაბულ კავშირშია, ან მარსს ან სატურნს ფარავს", "The Moon is in tension with your natal Sun or Moon, or crosses your Mars or Saturn", "Луна в напряжении с твоими натальными Солнцем или Луной или проходит над твоими Марсом или Сатурном"),
};
const T = {
  title: L("საუკეთესო დღეები შენი მცირე და დიდი გადაწყვეტილებებისთვის", "The best days for your big and small decisions", "Лучшие дни для больших и малых решений"),
  lead: L("ძველი ასტროლოგები საქმის დასაწყებად დროს წინასწარ არჩევდნენ: უყურებდნენ მთვარის ფაზას, ნიშანსა და იმას, რომელ პლანეტას უახლოვდება. აირჩიე, რის გაკეთებას აპირებ, და ნახე, რომელი დღეები უფრო ერგება ამ ტრადიციის წესებს.",
    "Astrologers of old chose the moment to begin: they watched the Moon's phase, its sign and the planet it was approaching. Choose what you plan to do and see which days suit this tradition's rules best.",
    "Астрологи древности выбирали момент для начала дела: смотрели на фазу Луны, её знак и на то, к какой планете она приближается. Выбери, что собираешься сделать, и посмотри, какие дни лучше соответствуют правилам этой традиции."),
  what: L("რას აპირებ?", "What are you planning?", "Что ты планируешь?"), part: L("სხეულის რომელ ნაწილს ეხება?", "Which part of the body?", "Какой части тела это касается?"),
  from: L("საიდან", "From", "С"), span: L("რამდენი დღე", "How many days", "Сколько дней"), calc: L("გამოთვალე", "Calculate", "Рассчитать"), working: L("ცის რუკას ვაგებთ…", "Building the sky…", "Строим карту неба…"),
  best: L("ყველაზე ხელსაყრელი დღეები", "The most suitable days", "Самые подходящие дни"), all: L("ყველა დღე", "All days", "Все дни"), none: L("ამ პერიოდში აშკარად ხელსაყრელი დღე ვერ მოიძებნა — სცადე უფრო გრძელი პერიოდი.", "No clearly suitable day in this period — try a longer span.", "В этот период явно подходящих дней нет — попробуй более длинный срок."),
  good: L("ხელსაყრელი", "Suitable", "Подходит"), neutral: L("ნეიტრალური", "Neutral", "Нейтрально"), poor: L("ნაკლებად ხელსაყრელი", "Less suitable", "Менее подходит"),
  hours: L("უკეთესი საათები", "Better hours", "Лучшие часы"), moonIn: L("მთვარე", "Moon in", "Луна в"), next: L("შემდეგი ასპექტი", "Next aspect", "Следующий аспект"),
  me: L("შენი პირადი რუკა (არასავალდებულო)", "Your personal chart (optional)", "Твоя личная карта (необязательно)"),
  meLead: L("ტრადიციით, არჩეული დრო დაბადების რუკასაც უნდა ეთანხმებოდეს. დაამატე შენი მონაცემები და დღეები პირადად შენთვის შეფასდება. დრო და ადგილი ასცენდენტისთვის გვჭირდება.", "By tradition an elected time should also agree with the birth chart. Add your data and the days are weighed for you personally. Time and place are needed for the Ascendant.", "По традиции выбранное время должно согласовываться и с картой рождения. Добавь свои данные — и дни будут оценены лично для тебя. Время и место нужны для асцендента."),
  bDate: L("დაბადების თარიღი", "Birth date", "Дата рождения"), bTime: L("დაბადების დრო", "Birth time", "Время рождения"), bPlace: L("დაბადების ადგილი", "Birthplace", "Место рождения"),
  personal: L("შეფასებულია შენი რუკის მიხედვით", "Weighed against your chart", "Оценено по твоей карте"),
  tz: L("საათის სარტყელი", "Time zone", "Часовой пояс"),
  medical: L("მნიშვნელოვანი: ოპერაციისა და მკურნალობის დროს შენი ექიმი განსაზღვრავს. ასტროლოგიური მიზეზით სამედიცინო დახმარებას არასოდეს გადადო — ეს გვერდი მხოლოდ ტრადიციის სიმბოლურ ენას გაჩვენებს.",
    "Important: the timing of surgery and treatment is decided by your doctor. Never delay medical care for astrological reasons — this page only shows the symbolic language of a tradition.",
    "Важно: сроки операции и лечения определяет врач. Никогда не откладывай медицинскую помощь по астрологическим причинам — эта страница лишь показывает символический язык традиции."),
  folk: L("თმის წესები ხალხური მთვარის კალენდრებიდანაა (თანამედროვე ალმანახები) და არა კლასიკური ასტროლოგიის ტექსტებიდან.", "The hair rules come from folk lunar calendars (modern almanacs), not from classical astrological texts.", "Правила для волос взяты из народных лунных календарей (современные альманахи), а не из классических астрологических текстов."),
  method: L("მეთოდი: შუა საუკუნეების არჩევითი ასტროლოგიის ზოგადი წესები (საჰლ იბნ ბიშრი, დოროთეოსის V წიგნი, ბონატი) და ზოდიაქოს მელოთეზია (მანილიუსი, „ასტრონომიკა“ II). დღეს 08:00-დან 22:00-მდე, ყოველ ორ საათში ვამოწმებთ. ეს წესები ჩვენს ბიბლიოთეკაში ჯერ გვერდებით არ არის დამოწმებული — დაზუსტდება წიგნების დამუშავების შემდეგ.",
    "Method: the general rules of medieval electional astrology (Sahl ibn Bishr, Dorotheus Book V, Bonatti) and zodiacal melothesia (Manilius, Astronomica II). Each day is checked every two hours from 08:00 to 22:00. These rules are not yet page-cited from our library — they will be refined once the books are processed.",
    "Метод: общие правила средневековой элективной астрологии (Сахль ибн Бишр, V книга Доротея, Бонатти) и зодиакальная мелотезия (Манилий, «Астрономика» II). Каждый день проверяется каждые два часа с 08:00 до 22:00. Эти правила ещё не сверены постранично с книгами нашей библиотеки — будут уточнены после их обработки."),
  note: L("ტრადიცია დროს არჩევს, მაგრამ შედეგს არ გპირდება. გადაწყვეტილება შენია.", "The tradition chooses a time; it does not promise an outcome. The decision is yours.", "Традиция выбирает время, но не обещает результата. Решение за тобой."),
};
const ASPECT_NAME: Record<number, T3> = { 0: L("შეერთება", "conjunction", "соединение"), 60: L("სექსტილი", "sextile", "секстиль"), 90: L("კვადრატი", "square", "квадрат"), 120: L("ტრიგონი", "trine", "тригон"), 180: L("ოპოზიცია", "opposition", "оппозиция") };
const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export default function ElectionsPage() {
  const { lang } = useLang();
  const [activity, setActivity] = useState<Activity>("project");
  const [part, setPart] = useState<BodyPart>("head");
  const [from, setFrom] = useState(todayIso);
  const [span, setSpan] = useState(30);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [bDate, setBDate] = useState("");
  const [bTime, setBTime] = useState("");
  const [bPlace, setBPlace] = useState<Place | "other" | null>(null);
  const [res, setRes] = useState<{ days: DayResult[]; weights: Partial<Record<Factor, number>> } | null>(null);
  const tz = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "UTC";
  const medical = activity === "surgery" || activity === "treatment";

  async function run() {
    setBusy(true); setError(null);
    try { setRes(await postJson("/api/elections", { activity, from, days: span, timeZone: tz, bodyPart: medical ? part : undefined,
      natal: bDate ? { date: bDate, time: bTime || undefined, place: bPlace && bPlace !== "other" ? { lat: bPlace.lat, lon: bPlace.lon, tz: bPlace.tz } : undefined } : undefined })); }
    catch (e) { setError(e); } finally { setBusy(false); }
  }
  // Own Georgian names: browsers often lack the ka-GE locale data.
  const KA_M = ["იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი", "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი"];
  const KA_W = ["კვირა", "ორშაბათი", "სამშაბათი", "ოთხშაბათი", "ხუთშაბათი", "პარასკევი", "შაბათი"];
  const fmtDay = (iso: string) => {
    const d = new Date(iso + "T12:00:00");
    return lang === "ka" ? `${KA_W[d.getDay()]}, ${d.getDate()} ${KA_M[d.getMonth()]}` : d.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "long" });
  };
  const fmtH = (t: number, end = false) => {
    const s = new Date(t).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: tz });
    return end && s === "00:00" ? "24:00" : s;
  };
  const best = res ? [...res.days].filter((d) => d.rating === "good").sort((a, b) => b.weight - a.weight).slice(0, 5).sort((a, b) => a.date.localeCompare(b.date)) : [];

  const Day = ({ d }: { d: DayResult }) => (
    <li className="el-day" data-r={d.rating}>
      <div className="el-day__head"><b>{fmtDay(d.date)}</b><span className="el-chip">{T[d.rating][lang]}</span></div>
      {d.window && d.rating !== "poor" && <p className="caption" style={{ margin: 0 }}>{T.hours[lang]}: {fmtH(d.window[0])}–{fmtH(d.window[1], true)}</p>}
      <p className="caption" style={{ margin: 0 }}>{T.moonIn[lang]} {SIGN_NAME[SIGN_IDS[d.best.moonSign]][lang]}
        {d.best.next && <> · {T.next[lang]}: {ASPECT_NAME[d.best.next.aspect][lang]} — {BODY_NAME[d.best.next.planet.toLowerCase()]?.[lang] ?? d.best.next.planet}</>}</p>
      <ul className="el-factors">{d.best.factors.filter((f) => (res!.weights[f] ?? 0) !== 0).map((f) => (
        <li key={f} data-w={(res!.weights[f] ?? 0) > 0 ? "plus" : "minus"}>{F[f][lang]}</li>))}</ul>
    </li>
  );

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}><h1>{T.title[lang]}</h1><p className="lead">{T.lead[lang]}</p></header>

      <div className="card stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
        <span className="label">{T.what[lang]}</span>
        {(["money", "life", "body"] as const).map((g) => (
          <div key={g} className="stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
            <p className="overline" style={{ margin: 0 }}>{GROUP[g][lang]}</p>
            <div className="el-acts">{(Object.keys(ACT) as Activity[]).filter((a) => ACT[a].group === g).map((a) => (
              <button key={a} type="button" aria-pressed={activity === a} onClick={() => { setActivity(a); setRes(null); }}>{ACT[a].name[lang]}</button>))}</div>
          </div>
        ))}
        {medical && <label className="field"><span className="label">{T.part[lang]}</span>
          <select className="input" value={part} onChange={(e) => setPart(e.target.value as BodyPart)}>
            {(Object.keys(PART) as BodyPart[]).map((p) => <option key={p} value={p}>{PART[p][lang]}</option>)}</select></label>}
        <div className="cyc-form">
          <label className="field"><span className="label">{T.from[lang]}</span><input className="input" type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
          <label className="field"><span className="label">{T.span[lang]}</span>
            <select className="input" value={span} onChange={(e) => setSpan(Number(e.target.value))}>{[7, 14, 30, 60].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
        </div>
        <details className="el-me" open={!!bDate}>
          <summary>{T.me[lang]}</summary>
          <p className="caption">{T.meLead[lang]}</p>
          <div className="cyc-form">
            <label className="field"><span className="label">{T.bDate[lang]}</span><input className="input" type="date" value={bDate} onChange={(e) => setBDate(e.target.value)} /></label>
            <label className="field"><span className="label">{T.bTime[lang]}</span><input className="input" type="time" value={bTime} onChange={(e) => setBTime(e.target.value)} /></label>
            <div className="field"><span className="label">{T.bPlace[lang]}</span><PlaceField value={bPlace} onChange={setBPlace} /></div>
          </div>
        </details>
        <p className="caption" style={{ margin: 0 }}>{T.tz[lang]}: {tz}</p>
        {medical && <p className="el-warn">{T.medical[lang]}</p>}
        <div className="form-actions"><button className="btn btn--primary btn--lg" onClick={run} disabled={busy}>{busy ? T.working[lang] : T.calc[lang]}</button></div>
      </div>

      {error != null && <ReadingPanel error={error} />}
      {res && (
        <section className="stack rise" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
          <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
            <h2 style={{ fontSize: "var(--fs-h3)" }}>{T.best[lang]}</h2>
            {bDate && <p className="caption" style={{ margin: 0 }}>✦ {T.personal[lang]}</p>}
            {best.length ? <ul className="el-list">{best.map((d) => <Day key={d.date} d={d} />)}</ul> : <p>{T.none[lang]}</p>}
          </div>
          <details className="card"><summary style={{ cursor: "pointer" }}>{T.all[lang]} ({res.days.length})</summary>
            <ul className="el-list" style={{ marginTop: "var(--space-4)" }}>{res.days.map((d) => <Day key={d.date} d={d} />)}</ul></details>
          {(activity === "haircut_grow" || activity === "haircut_keep" || activity === "hair_colour") && <p className="caption">{T.folk[lang]}</p>}
          <p className="caption">{T.method[lang]}</p>
          <p className="caption">{T.note[lang]}</p>
        </section>
      )}
    </div>
  );
}
