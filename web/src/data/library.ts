import type { Lang } from "@/lib/i18n";

type T3 = Record<Lang, string>;

/** Collections of the Grimoire & Occult Library — keyed by the catalog's `domain` field. */
export const DOMAINS = ["western-astrology", "jyotish", "tarot", "kabbalah-hermetic", "grimoires", "numerology", "destiny-matrix", "bazi", "geomancy", "runes", "lenormand", "other"] as const;
export type Domain = (typeof DOMAINS)[number];

export const DOMAIN_INFO: Record<Domain, { name: T3; about: T3; href?: string }> = {
  "western-astrology": {
    name: { ka: "დასავლური ასტროლოგია", en: "Western Astrology", ru: "Западная астрология" },
    about: {
      ka: "ელინისტური, არაბული, შუა საუკუნეების და თანამედროვე ტრადიციის ტექსტები — ასტროლოგიური ლაბორატორიის მეთოდოლოგიური საფუძველი.",
      en: "Hellenistic, Arabic, medieval and modern texts — the methodological foundation of the Astrology Lab.",
      ru: "Эллинистические, арабские, средневековые и современные тексты — методологическая основа Астрологической лаборатории.",
    },
    href: "/astrology",
  },
  jyotish: {
    name: { ka: "ჯიოტიში", en: "Jyotisha", ru: "Джйотиш" },
    about: {
      ka: "ინდური ასტროლოგიის კლასიკური ტრაქტატები: ნაკშატრები, დაშები, ვარგები.",
      en: "Classical treatises of Indian astrology: nakshatras, dashas, vargas.",
      ru: "Классические трактаты индийской астрологии: накшатры, даши, варги.",
    },
    href: "/astrology",
  },
  tarot: {
    name: { ka: "ტარო", en: "Tarot", ru: "Таро" },
    about: {
      ka: "უეიტის, მარსელის და თოთის სკოლები — ისტორია, სიმბოლიკა და კარტების განმარტებები.",
      en: "The Waite, Marseille and Thoth schools — history, symbolism and card meanings.",
      ru: "Школы Уэйта, Марселя и Тота — история, символика и значения карт.",
    },
    href: "/tarot",
  },
  "kabbalah-hermetic": {
    name: { ka: "კაბალა და ჰერმეტიზმი", en: "Kabbalah & Hermeticism", ru: "Каббала и герметизм" },
    about: {
      ka: "სიცოცხლის ხე, ჰერმეტული ფილოსოფია და შესაბამისობათა სისტემები.",
      en: "The Tree of Life, Hermetic philosophy and systems of correspondences.",
      ru: "Древо Жизни, герметическая философия и системы соответствий.",
    },
  },
  grimoires: {
    name: { ka: "გრიმუარები და ოკულტური ფილოსოფია", en: "Grimoires & Occult Philosophy", ru: "Гримуары и оккультная философия" },
    about: {
      ka: "ისტორიული გრიმუარები და ალქიმიური ხელნაწერები — წყაროებად; ციტატები მხოლოდ საზოგადოებრივი საკუთრების ტექსტებიდან.",
      en: "Historical grimoires and alchemical manuscripts as sources; quotations only from public-domain texts.",
      ru: "Исторические гримуары и алхимические рукописи как источники; цитаты — только из текстов в общественном достоянии.",
    },
  },
  numerology: {
    name: { ka: "ნუმეროლოგია და რიცხვთა თეოლოგია", en: "Numerology & Arithmology", ru: "Нумерология и арифмология" },
    about: {
      ka: "პითაგორული არითმოლოგიიდან თანამედროვე ნუმეროლოგიამდე; ქართული ანბანური სისტემის საფუძველი.",
      en: "From Pythagorean arithmology to modern numerology; the basis of the Georgian alphabetic system.",
      ru: "От пифагорейской арифмологии до современной нумерологии; основа грузинской алфавитной системы.",
    },
    href: "/numerology",
  },
  "destiny-matrix": {
    name: { ka: "ბედის მატრიცა", en: "Destiny Matrix", ru: "Матрица судьбы" },
    about: {
      ka: "თანამედროვე სისტემა (XXI ს.), 22 არკანზე დაფუძნებული; წარმოდგენილია როგორც თანამედროვე და არა ისტორიული ტრადიცია.",
      en: "A modern (21st-century) system based on the 22 arcana; presented as modern, not as a historical tradition.",
      ru: "Современная система (XXI в.) на основе 22 арканов; представлена как современная, а не историческая традиция.",
    },
    href: "/destiny-matrix",
  },
  bazi: {
    name: { ka: "ბაძი — ჩინური ასტროლოგია", en: "BaZi — Chinese astrology", ru: "Ба-цзы — китайская астрология" },
    about: {
      ka: "ძი პინის სკოლის კლასიკური და თანამედროვე წყაროები: ოთხი სვეტი, ათი ღმერთი, ბედის სვეტები.",
      en: "Classical and modern sources of the Zi Ping school: four pillars, Ten Gods, luck pillars.",
      ru: "Классические и современные источники школы Цзы Пин: четыре столпа, десять богов, столпы удачи.",
    },
    href: "/bazi",
  },
  geomancy: {
    name: { ka: "გეომანტია", en: "Geomancy", ru: "Геомантия" },
    about: {
      ka: "თექვსმეტი ფიგურის ხელოვნება — არაბული წარმოშობიდან რენესანსამდე; ისტორია და პრაქტიკა.",
      en: "The art of the sixteen figures, from its Arabic origins to the Renaissance; history and practice.",
      ru: "Искусство шестнадцати фигур — от арабских истоков до Ренессанса; история и практика.",
    },
    href: "/geomancy",
  },
  runes: {
    name: { ka: "რუნები", en: "Runes", ru: "Руны" },
    about: {
      ka: "უფროსი ფუტარკი, რუნების ლექსები და თანამედროვე სკოლები — ისტორიული და ეზოთერული ერთმანეთისგან გამიჯნულია.",
      en: "The Elder Futhark, the rune poems and modern schools, with historical and esoteric material kept apart.",
      ru: "Старший Футарк, рунические поэмы и современные школы — историческое и эзотерическое разделены.",
    },
    href: "/runes",
  },
  lenormand: {
    name: { ka: "ლენორმანი", en: "Lenormand", ru: "Ленорман" },
    about: {
      ka: "პატარა ლენორმანის 36 ბარათი, დიდი ტაბლო და სახლები; მადმუაზელ ლენორმანის საკუთარი წიგნები ისტორიული წყაროებია.",
      en: "The 36-card Petit Lenormand, the Grand Tableau and houses; Mlle Lenormand's own books as historical sources.",
      ru: "36 карт Малой Ленорман, Большой расклад и дома; собственные книги мадемуазель Ленорман — исторические источники.",
    },
    href: "/lenormand",
  },
  other: {
    name: { ka: "სხვა", en: "Other", ru: "Прочее" },
    about: { ka: "დაუდგენელი ან დამხმარე მასალა.", en: "Unidentified or auxiliary material.", ru: "Неустановленные или вспомогательные материалы." },
  },
};

