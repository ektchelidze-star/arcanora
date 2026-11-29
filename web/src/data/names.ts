/**
 * Trilingual names for symbolic entities. Georgian terms follow the knowledge base wording.
 * Components never hard-code these strings (DIAGRAMS-SPEC §0.6).
 */
import type { Lang } from "@/lib/i18n";
import type { ElementId, SignId, SuitId, TrumpId } from "./correspondences";
import { majorNumber, type DeckId } from "@/lib/engines/tarot/deck";

export type T3 = Record<Lang, string>;
const t3 = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

export const SIGN_NAME: Record<SignId, T3> = {
  aries: t3("ვერძი", "Aries", "Овен"), taurus: t3("კურო", "Taurus", "Телец"), gemini: t3("ტყუპები", "Gemini", "Близнецы"),
  cancer: t3("კირჩხიბი", "Cancer", "Рак"), leo: t3("ლომი", "Leo", "Лев"), virgo: t3("ქალწული", "Virgo", "Дева"),
  libra: t3("სასწორი", "Libra", "Весы"), scorpio: t3("მორიელი", "Scorpio", "Скорпион"), sagittarius: t3("მშვილდოსანი", "Sagittarius", "Стрелец"),
  capricorn: t3("თხის რქა", "Capricorn", "Козерог"), aquarius: t3("მერწყული", "Aquarius", "Водолей"), pisces: t3("თევზები", "Pisces", "Рыбы"),
};

export const BODY_NAME: Record<string, T3> = {
  sun: t3("მზე", "Sun", "Солнце"), moon: t3("მთვარე", "Moon", "Луна"), mercury: t3("მერკური", "Mercury", "Меркурий"),
  venus: t3("ვენერა", "Venus", "Венера"), mars: t3("მარსი", "Mars", "Марс"), jupiter: t3("იუპიტერი", "Jupiter", "Юпитер"),
  saturn: t3("სატურნი", "Saturn", "Сатурн"), uranus: t3("ურანი", "Uranus", "Уран"), neptune: t3("ნეპტუნი", "Neptune", "Нептун"),
  pluto: t3("პლუტონი", "Pluto", "Плутон"), node: t3("ჩრდილოეთი კვანძი", "North Node", "Северный узел"),
  southnode: t3("სამხრეთი კვანძი", "South Node", "Южный узел"), rahu: t3("რაჰუ", "Rahu", "Раху"), ketu: t3("ქეთუ", "Ketu", "Кету"),
  asc: t3("ასცენდენტი", "Ascendant", "Асцендент"), mc: t3("MC (ცის შუაგული)", "Midheaven", "MC (Середина неба)"),
};

export const ELEMENT_NAME: Record<ElementId, T3> = {
  fire: t3("ცეცხლი", "Fire", "Огонь"), earth: t3("მიწა", "Earth", "Земля"), air: t3("ჰაერი", "Air", "Воздух"), water: t3("წყალი", "Water", "Вода"),
};

export const FACULTY_NAME: Record<string, T3> = {
  reason: t3("გონება და თეორია", "reason and understanding", "разум и понимание"),
  thought: t3("აზროვნება", "thought", "мышление"),
  action: t3("მოქმედების ძალა", "power to act", "сила действия"),
  life: t3("სიცოცხლე", "life", "жизнь"),
  boldness: t3("გამბედაობა", "boldness", "смелость"),
  anger: t3("რისხვა", "anger", "гнев"),
  perception: t3("შეგრძნება და წარმოსახვა", "perception and imagination", "восприятие и воображение"),
  desire: t3("ვნება და სურვილი", "desire", "желание"),
  speech: t3("მეტყველება და განმარტება", "speech and interpretation", "речь и истолкование"),
  understanding: t3("გაგება", "understanding", "понимание"),
  growth: t3("ზრდა და სხეული", "growth and the body", "рост и тело"),
  nature: t3("ბუნების ძალა", "the power of nature", "сила природы"),
};

