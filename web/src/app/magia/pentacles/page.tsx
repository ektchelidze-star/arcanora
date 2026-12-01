"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { StepCards } from "@/components/diagrams/tarot/StepGuide";
import { PENTACLE_MATTER, PENTACLES, type Pentacle } from "@/data/pentacles";
import type { MagicPlanet } from "@/lib/engines/magia/planetary-hours";

/** MAGIA — the 44 Holy Pentacles of the Key of Solomon (Mathers 1889) and how the book says to make them (I.8, I.18). */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const ORDER: MagicPlanet[] = ["Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon"];
const PL: Record<MagicPlanet, { g: string; t: T3 }> = {
  Saturn: { g: "♄", t: L("სატურნი", "Saturn", "Сатурн") }, Jupiter: { g: "♃", t: L("იუპიტერი", "Jupiter", "Юпитер") },
  Mars: { g: "♂", t: L("მარსი", "Mars", "Марс") }, Sun: { g: "☉", t: L("მზე", "Sun", "Солнце") },
  Venus: { g: "♀", t: L("ვენერა", "Venus", "Венера") }, Mercury: { g: "☿", t: L("მერკური", "Mercury", "Меркурий") },
  Moon: { g: "☽", t: L("მთვარე", "Moon", "Луна") },
};
const ORD: Record<string, T3> = {
  First: L("პირველი", "First", "Первый"), Second: L("მეორე", "Second", "Второй"), Third: L("მესამე", "Third", "Третий"),
  Fourth: L("მეოთხე", "Fourth", "Четвёртый"), Fifth: L("მეხუთე", "Fifth", "Пятый"), Sixth: L("მეექვსე", "Sixth", "Шестой"),
  Seventh: L("მეშვიდე", "Seventh", "Седьмой"),
};
const ordinal = (o: string, lang: Lang) => (ORD[o.split(" ")[0]] ?? ORD.First)[lang] + (/last/i.test(o) ? L(" (ბოლო)", " (last)", " (последний)")[lang] : "");

const T = {
  title: L("სოლომონის 44 პენტაკლი", "The 44 Pentacles of Solomon", "44 пентакля Соломона"),
  back: L("← საკურთხეველი", "← Sanctuary", "← Святилище"),
  lead: L("„სოლომონის გასაღების“ (მეთერსის 1889 წლის გამოცემა) 44 „წმინდა პენტაკლი“ — შვიდ პლანეტაზე განაწილებული მედალიონები ებრაული სახელებით, მაგიური კვადრატებით, ჰექსაგრამებითა და პენტაგრამებით. ნახატები ორიგინალი გამოცემის ფირფიტებიდანაა, ტექსტი — ორიგინალი ინგლისურით და თარგმანით. ეს ისტორიული წყაროა: მის ძალას არ ვამტკიცებთ და არ უარვყოფთ.",
    "The 44 “Holy Pentacles” of the Key of Solomon (Mathers' 1889 edition) — medallions assigned to the seven planets, with Hebrew names, magic squares, hexagrams and pentagrams. The drawings come from the plates of the original edition; the text is given in the original English and in translation. This is a historical source: we neither assert nor deny its power.",
    "44 «святых пентакля» «Ключа Соломона» (издание Мазерса 1889 г.) — медальоны, распределённые по семи планетам, с еврейскими именами, магическими квадратами, гексаграммами и пентаграммами. Рисунки — с таблиц оригинального издания; текст — в оригинале на английском и в переводе. Это исторический источник: мы не утверждаем и не отрицаем его силу."),
  how: L("როგორ მზადდება პენტაკლი — წყაროს მიხედვით", "How a pentacle is made — as the source gives it", "Как изготавливается пентакль — по источнику"),
  howSrc: L("„სოლომონის გასაღები“ I.8 (გვ. 39–40) და I.18 (გვ. 56–57). ნაბიჯები ჩვენი სიტყვებითაა, ლოცვა — ორიგინალით.", "Key of Solomon I.8 (pp. 39–40) and I.18 (pp. 56–57). Steps in our words; the oration in the original.", "«Ключ Соломона» I.8 (с. 39–40) и I.18 (с. 56–57). Шаги — нашими словами, молитва — в оригинале."),
  gallery: L("პენტაკლები პლანეტების მიხედვით", "Pentacles by planet", "Пентакли по планетам"),
  metal: L("მეტალი", "Metal", "Металл"), colour: L("ფერი ქაღალდზე", "Colour on paper", "Цвет на бумаге"),
  virtue: L("დანიშნულება (წყაროს მიხედვით)", "Virtue (as the source states)", "Назначение (по источнику)"),
  note: L("მეთერსის შენიშვნა", "Mathers' note", "Примечание Мазерса"), orig: L("ორიგინალი (ინგლისური, 1889)", "Original (English, 1889)", "Оригинал (английский, 1889)"),
  close: L("დახურვა", "Close", "Закрыть"), fig: L("სურ.", "Fig.", "Рис."),
  oration: L("ლოცვა (ორიგინალი)", "The Oration (original)", "Молитва (оригинал)"),
  ocr: L("ორიგინალი ტექსტი სკანის OCR-ითაა წაკითხული; ებრაული სახელების ლათინური ჩანაწერი შეიძლება მცირედ განსხვავდებოდეს. თარგმანი გადასამოწმებელია.", "The original text was read by OCR from the scan; transliterations of Hebrew names may differ slightly. The translation is pending review.", "Оригинальный текст прочитан OCR со скана; транслитерация еврейских имён может слегка отличаться. Перевод ожидает проверки."),
};

