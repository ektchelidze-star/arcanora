"use client";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import type { SpreadDef } from "@/data/spreads";
import { SpreadPreview } from "./SpreadBoard";
import { batchesOf, MiniBoard, StepCards, type Cell } from "./StepGuide";
import { POSITION_TEXT } from "@/data/spread-texts";

/**
 * Focused view of a chosen spread (owner 2026-12-01): the diagram enlarged on the left, step-by-step preparation on
 * the right — question, shuffle and cut, significator, laying out, reading order.
 * Sources: Waite, Pictorial Key (1910) — "Notes on the practice of divination" (p. 123), the Celtic method on the
 * Significator and the three cuts (pp. 111–113), §8 on reversals and the left-hand cut (p. 121); Crowley, Book of
 * Thoth p. 123 (Significator by character).
 */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const S = {
  q: L("კითხვა", "The question", "Вопрос"),
  qText: L("გაშლამდე კითხვა მკაფიოდ ჩამოაყალიბე და ხმამაღლა თქვი. დასტის არევისას გონება რაც შეიძლება თავისუფალი გქონდეს და წინასწარ აზრს ნუ ჩაეჭიდები. უეიტი შენიშნავს, რომ ამის გამო უცხოსთვის გაშლა უფრო ადვილია, ვიდრე საკუთარი თავისთვის ან მეგობრისთვის.",
    "Formulate the question clearly before laying out, and say it aloud. Keep your mind as blank as you can while shuffling and set aside preconceived ideas. Waite notes that this is why reading for a stranger is easier than for yourself or a friend.",
    "Перед раскладом чётко сформулируйте вопрос и произнесите его вслух. Тасуя, держите ум как можно свободнее и отложите предвзятые мысли. Уэйт замечает, что поэтому гадать незнакомцу легче, чем себе или другу."),
  shuffle: L("არევა და გადაჭრა", "Shuffle and cut", "Тасование и съём"),
  shuffleText: L("აურიე მთელი დასტა, ბარათები პირით ქვემოთ. თუ გაშლა შებრუნებულ ბარათებს კითხულობს, არევისას რამდენიმე ბარათი შეაბრუნე. გადაჭერი სამჯერ, ან, უეიტის 42-ბარათიანი მეთოდით, ერთხელ მარცხენა ხელით.",
    "Shuffle the whole pack face down. If the spread reads reversals, turn some cards round while shuffling. Cut three times — or, in Waite's 42-card method, once with the left hand.",
    "Перетасуйте всю колоду рубашкой вверх. Если расклад читает перевёрнутые карты, при тасовании переверните несколько карт. Снимите три раза — или, в методе Уэйта на 42 карты, один раз левой рукой."),
  sig: L("სიგნიფიკატორი", "The Significator", "Сигнификатор"),
  sigText: L("სიგნიფიკატორი ბარათია, რომელიც კითხვის დამსმელს ან კითხვის საგანს წარმოადგენს. უეიტის წესით: 40 წელს გადაცილებული მამაკაცი — რაინდი, უფრო ახალგაზრდა — მეფე; 40 წელს გადაცილებული ქალი — დედოფალი, უფრო ახალგაზრდა — პაჟი. მასტი გარეგნობითა და ტემპერამენტით აირჩიე: კვერთხები — ძალიან ქერა, ენერგიული; თასები — ღია ფერის, მშვიდი; მახვილები — წაბლისფერი, თვალები თხილისფერი; მონეტები — ძალიან მუქი. საგანზე კითხვისას შეგიძლია თავად საგნის ბარათი აიღო, მაგალითად სასამართლო საქმეზე — მართლმსაჯულება. კროული (თოთი) სიგნიფიკატორს ხასიათით არჩევს და არა გარეგნობით.",
    "The Significator is a card for the Querent or for the matter asked about. Waite's rule: a Knight for a man of forty and over, a King for a younger man; a Queen for a woman over forty, a Page for a younger one. Choose the suit by complexion and temperament: Wands very fair and energetic, Cups light and calm, Swords dark-brown hair and hazel eyes, Pentacles very dark. For a question about a matter you may take that matter's card — Justice for a lawsuit. Crowley (Thoth) chooses by character, not looks.",
    "Сигнификатор — карта для спрашивающего или для предмета вопроса. Правило Уэйта: Рыцарь — мужчина от сорока, Король — моложе; Королева — женщина старше сорока, Паж — моложе. Масть выбирают по внешности и темпераменту: Жезлы — очень светлые и энергичные, Кубки — светлые и спокойные, Мечи — тёмно-русые с карими глазами, Пентакли — очень тёмные. Если вопрос о деле, можно взять карту самого дела — Справедливость для суда. Кроули (Тот) выбирает по характеру, а не по внешности."),
  sigFixed: L("ამ გაშლაში სიგნიფიკატორი წინასწარაა განსაზღვრული: მამაკაცისთვის მოგვი, ქალისთვის ქურუმი ქალი. ის დაფაზე ცალკე დევს.",
    "In this spread the Significator is fixed: the Magician for a man, the High Priestess for a woman. It lies apart on the board.",
    "В этом раскладе сигнификатор задан: Маг для мужчины, Верховная Жрица для женщины. Он лежит на доске отдельно."),
  lay: L("გაშლა", "Laying out", "Раскладка"),
  order: L("წაკითხვის რიგი", "Reading order", "Порядок чтения"),
  you: L("შენ", "you", "ты"),
  cut3: L("სამჯერ", "three cuts", "три раза"),
  layN: L("დადე ბარათები", "Lay cards", "Положите карты"), lay1: L("დადე ბარათი", "Lay card", "Положите карту"),
  readT: L("წაიკითხე", "Read", "Читайте"),
  readText: L("ბარათები ციფრების მიხედვით წაიკითხე. ჯერ მთლიანი სურათი შეხედე, მერე თითოეული ცალ-ცალკე.", "Read the cards in the numbered order. First take in the whole picture, then each card in turn.", "Читайте карты по номерам. Сначала охватите всю картину, затем каждую карту по очереди."),
  enterT: L("შეიყვანე ბარათები", "Enter your cards", "Введите карты"),
  enter: L("მერე ქვემოთ, დაფაზე, მიუთითე, რომელი ბარათი ამოვიდა თითოეულ ადგილზე. ARCANORA ზუსტად შენს ბარათებს განმარტავს.",
    "Then enter below, on the board, which card came up in each place. ARCANORA interprets exactly your cards.",
    "Затем ниже, на доске, укажите, какая карта легла на каждое место. ARCANORA толкует именно ваши карты."),
};