const TRUMP_BASE: Record<TrumpId, T3> = {
  fool: t3("შეშლილი", "The Fool", "Шут"), magician: t3("მაგი", "The Magician", "Маг"),
  "high-priestess": t3("ქურუმი ქალი", "The High Priestess", "Верховная Жрица"), empress: t3("იმპერატრიცა", "The Empress", "Императрица"),
  emperor: t3("იმპერატორი", "The Emperor", "Император"), hierophant: t3("იეროფანტი", "The Hierophant", "Иерофант"),
  lovers: t3("შეყვარებულები", "The Lovers", "Влюблённые"), chariot: t3("ეტლი", "The Chariot", "Колесница"),
  strength: t3("ძალა", "Strength", "Сила"), hermit: t3("განდეგილი", "The Hermit", "Отшельник"),
  wheel: t3("ბედის ბორბალი", "Wheel of Fortune", "Колесо Фортуны"), justice: t3("სამართლიანობა", "Justice", "Справедливость"),
  "hanged-man": t3("ჩამოკიდებული", "The Hanged Man", "Повешенный"), death: t3("სიკვდილი", "Death", "Смерть"),
  temperance: t3("ზომიერება", "Temperance", "Умеренность"), devil: t3("ეშმაკი", "The Devil", "Дьявол"),
  tower: t3("კოშკი", "The Tower", "Башня"), star: t3("ვარსკვლავი", "The Star", "Звезда"), moon: t3("მთვარე", "The Moon", "Луна"),
  sun: t3("მზე", "The Sun", "Солнце"), judgement: t3("განკითხვა", "Judgement", "Суд"), world: t3("სამყარო", "The World", "Мир"),
};
/** Thoth titles differ (crowley-book-of-thoth.md). */
const TRUMP_THOTH: Partial<Record<TrumpId, T3>> = {
  magician: t3("მაგი", "The Magus", "Маг"), "high-priestess": t3("ქურუმი ქალი", "The Priestess", "Жрица"),
  strength: t3("ვნება (Lust)", "Lust", "Вожделение"), wheel: t3("ბედი (Fortune)", "Fortune", "Фортуна"),
  justice: t3("გაწონასწორება (Adjustment)", "Adjustment", "Регулирование"), temperance: t3("ხელოვნება (Art)", "Art", "Искусство"),
  judgement: t3("ეონი (Aeon)", "The Aeon", "Эон"), world: t3("სამყარო (Universe)", "The Universe", "Вселенная"),
};
/** Marseille: original French titles shown alongside. */
const TRUMP_MARSEILLE_FR: Record<TrumpId, string> = {
  fool: "Le Mat", magician: "Le Bateleur", "high-priestess": "La Papesse", empress: "L'Impératrice", emperor: "L'Empereur",
  hierophant: "Le Pape", lovers: "L'Amoureux", chariot: "Le Chariot", strength: "La Force", hermit: "L'Hermite",
  wheel: "La Roue de Fortune", justice: "La Justice", "hanged-man": "Le Pendu", death: "L'Arcane sans nom", temperance: "Tempérance",
  devil: "Le Diable", tower: "La Maison Dieu", star: "L'Étoile", moon: "La Lune", sun: "Le Soleil", judgement: "Le Jugement", world: "Le Monde",
};

export const trumpName = (id: TrumpId, lang: Lang, deck: DeckId = "rws") =>
  deck === "thoth" ? (TRUMP_THOTH[id] ?? TRUMP_BASE[id])[lang] : deck === "marseille" && lang === "en" ? TRUMP_MARSEILLE_FR[id] : TRUMP_BASE[id][lang];

