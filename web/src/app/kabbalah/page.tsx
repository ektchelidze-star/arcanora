"use client";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { TreeOfLife } from "@/components/diagrams/tree/TreeOfLife";
import { BODY_NAME, SEPHIRA_NAME } from "@/data/names";
import { COLUMN_NAME, DAAT, SEFIROT, TRIAD_NAME } from "@/data/kabbalah";
import { GROUP_NAME, SY_LETTERS } from "@/data/sefer-yetzirah";
import { paths, SEPHIROT, TRUMP, type TrumpId } from "@/data/correspondences";
import { trumpName } from "@/data/names";
import type { Lang } from "@/lib/i18n";

/** Kabbalah: the interactive Tree of Life (Phase II module 01). */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const PLANET_EXTRA: Record<string, T3> = { "primum mobile": L("პირველმამოძრავებელი (Primum Mobile)", "Primum Mobile", "Перводвигатель (Primum Mobile)"), zodiac: L("ზოდიაქო", "the zodiac", "зодиак"), earth: L("დედამიწა და ოთხი ელემენტი", "Earth and the four elements", "Земля и четыре стихии") };
const T = {
  title: L("კაბალა — სიცოცხლის ხე", "Kabbalah — the Tree of Life", "Каббала — Древо жизни"),
  lead: L("ათი სეფირა, ოცდაორი გზა და ებრაული ანბანის ოცდაორი ასო. კაბალისტები ამ ხით ღვთაებრივის გამოვლინებისა და ადამიანის კავშირს გამოხატავდნენ — სიტყვით, რომელიც ბგერაზე მეტია, და რიცხვით, რომელიც რაოდენობაზე მეტია.",
    "Ten Sefirot, twenty-two paths and the twenty-two letters of the Hebrew alphabet. With this tree kabbalists expressed how the divine unfolds and how it touches the human — in words that are more than sound and numbers that are more than quantity.",
    "Десять сфирот, двадцать два пути и двадцать две буквы еврейского алфавита. Этим древом каббалисты выражали раскрытие божественного и его связь с человеком — словом, которое больше звука, и числом, которое больше количества."),
  tap: L("დააჭირე სეფირას", "Tap a Sefirah", "Нажми на сфиру"),
  jewish: L("ებრაული კაბალა", "Jewish Kabbalah", "Еврейская каббала"), hermetic: L("ჰერმეტული ყაბალა (ოქროს განთიადი)", "Hermetic Qabalah (Golden Dawn)", "Герметическая каббала (Золотая Заря)"),
  meaning: L("მნიშვნელობა", "Meaning", "Значение"), alt: L("მეორე სახელი", "Also called", "Другое имя"), name: L("ღვთის სახელი", "Divine name", "Имя Бога"),
  body: L("ადამიანის ხატში (ზოჰარი)", "In the image of Man (Zohar)", "В образе человека (Зоар)"), column: L("სვეტი", "Column", "Столп"), triad: L("სამეული (აზრიელი)", "Triad (Azriel)", "Триада (Азриэль)"),
  planet: L("პლანეტა", "Planet", "Планета"),
  hermeticNote: L("ეს შესაბამისობები XIX–XX საუკუნის დასავლურ ეზოთერულ სისტემას ეკუთვნის და ებრაულ კაბალაში ასე არ გვხვდება.", "These correspondences belong to a 19th–20th-century Western esoteric system; they are not found this way in Jewish Kabbalah.", "Эти соответствия принадлежат западной эзотерической системе XIX–XX веков; в еврейской каббале их в таком виде нет."),
  daat: L("XIII საუკუნის ბოლოდან ხოხმასა და ბინას შორის ჩნდება დაათი (ცოდნა) — ცალკე სეფირად არ ითვლება, არამედ კეთერის „გარეგან მხარედ“.", "From the late 13th century Da'at (knowledge) appears between Ḥokhmah and Binah — not counted as a separate Sefirah but as “the external aspect of Keter”.", "С конца XIII века между Хохмой и Биной появляется Даат (знание) — не отдельная сфира, а «внешний аспект Кетера»."),
  src: L("წყარო: გერშომ შოლემი, „კაბალა“ (1974), გვ. 106–109 (სახელები, ადამიანის ხატი, სვეტები, სამეულები, ღვთის სახელები). ჰერმეტული ფენა: კროული, „777“; რეგარდი, „სიცოცხლის ხე“.", "Source: Gershom Scholem, Kabbalah (1974), pp. 106–109 (names, the image of Man, columns, triads, divine names). Hermetic layer: Crowley, 777; Regardie, The Tree of Life.", "Источник: Гершом Шолем, «Каббала» (1974), с. 106–109 (имена, образ человека, столпы, триады, имена Бога). Герметический слой: Кроули, «777»; Регарди, «Древо жизни»."),
  letters: L("22 ასო და 22 გზა", "22 letters and 22 paths", "22 буквы и 22 пути"),
  lettersLead: L("„სეფერ იეცირა“ (შემოქმედების წიგნი) ასოებს სამ ჯგუფად ყოფს: სამი დედა, შვიდი ორმაგი და თორმეტი მარტივი. ყოველი ასოთი რაღაც „შეიქმნა“ სამყაროში, წელიწადსა და ადამიანის სხეულში.", "Sefer Yetzirah (the Book of Formation) divides the letters into three groups: three mothers, seven doubles and twelve simples. With each letter something “was formed” in the universe, the year and the human body.", "«Сефер Йецира» (Книга Творения) делит буквы на три группы: три матери, семь двойных и двенадцать простых. Каждой буквой что-то «было создано» во вселенной, в году и в теле человека."),
  formed: L("შეიქმნა", "Formed", "Создано"), inBody: L("სხეულში", "In the body", "В теле"), pairL: L("წყვილი", "Pair", "Пара"), dayL: L("დღე", "Day", "День"), monthL: L("თვე", "Month", "Месяц"),
  gdPath: L("ოქროს განთიადის გზა", "Golden Dawn path", "Путь Золотой Зари"), between: L("შორის", "between", "между"), card: L("ტაროს კარტი", "Tarot trump", "Аркан таро"),
  syNote: L("ორმაგი ასოების პლანეტები სხვადასხვა ვერსიაში განსხვავდება: აქ საადიას ვერსიაა; ოქროს განთიადი ბეთს მერკურს უკავშირებს. ორივეს ცალ-ცალკე ვაჩვენებთ.", "The planets of the double letters differ between recensions: this is Saadia's; the Golden Dawn gives Bet to Mercury. We show both separately.", "Планеты двойных букв в разных редакциях различаются: здесь редакция Саадии; Золотая Заря относит Бет к Меркурию. Показываем обе раздельно."),
  sySrc: L("წყარო: „სეფერ იეცირა“, საადია გაონის ვერსია, VII–VIII თავები (saadia.pdf).", "Source: Sefer Yetzirah, Saadia Gaon's recension, chapters VII–VIII (saadia.pdf).", "Источник: «Сефер Йецира», редакция Саадии Гаона, главы VII–VIII (saadia.pdf)."),
  gem: L("გემატრია — ასოების რიცხვები →", "Gematria — the numbers of the letters →", "Гематрия — числа букв →"),
};