export function SpreadGuide({ def, name, tradition, howTo, cards }: { def: SpreadDef; name: string; tradition: string; howTo: string; cards: number }) {
  const { lang } = useLang();
  const keys = def.groups.flatMap((g) => g.positions);
  const batches = batchesOf(def);
  const batchOf = new Map<number, number>(); batches.forEach((b, k) => b.forEach((i) => batchOf.set(i, k)));
  const sig = def.significator ? { x: def.significator.slot.x, y: def.significator.slot.y, label: S.you[lang] } : undefined;
  const board = (cells: Cell[]) => <MiniBoard slots={def.layout} aspect={def.aspect} cells={cells} sig={sig} />;
  const order = def.readingOrder ?? def.layout.map((_, i) => i + 1);
  const steps = [
    { title: S.q[lang], text: S.qText[lang] },
    { title: S.shuffle[lang], text: S.shuffleText[lang],
      figure: <MiniBoard slots={[{ x: 22, y: 50 }, { x: 50, y: 50 }, { x: 78, y: 50 }]} aspect={0.42} cells={["down", "down", "down"]} bottom={S.cut3[lang]} /> },
    { title: S.sig[lang], text: def.significator ? S.sigFixed[lang] : S.sigText[lang],
      figure: def.significator ? board(def.layout.map(() => null)) : <MiniBoard slots={[]} aspect={0.42} cells={[]} sig={{ x: 50, y: 50, label: S.you[lang] }} /> },
    ...batches.map((b, k) => ({
      title: b.length === 1 ? `${S.lay1[lang]} ${b[0] + 1}` : `${S.layN[lang]} ${b[0] + 1}–${b[b.length - 1] + 1}`,
      text: b.length === 1 ? (POSITION_TEXT[keys[b[0]]]?.[lang] ?? "") : b.length <= 4 ? b.map((i) => `${i + 1}. ${POSITION_TEXT[keys[i]]?.[lang] ?? ""}`).join(" · ")
        : (POSITION_TEXT[keys[b[0]]]?.[lang] ?? "").replace(/ · (№|No\. )?\d+$/, ""),
      figure: board(def.layout.map((_, i) => { const bi = batchOf.get(i)!; return bi <= k ? { b: bi, label: String(i + 1) } : null; })),
    })),
    { title: S.readT[lang], text: `${S.readText[lang]}${def.readingOrder ? ` ${S.order[lang]}: ${def.readingOrder.join(" → ")}.` : ""}`,
      figure: board(def.layout.map((_, i) => ({ b: batchOf.get(i)!, label: String(order.indexOf(i + 1) + 1 || i + 1) }))) },
    { title: S.enterT[lang], text: S.enter[lang] },
  ];
  return (
    <section className="card sp-guide rise" id="spread-guide" aria-label={name}>
      <div className="sp-guide__head">
        <div className="sp-guide__board"><SpreadPreview def={def} /></div>
        <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
          <p className="overline" style={{ margin: 0 }}>{tradition} · {cards}</p>
          <h3 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{name}</h3>
          <p style={{ margin: 0 }}>{howTo}</p>
        </div>
      </div>
      <StepCards steps={steps} />
    </section>
  );
}