const ORATION = "O Adonai most powerful, El most strong, Agla most holy, On most righteous, the Aleph and the Tau, the Beginning and the End; Thou Who hast established all things in Thy Wisdom; Thou Who has chosen Abraham Thy faithful servant, and hast promised that in his seed shall all nations of the earth be blessed, which seed Thou hast multiplied as the Stars of Heaven; Thou Who hast appeared unto Thy servant Moses in flame in the midst of the Burning Bush, and hast made him walk with dry feet through the Red Sea; Thou Who gavest the Law to him upon Mount Sinai; Thou Who hast granted unto Solomon Thy Servant these Pentacles by Thy great Mercy, for the preservation of Soul and of Body; we most humbly implore and supplicate Thy Holy Majesty, that these Pentacles may be consecrated by Thy power, and prepared in such manner that they may obtain virtue and strength against all Spirits, through Thee, O Most Holy Adonai, Whose Kingdom, Empire, and principality, remaineth and endureth without end.";

/* Small line drawings for the step cards (currentColor, theme-safe). */
const Svg = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 120 70" width="100%" height="70" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>{children}</svg>;
const FIG = {
  time: <Svg><circle cx="35" cy="35" r="24" /><path d="M35 35V18M35 35l10 6" /><text x="66" y="30" fontSize="16" fill="currentColor" stroke="none">☿</text><path d="M90 20a12 12 0 1 0 0 30a16 16 0 0 1 0-30z" /></Svg>,
  room: <Svg><rect x="20" y="12" width="80" height="48" rx="3" /><path d="M58 60V44h8v16" /><path d="M40 44c0-6 6-6 4-12M46 44c0-6 6-6 4-12" strokeWidth="1.2" /><circle cx="43" cy="48" r="4" /></Svg>,
  matter: <Svg><rect x="14" y="14" width="34" height="42" rx="2" /><circle cx="84" cy="35" r="20" /><circle cx="84" cy="35" r="14" strokeDasharray="2 3" /></Svg>,
  colours: <Svg>{["var(--warning)", "var(--fire)", "var(--water)"].map((c, i) => <circle key={c} cx={30 + i * 30} cy="35" r="12" fill={c} stroke="none" />)}<path d="M100 55l12-30" /></Svg>,
  draw: <Svg><circle cx="60" cy="35" r="26" /><circle cx="60" cy="35" r="19" /><path d="M60 16l5.6 17.3h18.2l-14.7 10.7 5.6 17.3L60 50.6 45.3 61.3l5.6-17.3L36.2 33.3h18.2z" strokeWidth="1.1" /></Svg>,
  silk: <Svg><path d="M30 20h60l-8 34H38z" /><path d="M30 20c10 10 50 10 60 0" /><circle cx="60" cy="38" r="8" /></Svg>,
  circle: <Svg><circle cx="60" cy="35" r="28" /><circle cx="60" cy="35" r="20" /><text x="60" y="13" fontSize="6" textAnchor="middle" fill="currentColor" stroke="none">AGLA · ON · ADONAI</text><circle cx="60" cy="35" r="5" /></Svg>,
  smoke: <Svg><path d="M48 60h24l-4-10H52z" /><path d="M56 48c-6-8 6-10 0-18s6-10 2-16M64 48c6-8-6-10 0-18" strokeWidth="1.2" /><text x="92" y="40" fontSize="11" fill="currentColor" stroke="none">E →</text></Svg>,
};