const SUIT_GEN: Record<DeckId, Record<SuitId, T3>> = {
  rws: { wands: t3("კვერთხების", "Wands", "Жезлов"), cups: t3("თასების", "Cups", "Кубков"), swords: t3("მახვილების", "Swords", "Мечей"), pentacles: t3("პენტაკლების", "Pentacles", "Пентаклей") },
  marseille: { wands: t3("კვერთხების", "Bâtons", "Жезлов"), cups: t3("თასების", "Coupes", "Кубков"), swords: t3("მახვილების", "Épées", "Мечей"), pentacles: t3("დინარების", "Deniers", "Денариев") },
  thoth: { wands: t3("კვერთხების", "Wands", "Жезлов"), cups: t3("თასების", "Cups", "Кубков"), swords: t3("მახვილების", "Swords", "Мечей"), pentacles: t3("დისკების", "Disks", "Дисков") },
};
export const SUIT_NAME: Record<SuitId, T3> = {
  wands: t3("კვერთხები", "Wands", "Жезлы"), cups: t3("თასები", "Cups", "Кубки"), swords: t3("მახვილები", "Swords", "Мечи"), pentacles: t3("პენტაკლები", "Pentacles", "Пентакли"),
};
const PIP_KA = ["ტუზი", "ორიანი", "სამიანი", "ოთხიანი", "ხუთიანი", "ექვსიანი", "შვიდიანი", "რვიანი", "ცხრიანი", "ათიანი"];
const PIP_RU = ["Туз", "Двойка", "Тройка", "Четвёрка", "Пятёрка", "Шестёрка", "Семёрка", "Восьмёрка", "Девятка", "Десятка"];
const COURT_NAMES: Record<DeckId, Record<Lang, string[]>> = {
  rws: { ka: ["მსახური", "მხედარი", "დედოფალი", "მეფე"], en: ["Page", "Knight", "Queen", "King"], ru: ["Паж", "Рыцарь", "Королева", "Король"] },
  marseille: { ka: ["ვალეტი", "მხედარი", "დედოფალი", "მეფე"], en: ["Valet", "Cavalier", "Reine", "Roi"], ru: ["Валет", "Всадник", "Королева", "Король"] },
  thoth: { ka: ["პრინცესა", "პრინცი", "დედოფალი", "რაინდი"], en: ["Princess", "Prince", "Queen", "Knight"], ru: ["Принцесса", "Принц", "Королева", "Рыцарь"] },
};

const ROMAN = (n: number) => {
  if (n === 0) return "0";
  const map: [number, string][] = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let out = "";
  for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
  return out;
};

/** Localised card label for any card id ("major-fool", "cups-03"). */
export function cardLabel(cardId: string, lang: Lang, deck: DeckId): { title: string; number: string | null; original?: string } {
  if (cardId.startsWith("major-")) {
    const key = cardId.slice(6) as TrumpId;
    const n = majorNumber(deck, key);
    return { title: trumpName(key, lang, deck), number: n === null ? null : ROMAN(n), original: deck === "marseille" && lang !== "en" ? TRUMP_MARSEILLE_FR[key] : undefined };
  }
  const [suit, r] = cardId.split("-") as [SuitId, string];
  const rank = Number(r);
  const suitName = SUIT_GEN[deck][suit][lang];
  const rankName = rank <= 10
    ? (lang === "ka" ? PIP_KA[rank - 1] : lang === "ru" ? PIP_RU[rank - 1] : rank === 1 ? "Ace" : String(rank))
    : COURT_NAMES[deck][lang][rank - 11];
  const title = lang === "en" ? `${rankName} of ${suitName}` : `${suitName} ${rankName}`;
  return { title, number: rank <= 10 ? String(rank) : null };
}

export const SEPHIRA_NAME: Record<string, T3> = {
  kether: t3("კეთერი", "Kether", "Кетер"), chokmah: t3("ხოხმა", "Chokmah", "Хокма"), binah: t3("ბინა", "Binah", "Бина"),
  chesed: t3("ხესედი", "Chesed", "Хесед"), geburah: t3("გებურა", "Geburah", "Гвура"), tiphareth: t3("თიფერეთი", "Tiphareth", "Тиферет"),
  netzach: t3("ნეცახი", "Netzach", "Нецах"), hod: t3("ჰოდი", "Hod", "Ход"), yesod: t3("იესოდი", "Yesod", "Йесод"),
  malkuth: t3("მალხუთი", "Malkuth", "Малхут"), daath: t3("დაათი", "Daath", "Даат"),
};

export const WORLD_NAME: Record<string, T3> = {
  atziluth: t3("ატცილუთი", "Atziluth", "Ацилут"), briah: t3("ბრია", "Briah", "Брия"),
  yetzirah: t3("იეცირა", "Yetzirah", "Йецира"), assiah: t3("ასია", "Assiah", "Асия"),
};

