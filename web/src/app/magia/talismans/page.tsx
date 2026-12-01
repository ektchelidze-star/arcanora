"use client";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { StepCards } from "@/components/diagrams/tarot/StepGuide";
import RAW from "@/data/black-pullet.json";

/** MAGIA — the 22 talismans and rings of "The Black Pullet" (French, c. 1820), as a step-by-step catalogue by purpose. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
interface Tx { title: string; purpose: string; satin: string; steps: string[]; omitted?: string }
interface Item extends Tx { cat: string; words: string; ka: Tx; ru: Tx }
const DATA = RAW as unknown as Record<string, Item>;
const CATS: Record<string, T3> = {
  love: L("სიყვარული", "Love", "Любовь"), fortune: L("წარმატება და სიმდიდრე", "Success and wealth", "Успех и богатство"),
  luck: L("იღბალი თამაშში", "Luck in games", "Удача в играх"), knowledge: L("ცოდნა და საიდუმლოებები", "Knowledge and secrets", "Знание и тайны"),
  protection: L("დაცვა", "Protection", "Защита"), healing: L("განკურნება", "Healing", "Исцеление"), travel: L("მოგზაურობა", "Travel", "Путешествие"),
  invocation: L("მოხმობა", "Invocation", "Призывание"), harm: L("მავნე (მხოლოდ არქივი)", "Harmful (archive only)", "Вредоносные (только архив)"),
};
const T = {
  title: L("„შავი ქათმის“ 22 თალისმანი", "The 22 Talismans of the Black Pullet", "22 талисмана «Чёрной курочки»"),
  back: L("← საკურთხეველი", "← Sanctuary", "← Святилище"),
  lead: L("„შავი ქათამი“ (La Poule noire) — ფრანგული გრიმუარი, დაახლ. 1820 წ. მთხრობელს ეგვიპტელი ბერიკაცი პირამიდაში 22 თალისმანსა და ბეჭედს უჩვენებს: თითოეულს თავისი ფერის ატლასი, ნაქარგი ნიშნები, ბეჭდის შიდა ნიშნები და „ჯადოსნური სიტყვები“ აქვს. აქ ისინი დანიშნულების მიხედვით დავალაგეთ, ნაბიჯ-ნაბიჯ. ნახატები ორიგინალი გრავიურებიდანაა; ჯადოსნური სიტყვები — უცვლელად. ეს ლიტერატურულ-მაგიური ისტორიული ტექსტია: მის ძალას არ ვამტკიცებთ.",
    "The Black Pullet (La Poule noire) is a French grimoire of about 1820. An old Egyptian shows the narrator 22 talismans and rings inside a pyramid: each has its satin colour, embroidered signs, characters inside the ring and “magic words”. Here they are arranged by purpose, step by step. The drawings come from the original engravings; the magic words are unchanged. It is a literary-magical historical text: we do not claim it works.",
    "«Чёрная курочка» (La Poule noire) — французский гримуар около 1820 г. Старый египтянин показывает рассказчику в пирамиде 22 талисмана и кольца: у каждого свой цвет атласа, вышитые знаки, знаки внутри кольца и «магические слова». Здесь они расположены по назначению, шаг за шагом. Рисунки — с оригинальных гравюр; магические слова — без изменений. Это литературно-магический исторический текст: мы не утверждаем, что он действует."),
  common: L("ზოგადი წესი (წიგნის „თალისმანებისა და ბეჭდების შედგენა“)", "The general rule (the book's “Composition of the Talismans and Rings”)", "Общее правило (глава книги «Составление талисманов и колец»)"),
  all: L("ყველა", "All", "Все"), words: L("ჯადოსნური სიტყვები (ორიგინალი)", "Magic words (original)", "Магические слова (оригинал)"),
  archival: L("ეს თალისმანი ზიანის მისაყენებლადაა განკუთვნილი — მხოლოდ ისტორიული ჩანაწერია, ნაბიჯებისა და სიტყვების გარეშე.", "This talisman is meant to cause harm — kept as a historical record only, without steps or words.", "Этот талисман предназначен для вреда — только историческая запись, без шагов и слов."),
  src: L("წყარო: The Black Pullet (ფრ. La Poule noire, დაახლ. 1820), ინგლ. თარგმანი — Global Grey, 2025. ინგლისური თარგმანის მთარგმნელი უცნობია, ამიტომ მის ტექსტს არ ვაციტირებთ: ნაბიჯები ჩვენი სიტყვებითაა, სიტყვები და ნახატები — ორიგინალიდან.", "Source: The Black Pullet (Fr. La Poule noire, c. 1820), English translation — Global Grey, 2025. The translator is not named, so we do not quote that translation: the steps are in our words; the words and drawings are from the original.", "Источник: The Black Pullet (фр. La Poule noire, ок. 1820), англ. перевод — Global Grey, 2025. Переводчик не указан, поэтому мы не цитируем перевод: шаги — нашими словами, слова и рисунки — из оригинала."),
  satin: L("ატლასი", "Satin", "Атлас"), no: L("№", "No.", "№"),
};
const COMMON = (lang: Lang) => [
  { title: L("ბეჭედი", "The ring", "Кольцо")[lang], text: L("ბეჭედი ბრინჯაოსფრად დამუშავებული ფოლადისაა; ნიშნები მის შიდა მხარეზე ამოიკვეთება (ნიშნები ყოველი თალისმანის ნახატის ქვეშაა).", "The ring is of bronzed steel; the characters are engraved on its inside (they are shown under each talisman's drawing).", "Кольцо — из воронёной стали; знаки гравируются на его внутренней стороне (они показаны под рисунком каждого талисмана).")[lang] },
  { title: L("თალისმანი", "The talisman", "Талисман")[lang], text: L("თალისმანი აბრეშუმის ქსოვილისაა, ნახატის ზომისა; თითოეულს თავისი ფერის ატლასი და ნაქარგობა აქვს (იხ. ყოველ თალისმანთან).", "The talisman is of silk cloth, the size of the figure; each has its own satin colour and embroidery (see each talisman).", "Талисман — из шёлковой ткани, размером с рисунок; у каждого свой цвет атласа и вышивка (см. у каждого талисмана).")[lang] },
  { title: L("ორი ლოცვა", "The two prayers", "Две молитвы")[lang], text: L("ყოველი მოხმობის წინ და შემდეგ იკითხება ორი ლოცვა „ზეციურ ცეცხლზე“ — ღმერთზე, როგორც უხრწნელ ალზე, ყოველი არსების წყაროზე.", "Before and after every conjuration two prayers are said, on the “Celestial Fire” — God as the incorruptible flame and source of all beings.", "До и после каждого заклинания читаются две молитвы о «Небесном огне» — Боге как нетленном пламени и источнике всех существ.")[lang] },
  { title: L("პირობა", "The condition", "Условие")[lang], text: L("წიგნის მიხედვით, თალისმანები მხოლოდ „წმინდა გულისა“ და პატიოსანი ადამიანის ხელში მოქმედებს; ვინც სხვისი ზიანი ჩაიდინა ან განიზრახა, ისჯება.", "According to the book, the talismans work only for one with a “pure heart” and honest life; whoever has harmed others or intends to is punished.", "По книге, талисманы действуют лишь у человека с «чистым сердцем» и честной жизнью; тот, кто причинил или замышляет вред другим, наказывается.")[lang] },
];

export default function TalismansPage() {
  const { lang } = useLang();
  const [cat, setCat] = useState<string>("all");
  const items = Object.entries(DATA).map(([no, v]) => ({ no: Number(no), ...v })).filter((x) => cat === "all" || x.cat === cat);
  const cats = [...new Set(Object.values(DATA).map((v) => v.cat))];
  const tx = (x: Item) => (lang === "en" ? x : x[lang]);
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <p><Link href="/magia">{T.back[lang]}</Link></p>
      <h1>{T.title[lang]}</h1>
      <p className="lead">{T.lead[lang]}</p>
      <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h2>{T.common[lang]}</h2>
        <StepCards steps={COMMON(lang)} />
      </section>
      <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
        {["all", ...cats].map((c) => (
          <button key={c} type="button" className="btn btn--secondary btn--sm" aria-pressed={cat === c} onClick={() => setCat(c)}
            style={cat === c ? { outline: "2px solid var(--accent)" } : undefined}>{c === "all" ? T.all[lang] : CATS[c]?.[lang] ?? c}</button>
        ))}
      </div>
      {items.map((x) => {
        const t = tx(x);
        return (
          <article key={x.no} id={`no${x.no}`} className="card mg-tal">
            <img src={`/magia/black-pullet/no${x.no}.png`} alt={`${T.no[lang]} ${x.no}`} loading="lazy" />
            <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
              <p className="caption">{T.no[lang]} {x.no} · {CATS[x.cat]?.[lang]}</p>
              <h2 style={{ margin: 0, fontSize: "var(--fs-h3)" }}>{t.title}</h2>
              <p>{t.purpose}</p>
              <p className="caption"><strong>{T.satin[lang]}:</strong> {t.satin}</p>
              {x.cat === "harm" || !x.steps.length ? <p><em>{T.archival[lang]}</em></p> : <>
                <ol style={{ listStyle: "decimal", paddingInlineStart: "1.4rem" }}>{t.steps.map((s, i) => <li key={i} style={{ marginBottom: ".3rem" }}>{s}</li>)}</ol>
                <p><strong>{T.words[lang]}:</strong> <span lang="fr" style={{ fontStyle: "italic" }}>{x.words}</span></p>
                {t.omitted && <p className="caption">{t.omitted}</p>}
                {x.no === 20 && <p className="caption">{L("(1) — ერთ ნომერზე, (2) — ორი ნომრის კომბინაციაზე, (⚄) — კამათელზე, (4) — ოთხ მომგებიან ნომერზე, (5) — ხუთ მომგებიან ნომერზე.", "(1) one number, (2) a combination of two numbers, (⚄) dice, (4) four winning numbers, (5) five winning numbers.", "(1) — на один номер, (2) — на комбинацию двух номеров, (⚄) — на кости, (4) — на четыре выигрышных номера, (5) — на пять.")[lang]}</p>}
              </>}
            </div>
          </article>
        );
      })}
      <p className="caption">{T.src[lang]}</p>
    </div>
  );
}