function Steps() {
  const { lang } = useLang();
  const s = (title: T3, text: T3, figure: ReactNode) => ({ title: title[lang], text: text[lang], figure });
  return <StepCards steps={[
    s(L("დრო", "The time", "Время"), L("მერკურის დღესა და საათზე (ოთხშაბათი; პლანეტარული საათები — საკურთხეველში). მთვარე ჰაეროვან ან მიწიერ ნიშანში (ტყუპები, სასწორი, მერწყული, კურო, ქალწული, თხის რქა) და მზარდი. ცა მოწმენდილი.", "In the day and hour of Mercury (Wednesday; planetary hours are in the Sanctuary). The Moon in an airy or earthy sign (Gemini, Libra, Aquarius, Taurus, Virgo, Capricorn) and waxing. The sky clear and serene.", "В день и час Меркурия (среда; планетарные часы — в Святилище). Луна в воздушном или земном знаке (Близнецы, Весы, Водолей, Телец, Дева, Козерог) и растущая. Небо ясное."), FIG.time),
    s(L("ოთახი", "The chamber", "Комната"), L("ცალკე, ახლად დასუფთავებული ოთახი, სადაც არავინ შეგიშლის ხელს; შესვლისას — შებოლება ხელოვნების სურნელებით (არქივი: II.10).", "A chamber set apart and newly cleaned, where you will not be disturbed; on entering, cense it with the perfumes of the Art (Archive: II.10).", "Отдельная, заново убранная комната, где тебе не помешают; при входе — окурить благовониями Искусства (Архив: II.10)."), FIG.room),
    s(L("მასალა", "The matter", "Материал"), L("„ქალწული“ (ახალი, გამოუყენებელი) ქაღალდი ან პერგამენტი — ან პლანეტის მეტალი (ტყვია, კალა, რკინა, ოქრო, სპილენძი, მეტალთა ნარევი, ვერცხლი); ლითონი ცეცხლით უნდა გაიწმინდოს. ზომა თავისუფალია.", "Virgin (new, never used) paper or parchment — or the planet's metal (lead, tin, iron, gold, copper, a mixture of metals, silver); metal must be purified by fire. The size is arbitrary.", "Девственная (новая, неиспользованная) бумага или пергамент — либо металл планеты (свинец, олово, железо, золото, медь, смесь металлов, серебро); металл очищается огнём. Размер произволен."), FIG.matter),
    s(L("ფერები", "The colours", "Цвета"), L("ძირითადად ოქრო, კინოვარი (ალისფერი) და ციური ლურჯი; ან პლანეტის ფერი (ქვემოთ, ყოველ პლანეტასთან). კალამი და საღებავები განწმენდილი უნდა იყოს (II.14). ლითონზე ფერის წესი არ მოქმედებს.", "Chiefly gold, cinnabar (vermilion) and celestial azure; or the planet's own colour (below, with each planet). Pen and colours must be exorcised (II.14). On metal the colour rule does not apply.", "Главным образом золото, киноварь и небесная лазурь; либо цвет планеты (ниже, у каждой планеты). Перо и краски должны быть заклятыми (II.14). На металле правило цвета не действует."), FIG.colours),
    s(L("დახატვა", "The drawing", "Начертание"), L("დაიწყე დადგენილ საათზე და, თუ შეიძლება, იმავე საათში დაასრულე. თუ შეწყვეტა გიწევს, გააგრძელე მხოლოდ მომდევნო შესაფერის დღესა და საათზე. ნიმუში — ფირფიტა ქვემოთ.", "Begin in the appointed hour and, if you can, finish within it. If you must stop, continue only on the next proper day and hour. The pattern is the plate below.", "Начни в назначенный час и, если можешь, закончи в нём же. Если придётся прерваться, продолжай лишь в следующие подходящие день и час. Образец — таблица ниже."), FIG.draw),
    s(L("შეხვევა", "The wrapping", "Обёртывание"), L("დასრულებული პენტაკლები გაახვიე ძალიან წვრილ აბრეშუმში (II.20).", "Wrap the finished pentacles in a cloth of very fine silk (II.20).", "Заверни готовые пентакли в тончайший шёлк (II.20)."), FIG.silk),
    s(L("წრე", "The circle", "Круг"), L("განწმენდილი და დაბანილი (II.5), ხელოვნების ნამგლით ან დანით ხაზავ წრეს და შიგნით მეორეს; მათ შორის წერ ღვთის სახელებს, რომლებსაც შესაფერისად თვლი (ფორმა — სურ. 3).", "Pure and washed (II.5), with the Sickle or Knife of Art draw a circle and an inner one; between them write the Names of God you think fit (form: Fig. 3).", "Чистый и омытый (II.5), серпом или ножом Искусства начерти круг и внутри второй; между ними напиши Имена Бога, какие сочтёшь подходящими (форма — рис. 3)."), FIG.circle),
    s(L("კურთხევა", "The consecration", "Освящение"), L("წრეში — თიხის ჭურჭელი ნახშირით და ლადანით, მასტიქით, ალოეთი. პირით აღმოსავლეთისკენ, პენტაკლებს კვამლზე იჭერ და კითხულობ ფსალმუნებს 8, 21, 27, 29, 32, 51, 72, 134 (მეთერსის ნუმერაცია), შემდეგ — ლოცვას (ქვემოთ).", "In the circle, an earthen vessel with charcoal and frankincense, mastic and aloes. Facing East, hold the pentacles over the smoke and recite Psalms 8, 21, 27, 29, 32, 51, 72, 134 (Mathers' numbering), then the Oration (below).", "В круге — глиняный сосуд с углём и ладаном, мастикой, алоэ. Лицом на восток держи пентакли над дымом и читай псалмы 8, 21, 27, 29, 32, 51, 72, 134 (нумерация Мазерса), затем молитву (ниже)."), FIG.smoke),
  ]} />;
}

