/**
 * MAGIA — Ritual Archive. Only what the source says; nothing invented or "completed".
 * Steps are paraphrased (translations still under copyright are never quoted). Words of power are
 * quoted verbatim only from public-domain editions. `gaps` lists what the source leaves unspecified
 * or defers to another chapter. Classes: see research/magia/SOURCES.md.
 */
import type { Lang } from "@/lib/i18n";

type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

export type RitualClass = "A" | "B" | "C" | "D" | "E";
export type RitualCategory = "purification" | "preparation" | "consecration" | "divination" | "protection" | "invocation";

export interface Ritual {
  id: string;
  title: T3;
  category: RitualCategory;
  cls: RitualClass;
  source: { work: string; edition: string; ref: string; pages: string; publicDomain: boolean };
  purpose: T3;
  timing?: T3;
  materials?: T3;
  steps: T3[];
  /** Verbatim words from a public-domain edition (original language of the edition). */
  words?: { label: T3; text: string }[];
  gaps: T3[];
  /** Harmful or coercive: shown as a historical record only, without steps. */
  archival?: boolean;
}

const KEY = { work: "Clavicula Salomonis (The Key of Solomon the King)", edition: "S. L. MacGregor Mathers, London 1889", publicDomain: true };

export const RITUALS: Ritual[] = [
  {
    id: "key-ii-4-fasting", category: "preparation", cls: "C",
    source: { ...KEY, ref: "Book II, ch. IV", pages: "79–80" },
    title: L("მარხვა და თავშეკავება ოპერაციამდე", "Fasting and abstinence before the Operation", "Пост и воздержание перед Операцией"),
    purpose: L("ოსტატისა და მოწაფეების სხეულისა და სულის მომზადება ოპერაციისთვის.", "Preparing the body and soul of the Master and the Disciples for the Operation.", "Подготовка тела и души Мастера и учеников к Операции."),
    timing: L("ცხრა დღე ოპერაციის დაწყებამდე; ბოლო სამი დღე — მკაცრი მარხვა; ბოლო დღე — სრული შიმშილი.", "Nine days before the Operation; the last three days a strict fast; the last day no food at all.", "Девять дней до Операции; последние три дня — строгий пост; последний день — полный отказ от пищи."),
    steps: [
      L("ცხრა დღე: მოერიდე ყოველგვარ უწმინდურებასა და უღირს საქციელს — ზედმეტ ჭამა-სმას, ფუჭ ლაპარაკს, ცილისწამებას; იყავი ზომიერი სიარულში, საუბარში, ჭამაში.", "For nine days avoid all impurity and unworthy conduct — excess in food and drink, idle talk, slander; keep modesty in walking, speech and eating.", "Девять дней избегай всякой нечистоты и недостойного поведения — излишеств в еде и питье, пустых разговоров, клеветы; соблюдай скромность в походке, речи и еде."),
      L("ოპერაციის დაწყებამდე ოსტატი და მოწაფეები წარმოთქვამენ ორ ლოცვას (ქვემოთ) — დილით ერთხელ, საღამოს ორჯერ.", "Before the work begins, the Master and the Disciples say the two prayers below — once in the morning, twice in the evening.", "Перед началом работы Мастер и ученики читают две молитвы (ниже) — утром один раз, вечером дважды."),
      L("ბოლო სამი დღე: მარხვის საკვები დღეში მხოლოდ ერთხელ; უმჯობესია მხოლოდ პური და წყალი. ლოცვა გრძელდება.", "The last three days: fasting food once a day only; better still only bread and water. The prayer continues.", "Последние три дня: постная пища один раз в день; лучше только хлеб и вода. Молитва продолжается."),
      L("ბოლო დღეს: არაფერს ჭამ; განმარტოებულ ადგილას გულწრფელად აღიარებ ცოდვებს ღმერთთან. მოწაფეები იმავე აღსარებას დაბალი, მკაფიო ხმით იმეორებენ. ეს სამჯერ კეთდება.", "On the last day: eat nothing; in a secluded place confess your sins to God with a contrite heart. The Disciples say the same confession in a low, clear voice. This is done three times.", "В последний день: ничего не ешь; в уединённом месте исповедуй грехи Богу с сокрушённым сердцем. Ученики произносят ту же исповедь тихим, ясным голосом. Это делается трижды."),
      L("შემდეგ: წყლითა და ესოპით (ჰისოპით) განწმენდა — „მასხურე ესოპით, უფალო, და განვიწმიდები“; განბანვა განწმენდილი წყლით; ნაკურთხი სამოსის ჩაცმა; საკმევლით შებოლება.", "Then: purification with water and hyssop — “Purge me with hyssop, O Lord, and I shall be clean”; washing with the exorcised water; putting on the consecrated garment; censing with perfumes.", "Затем: очищение водой и иссопом — «Окропи меня иссопом, Господи, и буду чист»; омовение заклятой водой; облачение в освящённое одеяние; окуривание благовониями."),
      L("ბოლოს ყველა მიდის დადგენილ ადგილას, სადაც იხაზება წრე და იწყება ოპერაცია; აღსარება კიდევ ერთხელ მეორდება და მონაწილეები ერთმანეთს ჰკოცნიან სინანულის ნიშნად.", "Finally all go to the appointed place where the Circle is drawn and the Operation begins; the confession is repeated once more and the participants kiss one another as a sign of repentance.", "Наконец все идут в назначенное место, где чертится Круг и начинается Операция; исповедь повторяется ещё раз, и участники целуют друг друга в знак покаяния."),
    ],
    words: [
      { label: L("პირველი ლოცვა (დასაწყისი)", "First prayer (opening)", "Первая молитва (начало)"), text: "O Lord God Almighty, be propitious unto me a miserable sinner, for I am not worthy to raise mine eyes unto heaven, because of the iniquity of my sins and the multitude of my faults." },
      { label: L("ესოპის სიტყვები", "Words of the hyssop", "Слова иссопа"), text: "Purify me, O Lord, with hyssop, and I shall be pure; wash me and I shall be whiter than snow." },
    ],
    gaps: [
      L("აღსარების ტექსტი პირველ წიგნშია (I წიგნი), არა აქ.", "The text of the confession is in Book I, not here.", "Текст исповеди — в Книге I, не здесь."),
      L("წყლის და ესოპის მომზადება — II.11; საკმეველი — II.10; წრე — II.9.", "Preparing the water and hyssop — II.11; incense — II.10; the Circle — II.9.", "Подготовка воды и иссопа — II.11; благовония — II.10; Круг — II.9."),
    ],
  },
  {
    id: "key-ii-5-bath", category: "purification", cls: "C",
    source: { ...KEY, ref: "Book II, ch. V", pages: "81–82" },
    title: L("განწმენდის აბაზანა", "The Bath of purification", "Очистительная ванна"),
    purpose: L("ოსტატისა და მოწაფეების განწმენდა ნებისმიერი ოპერაციის წინ.", "Purifying the Master and the Disciples before any Operation.", "Очищение Мастера и учеников перед любой Операцией."),
    timing: L("ოპერაციისთვის დადგენილ დღესა და საათზე.", "On the day and hour appointed for the Operation.", "В день и час, назначенные для Операции."),
    materials: L("მდინარე ან გამდინარე წყალი, ან თბილი წყალი დიდ ჭურჭელში განმარტოებულ ოთახში; მარილი; ესოპი; სუფთა თეთრი სელის სამოსი.", "A river or running stream, or warm water in a large vessel in a private room; salt; hyssop; clean white linen garments.", "Река или проточная вода, либо тёплая вода в большом сосуде в уединённой комнате; соль; иссоп; чистые белые льняные одежды."),
    steps: [
      L("გაშიშვლებისას წაიკითხე ფსალმუნები: 14 (ან 53), 27, 54, 81, 105.", "While undressing, recite Psalms 14 (or 53), 27, 54, 81, 105.", "Раздеваясь, читай псалмы 14 (или 53), 27, 54, 81, 105."),
      L("წყალში შესვლისას წარმოთქვი წყლის ექსორციზმი (ქვემოთ).", "On entering the water, say the Exorcism of the Water (below).", "Входя в воду, произнеси экзорцизм воды (ниже)."),
      L("კარგად დაიბანე და ამასობაში ორ-სამჯერ გაიმეორე სახელების რიგი (ქვემოთ), სანამ სრულად არ განიწმინდები.", "Wash thoroughly, repeating the sequence of names (below) two or three times until you are completely clean.", "Тщательно вымойся, повторяя ряд имён (ниже) два-три раза, пока полностью не очистишься."),
      L("გამოდი, აპკურე თავს განწმენდილი წყალი და თქვი: „მასხურე ესოპით, უფალო…“.", "Come out, sprinkle yourself with exorcised water and say “Purge me, O Lord, with hyssop…”.", "Выйди, окропи себя заклятой водой и скажи: «Окропи меня иссопом, Господи…»."),
      L("ჩაცმისას წაიკითხე ფსალმუნები: 102, 51, 4, 30, 119 (მემ, მ. 97), 114, 126, 139; შემდეგ ლოცვა „El Strong and Wonderful…“.", "While dressing, recite Psalms 102, 51, 4, 30, 119 (Mem, v. 97), 114, 126, 139; then the prayer “El Strong and Wonderful…”.", "Одеваясь, читай псалмы 102, 51, 4, 30, 119 (Мем, ст. 97), 114, 126, 139; затем молитву «El Strong and Wonderful…»."),
      L("აკურთხე მარილი (ქვემოთ), წაიკითხე ფსალმუნი 103 და მარილის მარცვლები აბაზანაში ჩაყარე.", "Bless the salt (below), recite Psalm 103 and cast the grains into the bath.", "Благослови соль (ниже), прочти псалом 103 и брось крупинки в ванну."),
      L("კვლავ გაიხადე, წარმოთქვი მეორე სახელების რიგი, მეორედ შედი აბაზანაში და წაიკითხე ფსალმუნები 104 და 81.", "Undress again, say the second sequence of names, enter the bath a second time and recite Psalms 104 and 81.", "Снова разденься, произнеси второй ряд имён, войди в ванну второй раз и прочти псалмы 104 и 81."),
      L("გამოდი და ჩაიცვი სუფთა თეთრი სელის სამოსი, ზემოდან — ხელოვნების სამოსი (II.6). მოწაფეები იგივეს აკეთებენ.", "Come out and put on clean white linen, and over it the garments of the Art (II.6). The Disciples do likewise.", "Выйди и надень чистое белое льняное бельё, поверх — одеяния Искусства (II.6). Ученики делают то же."),
    ],
    words: [
      { label: L("წყლის ექსორციზმი", "Exorcism of the Water", "Экзорцизм воды"), text: "I exorcise Thee, O Creature of Water, by Him Who hath created thee and gathered thee together into one place so that the dry land appeared, that thou uncover all the deceits of the Enemy, and that thou cast out from thee all the impurities and uncleannesses of the Spirits of the World of Phantasm, so they may harm me not, through the virtue of God Almighty who liveth and reigneth unto the Ages of the Ages. Amen." },
      { label: L("სახელები დაბანისას", "Names while washing", "Имена при омовении"), text: "Mertalia, Musalia, Dophalia, Onemalia, Zitanseia, Goldaphaira, Dedulsaira, Ghevialaira, Gheminaira, Gegropheira, Cedahi, Gilthar, Godieb, Ezoiil, Musil, Grassil, Tamen, Pueri, Godu, Huznoth, Astachoth, Tzabaoth, Adonai, Agla, On, El, Tetragrammaton, Shema, Aresion, Anaphaxeton, Segilaton, Primeumaton." },
      { label: L("მარილის კურთხევა", "Benediction of the Salt", "Благословение соли"), text: "The Blessing of the Father Almighty be upon this Creature of Salt, and let all malignity and hindrance be cast forth hencefrom, and let all good enter herein, for without Thee man cannot live, wherefore I bless thee and invoke thee, that thou mayest aid me." },
      { label: L("მეორე სახელების რიგი", "Second sequence of names", "Второй ряд имён"), text: "Imanel, Arnamon, Imato, Memeon, Rectacon, Muoboii, Paltellon, Decaion, Yamenton, Yaron, Tatonon, Vaphoron, Gardon, Existon, Zagveron, Momerton, Zarmesiton, Tileion, Tixmion." },
    ],
    gaps: [
      L("ფსალმუნების ნუმერაცია მეთერსის გამოცემისაა; ვულგატასა და ბერძნულ (ქართულ) ბიბლიაში ნუმერაცია ერთით შეიძლება განსხვავდებოდეს.", "Psalm numbers follow Mathers' edition; in the Vulgate and the Greek (and Georgian) Bible the numbering may differ by one.", "Нумерация псалмов — по изданию Мазерса; в Вульгате и греческой (и грузинской) Библии она может отличаться на единицу."),
      L("განწმენდილი წყლის მომზადება აღწერილია II.11-ში.", "Preparing the exorcised water is described in II.11.", "Приготовление заклятой воды описано в II.11."),
    ],
  },
  {
    id: "key-ii-6-garments", category: "preparation", cls: "C",
    source: { ...KEY, ref: "Book II, ch. VI", pages: "83" },
    title: L("ხელოვნების სამოსი და ფეხსაცმელი", "The Garments and Shoes of the Art", "Одеяния и обувь Искусства"),
    purpose: L("ოსტატისა და მოწაფეების რიტუალური შემოსვა.", "The ritual vesting of the Master and the Disciples.", "Ритуальное облачение Мастера и учеников."),
    timing: L("ფეხსაცმელი მზადდება ცხრადღიანი მარხვის დროს (II.4).", "The shoes are made during the nine days of fasting (II.4).", "Обувь изготавливается в девять дней поста (II.4)."),
    materials: L("სელის (ან აბრეშუმის) სამოსი; წითელი აბრეშუმის ძაფი; თეთრი ტყავის ფეხსაცმელი; „ქალწული“ ქაღალდის გვირგვინი.", "Linen (or silk) garments; red silk thread; white leather shoes; a crown of virgin paper.", "Льняные (или шёлковые) одеяния; красная шёлковая нить; белая кожаная обувь; венец из девственной бумаги."),
    steps: [
      L("ზედა და ქვედა სამოსი სელისაა, შესაძლებლობის შემთხვევაში — აბრეშუმის. სელის ძაფი ახალგაზრდა ქალიშვილის დართული უნდა იყოს.", "Outer and under garments are linen, silk if one has the means; linen thread should have been spun by a young maiden.", "Верхние и нижние одежды — льняные, при возможности шёлковые; льняная нить должна быть спрядена юной девушкой."),
      L("მკერდზე წითელი აბრეშუმით ამოქარგე ნიშნები (სურ. 55); თეთრ ფეხსაცმელზე — ნიშნები (სურ. 56).", "Embroider the characters of Figure 55 on the breast in red silk; trace those of Figure 56 on the white shoes.", "Вышей на груди красным шёлком знаки рис. 55; на белой обуви — знаки рис. 56."),
      L("გვირგვინზე ხელოვნების მელნით: წინ — Yod He Vau He, უკან — Adonai, მარჯვნივ — El, მარცხნივ — Elohim (სურ. 57). მოწაფეების გვირგვინზე ნიშნები ალისფრადაა (სურ. 58).", "On the crown, in the ink of the Art: Yod He Vau He in front, Adonai behind, El on the right, Elohim on the left (Fig. 57). The Disciples' crowns bear the symbols in scarlet (Fig. 58).", "На венце чернилами Искусства: спереди — Yod He Vau He, сзади — Adonai, справа — El, слева — Elohim (рис. 57). На венцах учеников знаки — алые (рис. 58)."),
      L("ჩაცმისას წაიკითხე ფსალმუნები: 15, 131, 137, 117, 67, 68, 127; პირველი ფსალმუნის შემდეგ წარმოთქვი სიტყვები (ქვემოთ).", "While vesting, recite Psalms 15, 131, 137, 117, 67, 68, 127; after the first Psalm say the words below.", "Облачаясь, читай псалмы 15, 131, 137, 117, 67, 68, 127; после первого псалма произнеси слова ниже."),
      L("სამოსი შეაბოლე ხელოვნების საკმევლით და აპკურე წყალი და ესოპი.", "Cense the vestments with the perfumes of the Art and sprinkle them with the water and hyssop.", "Окури одеяния благовониями Искусства и окропи водой и иссопом."),
    ],
    words: [
      { label: L("შემოსვის სიტყვები", "Words of vesting", "Слова облачения"), text: "Amor, Amator, Amides, Ideodaniach, Pamor, Plaior, Anitor; through the merits of these holy Angels will I robe and indue myself with the Vestments of Power, through which may I conduct unto the desired end those things which I ardently wish, through Thee, O Most Holy Adonai, Whose Kingdom and Empire endureth for ever. Amen." },
    ],
    gaps: [
      L("სურათები 55–58 (ნიშნები) ჯერ არ არის გადმოტანილი — მათ ზუსტ ასლს ვამზადებთ და არ ვხატავთ „დაახლოებით“.", "Figures 55–58 (the characters) are not yet reproduced — we are preparing exact copies and will not draw them “approximately”.", "Рисунки 55–58 (знаки) пока не воспроизведены — мы готовим точные копии и не рисуем их «приблизительно»."),
      L("მელანი და კალამი — II.14; „ქალწული“ ქაღალდი — II.17.", "Ink and pen — II.14; virgin paper — II.17.", "Чернила и перо — II.14; девственная бумага — II.17."),
    ],
  },
];
