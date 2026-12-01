/**
 * Academy skeleton (owner's Phase II list; Tarot levels from the charter §5.2). Each lesson points to an existing
 * study page on the site; progress is kept per browser for now (to move to the account later).
 */
import type { Lang } from "@/lib/i18n";
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

export interface Lesson { id: string; title: T3; href: string }
export interface Level { title: T3; lessons: Lesson[] }
export interface Department { id: string; glyph: string; title: T3; lead: T3; levels: Level[] }

export const ACADEMY: Department[] = [
  {
    id: "tarot", glyph: "☥", title: L("ტაროს აკადემია", "Tarot Academy", "Академия Таро"),
    lead: L("ხუთი დონე — საფუძვლებიდან დამოუკიდებელ პრაქტიკამდე (ქარტიის §5.2).", "Five levels — from foundations to independent practice (charter §5.2).", "Пять уровней — от основ к самостоятельной практике (устав §5.2)."),
    levels: [
      { title: L("I. საფუძვლები", "I. Foundations", "I. Основы"), lessons: [
        { id: "t-dict", title: L("78 ბარათი: ლექსიკონი (უეიტი, კროული)", "The 78 cards: dictionary (Waite, Crowley)", "78 карт: словарь (Уэйт, Кроули)"), href: "/tarot/dictionary" },
        { id: "t-single", title: L("ერთი ბარათი: კითხვის ჩამოყალიბება", "One card: forming a question", "Одна карта: формулировка вопроса"), href: "/tarot" },
      ] },
      { title: L("II. სიმბოლური წაკითხვა", "II. Symbolic interpretation", "II. Символическое толкование"), lessons: [
        { id: "t-kab", title: L("22 ასო და სიცოცხლის ხე", "The 22 letters and the Tree of Life", "22 буквы и Древо жизни"), href: "/kabbalah" },
        { id: "t-atlas", title: L("პლანეტები და შესაბამისობები", "Planets and correspondences", "Планеты и соответствия"), href: "/magia/atlas" },
      ] },
      { title: L("III. წაკითხვის ტექნიკა", "III. Reading techniques", "III. Техники чтения"), lessons: [
        { id: "t-ppf", title: L("წარსული · აწმყო · მომავალი", "Past · Present · Future", "Прошлое · Настоящее · Будущее"), href: "/tarot" },
        { id: "t-celtic", title: L("კელტური ჯვარი", "The Celtic Cross", "Кельтский крест"), href: "/tarot" },
      ] },
      { title: L("IV. ღრმა წაკითხვა", "IV. Advanced reading", "IV. Глубокое чтение"), lessons: [
        { id: "t-key", title: L("გასაღების გახსნა (Golden Dawn)", "The Opening of the Key (Golden Dawn)", "Открытие Ключа (Золотая Заря)"), href: "/tarot/opening-of-the-key" },
        { id: "t-42", title: L("უეიტის 42-ბარათიანი მეთოდი", "Waite's 42-card method", "Метод Уэйта на 42 карты"), href: "/tarot" },
      ] },
      { title: L("V. დამოუკიდებელი პრაქტიკა", "V. Independent practice", "V. Самостоятельная практика"), lessons: [
        { id: "t-own", title: L("შენი დასტით გაშლა და AI-ს უკუკავშირი", "A spread with your own deck and AI feedback", "Расклад своей колодой и отклик ИИ"), href: "/tarot" },
      ] },
    ],
  },
  {
    id: "astrology", glyph: "☉", title: L("ასტროლოგია", "Astrology", "Астрология"),
    lead: L("რუკიდან — ტექნიკებამდე და ორი ტრადიციის შედარებამდე.", "From the chart to techniques and comparing two traditions.", "От карты к техникам и сравнению двух традиций."),
    levels: [
      { title: L("I. შენი რუკა", "I. Your chart", "I. Твоя карта"), lessons: [
        { id: "a-chart", title: L("ნატალური რუკა და მთავარი ხაზები", "The natal chart and its main lines", "Натальная карта и главные линии"), href: "/astrology" },
      ] },
      { title: L("II. ლაბორატორია", "II. The laboratory", "II. Лаборатория"), lessons: [
        { id: "a-lab", title: L("სახლების სისტემები, ტრანზიტები, პროგრესიები", "House systems, transits, progressions", "Системы домов, транзиты, прогрессии"), href: "/astrology-lab" },
        { id: "a-elect", title: L("ელექციური ასტროლოგია: საუკეთესო დღეები", "Electional astrology: the best days", "Элективная астрология: лучшие дни"), href: "/elections" },
      ] },
      { title: L("III. ორი ტრადიცია", "III. Two traditions", "III. Две традиции"), lessons: [
        { id: "a-jyotish", title: L("ჯიოტიში (ვედური ასტროლოგია)", "Jyotisha (Vedic astrology)", "Джйотиш (ведическая астрология)"), href: "/jyotish" },
        { id: "a-bazi", title: L("ბაძი — ჩინური ოთხი სვეტი", "BaZi — the Chinese Four Pillars", "Бацзы — китайские четыре столпа"), href: "/bazi" },
      ] },
    ],
  },
  {
    id: "numbers", glyph: "ა", title: L("რიცხვების სკოლა", "School of Numbers", "Школа чисел"),
    lead: L("ქართული ანბანის რიცხვები, პითაგორა, ქალდეური სისტემა და თანამედროვე მატრიცა.", "Georgian alphabet numbers, Pythagoras, the Chaldean system and the modern matrix.", "Числа грузинского алфавита, Пифагор, халдейская система и современная матрица."),
    levels: [
      { title: L("I. სახელი და დაბადების თარიღი", "I. Name and birth date", "I. Имя и дата рождения"), lessons: [
        { id: "n-num", title: L("ნუმეროლოგია: სამი მეთოდი", "Numerology: three methods", "Нумерология: три метода"), href: "/numerology" },
        { id: "n-cycles", title: L("პირადი წელი, თვე, დღე", "Personal year, month, day", "Личный год, месяц, день"), href: "/personal-cycles" },
      ] },
      { title: L("II. ურთიერთობები და მატრიცა", "II. Relationships and the matrix", "II. Отношения и матрица"), lessons: [
        { id: "n-compat", title: L("თავსებადობა", "Compatibility", "Совместимость"), href: "/compatibility" },
        { id: "n-matrix", title: L("ბედის მატრიცა (თანამედროვე სისტემა)", "Destiny Matrix (a modern system)", "Матрица судьбы (современная система)"), href: "/destiny-matrix" },
      ] },
      { title: L("III. ებრაული ტრადიცია", "III. The Hebrew tradition", "III. Еврейская традиция"), lessons: [
        { id: "n-gem", title: L("გემატრია", "Gematria", "Гематрия"), href: "/gematria" },
      ] },
    ],
  },
  {
    id: "esoteric", glyph: "☿", title: L("ეზოთერული ფილოსოფია და მაგია", "Esoteric philosophy and magic", "Эзотерическая философия и магия"),
    lead: L("ჰერმეტიზმი, კაბალა და რიტუალის ისტორიული წყაროები.", "Hermeticism, Kabbalah and the historical sources of ritual.", "Герметизм, Каббала и исторические источники ритуала."),
    levels: [
      { title: L("I. ტექსტები", "I. The texts", "I. Тексты"), lessons: [
        { id: "e-herm", title: L("ჰერმეტიზმი — რვა სადგური", "Hermeticism — eight stations", "Герметизм — восемь станций"), href: "/hermeticism" },
        { id: "e-kab", title: L("კაბალა — სიცოცხლის ხე", "Kabbalah — the Tree of Life", "Каббала — Древо жизни"), href: "/kabbalah" },
      ] },
      { title: L("II. მაგიის ისტორია", "II. The history of magic", "II. История магии"), lessons: [
        { id: "e-arch", title: L("რიტუალების არქივი (A–E კლასები)", "The ritual archive (classes A–E)", "Архив ритуалов (классы A–E)"), href: "/magia/archive" },
        { id: "e-pent", title: L("სოლომონის 44 პენტაკლი", "The 44 Pentacles of Solomon", "44 пентакля Соломона"), href: "/magia/pentacles" },
      ] },
      { title: L("III. დრო და შესაბამისობები", "III. Time and correspondences", "III. Время и соответствия"), lessons: [
        { id: "e-hours", title: L("პლანეტარული საათები და მთვარის სადგომები", "Planetary hours and lunar mansions", "Планетарные часы и лунные стоянки"), href: "/magia" },
        { id: "e-cal", title: L("საკრალური კალენდარი", "The sacred calendar", "Священный календарь"), href: "/magia/calendar" },
      ] },
    ],
  },
  {
    id: "divination", glyph: "◎", title: L("მკითხაობის ხელოვნებები", "Arts of divination", "Искусства гадания"),
    lead: L("ლენორმანი, რუნები, გეომანტია, ყავა, სიზმრები, ხელი.", "Lenormand, runes, geomancy, coffee, dreams, the hand.", "Ленорман, руны, геомантия, кофе, сны, рука."),
    levels: [
      { title: L("I. სისტემები", "I. The systems", "I. Системы"), lessons: [
        { id: "d-len", title: L("ლენორმანი", "Lenormand", "Ленорман"), href: "/lenormand" },
        { id: "d-runes", title: L("რუნები", "Runes", "Руны"), href: "/runes" },
        { id: "d-geo", title: L("გეომანტია", "Geomancy", "Геомантия"), href: "/geomancy" },
      ] },
      { title: L("II. სიმბოლოს კითხვა", "II. Reading symbols", "II. Чтение символов"), lessons: [
        { id: "d-coffee", title: L("ყავის ფინჯანი", "The coffee cup", "Кофейная чашка"), href: "/coffee" },
        { id: "d-dreams", title: L("სიზმრები", "Dreams", "Сны"), href: "/dreams" },
        { id: "d-palm", title: L("ქირომანტია — ხელის ატლასი", "Palmistry — an atlas of the hand", "Хиромантия — атлас руки"), href: "/palmistry" },
      ] },
    ],
  },
];
