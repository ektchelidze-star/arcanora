"use client";
import type { ReactNode } from "react";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import { SEPHIROT } from "@/data/correspondences";
import { MiniBoard, StepCards } from "./StepGuide";

/** Illustrated steps of the Opening of the Key (Book of Thoth pp. 123–125), in the style of the spread guides. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const row = (n: number, y = 50, x0 = 8, x1 = 92) => Array.from({ length: n }, (_, i) => ({ x: n === 1 ? 50 : x0 + ((x1 - x0) * i) / (n - 1), y }));

export function OpeningKeySteps() {
  const { lang } = useLang();
  const you = L("შენ", "you", "ты")[lang];
  const stacks4 = [{ x: 84, y: 50 }, { x: 61, y: 50 }, { x: 38, y: 50 }, { x: 15, y: 50 }]; // Yod, He, Vau, He (right to left)
  const name4 = ["י", "ה", "ו", "ה"];
  const line = row(11, 50, 6, 94);
  const sigAt = 5;
  const houses = Array.from({ length: 12 }, (_, i) => ({ x: 50 - 38 * Math.cos(Math.PI * (i / 6)), y: 50 + 38 * Math.sin(Math.PI * (i / 6)) }));
  const ring36 = Array.from({ length: 36 }, (_, i) => ({ x: 50 + 42 * Math.sin((i * 2 * Math.PI) / 36), y: 50 - 42 * Math.cos((i * 2 * Math.PI) / 36) }));
  const tree = SEPHIROT.map((s) => ({ x: 50 + s.x * 26, y: 6 + s.y * 11 }));
  const signs = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

  const ops: { op: T3; steps: { title: T3; text: T3; figure: ReactNode }[] }[] = [
    { op: L("I ოპერაცია — მდგომარეობა კითხვის დროს", "Operation I — the situation now", "Операция I — положение сейчас"), steps: [
      { title: L("ორი ნახევარი", "Two halves", "Две половины"), text: L("გადაჭერი დასტა და ზედა ნახევარი მარცხნივ დადე.", "Cut the pack and put the top half to the left.", "Снимите колоду и положите верхнюю половину слева."),
        figure: <MiniBoard slots={[{ x: 33, y: 50 }, { x: 67, y: 50 }]} aspect={0.42} cells={[{ b: 1, label: "↑" }, "down"]} /> },
      { title: L("ოთხი წყობა — ღვთის სახელი", "Four stacks — the Name", "Четыре стопки — Имя"),
        text: L("ორივე ნახევარი კიდევ ერთხელ გადაჭერი მარცხნივ. მარჯვნიდან მარცხნივ: י — საქმე, ה — სიყვარული, ו — უსიამოვნება, ה — ფული.", "Cut each half again to the left. Right to left: Yod — work, He — love, Vau — trouble, final He — money.", "Снимите каждую половину ещё раз влево. Справа налево: Йод — дело, Хе — любовь, Вав — неприятности, последняя Хе — деньги."),
        figure: <MiniBoard slots={stacks4} aspect={0.42} cells={name4.map((l, i) => ({ b: i, label: l }))} /> },
      { title: L("სად არის სიგნიფიკატორი?", "Where is the Significator?", "Где сигнификатор?"),
        text: L("მოძებნე, რომელ წყობაშია. ეს კითხვის თემას ასახელებს. თუ თემა არ ემთხვევა, ტრადიცია გაშლის შეწყვეტას ურჩევს.", "Find which stack holds it: that names the subject. If the subject is wrong, the tradition says stop.", "Найдите, в какой стопке он лежит: это называет тему. Если тема не та, традиция советует остановиться."),
        figure: <MiniBoard slots={stacks4} aspect={0.42} cells={name4.map((l, i) => (i === 1 ? { b: i, label: l } : "down"))} sig={{ x: 61, y: 50 + 0.0, label: you }} /> },
      { title: L("წყობა რიგად", "The stack in a row", "Стопка в ряд"), text: L("ეს წყობა პირით ზემოთ რიგად გაშალე. სიგნიფიკატორი სადაც მოხვდება, იქ დარჩეს.", "Spread that stack face up in a row; the Significator stays where it falls.", "Разложите эту стопку лицом вверх в ряд; сигнификатор остаётся там, где оказался."),
        figure: <MiniBoard slots={line} aspect={0.42} cells={line.map((_, i) => (i === sigAt ? null : "down"))} sig={{ ...line[sigAt], label: you }} bottom={L("იყურება ←", "faces ←", "смотрит ←")[lang]} /> },
      { title: L("თვლა — „ამბავი“", "Counting — the “story”", "Счёт — «история»"),
        text: L("სიგნიფიკატორიდან ითვლი იმ მიმართულებით, საითაც იყურება, თავად მის ჩათვლით. მერე ყოველი ბარათიდან — მისი რიცხვით. მაგალითად, 4 ბარათი, მერე 3…", "Count from the Significator the way it faces, including itself; then from each card by its own value — e.g. 4 cards, then 3…", "Считайте от сигнификатора в сторону его взгляда, включая его самого; затем от каждой карты по её значению — например, 4 карты, затем 3…"),
        figure: <MiniBoard slots={line} aspect={0.42} cells={line.map((_, i) => (i === 2 ? { b: 0, label: "2" } : i === 0 ? { b: 0, label: "3" } : i === sigAt ? null : "down"))} sig={{ ...line[sigAt], label: "1" }} /> },
      { title: L("წყვილები", "Pairs", "Пары"), text: L("მერე ბარათები სიგნიფიკატორის ორივე მხრიდან წყვილ-წყვილად წაიკითხე: ახლოს მყოფიდან შორს მყოფამდე. ეს ამბის დეტალებია.", "Then read the cards in pairs on either side of the Significator, from nearest outwards: the details of the story.", "Затем читайте карты парами по обе стороны сигнификатора, от ближних к дальним: подробности истории."),
        figure: <MiniBoard slots={line} aspect={0.42} cells={line.map((_, i) => (i === sigAt ? null : { b: Math.abs(i - sigAt) - 1, label: String(Math.abs(i - sigAt)) }))} sig={{ ...line[sigAt], label: you }} /> },
    ] },
    { op: L("II ოპერაცია — 12 სახლი", "Operation II — the 12 houses", "Операция II — 12 домов"), steps: [
      { title: L("12 წყობა", "Twelve stacks", "Двенадцать стопок"), text: L("აურიე, გადააჭრევინე და დაალაგე 12 წყობად — ცის 12 სახლი. წინასწარ თქვი, სად უნდა იყოს სიგნიფიკატორი (ქორწინებაზე — მე-7). მერე იმავენაირად დათვალე და დააწყვილე.", "Shuffle, cut and deal twelve stacks — the houses. Say beforehand where the Significator should be (marriage — the 7th). Then count and pair as before.", "Перетасуйте, снимите и разложите 12 стопок — дома. Заранее скажите, где должен быть сигнификатор (брак — 7-й). Затем считайте и составляйте пары."),
        figure: <MiniBoard slots={houses} aspect={1} cells={houses.map((_, i) => (i === 6 ? { b: 1, label: "7" } : { b: 3, label: String(i + 1) }))} /> },
    ] },
    { op: L("III ოპერაცია — 12 ნიშანი", "Operation III — the 12 signs", "Операция III — 12 знаков"), steps: [
      { title: L("ზოდიაქოს 12 წყობა", "Twelve zodiac stacks", "Двенадцать стопок зодиака"), text: L("იგივე, ოღონდ წყობები ზოდიაქოს ნიშნებია. გადაწყვიტე, რომელ ნიშანში უნდა იყოს სიგნიფიკატორი.", "The same, but the stacks are the signs. Decide which sign should hold the Significator.", "То же, но стопки — знаки. Решите, в каком знаке должен быть сигнификатор."),
        figure: <MiniBoard slots={houses} aspect={1} cells={houses.map((_, i) => ({ b: 2, label: signs[i] }))} /> },
    ] },
    { op: L("IV ოპერაცია — 36 დეკანი", "Operation IV — the 36 decans", "Операция IV — 36 деканов"), steps: [
      { title: L("რგოლი სიგნიფიკატორის გარშემო", "A ring round the Significator", "Кольцо вокруг сигнификатора"), text: L("სიგნიფიკატორი შუაში დადე, მის მომდევნო 36 ბარათი მის გარშემო რგოლად. დათვალე და დააწყვილე.", "Put the Significator in the middle and the 36 cards after it in a ring round it. Count and pair.", "Положите сигнификатор в центр, а следующие за ним 36 карт — кольцом вокруг. Считайте и составляйте пары."),
        figure: <MiniBoard slots={ring36} aspect={1} cardWidth={4.6} cells={ring36.map(() => "down")} sig={{ x: 50, y: 50, label: you }} /> },
    ] },
    { op: L("V ოპერაცია — საბოლოო შედეგი", "Operation V — the final result", "Операция V — итог"), steps: [
      { title: L("სიცოცხლის ხე", "The Tree of Life", "Древо Жизни"), text: L("დაალაგე 10 წყობად სიცოცხლის ხის ფორმით. გადაწყვიტე, სად უნდა იყოს სიგნიფიკატორი; აქ წარუმატებლობა შეცდომას აუცილებლად არ ნიშნავს. დათვალე და დააწყვილე.", "Deal ten stacks in the form of the Tree of Life. Decide where the Significator should be; here failure need not mean error. Count and pair.", "Разложите десять стопок в форме Древа Жизни. Решите, где должен быть сигнификатор; здесь неудача не обязательно ошибка. Считайте и составляйте пары."),
        figure: <MiniBoard slots={tree} aspect={1} cells={tree.map((_, i) => ({ b: 1, label: String(i + 1) }))} /> },
    ] },
  ];

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
      {ops.map((o, i) => (
        <section key={i} className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
          <h2 style={{ fontSize: "var(--fs-h4, 1.2rem)", margin: 0 }}>{o.op[lang]}</h2>
          <StepCards steps={o.steps.map((s) => ({ title: s.title[lang], text: s.text[lang], figure: s.figure }))} />
        </section>
      ))}
    </div>
  );
}