/** tarot-synthesis.md §III — Papus cycle phase. */
export const PHASE_NAME: Record<string, T3> = {
  "begin-begin": t3("დასაწყისის დასაწყისი", "beginning of the beginning", "начало начала"),
  "begin-oppose": t3("დასაწყისის წინააღმდეგობა", "opposition within the beginning", "противодействие в начале"),
  "begin-realise": t3("დასაწყისის რეალიზაცია", "the beginning realised", "реализация начала"),
  "oppose-begin": t3("წინააღმდეგობის დასაწყისი (დაბრკოლება)", "opposition begins (obstacle)", "начало противодействия (препятствие)"),
  "oppose-oppose": t3("ბრძოლა", "struggle", "борьба"),
  "oppose-realise": t3("ბრძოლის შედეგი", "the outcome of the struggle", "итог борьбы"),
  "balance-begin": t3("წონასწორობის დასაწყისი", "balance begins", "начало равновесия"),
  "balance-oppose": t3("ნაწილობრივი წონასწორობა", "partial balance", "частичное равновесие"),
  "balance-realise": t3("მყარი შედეგი", "a stable result", "устойчивый итог"),
  "next-explains": t3("გაურკვეველი: შემდეგი ბარათი განმარტავს", "undetermined: the next card explains it", "не определено: объясняет следующая карта"),
};

/** tarot-synthesis.md §III — Reed's virtue / vice of the sphere. */
export const VIRTUE_NAME: Record<string, T3> = {
  attainment: t3("მიღწევა", "attainment", "достижение"), devotion: t3("ერთგულება", "devotion", "преданность"),
  silence: t3("სიჩუმე", "silence", "молчание"), avarice: t3("სიხარბე", "avarice", "алчность"),
  obedience: t3("მორჩილება", "obedience", "послушание"), tyranny: t3("ტირანია", "tyranny", "тирания"),
  courage: t3("სიმამაცე", "courage", "мужество"), cruelty: t3("სისასტიკე", "cruelty", "жестокость"),
  "devotion-work": t3("საქმისადმი ერთგულება", "devotion to the work", "преданность делу"), "false-pride": t3("ცრუ სიამაყე", "false pride", "ложная гордость"),
  unselfishness: t3("უანგარობა", "unselfishness", "бескорыстие"), "lust-power": t3("ძალაუფლების წყურვილი", "lust for power", "жажда власти"),
  truthfulness: t3("სიმართლე", "truthfulness", "правдивость"), falsehood: t3("სიცრუე", "falsehood", "ложь"),
  independence: t3("დამოუკიდებლობა", "independence", "независимость"), idleness: t3("სიზარმაცე", "idleness", "праздность"),
  discrimination: t3("გარჩევა", "discernment", "различение"), inertia: t3("ინერცია", "inertia", "инертность"),
};

/** kabbalah-hermetic-sources.md §3 — Macrobius' arithmology (I.5–6). */
export const MACROBIUS_NAME: Record<string, T3> = {
  monad: t3("მონადა: ერთი, გონება, სული; არაგაყოფადი", "the monad: the One, mind, soul; indivisible", "монада: Единое, ум, душа; неделимое"),
  "first-departure": t3("პირველი გადახრა ერთისგან", "the first departure from the One", "первый отход от Единого"),
  "beginning-middle-end": t3("დასაწყისი, შუა და დასასრული", "beginning, middle and end", "начало, середина и конец"),
  "body-elements": t3("სხეული და ელემენტები", "the body and the elements", "тело и стихии"),
  "perfect-marriage": t3("სრულყოფილი რიცხვი და ქორწინება", "the perfect number and marriage", "совершенное число и брак"),
  "full-virgin": t3("„სავსე“, ქალწული: არ იბადება და არ შობს; ცხოვრების ეტაპები 7-ით იზომება", "'full', the virgin: neither born nor begetting; life's stages are measured in sevens", "«полное», дева: не рождается и не рождает; этапы жизни мерятся семёрками"),
  "justice-cube": t3("სამართლიანობა, კუბი, რვა სფერო", "justice, the cube, the eight spheres", "справедливость, куб, восемь сфер"),
};

