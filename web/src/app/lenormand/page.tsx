"use client";
import { MiniBoard, StepCards } from "@/components/diagrams/tarot/StepGuide";
import { PhotoRecognize } from "@/components/PhotoRecognize";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import Image from "next/image";
import { IMAGE_CREDIT, LENORMAND } from "@/data/lenormand";
import { LAYOUTS, relationsAt, exchanges, type LayoutId } from "@/lib/engines/lenormand/geometry";

const L = (ka: string, en: string, ru: string): Record<Lang, string> => ({ ka, en, ru });
const T = {
  title: L("ლენორმანი", "Lenormand", "Ленорман"),
  lead: L("პატარა ლენორმანის 36 ბარათი: საკუთარი სიმბოლური ენა და გრამატიკა — ტაროსგან დამოუკიდებელი სისტემა.",
    "The 36 cards of the Petit Lenormand: their own symbolic vocabulary and grammar, a system independent of tarot.",
    "36 карт Малой Ленорман: собственный символический язык и грамматика — система, независимая от таро."),
  read: L("გაშლა", "Reading", "Расклад"), cards: L("ბარათები", "The cards", "Карты"),
  stepsTitle: L("როგორ გავშალოთ", "How to lay the cards", "Как раскладывать"),
  s1: L("ჩაიფიქრეთ ერთი მკაფიო კითხვა და კარგად აურიეთ საკუთარი დასტა.", "Hold one clear question and shuffle your own deck well.", "Держите в уме один ясный вопрос и хорошо перетасуйте свою колоду."),
  s2: L("გაჭერით დასტა და დაალაგეთ ბარათები პირით ზემოთ, მწკრივებად: მარცხნიდან მარჯვნივ, ზემოდან ქვემოთ.", "Cut, then lay the cards face up in rows: left to right, top to bottom.", "Снимите колоду и выкладывайте карты лицом вверх рядами: слева направо, сверху вниз."),
  s3: L("ჩაწერეთ ბარათების ნომრები იმავე რიგით (ნომერი ბარათზეა). ლენორმანში შებრუნებული ბარათები არ იკითხება.", "Type the card numbers in the same order (the number is printed on each card). Lenormand does not read reversals.", "Введите номера карт в том же порядке (номер напечатан на карте). Перевёрнутые карты в Ленорман не читаются."),
  s4: L("შემდეგ დააჭირეთ ნებისმიერ ბარათს — ვაჩვენებთ მის მეზობლებს, მწკრივს, სვეტს, დიაგონალებს, „მხედრის სვლას“, სარკეებს და სახლს.", "Then tap any card: we show its neighbours, row, column, diagonals, knighting, mirrors and house.", "Затем нажмите на любую карту: покажем соседей, ряд, столбец, диагонали, ход коня, зеркала и дом."),
  layout: L("განლაგება", "Layout", "Расклад"),
  line3: L("3 ბარათის ხაზი", "Line of 3", "Линия из 3"), line5: L("5 ბარათის ხაზი", "Line of 5", "Линия из 5"), line7: L("7 ბარათის ხაზი", "Line of 7", "Линия из 7"),
  box9: L("9 ბარათი (3×3)", "Nine-card box (3×3)", "Девять карт (3×3)"), gt9x4: L("დიდი ტაბლო 9×4", "Grand Tableau 9×4", "Большой расклад 9×4"), gt8x4p4: L("დიდი ტაბლო 8×4+4", "Grand Tableau 8×4+4", "Большой расклад 8×4+4"),
  numbers: L("ბარათების ნომრები ამ რიგით (ინტერვალით ან მძიმით)", "Card numbers in this order (spaces or commas)", "Номера карт в этом порядке (через пробел или запятую)"),
  pickHelp: L("ან დააჭირეთ ბარათს ქვემოთ, რომ დაამატოთ:", "Or tap a card below to add it:", "Или нажмите на карту ниже, чтобы добавить:"),
  clear: L("გასუფთავება", "Clear", "Очистить"), need: L("საჭიროა", "needs", "нужно"), have: L("შეყვანილია", "entered", "введено"),
  dup: L("ბარათი მეორდება", "a card appears twice", "карта повторяется"),
  pos: L("ადგილი", "Position", "Позиция"), house: L("სახლი", "House", "Дом"),
  neighbours: L("მეზობლები", "Neighbours", "Соседи"), row: L("მწკრივი", "Row", "Ряд"), column: L("სვეტი", "Column", "Столбец"),
  diag: L("დიაგონალები", "Diagonals", "Диагонали"), knights: L("მხედრის სვლა", "Knighting", "Ход коня"), mirrors: L("სარკეები", "Mirrors", "Зеркала"),
  chain: L("სახლების ჯაჭვი", "House chain", "Цепочка домов"), loops: L("იკვრება ბარათზე", "loops back to card", "замыкается на карте"),
  own: L("საკუთარ სახლშია", "in its own house", "в собственном доме"), exch: L("ურთიერთგაცვლა", "Mutual exchanges", "Взаимные обмены"),
  cartouche: L("კარტუში (ქვედა ოთხი)", "Cartouche (bottom four)", "Картуш (нижние четыре)"),
  tapCard: L("დააჭირეთ ბარათს მიმართებების სანახავად.", "Tap a card to see its relations.", "Нажмите на карту, чтобы увидеть её связи."),
  readLine: L("ხაზი იკითხება მარცხნიდან მარჯვნივ; მეზობელი ბარათები ერთმანეთს აზუსტებენ, როგორც სიტყვები წინადადებაში.", "A line is read left to right; neighbouring cards qualify each other like words in a sentence.", "Линия читается слева направо; соседние карты уточняют друг друга, как слова в предложении."),
  houseNote: L("დიდ ტაბლოში ადგილი N არის სახლი N — ბარათი N-ის თემა (სატონი).", "In the Grand Tableau, position N is house N, the theme of card N (Sutton).", "В Большом раскладе позиция N — дом N, тема карты N (Саттон)."),
  sources: L("წყაროები: ს. შტაინბახი, „ლენორმანის ორაკულის საიდუმლოებები“; ლ. ი. სატონი, „პატარა ლენორმანის ორაკული“ (პორტ. თარგმანი). გვერდები ბარათებზეა.", "Sources: S. Steinbach, The Secrets of the Lenormand Oracle; L. Y. Sutton, The Petit Lenormand Oracle (Portuguese translation). Pages on each card.", "Источники: С. Штайнбах, «Секреты оракула Ленорман»; Л. Я. Саттон, «Оракул Малой Ленорман» (португ. перевод). Страницы на картах."),
  inset: L("სათამაშო ბარათი", "Playing-card inset", "Игральная карта"), houseTheme: L("სახლის თემა", "House theme", "Тема дома"),
};
const card = (n: number) => LENORMAND[n - 1];

