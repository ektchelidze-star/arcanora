/**
 * Petit Lenormand — 36 cards (owner 2026-11-29: Lenormand module; spec public-kb/specs/lenormand.md).
 * keywords: Sylvie Steinbach, The Secrets of the Lenormand Oracle (library copy is partial: cards 2–36 except
 *           27, 29, 32), PDF page; cards 1, 27, 29, 32 from Lisa Young Sutton, The Petit Lenormand Oracle
 *           (Portuguese translation in the library), house section of the card chapter, PDF page.
 * inset:    playing-card inset as Steinbach gives it; cards 1, 27, 29, 32 read off the 19th-century BnF deck below.
 * image:    /lenormand/NN.jpg — French "Petit Lenormand" (19th c.), Bibliothèque nationale de France btv1b10529584r,
 *           via Wikimedia Commons (public-domain artwork); fronts only, card N = image 2N−1 of 74.
 * house:    house theme, Sutton (house section, PDF page); null where the library copy has none (7, 16, 19, 20, 35).
 * Our condensed translation. No reversals in Lenormand.
 */
import type { Lang } from "@/lib/i18n";

type T3 = Record<Lang, string>;
const t = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
export interface LenormandCard {
  n: number; id: string; name: T3; inset: string; insetSource: "Steinbach" | "BnF deck"; image: string;
  keywords: T3; kwSource: string; house: T3 | null; houseSource: string | null;
}
const C = (n: number, id: string, name: T3, inset: string, keywords: T3, kwSource: string, house: T3 | null, housePage: number | null): LenormandCard =>
  ({ n, id, name, inset, insetSource: [1, 27, 29, 32].includes(n) ? "BnF deck" : "Steinbach", image: `/lenormand/${String(n).padStart(2, "0")}.jpg`, keywords, kwSource, house, houseSource: housePage ? `Sutton p. ${housePage}` : null });
const St = (p: number) => `Steinbach p. ${p}`;

export const IMAGE_CREDIT = "Card images: Petit Lenormand, 19th-century French deck — Bibliothèque nationale de France (btv1b10529584r), via Wikimedia Commons; public-domain artwork.";

