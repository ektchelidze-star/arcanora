"use client";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { cardLabel } from "@/data/names";
import { fullDeck } from "@/lib/engines/tarot/deck";
import type { Lang } from "@/lib/i18n";
import type { dictionaryData } from "@/lib/tarot/sources";

type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const GROUPS = ["major", "wands", "cups", "swords", "pentacles"] as const;
const GNAME: Record<(typeof GROUPS)[number], T3> = { major: L("დიდი არკანები", "Major Arcana", "Старшие арканы"), wands: L("კვერთხები", "Wands", "Жезлы"), cups: L("თასები", "Cups", "Кубки"), swords: L("მახვილები", "Swords", "Мечи"), pentacles: L("მონეტები", "Pentacles", "Пентакли") };
const T = {
  title: L("ტაროს ლექსიკონი", "Tarot dictionary", "Словарь таро"),
  lead: L("78 ბარათი ძველი წიგნების მიხედვით: რას წერდნენ ავტორები თითოეულ ბარათზე, გვერდების მითითებით.", "All 78 cards as the old books give them: what the authors wrote on each card, with page references.", "78 карт по старым книгам: что авторы писали о каждой карте, со ссылками на страницы."),
  old: L("ძველი და თანამედროვე განმარტებები ერთმანეთისგან ხშირად განსხვავდება. მაგალითად, უეიტის 1910 წლის მნიშვნელობები ჯერ კიდევ XVIII–XIX საუკუნის კარტომანიას ეყრდნობა და ბევრ თანამედროვე ფსიქოლოგიურ წაკითხვას არ ემთხვევა. აქ ავტორების მნიშვნელობებს ქართული თარგმანით ვაჩვენებთ; ორიგინალი ყოველ ბარათთან იხსნება. უეიტის „სიმბოლიკა“ ჯერ ორიგინალშია.",
    "Old and modern meanings often differ. Waite's 1910 meanings, for instance, still rest on 18th–19th-century cartomancy and do not match many modern psychological readings. Here we show the authors' own meanings in the original English; Georgian and Russian translations appear in those languages.",
    "Старые и современные значения часто расходятся. Например, значения Уэйта 1910 года ещё опираются на картомантию XVIII–XIX веков и не совпадают со многими современными психологическими трактовками. Здесь значения авторов даны в русском переводе; оригинал открывается у каждой карты. «Символика» Уэйта пока в оригинале."),
  up: L("პირდაპირი", "Upright", "Прямое"), rev: L("შებრუნებული", "Reversed", "Перевёрнутое"), sym: L("სიმბოლიკა", "Symbolism", "Символика"),
  waite: L("უეიტი, „Pictorial Key to the Tarot“ (1910)", "Waite, The Pictorial Key to the Tarot (1910)", "Уэйт, «Pictorial Key to the Tarot» (1910)"),
  thoth: L("კროული, „თოთის წიგნი“ (1944) — ჩვენი შეჯამება", "Crowley, The Book of Thoth (1944) — our summary", "Кроули, «Книга Тота» (1944) — наше резюме"),
  p: L("გვ.", "p.", "с."), orig: L("ორიგინალი (ინგლისური)", "Original (English)", "Оригинал (английский)"), search: L("ძებნა", "Search", "Поиск"),
  len: L("ლენორმანის 36 ბარათი, სურათებითა და ქართული განმარტებით →", "The 36 Lenormand cards, with pictures and meanings →", "36 карт Ленорман с изображениями и значениями →"),
};

export function Dictionary({ data }: { data: ReturnType<typeof dictionaryData> }) {
  const { lang } = useLang();
  const [g, setG] = useState<(typeof GROUPS)[number]>("major");
  const [q, setQ] = useState("");
  const cards = fullDeck().filter((c) => (q.trim() ? cardLabel(c.id, lang, "rws").title.toLowerCase().includes(q.trim().toLowerCase()) : g === "major" ? c.arcana === "major" : c.suit === g));
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
      <header className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}><h1>{T.title[lang]}</h1><p className="lead">{T.lead[lang]}</p></header>
      <p className="el-warn" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>{T.old[lang]}</p>
      <p><Link href="/lenormand">{T.len[lang]}</Link></p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", alignItems: "center" }}>
        <div className="seg" role="radiogroup">{GROUPS.map((x) => <label key={x}><input type="radio" name="dg" checked={g === x && !q} onChange={() => { setG(x); setQ(""); }} />{GNAME[x][lang]}</label>)}</div>
        <input className="input" style={{ maxWidth: 220 }} placeholder={T.search[lang]} value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="dict-list">
        {cards.map((c) => {
          const w = data.waite[c.id], t = data.thoth[c.id], s = data.symbolism[c.id];
          const wk = lang === "ka" ? data.waiteKa[c.id] : lang === "ru" ? data.waiteRu[c.id] : undefined, tk = lang === "ka" ? data.thothKa[c.id] : lang === "ru" ? data.thothRu[c.id] : undefined;
          return (
            <article key={c.id} className="card dict-card" id={c.id}>
              <h2>{cardLabel(c.id, lang, "rws").title}{lang !== "en" && <small> · {cardLabel(c.id, "en", "rws").title}</small>}</h2>
              {w && <div className="dict-src"><p className="overline">{T.waite[lang]} · {T.p[lang]} {w.p}</p>
                {s && <details><summary className="caption" style={{ cursor: "pointer" }}><strong>{T.sym[lang]}</strong></summary><p lang="en">{s.text}</p></details>}
                <p><strong>{T.up[lang]}:</strong> {wk?.up ?? <span lang="en">{w.up}</span>}</p>
                {w.rev && <p><strong>{T.rev[lang]}:</strong> {wk?.rev ?? <span lang="en">{w.rev}</span>}</p>}
                {wk && <details><summary className="caption" style={{ cursor: "pointer" }}>{T.orig[lang]}</summary><p lang="en">{w.up}</p>{w.rev && <p lang="en">{w.rev}</p>}</details>}</div>}
              {t && <div className="dict-src"><p className="overline">{T.thoth[lang]} · {T.p[lang]} {t.p}{t.title ? ` · ${t.title}` : ""}</p>
                {t.attr && <p className="caption">{t.attr}</p>}
                {t.core && <p>{tk?.core ?? <span lang="en">{t.core}</span>}</p>}
                {tk?.core && <details><summary className="caption" style={{ cursor: "pointer" }}>{T.orig[lang]}</summary><p lang="en">{t.core}</p></details>}</div>}
            </article>
          );
        })}
      </div>
    </div>
  );
}