function Detail({ p, onClose }: { p: Pentacle; onClose: () => void }) {
  const { lang } = useLang();
  const tr = lang === "en" ? { virtue: p.virtue, note: p.note } : p[lang];
  return (
    <div className="card mg-pent-detail" role="dialog" aria-modal="false" aria-labelledby={`pt-${p.fig}`}>
      <div className="mg-pent-detail__img"><img src={`/magia/pentacles/fig${p.fig}.png`} alt={`${T.fig[lang]} ${p.fig}`} /></div>
      <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
        <p className="caption">{T.fig[lang]} {p.fig} · {PL[p.planet].g} {PL[p.planet].t[lang]}</p>
        <h3 id={`pt-${p.fig}`} style={{ margin: 0 }}>{ordinal(p.ordinal, lang)} {L("პენტაკლი", "Pentacle", "пентакль")[lang]} — {PL[p.planet].t[lang]}</h3>
        <p><strong>{T.virtue[lang]}:</strong> {tr.virtue}</p>
        {tr.note && <p className="caption"><strong>{T.note[lang]}:</strong> {tr.note}</p>}
        {lang !== "en" && <details><summary className="caption" style={{ cursor: "pointer" }}>{T.orig[lang]}</summary><p lang="en">{p.virtue}</p>{p.note && <p lang="en" className="caption">{p.note}</p>}</details>}
        <button type="button" className="btn btn--secondary btn--sm" onClick={onClose}>{T.close[lang]}</button>
      </div>
    </div>
  );
}

export default function PentaclesPage() {
  const { lang } = useLang();
  const [planet, setPlanet] = useState<MagicPlanet>("Saturn");
  const [open, setOpen] = useState<number | null>(null);
  const list = PENTACLES.filter((p) => p.planet === planet);
  const m = PENTACLE_MATTER[planet];
  const sel = PENTACLES.find((p) => p.fig === open);
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <p><Link href="/magia">{T.back[lang]}</Link></p>
      <h1>{T.title[lang]}</h1>
      <p className="lead">{T.lead[lang]}</p>

      <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h2>{T.how[lang]}</h2>
        <p className="caption">{T.howSrc[lang]}</p>
        <Steps />
        <details className="card"><summary style={{ cursor: "pointer" }}><strong>{T.oration[lang]}</strong></summary>
          <blockquote lang="en" style={{ margin: ".75rem 0 0", paddingInlineStart: "1rem", borderInlineStart: "2px solid var(--accent)" }}>{ORATION}</blockquote></details>
      </section>

      <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h2>{T.gallery[lang]}</h2>
        <div role="tablist" style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
          {ORDER.map((p) => (
            <button key={p} role="tab" aria-selected={planet === p} type="button" className="btn btn--secondary btn--sm" onClick={() => { setPlanet(p); setOpen(null); }}
              style={planet === p ? { outline: "2px solid var(--accent)" } : undefined}>{PL[p].g} {PL[p].t[lang]} ({PENTACLES.filter((x) => x.planet === p).length})</button>
          ))}
        </div>
        <p className="caption"><span aria-hidden className="mg-swatch" style={{ background: m.css }} /> {T.metal[lang]}: {m.metal[lang]} · {T.colour[lang]}: {m.colour[lang]}</p>
        {sel && <Detail p={sel} onClose={() => setOpen(null)} />}
        <ul className="mg-pent-grid">
          {list.map((p) => (
            <li key={p.fig}>
              <button type="button" onClick={() => { setOpen(p.fig); setTimeout(() => document.querySelector(".mg-pent-detail")?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50); }} aria-pressed={open === p.fig}>
                <img src={`/magia/pentacles/fig${p.fig}.png`} alt={`${T.fig[lang]} ${p.fig}`} loading="lazy" />
                <span>{ordinal(p.ordinal, lang)}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="caption">{T.ocr[lang]}</p>
      </section>
    </div>
  );
}