export const LIB_TEXT = {
  search: { ka: "ძებნა სათაურით ან ავტორით", en: "Search by title or author", ru: "Поиск по названию или автору" },
  books: { ka: "წიგნი", en: "books", ru: "книг" },
  techniques: { ka: "ტექნიკები", en: "Techniques", ru: "Техники" },
  related: { ka: "დაკავშირებული სინთეზი", en: "Related synthesis", ru: "Связанные синтезы" },
  used_in: { ka: "გამოიყენება", en: "Used in", ru: "Используется в разделе" },
  pages: { ka: "გვ.", en: "pp.", ru: "с." },
  back: { ka: "← ბიბლიოთეკა", en: "← Library", ru: "← Библиотека" },
  no_text: {
    ka: "ბიბლიოთეკა აჩვენებს მხოლოდ ბიბლიოგრაფიულ მონაცემებს და კვლევის სტატუსს; წიგნების ტექსტი არ ქვეყნდება.",
    en: "The library shows bibliographic data and research status only; book texts are not published.",
    ru: "Библиотека показывает только библиографические данные и статус исследования; тексты книг не публикуются.",
  },
  st_summary: { ka: "მეორადი შეჯამება", en: "Secondary summary", ru: "Вторичное изложение" },
  st_unreliable: { ka: "არასანდო თარგმანი", en: "Unreliable translation", ru: "Ненадёжный перевод" },
  none: { ka: "ვერაფერი მოიძებნა.", en: "Nothing found.", ru: "Ничего не найдено." },
} satisfies Record<string, T3>;