export const LENORMAND: LenormandCard[] = [
  C(1, "rider", t("მხედარი", "Rider", "Всадник"), "9♥", t("ამბავი, მოსვლა, სისწრაფე", "news, arrivals, speed", "новости, прибытие, скорость"), "Sutton p. 168",
    t("ფიქრები, ამბები, ვინმეს მოსვლა", "thoughts, news, someone arriving", "мысли, вести, чьё-то прибытие"), 168),
  C(2, "clover", t("სამყურა", "Clover", "Клевер"), "6♦", t("იღბალი, შანსი, იმედი", "luck, opportunity, hope", "удача, шанс, надежда"), St(1),
    t("მოულოდნელი, ხანმოკლე იღბალი", "sudden, short-lived luck", "внезапная, недолгая удача"), 175),
  C(3, "ship", t("გემი", "Ship", "Корабль"), "10♠", t("მოგზაურობა, შორეული, გარდამავალი", "travel, distance, transition", "путешествие, даль, переход"), St(4),
    t("მოძრაობა მიზნისკენ, გზა, ცვლილება", "movement toward goals, travel, change", "движение к целям, поездка, перемена"), 184),
  C(4, "house", t("სახლი", "House", "Дом"), "K♥", t("ოჯახი, საცხოვრებელი, პირადი ცხოვრება", "home, family, private life", "дом, семья, личная жизнь"), St(8),
    t("შინაგანი ცხოვრება, ოჯახი, უსაფრთხოება", "inner life, family, security", "внутренняя жизнь, семья, безопасность"), 189),
  C(5, "tree", t("ხე", "Tree", "Дерево"), "7♥", t("ჯანმრთელობა, ფესვები, ნელი ზრდა", "health, roots, slow growth", "здоровье, корни, медленный рост"), St(12),
    t("ჯანმრთელობა და კეთილდღეობა", "health and well-being", "здоровье и благополучие"), 200),
  C(6, "clouds", t("ღრუბლები", "Clouds", "Тучи"), "K♣", t("გაურკვევლობა, დაბნეულობა, ცვალებადობა", "uncertainty, confusion, changeability", "неясность, смятение, переменчивость"), St(15),
    t("რა არ ჩანს ნათლად: შიშები, ეჭვები", "what is not seen clearly: fears, doubts", "то, что неясно: страхи, сомнения"), 207),
  C(7, "snake", t("გველი", "Snake", "Змея"), "Q♣", t("სირთულე, ხრიკები, შური", "complication, tricks, jealousy", "осложнения, уловки, зависть"), St(18), null, null),
  C(8, "coffin", t("კუბო", "Coffin", "Гроб"), "9♦", t("დასასრული, დიდი ცვლილება, დასრულება", "ending, major change, closure", "конец, большая перемена, завершение"), St(22),
    t("დასასრულები: რა უნდა დასრულდეს", "endings: what must come to an end", "окончания: что должно закончиться"), 218),
  C(9, "bouquet", t("თაიგული", "Bouquet", "Букет"), "Q♠", t("სილამაზე, სიხარული, საჩუქარი", "beauty, joy, a gift", "красота, радость, подарок"), St(25),
    t("ბედნიერება, სილამაზე, სიურპრიზები", "happiness, beauty, surprises", "счастье, красота, сюрпризы"), 224),
  C(10, "scythe", t("ცელი", "Scythe", "Коса"), "J♦", t("სწრაფი გადაწყვეტილება, მოკვეთა, მოულოდნელობა", "swift decision, cutting off, the sudden", "быстрое решение, отсечение, внезапность"), St(29),
    t("საფრთხე და განშორება", "danger and separation", "опасность и разлука"), 230),
  C(11, "whip", t("მათრახი", "Whip", "Кнут"), "J♣", t("კამათი, კონფლიქტი, განმეორება", "arguments, conflict, repetition", "споры, конфликт, повторение"), St(32),
    t("უთანხმოება, კონფლიქტი, ინტენსივობა", "discord, conflict, intensity", "раздор, конфликт, напряжение"), 236),
  C(12, "birds", t("ჩიტები", "Birds", "Птицы"), "7♦", t("საუბარი, ინფორმაცია, მოლაპარაკება", "conversation, information, negotiation", "разговоры, информация, переговоры"), St(36),
    t("მღელვარება, საუბარი, ჭორი", "restlessness, talk, gossip", "беспокойство, разговоры, сплетни"), 242),
  C(13, "child", t("ბავშვი", "Child", "Ребёнок"), "J♠", t("სიახლე, უმანკოება, პატარა", "newness, innocence, something small", "новое, невинность, малое"), St(40),
    t("რაც ახალია, პატარა, ახლა იწყება", "what is new, small, just beginning", "новое, малое, только начинающееся"), 247),
  C(14, "fox", t("მელა", "Fox", "Лиса"), "9♣", t("სამუშაო; ასევე ეშმაკობა, მოტყუება", "work; also cunning, deceit", "работа; также хитрость, обман"), St(44),
    t("სიყალბე და სიფრთხილე: რა არის აქ არასწორი", "falseness and caution: what is wrong here", "фальшь и осторожность: что здесь не так"), 253),
  C(15, "bear", t("დათვი", "Bear", "Медведь"), "10♣", t("ფინანსები, ძალა, მფარველობა", "finances, strength, protection", "финансы, сила, покровительство"), St(46),
    t("ძალა, დაცვა, კონტროლი", "power, protection, control", "сила, защита, контроль"), 259),
  C(16, "stars", t("ვარსკვლავები", "Stars", "Звёзды"), "6♥", t("ბედის გზა, ოცნებები, იმედი", "destiny's path, dreams, hope", "путь судьбы, мечты, надежда"), St(48), null, null),
  C(17, "stork", t("ყარყატი", "Stork", "Аист"), "Q♥", t("ცვლილება, გაუმჯობესება, ახალი", "change, improvement, novelty", "перемена, улучшение, новое"), St(49),
    t("ცვლილება: რა უნდა გადაადგილდეს ან გაუმჯობესდეს", "change: what needs moving or improving", "перемена: что нужно переместить или улучшить"), 273),
  C(18, "dog", t("ძაღლი", "Dog", "Собака"), "10♥", t("მეგობარი, ერთგულება, სანდოობა", "friend, loyalty, reliability", "друг, верность, надёжность"), St(50),
    t("ერთგულება, მეგობრები და მხარდამჭერები", "loyalty, friends and supporters", "верность, друзья и сторонники"), 279),
  C(19, "tower", t("კოშკი", "Tower", "Башня"), "6♠", t("ინსტიტუცია, ხელისუფლება, დაცვა", "institution, authority, protection", "учреждение, власть, защита"), St(51), null, null),
  C(20, "garden", t("ბაღი", "Garden", "Сад"), "8♠", t("საზოგადოება, შეკრება, საჯაროობა", "the public, gatherings, publicity", "общество, собрания, публичность"), St(52), null, null),
  C(21, "mountain", t("მთა", "Mountain", "Гора"), "8♣", t("დაბრკოლება, დაყოვნება, სიცივე", "obstacle, delay, distance", "препятствие, задержка, холодность"), St(53),
    t("დაბრკოლებები და გამოწვევები", "obstacles and challenges", "препятствия и испытания"), 297),
  C(22, "crossroads", t("გზაჯვარედინი", "Crossroads", "Перекрёсток"), "Q♦", t("არჩევანი, გადაწყვეტილება, ალტერნატივა", "choice, decision, alternatives", "выбор, решение, альтернативы"), St(55),
    t("გადაწყვეტილებები და არჩევანი", "decisions and choices", "решения и выбор"), 306),
  C(23, "mice", t("თაგვები", "Mice", "Мыши"), "7♣", t("სტრესი, დანაკარგი, თანდათანობითი გაცვეთა", "stress, loss, gradual erosion", "стресс, потери, постепенный износ"), St(56),
    t("დანაკარგი, გაცვეთა, წვრილი საზრუნავი", "loss, erosion, nagging worries", "потери, износ, мелкие тревоги"), 316),
  C(24, "heart", t("გული", "Heart", "Сердце"), "J♥", t("სიყვარული, სინაზე, გულუხვობა", "love, tenderness, generosity", "любовь, нежность, щедрость"), St(57),
    t("ვნებები, სურვილები, სიყვარული", "passions, desires, love", "страсти, желания, любовь"), 322),
  C(25, "ring", t("ბეჭედი", "Ring", "Кольцо"), "A♣", t("ხელშეკრულება, ვალდებულება, კავშირი", "contract, commitment, union", "договор, обязательство, союз"), St(58),
    t("ურთიერთობები, ვალდებულებები, ციკლები", "relationships, commitments, cycles", "отношения, обязательства, циклы"), 327),
  C(26, "book", t("წიგნი", "Book", "Книга"), "10♦", t("საიდუმლო, ცოდნა, პროექტი", "secret, knowledge, project", "тайна, знание, проект"), St(59),
    t("ცოდნა და საიდუმლოებები", "knowledge and secrets", "знание и тайны"), 333),
  C(27, "letter", t("წერილი", "Letter", "Письмо"), "7♠", t("შეტყობინება, დოკუმენტი, მიმოწერა", "message, document, correspondence", "сообщение, документ, переписка"), "Sutton p. 340",
    t("კომუნიკაცია, მიმოწერა, სიტყვები", "communication, correspondence, words", "общение, переписка, слова"), 340),
  C(28, "gentleman", t("მამაკაცი", "Gentleman", "Мужчина"), "A♥", t("მამაკაცური ფიგურა ან მკითხველი", "a male figure or the querent", "мужская фигура или спрашивающий"), St(61),
    t("მკითხველი ან სხვა პიროვნება; არჩევით", "the querent or another person; chosen", "спрашивающий или другой человек; по выбору"), 347),
  C(29, "lady", t("ქალბატონი", "Lady", "Дама"), "A♠", t("ქალური ფიგურა ან მკითხველი", "a female figure or the querent", "женская фигура или спрашивающий"), "Sutton p. 353",
    t("მკითხველი ან სხვა პიროვნება; არჩევით", "the querent or another person; chosen", "спрашивающий или другой человек; по выбору"), 353),
  C(30, "lily", t("შროშანი", "Lily", "Лилия"), "K♠", t("სიმშვიდე, სიმწიფე, სიბრძნე", "peace, maturity, wisdom", "покой, зрелость, мудрость"), St(62),
    t("კმაყოფილება, სიბრძნე, გამოცდილება", "satisfaction, wisdom, experience", "удовлетворение, мудрость, опыт"), 362),
  C(31, "sun", t("მზე", "Sun", "Солнце"), "A♦", t("წარმატება, გამარჯვება, ენერგია", "success, victory, energy", "успех, победа, энергия"), St(63),
    t("ენერგია, ზრდა, თავდაჯერებულობა", "energy, growth, confidence", "энергия, рост, уверенность"), 370),
  C(32, "moon", t("მთვარე", "Moon", "Луна"), "8♥", t("აღიარება, რეპუტაცია, ემოციები", "recognition, reputation, emotions", "признание, репутация, чувства"), "Sutton p. 379",
    t("კარიერა, აღიარება, რეპუტაცია", "career, recognition, reputation", "карьера, признание, репутация"), 379),
  C(33, "key", t("გასაღები", "Key", "Ключ"), "8♦", t("გამოსავალი, პასუხი, გარდამტეხი", "solution, answer, turning point", "решение, ответ, поворотный момент"), St(65),
    t("გამოსავალი და პასუხები", "solutions and answers", "решения и ответы"), 386),
  C(34, "fish", t("თევზი", "Fish", "Рыбы"), "K♦", t("ვაჭრობა, ფული, დამოუკიდებლობა", "commerce, money, independence", "торговля, деньги, независимость"), St(66),
    t("ფინანსები, სიუხვე, ნაკადი", "finances, abundance, flow", "финансы, изобилие, поток"), 395),
  C(35, "anchor", t("ღუზა", "Anchor", "Якорь"), "9♠", t("სტაბილურობა, მიზანი, გამძლეობა", "stability, long-term goals, endurance", "стабильность, долгие цели, стойкость"), St(67), null, null),
  C(36, "cross", t("ჯვარი", "Cross", "Крест"), "6♣", t("ტვირთი, ტკივილი, ბედისწერა", "burden, pain, fate", "бремя, боль, судьба"), St(69),
    t("ტვირთი, განსაცდელი, რწმენა", "burdens, trials, faith", "бремя, испытания, вера"), 411),
];
