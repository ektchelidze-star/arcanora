"use client";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";
import type { Dir, Mansion } from "@/lib/engines/fengshui/fengshui";
import type { Element } from "@/lib/engines/bazi/bazi";
import { BRANCH_PINYIN, BRANCHES } from "@/lib/engines/bazi/bazi";
import type { Season, State } from "@/lib/engines/bazi/balance";

/** BaZi ↔ Feng Shui: the Day Master's Favourable Element turned into directions, crossed with the kua directions. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
export type BaziLinkData = { dayMaster: { label: string; pinyin: string; element: Element; yang: boolean }; monthBranch: number; season: Season; state: State; strong: boolean; favourable: Element[]; unfavourable: Element[]; favourableDirs: { element: Element; dirs: Dir[] }[]; timeKnown: boolean };

const EL: Record<Element, T3> = { Wood: L("ხე", "Wood", "Дерево"), Fire: L("ცეცხლი", "Fire", "Огонь"), Earth: L("მიწა", "Earth", "Земля"), Metal: L("ლითონი", "Metal", "Металл"), Water: L("წყალი", "Water", "Вода") };
const DIRL: Record<Dir, T3> = { N: L("ჩრდ.", "N", "С"), NE: L("ჩრდ.-აღმ.", "NE", "СВ"), E: L("აღმ.", "E", "В"), SE: L("სამხ.-აღმ.", "SE", "ЮВ"), S: L("სამხ.", "S", "Ю"), SW: L("სამხ.-დას.", "SW", "ЮЗ"), W: L("დას.", "W", "З"), NW: L("ჩრდ.-დას.", "NW", "СЗ") };
const SEASON: Record<Season, T3> = { spring: L("გაზაფხული", "spring", "весна"), summer: L("ზაფხული", "summer", "лето"), autumn: L("შემოდგომა", "autumn", "осень"), winter: L("ზამთარი", "winter", "зима") };
const STATE: Record<State, T3> = { prosperous: L("აყვავებული", "prosperous", "процветающий"), strong: L("ძლიერი", "strong", "сильный"), weak: L("სუსტი", "weak", "слабый"), trap: L("„ხაფანგში“, ძალიან სუსტი", "“trapped”, very weak", "«в ловушке», очень слабый"), dead: L("„მკვდარი“, უკიდურესად სუსტი", "“dead”, extremely weak", "«мёртвый», крайне слабый") };
const T = {
  title: L("შენი BaZi და შენი სივრცე", "Your BaZi and your space", "Твой BaZi и твоё пространство"),
  dm: L("დღის ბატონი", "Day Master", "Хозяин дня"),
  born: L("დაბადების თვე", "birth month", "месяц рождения"),
  weakWhy: L("სუსტ დღის ბატონს სჭირდება ის, რაც აძლიერებს: ჯერ ის ელემენტი, რომელიც მას შობს, შემდეგ — მისივე ელემენტი.", "A weak Day Master needs what strengthens it: first the element that produces it, then its own element.", "Слабому Хозяину дня нужно то, что его укрепляет: сначала порождающая его стихия, затем его собственная."),
  strongWhy: L("ძლიერ დღის ბატონს სჭირდება ის, რაც მას „ამუშავებს“: ელემენტი, რომელიც მას აკონტროლებს, და ის, რაც ამ ელემენტს კვებავს.", "A strong Day Master needs what puts it to work: the element that controls it, and the one that feeds that element.", "Сильному Хозяину дня нужно то, что заставляет его работать: контролирующая его стихия и та, что её питает."),
  fav: L("ხელსაყრელი ელემენტები და მათი მიმართულებები", "Favourable elements and their directions", "Благоприятные стихии и их направления"),
  unfav: L("ნაკლებად ხელსაყრელი", "Less favourable", "Менее благоприятные"),
  both: L("ემთხვევა შენს კარგ გუა-მიმართულებას — ორმაგად ხელსაყრელი", "matches one of your good kua directions — doubly supportive", "совпадает с твоим хорошим направлением гуа — вдвойне благоприятно"),
  use: L("როგორ გამოიყენო: ორმაგად ხელსაყრელი მიმართულება საუკეთესოა სამუშაო მაგიდისთვის (სახით მისკენ) ან საწოლის თავისთვის. ხელსაყრელი ელემენტის ფერები და მასალები (იხ. ხუთი ფაზის ცხრილი ქვემოთ) ზომიერად შემოიტანე იმ ოთახებში, სადაც ყველაზე მეტ დროს ატარებ.", "How to use it: a doubly supportive direction is the best one to face at your desk or for the head of your bed. Bring the favourable element's colours and materials (see the Five Phases table below) into the rooms where you spend the most time — in moderation.", "Как применять: вдвойне благоприятное направление — лучшее для взгляда за рабочим столом или для изголовья кровати. Цвета и материалы благоприятной стихии (см. таблицу пяти фаз ниже) умеренно внеси в комнаты, где проводишь больше всего времени."),
  method: L("მეთოდი: ჯოი იაპი, BaZi – The Destiny Code — დღის ბატონის სიძლიერე დაბადების თვის სეზონით (ცხრილი „ელემენტების სიძლიერე“) და ხელსაყრელი ელემენტის პოვნა. თავად ავტორი ამას პირველ ნაბიჯს უწოდებს: სრული „სასარგებლო ღმერთის“ (იონგ შენ) ანალიზი მთელ რუკას ითვალისწინებს. ელემენტები მიმართულებებზე — „შემდგომი ცის“ ბა-გუით.", "Method: Joey Yap, BaZi – The Destiny Code — Day Master strength by the season of the birth month (the “Strength of the Elements” table) and finding the Favourable Element. The author himself calls this the first step: a full Useful God (Yong Shen) analysis weighs the whole chart. Elements are placed on directions by the Later Heaven bagua.", "Метод: Джои Яп, BaZi – The Destiny Code — сила Хозяина дня по сезону месяца рождения (таблица «Сила стихий») и поиск благоприятной стихии. Сам автор называет это первым шагом: полный анализ «Полезного бога» (Юн Шэнь) учитывает всю карту. Стихии на направлениях — по багуа Позднего Неба."),
  noTime: L("დაბადების დრო არ არის მითითებული — თუ შუაღამესთან ახლოს დაიბადე, დღის ბატონი შეიძლება განსხვავდებოდეს.", "No birth time given — if you were born near midnight, the Day Master may differ.", "Время рождения не указано — если ты родился около полуночи, Хозяин дня может отличаться."),
  full: L("შენი სრული BaZi რუკა →", "Your full BaZi chart →", "Твоя полная карта BaZi →"),
};

export function BaziLink({ bazi: b, directions }: { bazi: BaziLinkData; directions: Record<Mansion, Dir> }) {
  const { lang } = useLang();
  const good = new Set<Dir>([directions.shengQi, directions.tianYi, directions.yanNian, directions.fuWei]);
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)", borderTop: "1px solid var(--border)", paddingTop: "var(--space-4)" }}>
      <h3 style={{ margin: 0 }}>{T.title[lang]}</h3>
      <p style={{ margin: 0 }}>{T.dm[lang]}: <strong>{b.dayMaster.label} {b.dayMaster.pinyin} · {EL[b.dayMaster.element][lang]}</strong> · {T.born[lang]}: {BRANCHES[b.monthBranch]} {BRANCH_PINYIN[b.monthBranch]} ({SEASON[b.season][lang]}) → <strong>{STATE[b.state][lang]}</strong></p>
      <p style={{ margin: 0 }}>{b.strong ? T.strongWhy[lang] : T.weakWhy[lang]}</p>
      <p className="overline" style={{ margin: 0 }}>{T.fav[lang]}</p>
      <ul className="fs-mansions" data-good>{b.favourableDirs.map(({ element, dirs }) => {
        const hit = dirs.filter((d) => good.has(d));
        return <li key={element}><strong>{EL[element][lang]}</strong><span>{dirs.map((d) => DIRL[d][lang]).join(" · ")}</span>
          <i>{hit.length ? `${hit.map((d) => DIRL[d][lang]).join(", ")} — ${T.both[lang]}` : ""}</i></li>;
      })}</ul>
      <p className="caption" style={{ margin: 0 }}>{T.unfav[lang]}: {b.unfavourable.map((e) => EL[e][lang]).join(", ")}</p>
      <p style={{ margin: 0 }}>{T.use[lang]}</p>
      {!b.timeKnown && <p className="caption" style={{ margin: 0 }}>{T.noTime[lang]}</p>}
      <p className="caption" style={{ margin: 0 }}>{T.method[lang]}</p>
      <Link href="/bazi" className="btn btn--secondary btn--sm" style={{ alignSelf: "start" }}>{T.full[lang]}</Link>
    </div>
  );
}