/** knowledge/iamblichus-theology-arithmetic.md — our wording. */
export const IAMBLICHUS_NAME: Record<string, T3> = {
  pentad: t3(
    "„ქორწინება“ (პირველი ლუწისა და პირველი კენტის, 2-ისა და 3-ის შეერთება); ათეულის შუაგული; „უდავობა“, რომელიც დაპირისპირებულს არიგებს; სიცოცხლე, ცვლილება და სინათლე; სამართლიანობა",
    "“marriage” (the union of the first even and the first odd, 2 and 3); the mid-point of the decad; “lack of strife” that reconciles opposites; life, alteration and light; justice",
    "«брак» (союз первого чётного и первого нечётного, 2 и 3); середина декады; «отсутствие вражды», примиряющее противоположности; жизнь, изменение и свет; справедливость"),
  ennead: t3(
    "ზღვარი და „ჰორიზონტი“: მის შემდეგ რიცხვები მეორდება; „თანხმობა“, რომელიც ჰარმონიას ინარჩუნებს; „დამასრულებელი“ და „სრულყოფილი“ (3 × 3); ციკლის დახურვა",
    "the limit and the “horizon”: after it numbers recur; “concord” that keeps harmony together; “that which brings completion” and “perfect” (3 × 3); the closing of a cycle",
    "предел и «горизонт»: после него числа повторяются; «согласие», хранящее гармонию; «завершающее» и «совершенное» (3 × 3); замыкание цикла"),
};

export const MONTH_NAME: T3[] = [
  t3("იანვარი", "January", "Январь"), t3("თებერვალი", "February", "Февраль"), t3("მარტი", "March", "Март"),
  t3("აპრილი", "April", "Апрель"), t3("მაისი", "May", "Май"), t3("ივნისი", "June", "Июнь"),
  t3("ივლისი", "July", "Июль"), t3("აგვისტო", "August", "Август"), t3("სექტემბერი", "September", "Сентябрь"),
  t3("ოქტომბერი", "October", "Октябрь"), t3("ნოემბერი", "November", "Ноябрь"), t3("დეკემბერი", "December", "Декабрь"),
];

export const ASPECT_NAME: Record<string, T3> = {
  conjunction: t3("შეერთება", "conjunction", "соединение"), sextile: t3("სექსტილი", "sextile", "секстиль"),
  square: t3("კვადრატი", "square", "квадрат"), trine: t3("ტრიგონი", "trine", "трин"), opposition: t3("ოპოზიცია", "opposition", "оппозиция"),
  applying: t3("მიმავალი", "applying", "сходящийся"), separating: t3("დაშორებადი", "separating", "расходящийся"),
  semisextile: t3("ნახევარსექსტილი", "semi-sextile", "полусекстиль"), semisquare: t3("ნახევარკვადრატი", "semi-square", "полуквадрат"),
  quintile: t3("კვინტილი", "quintile", "квинтиль"), sesquiquadrate: t3("სესკვიკვადრატი", "sesquiquadrate", "полутораквадрат"),
  biquintile: t3("ბიკვინტილი", "biquintile", "биквинтиль"), quincunx: t3("კვინკუნქსი", "quincunx", "квинконс"),
};

export const ASPECT_GLYPH: Record<string, string> = {
  conjunction: "☌", sextile: "⚹", square: "□", trine: "△", opposition: "☍",
  semisextile: "⚺", semisquare: "∠", quintile: "Q", sesquiquadrate: "⚼", biquintile: "bQ", quincunx: "⚻",
};

export const ASPECT_LAYER_NAME: Record<string, T3> = {
  traditional: t3("ტრადიციული (პტოლემაიოსი)", "traditional (Ptolemaic)", "традиционный (Птолемей)"),
  modern: t3("თანამედროვე პლანეტები", "modern planets", "современные планеты"),
  minor: t3("მცირე ასპექტები (კეპლერი, 2°)", "minor aspects (Kepler, 2°)", "минорные аспекты (Кеплер, 2°)"),
};

export const ANGULARITY_NAME: Record<string, T3> = {
  angular: t3("კარდინალური (ძლიერი)", "angular (strong)", "угловой (сильный)"),
  succedent: t3("მომდევნო", "succedent", "последующий"),
  cadent: t3("კადენტური (სუსტი)", "cadent (weak)", "падающий (слабый)"),
};

export const DIGNITY_NAME: Record<string, T3> = {
  domicile: t3("საკუთარ სახლში", "domicile", "обитель"), exaltation: t3("ამაღლება", "exaltation", "экзальтация"),
  detriment: t3("ზიანი", "detriment", "изгнание"), fall: t3("დაცემა", "fall", "падение"),
  triplicity: t3("ტრიპლიციტეტი", "triplicity", "трипличность"), term: t3("ტერმინი", "term", "терм"), face: t3("დეკანი", "face", "фас"),
  peregrine: t3("უცხო (პერეგრინი)", "peregrine", "перегрин"),
};
