"use client";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { CardPicker } from "@/components/diagrams/tarot/CardPicker";
import { OpeningKeySteps } from "@/components/diagrams/tarot/OpeningKeySteps";
import { cardLabel } from "@/data/names";
import type { Lang } from "@/lib/i18n";
import type { DeckId } from "@/lib/engines/tarot/deck";
import { countFrom, countValue, pairFrom, type Facing } from "@/lib/engines/tarot/opening-key";

/** The Opening of the Key (Golden Dawn; Crowley, Book of Thoth pp. 123–125): instructions + counting assistant. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const OPS: { title: T3; steps: T3 }[] = [
  { title: L("I. მდგომარეობა კითხვის დროს", "I. The situation at the time of asking", "I. Положение на момент вопроса"),
    steps: L("გადაჭერი დასტა და ზედა ნახევარი მარცხნივ დადე; ორივე ნაწილი კიდევ ერთხელ გადაჭერი მარცხნივ. ოთხი წყობა, მარჯვნიდან მარცხნივ, ღვთის სახელის ოთხი ასოა: ი, ჰე, ვავ, ჰე. იპოვე სიგნიფიკატორი: იოდის წყობაში — საქმე და სამუშაო; ჰეს წყობაში — სიყვარული, ქორწინება, სიამოვნება; ვავის წყობაში — უსიამოვნება, დანაკარგი, დავა; ბოლო ჰეს წყობაში — ფული და მატერიალური საქმეები. თუ კითხვის თემა არ დაემთხვა, ტრადიცია გაშლის შეწყვეტას ურჩევს. თუ დაემთხვა, ეს წყობა პირისპირ გაშალე, შემდეგ დათვალე და დააწყვილე.",
      "Cut, and place the top half to the left; cut each half again to the left. The four stacks, from right to left, are the letters of the Name: Yod, He, Vau, He. Find the Significator: in the Yod stack the question is about work and business; in He, love, marriage or pleasure; in Vau, trouble, loss or quarrels; in the final He, money and material things. If the subject is wrong, the tradition says abandon the divination; if right, spread that stack face up, then count and pair.",
      "Снимите колоду и положите верхнюю половину слева; каждую половину снимите ещё раз влево. Четыре стопки справа налево — буквы Имени: Йод, Хе, Вав, Хе. Найдите сигнификатор: в стопке Йод — работа и дело; Хе — любовь, брак, удовольствие; Вав — неприятности, потери, ссоры; последняя Хе — деньги и материальное. Если тема не совпала, традиция советует прекратить гадание; если совпала, разложите эту стопку лицом вверх, затем считайте и составляйте пары.") },
  { title: L("II. კითხვის განვითარება", "II. Development of the question", "II. Развитие вопроса"),
    steps: L("აურიე და გადაჭერი. დაალაგე 12 წყობად — ცის 12 ასტროლოგიური სახლი. წინასწარ გადაწყვიტე, რომელ სახლში უნდა იყოს სიგნიფიკატორი (მაგ. ქორწინებაზე — მეშვიდეში). თუ იქ არ არის, მონათესავე სახლი სცადე; მეორე წარუმატებლობისას გაშლა შეწყვიტე. იპოვნილი წყობა დათვალე და დააწყვილე.",
      "Shuffle and cut. Deal twelve stacks — the twelve astrological houses. Decide beforehand in which house the Significator should be (e.g. the seventh for marriage). If it is not there, try a cognate house; on a second failure, abandon. Count and pair the stack found.",
      "Перетасуйте и снимите. Разложите 12 стопок — 12 астрологических домов. Заранее решите, в каком доме должен быть сигнификатор (например, в седьмом для брака). Если его там нет, попробуйте родственный дом; при второй неудаче прекратите. Найденную стопку считайте и разбивайте на пары.") },
  { title: L("III. შემდგომი განვითარება", "III. Further development", "III. Дальнейшее развитие"),
    steps: L("იგივე, ოღონდ 12 წყობა ზოდიაქოს 12 ნიშანია.", "The same, but the twelve stacks are the twelve signs of the Zodiac.", "То же, но двенадцать стопок — двенадцать знаков зодиака.") },
  { title: L("IV. საბოლოოს წინა ასპექტები", "IV. Penultimate aspects", "IV. Предпоследние аспекты"),
    steps: L("აურიე. იპოვე სიგნიფიკატორი, დადე მაგიდაზე და მის მომდევნო 36 ბარათი რგოლად შემოუწყვე. დათვალე და დააწყვილე. 36 ბარათი ზოდიაქოს 36 დეკანს შეესაბამება.",
      "Shuffle. Find the Significator, set it on the table and lay the thirty-six cards following it in a ring round it. Count and pair. The thirty-six correspond to the decans.",
      "Перетасуйте. Найдите сигнификатор, положите на стол и выложите следующие за ним 36 карт кольцом вокруг него. Считайте и составляйте пары. 36 карт соответствуют деканам.") },
  { title: L("V. საბოლოო შედეგი", "V. Final result", "V. Окончательный итог"),
    steps: L("აურიე და დაალაგე 10 წყობად სიცოცხლის ხის ფორმით. გადაწყვიტე, სად უნდა იყოს სიგნიფიკატორი; აქ წარუმატებლობა აუცილებლად შეცდომას არ ნიშნავს. დათვალე და დააწყვილე.",
      "Shuffle and deal ten stacks in the form of the Tree of Life. Decide where the Significator should be; here failure does not necessarily mean the divination went astray. Count and pair.",
      "Перетасуйте и разложите десять стопок в форме Древа Жизни. Решите, где должен быть сигнификатор; здесь неудача не обязательно означает ошибку. Считайте и составляйте пары.") },
];
const T = {
  title: L("გასაღების გახსნა", "The Opening of the Key", "Открытие Ключа"),
  lead: L("ოქროს განთიადის ტრადიციული მეთოდი, რომელიც კროულიმ „თოთის წიგნში“ გამოაქვეყნა. ეს არ არის ერთი გაშლა: ხუთი ოპერაციაა, ყოველი თავისი მიზნით. ბარათებს შენ შლი, საიტი კი გეხმარება ყველაზე რთულ ნაწილში — თვლასა და დაწყვილებაში.",
    "The traditional Golden Dawn method that Crowley printed in The Book of Thoth. It is not a single spread but five operations, each with its own purpose. You lay out the cards; the site helps with the hardest part — counting and pairing.",
    "Традиционный метод Золотой Зари, опубликованный Кроули в «Книге Тота». Это не один расклад, а пять операций, у каждой своя цель. Карты раскладываете вы, а сайт помогает с самым трудным — счётом и парами."),
  sig: L("სიგნიფიკატორი", "Significator", "Сигнификатор"),
  sigHint: L("აირჩიე ბარათი, რომელიც კითხვის დამსმელს გამოხატავს — ხასიათით და არა გარეგნობით.", "Choose a card for the Querent — by character rather than looks.", "Выберите карту для спрашивающего — по характеру, а не по внешности."),
  counting: L("რიცხვები თვლისთვის", "Counting values", "Значения для счёта"),
  values: L("რაინდი, დედოფალი, უფლისწული (მეფე) — 4; პრინცესა (პაჟი) — 7; ტუზი — 11; პატარა ბარათი — თავისი რიცხვი; ელემენტური არკანი — 3, პლანეტარული — 9, ზოდიაქოსი — 12. თვლაში ის ბარათიც ითვლება, საიდანაც იწყებ.",
    "Knight, Queen, Prince (King) — 4; Princess (Page) — 7; Ace — 11; small card — its number; elemental trump — 3, planetary — 9, zodiacal — 12. The card you count from is included.",
    "Рыцарь, Королева, Принц (Король) — 4; Принцесса (Паж) — 7; Туз — 11; младшая карта — своё число; стихийный аркан — 3, планетарный — 9, зодиакальный — 12. Карта, от которой считают, входит в счёт."),
  assistant: L("თვლის დამხმარე", "Counting assistant", "Помощник счёта"),
  asLead: L("შეიყვანე წყობის ბარათები იმ თანმიმდევრობით, როგორც გაშალე (მარცხნიდან მარჯვნივ), სიგნიფიკატორის ჩათვლით. მერე მიუთითე, საით იყურება სიგნიფიკატორი სურათზე.",
    "Enter the stack's cards in the order you laid them out (left to right), including the Significator. Then say which way the Significator faces in its picture.",
    "Введите карты стопки в том порядке, в каком вы их разложили (слева направо), включая сигнификатор. Затем укажите, куда смотрит сигнификатор на изображении."),
  deck: L("დასტა", "Deck", "Колода"), add: L("ბარათის დამატება", "Add a card", "Добавить карту"), undo: L("ბოლოს წაშლა", "Remove last", "Удалить последнюю"), clear: L("გასუფთავება", "Clear", "Очистить"),
  faces: L("სიგნიფიკატორი იყურება", "The Significator faces", "Сигнификатор смотрит"), left: L("მარცხნივ", "left", "влево"), right: L("მარჯვნივ", "right", "вправо"),
  notIn: L("სიგნიფიკატორი ამ წყობაში არ არის — ტრადიციის მიხედვით, ამ ოპერაციაში ეს უარყოფითი ნიშანია (იხ. ზემოთ).", "The Significator is not in this stack — in the tradition, a negative sign for this operation (see above).", "Сигнификатора нет в этой стопке — по традиции, это отрицательный знак для этой операции (см. выше)."),
  story: L("1. „ამბავი“ — თვლის თანმიმდევრობა (საქმის დასაწყისი)", "1. The “story” — the counting order (the beginning of the affair)", "1. «История» — порядок счёта (начало дела)"),
  pairs: L("2. წყვილები — ამბის დეტალები", "2. Pairs — the details of the story", "2. Пары — подробности истории"),
  alone: L("მარტო", "alone", "отдельно"),
  rules: L("დაზუსტება: ბარათები რგოლად ითვლება, ხოლო თვლა მაშინ წყდება, როცა უკვე გავლილ ბარათზე მოხვდები. ეს ოქროს განთიადის პრაქტიკაა და კროულის ამ გვერდებზე პირდაპირ არ წერია. სასამართლო ბარათები: პაჟი = პრინცესა; რაინდი, დედოფალი, მეფე = 4.",
    "Clarification: the cards are counted as a ring, and counting stops when it lands on a card already reached — Golden Dawn practice, not spelled out on Crowley's pages. Courts: Page = Princess; Knight, Queen, King = 4.",
    "Уточнение: карты считаются по кругу, а счёт останавливается, когда попадает на уже пройденную карту — практика Золотой Зари, прямо на этих страницах Кроули не описанная. Фигуры: Паж = Принцесса; Рыцарь, Королева, Король = 4."),
  src: L("წყარო: კროული, „თოთის წიგნი“, გვ. 123–125 (The Equinox I:8-დან). კროულის მოთხოვნილი ლოცვა და ჯადოსნური კვერთხი აქ გამოტოვებულია.", "Source: Crowley, The Book of Thoth, pp. 123–125 (from The Equinox I:8). The invocation and wand Crowley prescribes are left out here.", "Источник: Кроули, «Книга Тота», с. 123–125 (из The Equinox I:8). Предписанные Кроули воззвание и жезл здесь опущены."),
  back: L("← ტაროს გაშლები", "← Tarot spreads", "← Расклады таро"),
};

export default function OpeningOfTheKeyPage() {
  const { lang } = useLang();
  const [deck, setDeck] = useState<DeckId>("thoth");
  const [sig, setSig] = useState<string | null>(null);
  const [ring, setRing] = useState<string[]>([]);
  const [facing, setFacing] = useState<Facing>("left");
  const [picking, setPicking] = useState<"sig" | "card" | null>(null);
  const name = (id: string) => cardLabel(id, lang, deck).title;
  const sigIndex = sig ? ring.indexOf(sig) : -1;
  const steps = sigIndex >= 0 && ring.length > 1 ? countFrom(ring, sigIndex, facing) : [];
  const pairs = sigIndex >= 0 && ring.length > 1 ? pairFrom(ring, sigIndex) : [];

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <p><Link href="/tarot">{T.back[lang]}</Link></p>
      <header className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}><h1>{T.title[lang]}</h1><p className="lead">{T.lead[lang]}</p></header>

      <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <OpeningKeySteps />
        <details className="card"><summary style={{ cursor: "pointer", fontWeight: 600 }}>{({ ka: "სრული ტექსტი ოპერაციების მიხედვით", en: "Full text by operation", ru: "Полный текст по операциям" } as Record<string, string>)[lang]}</summary>
          {OPS.map((o, i) => <div key={i}><h3 style={{ fontSize: "1rem" }}>{o.title[lang]}</h3><p>{o.steps[lang]}</p></div>)}</details>
        <div className="card"><p className="overline">{T.counting[lang]}</p><p style={{ margin: 0 }}>{T.values[lang]}</p></div>
      </section>

      <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
        <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{T.assistant[lang]}</h2>
        <p style={{ margin: 0 }}>{T.asLead[lang]}</p>
        <div className="cyc-form">
          <label className="field"><span className="label">{T.deck[lang]}</span>
            <select className="select" value={deck} onChange={(e) => setDeck(e.target.value as DeckId)}>
              <option value="thoth">Thoth</option><option value="rws">Rider–Waite–Smith</option><option value="marseille">Marseille</option></select></label>
          <div className="field"><span className="label">{T.sig[lang]}</span>
            <button type="button" className="btn btn--ghost" onClick={() => setPicking(picking === "sig" ? null : "sig")}>{sig ? name(sig) : "—"}</button>
            <span className="hint">{T.sigHint[lang]}</span></div>
          <div className="field"><span className="label">{T.faces[lang]}</span>
            <div className="seg" role="radiogroup">{(["left", "right"] as Facing[]).map((f) => <label key={f}><input type="radio" name="facing" checked={facing === f} onChange={() => setFacing(f)} />{T[f][lang]}</label>)}</div></div>
        </div>
        {picking === "sig" && <CardPicker deck={deck} current={null} used={new Set()} allowed={() => true}
          onPick={(id) => { setSig(id); if (!ring.includes(id)) setRing([...ring, id]); setPicking(null); }} onClear={() => setPicking(null)} />}

        <ol className="ok-ring">{ring.map((id, i) => (
          <li key={id} data-sig={id === sig || undefined} data-step={steps.findIndex((s) => s.index === i) + 1 || undefined}>
            <b>{i + 1}</b><span>{name(id)}</span><i>{countValue(id)}</i></li>))}</ol>
        <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
          <button type="button" className="btn btn--secondary btn--sm" onClick={() => setPicking(picking === "card" ? null : "card")}>{T.add[lang]}</button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setRing(ring.slice(0, -1))} disabled={!ring.length}>{T.undo[lang]}</button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setRing([]); setSig(null); }}>{T.clear[lang]}</button>
        </div>
        {picking === "card" && <CardPicker deck={deck} current={null} used={new Set(ring)} allowed={(id) => !ring.includes(id)}
          onPick={(id) => setRing([...ring, id])} onClear={() => setPicking(null)} />}
        {sig && ring.length > 1 && sigIndex < 0 && <p className="el-warn">{T.notIn[lang]}</p>}
      </section>

      {steps.length > 0 && (
        <section className="stack rise" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
          <div className="card"><p className="overline">{T.story[lang]}</p>
            <ol className="ok-chain">{steps.map((s, i) => <li key={i}><span>{name(s.cardId)}</span>{i < steps.length - 1 && <i> +{s.value} →</i>}</li>)}</ol></div>
          <div className="card"><p className="overline">{T.pairs[lang]}</p>
            <ol style={{ margin: 0, paddingLeft: "1.2rem", display: "grid", gap: 4 }}>{pairs.map(([a, b], i) => <li key={i}>{name(a)}{b ? <> · {name(b)}</> : <> ({T.alone[lang]})</>}</li>)}</ol></div>
        </section>
      )}
      <p className="caption">{T.rules[lang]}</p>
      <p className="caption">{T.src[lang]}</p>
    </div>
  );
}