export default function KabbalahPage() {
  const { lang } = useLang();
  const [sel, setSel] = useState(1);
  const [let_, setLet] = useState("א");
  const L1 = SY_LETTERS.find((x) => x.char === let_)!;
  const trumpId = (Object.keys(TRUMP) as TrumpId[]).find((k) => TRUMP[k].letter === let_)!;
  const gp = paths("gd").find((p) => p.trump === trumpId)!;
  const s = SEFIROT[sel - 1];
  const planet = PLANET_EXTRA[s.planet]?.[lang] ?? BODY_NAME[s.planet]?.[lang] ?? s.planet;

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}><h1>{T.title[lang]}</h1><p className="lead">{T.lead[lang]}</p></header>
      <div className="kb-grid">
        <figure className="card" style={{ margin: 0 }}>
          <TreeOfLife highlight={{ sephirot: [sel] }} onSelect={setSel} showDaath />
          <figcaption className="caption" style={{ textAlign: "center" }}>{T.tap[lang]}</figcaption>
        </figure>
        <section className="card stack rise" key={sel} style={{ ["--stack-gap" as string]: "var(--space-3)" }} aria-live="polite">
          <p className="overline">{s.n} · {T.jewish[lang]}</p>
          <h2 className="kb-name"><bdi lang="he" dir="rtl">{s.hebrew}</bdi> <small>{s.translit}</small></h2>
          <p style={{ margin: 0 }}><strong>{T.meaning[lang]}:</strong> {s.meaning[lang]} <span className="caption">({SEPHIRA_NAME[s.id][lang]})</span></p>
          {s.alt && <p style={{ margin: 0 }}><strong>{T.alt[lang]}:</strong> <bdi lang="he" dir="rtl">{s.alt.hebrew}</bdi> {s.alt.translit} — {s.alt.meaning[lang]}</p>}
          <p style={{ margin: 0 }}><strong>{T.name[lang]}:</strong> {s.divineName}</p>
          <p style={{ margin: 0 }}><strong>{T.body[lang]}:</strong> {s.body[lang]}</p>
          <p style={{ margin: 0 }}><strong>{T.column[lang]}:</strong> {COLUMN_NAME[s.column][lang]}{s.triad && <> · <strong>{T.triad[lang]}:</strong> {TRIAD_NAME[s.triad][lang]}</>}</p>
          <div className="kb-hermetic">
            <p className="overline" style={{ margin: 0 }}>{T.hermetic[lang]}</p>
            <p style={{ margin: 0 }}><strong>{T.planet[lang]}:</strong> {planet}</p>
            <p className="caption" style={{ margin: 0 }}>{T.hermeticNote[lang]}</p>
          </div>
        </section>
      </div>
      <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
        <h2 style={{ fontSize: "var(--fs-h3)" }}>{T.letters[lang]}</h2>
        <p style={{ margin: 0 }}>{T.lettersLead[lang]}</p>
        {(["mother", "double", "simple"] as const).map((g) => (
          <div key={g} className="stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
            <p className="overline" style={{ margin: 0 }}>{GROUP_NAME[g][lang]}</p>
            <div className="gem-keys" dir="rtl">{SY_LETTERS.filter((x) => x.group === g).map((x) => (
              <button key={x.char} type="button" aria-pressed={x.char === let_} onClick={() => setLet(x.char)}><b lang="he">{x.char}</b><i>{x.name}</i></button>))}</div>
          </div>
        ))}
        <div className="card stack rise" key={let_} style={{ ["--stack-gap" as string]: "var(--space-2)" }} aria-live="polite">
          <h3 className="kb-name"><bdi lang="he" dir="rtl">{L1.char}</bdi> <small>{L1.name} · {GROUP_NAME[L1.group][lang]}</small></h3>
          <p style={{ margin: 0 }}><strong>{T.formed[lang]}:</strong> {L1.formed[lang]}</p>
          {L1.day && <p style={{ margin: 0 }}><strong>{T.dayL[lang]}:</strong> {L1.day[lang]}</p>}
          {L1.month && <p style={{ margin: 0 }}><strong>{T.monthL[lang]}:</strong> {L1.month[lang]}</p>}
          <p style={{ margin: 0 }}><strong>{T.inBody[lang]}:</strong> {L1.body[lang]}</p>
          {L1.pair && <p style={{ margin: 0 }}><strong>{T.pairL[lang]}:</strong> {L1.pair[lang]}</p>}
          <div className="kb-hermetic">
            <p className="overline" style={{ margin: 0 }}>{T.hermetic[lang]}</p>
            <p style={{ margin: 0 }}><strong>{T.gdPath[lang]}:</strong> {gp.path} · {SEPHIRA_NAME[SEPHIROT[gp.from - 1].id][lang]} — {SEPHIRA_NAME[SEPHIROT[gp.to - 1].id][lang]}</p>
            <p style={{ margin: 0 }}><strong>{T.card[lang]}:</strong> {trumpName(trumpId, lang)}</p>
          </div>
        </div>
        <p className="caption">{T.syNote[lang]} {T.sySrc[lang]}</p>
      </section>

      <p className="caption"><bdi lang="he" dir="rtl">{DAAT.hebrew}</bdi> · {T.daat[lang]}</p>
      <p><Link href="/gematria">{T.gem[lang]}</Link></p>
      <p className="caption">{T.src[lang]}</p>
    </div>
  );
}