export default function LenormandPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<"read" | "cards">("read");
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">Petit Lenormand · 36</p>
        <h1>{T.title[lang]}</h1>
        <p className="lead">{T.lead[lang]}</p>
      </header>
      <div role="tablist" className="geo-tabs" style={{ alignSelf: "start" }}>
        {(["read", "cards"] as const).map((x) => <button key={x} type="button" role="tab" aria-selected={tab === x} onClick={() => setTab(x)}>{T[x][lang]}</button>)}
      </div>
      {tab === "read" ? <Reading lang={lang} /> : <Encyclopedia lang={lang} />}
      <p className="caption">{T.sources[lang]} {IMAGE_CREDIT}</p>
    </div>
  );
}

function Reading({ lang }: { lang: Lang }) {
  const [layout, setLayout] = useState<LayoutId>("line3");
  const [text, setText] = useState("");
  const [sel, setSel] = useState<number | null>(null);
  const Lay = LAYOUTS[layout];
  const nums = useMemo(() => text.split(/[\s,;]+/).filter(Boolean).map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 36), [text]);
  const dup = new Set(nums).size !== nums.length;
  const complete = nums.length === Lay.size && !dup;
  const add = (n: number) => { if (!nums.includes(n) && nums.length < Lay.size) setText([...nums, n].join(" ")); };
  const rel = complete && sel ? relationsAt(Lay, nums, sel) : null;
  const mark = (p: number) => !rel ? undefined : p === rel.pos ? "self" : rel.neighbours.includes(p) ? "near" : rel.knights.includes(p) ? "knight"
    : [rel.mirrors?.horizontal, rel.mirrors?.vertical, rel.mirrors?.diagonal].includes(p) ? "mirror" : rel.row.includes(p) || rel.column.includes(p) || rel.diagonals.includes(p) ? "line" : undefined;
  const steps = [T.s1, T.s2, T.s3, T.s4];
  const names = (ps: number[]) => ps.map((p) => `${nums[p - 1]} ${card(nums[p - 1]).name[lang]}`).join(" · ") || "—";

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
      <section>
        <h2 className="overline" style={{ marginBottom: "var(--space-3)" }}>{T.stepsTitle[lang]}</h2>
        {(() => {
          // Illustrated steps (owner 2026-12-01): slots for the chosen layout, rows coloured, cards numbered.
          const cols = Lay.cols, rows = Lay.rows + (Lay.extra ? 1 : 0), dx = 100 / cols;
          const aspect = Math.max(0.42, (rows * dx * 1.55) / 100);
          const slots = Array.from({ length: Lay.size }, (_, i) => {
            const main = Lay.rows * Lay.cols, r = i < main ? Math.floor(i / cols) : Lay.rows, c = i < main ? i % cols : (i - main) + (cols - (Lay.extra ?? 0)) / 2;
            return { x: (c + 0.5) * dx, y: ((r + 0.5) * dx * 1.55) / aspect };
          });
          const rowOf = (i: number) => (i < Lay.rows * Lay.cols ? Math.floor(i / cols) : Lay.rows);
          const mid = Math.floor(Lay.size / 2);
          const figs = [
            <MiniBoard key="a" slots={[{ x: 30, y: 50 }, { x: 70, y: 50 }]} aspect={0.42} cells={["down", "down"]} />,
            <MiniBoard key="b" slots={slots} aspect={aspect} cells={slots.map((_, i) => ({ b: rowOf(i), label: String(i + 1) }))} />,
            <MiniBoard key="c" slots={slots} aspect={aspect} cells={slots.map((_, i) => (i < 3 ? { b: 1, label: String(i + 1) } : "down"))} />,
            <MiniBoard key="d" slots={slots} aspect={aspect} cells={slots.map((_, i) => (i === mid ? { b: 4, label: "★" } : Math.abs(rowOf(i) - rowOf(mid)) <= 1 && Math.abs((i % cols) - (mid % cols)) <= 1 ? { b: 0, label: "" } : null))} />,
          ];
          return <StepCards steps={steps.map((st, i) => ({ title: `${T.stepsTitle[lang]} · ${i + 1}`, text: st[lang], figure: figs[i] }))} />;
        })()}
      </section>

      <div className="card stack">
        <div className="field"><span className="label">{T.layout[lang]}</span>
          <div className="seg" role="radiogroup">{(Object.keys(LAYOUTS) as LayoutId[]).map((id) => (
            <label key={id}><input type="radio" name="lay" checked={layout === id} onChange={() => { setLayout(id); setSel(null); }} />{T[id][lang]}</label>))}</div>
        </div>
        <div className="field">
          <label className="label" htmlFor="ln">{T.numbers[lang]}</label>
          <textarea id="ln" className="input textarea tabular" rows={Lay.size > 9 ? 3 : 1} value={text} onChange={(e) => { setText(e.target.value); setSel(null); }} />
          <span className="hint">{T.have[lang]}: {nums.length} / {T.need[lang]} {Lay.size}{dup ? ` — ${T.dup[lang]}` : ""}</span>
        </div>
        <PhotoRecognize fields={{ kind: "lenormand", layout }} onResult={(cards) => setText(cards.map((c) => c.cardId ?? "?").join(" "))} />
        <p className="caption" style={{ margin: 0 }}>{T.pickHelp[lang]}</p>
        <div className="len-picker">
          {LENORMAND.map((c) => <button key={c.n} type="button" disabled={nums.includes(c.n)} onClick={() => add(c.n)} aria-label={`${c.n} ${c.name[lang]}`}><Image src={c.image.replace("/lenormand/", "/lenormand/thumb/")} alt="" width={160} height={236} sizes="72px" /><span><b>{c.n}</b> {c.name[lang]}</span></button>)}
        </div>
        <div><button type="button" className="btn btn--ghost btn--sm" onClick={() => { setText(""); setSel(null); }}>{T.clear[lang]}</button></div>
      </div>

      {complete && (
        <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
          {!Lay.grid && <p className="caption" style={{ margin: 0 }}>{T.readLine[lang]}</p>}
          {Lay.size === 36 && <p className="caption" style={{ margin: 0 }}>{T.houseNote[lang]}</p>}
          <div className="len-table" style={{ gridTemplateColumns: `repeat(${Lay.cols}, minmax(0, ${Lay.grid && Lay.cols > 3 ? "1fr" : "150px"}))`, justifyContent: "center" }}>
            {nums.slice(0, Lay.rows * Lay.cols).map((n, i) => (
              <button key={i} type="button" className="len-card" data-mark={mark(i + 1)} onClick={() => setSel(i + 1)}>
                <Image src={card(n).image} alt={card(n).name[lang]} width={500} height={739} className="len-card__img" sizes="(max-width: 768px) 25vw, 120px" /><span className="len-card__name"><b>{n}</b> {card(n).name[lang]}</span>
              </button>
            ))}
          </div>
          {Lay.extra && (<>
            <p className="overline" style={{ margin: 0 }}>{T.cartouche[lang]}</p>
            <div className="len-table" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))", maxWidth: "50%" }}>
              {nums.slice(32).map((n, i) => <div key={i} className="len-card"><Image src={card(n).image} alt={card(n).name[lang]} width={500} height={739} className="len-card__img" sizes="(max-width: 768px) 25vw, 120px" /><span className="len-card__name"><b>{n}</b> {card(n).name[lang]}</span></div>)}
            </div>
          </>)}
          {!rel ? <p className="caption">{T.tapCard[lang]}</p> : (
            <article className="card stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
              <div className="len-detail">
              <Image src={card(rel.card).image} alt={card(rel.card).name[lang]} width={500} height={739} className="len-detail__img" sizes="180px" />
              <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
              <h3 style={{ margin: 0 }}>{rel.card}. {card(rel.card).name[lang]} <span className="caption">· {T.pos[lang]} {rel.pos}{rel.house ? ` · ${T.house[lang]} ${rel.house} (${card(rel.house).name[lang]})` : ""}</span></h3>
              <p style={{ margin: 0 }}>{card(rel.card).keywords[lang]} <span className="caption">— {card(rel.card).kwSource}</span></p>
              {rel.house && card(rel.house).house && <p style={{ margin: 0 }}>{T.houseTheme[lang]} {rel.house}: {card(rel.house).house![lang]} <span className="caption">— {card(rel.house).houseSource}</span></p>}
              </div></div>
              {Lay.grid && (<dl className="len-rel">
                <dt>{T.neighbours[lang]}</dt><dd>{names(rel.neighbours)}</dd>
                <dt>{T.row[lang]}</dt><dd>{names(rel.row.filter((p) => p !== rel.pos))}</dd>
                <dt>{T.column[lang]}</dt><dd>{names(rel.column.filter((p) => p !== rel.pos))}</dd>
                <dt>{T.diag[lang]}</dt><dd>{names(rel.diagonals)}</dd>
                <dt>{T.knights[lang]}</dt><dd>{names(rel.knights)}</dd>
                <dt>{T.mirrors[lang]}</dt><dd>{names([...new Set([rel.mirrors?.horizontal, rel.mirrors?.vertical, rel.mirrors?.diagonal].filter((p): p is number => !!p))])}</dd>
                {rel.chain && (<><dt>{T.chain[lang]}</dt><dd>{rel.chain.chain.map((x) => `${x.card} ${card(x.card).name[lang]}`).join(" → ")}{rel.chain.inOwnHouse ? ` (${T.own[lang]})` : rel.chain.loopsTo ? ` ↺ ${T.loops[lang]} ${rel.chain.loopsTo}` : ""}</dd></>)}
              </dl>)}
            </article>
          )}
          {Lay.size === 36 && exchanges(Lay, nums).length > 0 && (
            <p className="caption">{T.exch[lang]}: {exchanges(Lay, nums).map(([a, b]) => `${card(a).name[lang]} ⇄ ${card(b).name[lang]}`).join(" · ")}</p>
          )}
        </section>
      )}
    </div>
  );
}

function Encyclopedia({ lang }: { lang: Lang }) {
  return (
    <div className="rune-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(15rem, 1fr))" }}>
      {LENORMAND.map((c) => (
        <article key={c.n} className="card stack len-enc" style={{ ["--stack-gap" as string]: "var(--space-1)" }}>
          <Image src={c.image} alt={c.name[lang]} width={500} height={739} className="len-enc__img" sizes="(max-width: 768px) 45vw, 220px" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><strong>{c.n}. {c.name[lang]}</strong><span className="caption">{c.inset}</span></div>
          <span>{c.keywords[lang]}</span>
          {c.house && <span className="caption">{T.houseTheme[lang]}: {c.house[lang]}</span>}
          <span className="caption">{c.kwSource}{c.houseSource ? ` · ${c.houseSource}` : ""}</span>
        </article>
      ))}
    </div>
  );
}
