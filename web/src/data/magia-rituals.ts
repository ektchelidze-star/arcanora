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
export type RitualCategory = "purification" | "preparation" | "consecration" | "divination" | "protection" | "invocation" | "favour" | "love";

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

const PGM = { work: "The Greek Magical Papyri in Translation", edition: "ed. H. D. Betz, Chicago 1986 (translation under copyright — paraphrase only)", publicDomain: false };
const SHR = { work: "Sepher ha-Razim: The Book of the Mysteries", edition: "tr. M. A. Morgan, Scholars Press 1983 (translation under copyright — paraphrase only)", publicDomain: false };
const SWORD = { work: "Ḥarba de-Moshe (The Sword of Moses)", edition: "tr. M. Gaster, London 1896 (digital edition with editorial notes)", publicDomain: true };
const ARB = { work: "Arbatel of Magick (Arbatel De Magia Veterum, Basel 1575)", edition: "tr. Robert Turner, London 1655 (in Agrippa's Fourth Book; Askin facsimile)", publicDomain: true };
const ALB = { work: "The Secrets of Albertus Magnus (pseudo-Albertus, De virtutibus herbarum, lapidum et animalium)", edition: "English edition, printed by R. Cotes, London, 17th c. (black-letter scan; OCR uncertain)", publicDomain: true };
const ABRA = { work: "The Book of the Sacred Magic of Abra-Melin the Mage (15th c., attributed to Abraham of Worms)", edition: "tr. S. L. MacGregor Mathers, London 1898", publicDomain: true };
const PSALMS = { work: "Sepher Schimmusch Tehillim, or Use of the Psalms (in The Sixth and Seventh Books of Moses)", edition: "tr. Godfrey Selig 1788; English edition, New York 1880", publicDomain: true };
const HON = { work: "Grimoire du Pape Honorius, avec un recueil des plus rares secrets (with material shared with the Grand Grimoire)", edition: "French chapbook dated “Rome 1760” (the date is fictitious; printed c. 1800), scan b33028308", publicDomain: true };
const AGR3 = { work: "Henry Cornelius Agrippa, Three Books of Occult Philosophy, Book III (De occulta philosophia, Cologne 1533)", edition: "tr. J. F. [John French], London 1651 (Peterson transcription with editorial brackets)", publicDomain: true };
const SWORN = { work: "Liber Iuratus Honorii (The Sworn Book of Honorius, 13th–14th c.)", edition: "ed. & tr. J. H. Peterson, Ibis Press 2016 (Latin text quoted; the English translation is under copyright — paraphrase only)", publicDomain: false };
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
  {
    id: "key-ii-9-circle", category: "protection", cls: "C",
    source: { ...KEY, ref: "Book II, ch. IX", pages: "89–90" },
    title: L("წრის აგება", "The Formation of the Circle", "Построение Круга"),
    purpose: L("დაცული სივრცე, საიდანაც მაგი სულებს მოუხმობს; წყაროს სიტყვით, წრეში მყოფი „როგორც გამაგრებულ ციხესიმაგრეშია“.", "A protected space from which the Magus invokes the spirits; in the source's words, whoever is inside is “as within a fortified Castle”.", "Защищённое пространство, из которого маг призывает духов; по словам источника, находящийся внутри — «как в укреплённом замке»."),
    materials: L("ნამგალი ან ხმალი; 9 ფუტის თოკი; შავტარიანი დანა ან ხმალი; სასაკმევლეები ნახშირითა და საკმევლით; ხელოვნების საყვირი; თითო ხმალი ყოველ მოწაფეს.", "The Sickle or Scimitar; a cord nine feet long; the Black-hilted Knife or the Sword; censers with charcoal and incense; the Trumpet of Art; a sword for each Disciple.", "Серп или ятаган; верёвка в девять футов; нож с чёрной рукоятью или меч; курильницы с углём и благовониями; труба Искусства; меч каждому ученику."),
    steps: [
      L("ნამგალი ჩაასვი ადგილის ცენტრში, მიაბი 9 ფუტის თოკი და მისი მეორე ბოლოთი შემოხაზე წრე (ხმლით ან შავტარიანი დანით).", "Fix the Sickle in the centre, tie the nine-foot cord to it and with the other end trace the circumference (with the Sword or the Black-hilted Knife).", "Воткни серп в центр, привяжи девятифутовую верёвку и другим концом очерти окружность (мечом или ножом с чёрной рукоятью)."),
      L("წრის შიგნით მონიშნე ოთხი მხარე — აღმოსავლეთი, დასავლეთი, სამხრეთი, ჩრდილოეთი — და ჩახატე სიმბოლოები.", "Inside the Circle mark four regions — East, West, South, North — and place symbols in them.", "Внутри Круга отметь четыре стороны — восток, запад, юг, север — и помести в них символы."),
      L("გარეთ შემოხაზე მეორე წრე, ჩრდილოეთით ღია გასასვლელით; ერთი ფუტის მოშორებით — მესამე, იმავე გასასვლელით; კიდევ ერთი ფუტის შემდეგ — მეოთხე.", "Outside, draw a second circle with an opening to the North; a foot further a third with the same opening; a foot further a fourth.", "Снаружи очерти второй круг с проходом на север; через фут — третий с тем же проходом; ещё через фут — четвёртый."),
      L("გარე წრეებს შორის ჩახატე პენტაგრამები შემოქმედის სიმბოლოებითა და სახელებით.", "Between the outer circles draw pentagrams with the symbols and Names of the Creator.", "Между внешними кругами начерти пентаграммы с символами и Именами Творца."),
      L("გარეთ შემოხაზე კვადრატი, მის გარეთ — მეორე, ისე, რომ პირველის კუთხეები მეორის გვერდების შუაწერტილებს ეხებოდეს, მეორის კუთხეები კი ოთხ მხარეს უყურებდეს. ყოველ კუთხესთან — პატარა წრე სასაკმევლისთვის.", "Around them draw a square, then a second so that the first's corners touch the midpoints of the second's sides and the second's corners point to the four quarters. At each corner a small circle for a censer.", "Вокруг — квадрат, затем второй так, чтобы углы первого касались середин сторон второго, а углы второго смотрели на четыре стороны света. У каждого угла — малый круг для курильницы."),
      L("მაგი შეკრებს მოწაფეებს, გაამხნევებს, შეიყვანს წრეში და ოთხ მხარეს დააყენებს; თითოეულს შიშველი ხმალი უჭირავს.", "The Magus gathers and encourages the Disciples, leads them into the Circle and stations them at the four quarters; each holds a naked sword.", "Маг собирает и ободряет учеников, вводит их в Круг и ставит по четырём сторонам; каждый держит обнажённый меч."),
      L("მაგი გამოდის, ანთებს სასაკმევლეებს განწმენდილი საკმევლით (II.10), შედის, ხურავს გასასვლელებს და ოთხივე მხარეს აკმევს.", "The Magus goes out, kindles the censers with exorcised incense (II.10), comes back in, closes the openings and censes the four quarters.", "Маг выходит, разжигает курильницы заклятыми благовониями (II.10), возвращается, закрывает проходы и окуривает четыре стороны."),
      L("ხელსაწყოს მიწაში ფეხებთან ჩაასობს, ჩაჰბერავს საყვირს და იწყებს მოხმობას I წიგნის მიხედვით; დასრულებისას სულებს წასვლის ნებას აძლევს.", "He sets the implement upright at his feet, sounds the trumpet and begins the invocation per Book I; at the end he licenses the spirits to depart.", "Он ставит орудие стоймя у ног, трубит в трубу и начинает призывание по Книге I; в конце отпускает духов."),
    ],
    gaps: [
      L("მეთერსის შენიშვნით, ეს თავი მხოლოდ ერთ ხელნაწერშია (Add. MS 10,862).", "Mathers notes this chapter is found only in Add. MS 10,862.", "По примечанию Мазерса, эта глава есть только в рукописи Add. MS 10,862."),
      L("რომელი სიმბოლოები და სახელები იწერება მხარეებსა და პენტაგრამებში — აქ არ არის დაზუსტებული; წრის ფორმა მოცემულია სურ. 81-ზე (ჯერ არ არის გადმოტანილი).", "Which symbols and Names go in the quarters and pentagrams is not specified here; the form is shown in Fig. 81 (not yet reproduced).", "Какие символы и Имена пишутся по сторонам и в пентаграммах, здесь не уточнено; форма дана на рис. 81 (пока не воспроизведён)."),
      L("მოხმობის ტექსტები — I წიგნში; საყვირის მომზადება — ცალკე თავში.", "The invocations are in Book I; the trumpet is prepared in a separate chapter.", "Тексты призываний — в Книге I; приготовление трубы — в отдельной главе."),
    ],
  },
  {
    id: "key-ii-10-incense", category: "consecration", cls: "C",
    source: { ...KEY, ref: "Book II, ch. X", pages: "91–92" },
    title: L("საკმევლის და ცეცხლის კურთხევა", "Consecrating incense and fire", "Освящение благовоний и огня"),
    purpose: L("სურნელოვანი საკმეველი — კეთილი სულებისთვის; წყაროს მიხედვით, უსიამოვნო სუნისა — ბოროტებისთვის.", "Sweet-smelling incense is for the good spirits; according to the source, ill-smelling for the evil.", "Благоуханные курения — для добрых духов; по источнику, зловонные — для злых."),
    materials: L("საკმეველი (ლადანი), ალოე, მუსკატის კაკალი, ბენზოინის ფისი, მუშკი და სხვა სურნელები; ახალი ნახშირი; შიგნით და გარეთ ახლად მოჭიქული თიხის ჭურჭელი; კაჟი და ფოლადი; აბრეშუმის ნაჭერი ან ყუთი.", "Frankincense, aloes, nutmeg, gum benjamin, musk and other fragrant spices; fresh charcoal; earthen vessels newly glazed inside and out; flint and steel; a piece of silk or a box.", "Ладан, алоэ, мускатный орех, бензойная смола, мускус и другие пряности; свежий уголь; глиняные сосуды, заново глазурованные внутри и снаружи; кремень и огниво; кусок шёлка или ларец."),
    steps: [
      L("სურნელებზე წარმოთქვი საკმევლის სამი ექსორციზმი (ქვემოთ).", "Say the three-part Exorcism of the Incense over the spices (below).", "Произнеси над пряностями трёхчастный экзорцизм благовоний (ниже)."),
      L("აპკურე ხელოვნების წყალი (II.11) და შეინახე აბრეშუმში ან სპეციალურ ყუთში.", "Sprinkle them with the Water of the Art (II.11) and keep them in silk or a box set apart.", "Окропи водой Искусства (II.11) и храни в шёлке или особом ларце."),
      L("გამოყენებისას აანთე ახალი ნახშირი ახალ თიხის ჭურჭელში, ცეცხლი — კაჟითა და ფოლადით.", "When using them, light fresh charcoal in a new glazed earthen vessel, striking the fire with flint and steel.", "При использовании разожги свежий уголь в новом глазурованном сосуде, высекая огонь кремнём и огнивом."),
      L("სურნელების დაყრამდე ცეცხლზე წარმოთქვი ცეცხლის ექსორციზმი (ქვემოთ), შემდეგ დაყარე სურნელები.", "Before adding the spices say the Exorcism of the Fire (below), then put the spices on.", "Перед тем как бросить пряности, произнеси экзорцизм огня (ниже), затем положи их."),
    ],
    words: [
      { label: L("საკმევლის ექსორციზმი (პირველი ნაწილი)", "Exorcism of the Incense (first part)", "Экзорцизм благовоний (первая часть)"), text: "O God of Abraham, God of Isaac, God of Jacob, deign to bless these odoriferous spices so that they may receive strength, virtue, and power to attract the Good Spirits, and to banish and cause to retire all hostile Phantoms. Through Thee, O Most Holy Adonai, Who livest and reignest unto the Ages of the Ages. Amen." },
      { label: L("საკმევლის ექსორციზმი (მესამე ნაწილი)", "Exorcism of the Incense (third part)", "Экзорцизм благовоний (третья часть)"), text: "O Lord, deign to bless and to sanctify this Creature of Perfume so that it may be a remedy unto mankind for the health of body and of soul, through the Invocation of Thy Holy Name. May all Creatures who receive the odour of this incense and of these spices receive health of body and of soul, through Him Who hath formed the Ages. Amen." },
      { label: L("ცეცხლის ექსორციზმი", "Exorcism of the Fire", "Экзорцизм огня"), text: "I exorcise thee, O Creature of Fire, by Him through Whom all things have been made, so that every kind of Phantasm may retire from thee, and be unable to harm or deceive in any way, through the Invocation of the Most High Creator of all. Amen." },
    ],
    gaps: [
      L("სურნელების ზუსტი რაოდენობა და პროპორცია წყაროში არ არის.", "The source gives no quantities or proportions for the spices.", "Количества и пропорции пряностей в источнике не даны."),
      L("უსიამოვნო სუნის საკმევლისთვის მხოლოდ ფორმულაა მოცემული, შემადგენლობა — არა.", "For the ill-smelling fumigations only the formula is given, not the ingredients.", "Для зловонных курений дана лишь формула, без состава."),
    ],
  },
  {
    id: "key-ii-11-water", category: "consecration", cls: "C",
    source: { ...KEY, ref: "Book II, ch. XI", pages: "93" },
    title: L("ხელოვნების წყალი და საპკურებელი", "The Water and the Sprinkler of the Art", "Вода и кропило Искусства"),
    purpose: L("განწმენდილი წყალი, რომლითაც ხელოვნების ყველა საგანი მზადდება და რომელიც „აჩრდილებს“ განდევნის.", "Exorcised water with which all the preparations of the Art are made, and which “chases away all Phantoms”.", "Заклятая вода, которой совершаются все приготовления Искусства и которая «прогоняет всех призраков»."),
    timing: L("მერკურის დღე და საათი; ბალახები — მზარდ მთვარეზე.", "The day and hour of Mercury; the herbs gathered with the Moon increasing.", "День и час Меркурия; травы — при растущей Луне."),
    materials: L("სპილენძის, შიგნით-გარეთ მოჭიქული ტყვიის ან თიხის ჭურჭელი; ანკარა წყაროს წყალი; მარილი; საკმეველი; ბალახები: ვერბენა, კამა (ცერეცო), ლავანდა, სალბი, კატაბალახა (ვალერიანა), პიტნა, რეჰანი, როზმარინი, ესოპი; ქალიშვილის დართული ძაფი.", "A vessel of brass, of lead varnished inside and out, or of earth; clearest spring water; salt; incense; herbs: vervain, fennel, lavender, sage, valerian, mint, garden basil, rosemary, hyssop; a thread spun by a young maiden.", "Сосуд из меди, свинца, покрытого лаком внутри и снаружи, или глины; чистейшая родниковая вода; соль; благовония; травы: вербена, фенхель, лаванда, шалфей, валериана, мята, базилик, розмарин, иссоп; нить, спрядённая юной девушкой."),
    steps: [
      L("მერკურის დღესა და საათზე მოამზადე სასაკმეველი ხელოვნების სურნელებით.", "In the day and hour of Mercury prepare a censer with the spices of the Art.", "В день и час Меркурия приготовь курильницу с пряностями Искусства."),
      L("ჭურჭელი აავსე ანკარა წყაროს წყლით; მარილზე წარმოთქვი სიტყვები (ქვემოთ).", "Fill the vessel with the clearest spring water; say the words over the salt (below).", "Наполни сосуд чистейшей родниковой водой; произнеси над солью слова (ниже)."),
      L("მარილი წყალში ჩაყარე და წაიკითხე ფსალმუნები (მეთერსის ნუმერაციით): 102, 54, 6, 67.", "Cast the salt into the water and recite the Psalms (Mathers' numbering): 102, 54, 6, 67.", "Брось соль в воду и прочти псалмы (по нумерации Мазерса): 102, 54, 6, 67."),
      L("ცხრა ბალახისგან გააკეთე საპკურებელი; შეკარი ქალიშვილის დართული ძაფით; ტარზე ერთ მხარეს ამოკვეთე სურ. 82-ის ნიშნები, მეორეზე — სურ. 83-ისა.", "Make a sprinkler of the nine herbs, bind it with the maiden-spun thread, and engrave the characters of Fig. 82 on one side of the handle and of Fig. 83 on the other.", "Сделай кропило из девяти трав, обвяжи нитью, спрядённой девушкой; на одной стороне рукояти вырежи знаки рис. 82, на другой — рис. 83."),
      L("ამ წყლით კეთდება ხელოვნების ყველა მომზადება.", "All the preparations of the Art are made with this Water.", "Этой водой совершаются все приготовления Искусства."),
    ],
    words: [
      { label: L("მარილის კურთხევა", "Blessing of the salt", "Благословение соли"), text: "Tzabaoth, Messiach, Emanuel, Elohim Gibor, Yod He Vau He; O God, Who art the Truth and the Life, deign to bless and sanctify this Creature of Salt, to serve unto us for help, protection, and assistance in this Art, experiment, and operation, and may it be a succour unto us." },
    ],
    gaps: [
      L("ფსალმუნების სიაში სკანის OCR ერთ ადგილას გაურკვეველია („cii. liv.“) — ფაქსიმილესთან შესამოწმებელია.", "The scan's OCR is unclear at one point of the Psalm list (“cii. liv.”) — to be checked against the facsimile.", "OCR скана в одном месте списка псалмов неясен («cii. liv.») — нужно сверить с факсимиле."),
      L("სურ. 82–83 ჯერ არ არის გადმოტანილი.", "Figures 82–83 are not yet reproduced.", "Рисунки 82–83 пока не воспроизведены."),
    ],
  },
  {
    id: "key-ii-12-candles", category: "consecration", cls: "C",
    source: { ...KEY, ref: "Book II, ch. XII", pages: "94" },
    title: L("სანთლები და სინათლე", "The Light and the Fire (candles)", "Свет и огонь (свечи)"),
    purpose: L("წრის სინათლე — შელოცვების წასაკითხად, საკმევლისთვის და ოპერაციისთვის.", "Light for the Circle — to read the conjurations by, for the incense and for the Operation.", "Свет для Круга — для чтения заклинаний, для курений и для Операции."),
    timing: L("მერკურის დღე და საათი, მზარდი მთვარე.", "The day and hour of Mercury, the Moon increasing.", "День и час Меркурия, растущая Луна."),
    materials: L("„ქალწული“ ცვილი; ქალიშვილის გაკეთებული პატრუქი; ხანჯალი ან საჭრეთელი; კრისტალის მინებიანი ოთხკუთხა ფარანი.", "Virgin wax; wicks made by a young girl; the Dagger or Burin of Art; a square lantern with crystal panes.", "Девственный воск; фитили, сделанные девушкой; кинжал или резец Искусства; квадратный фонарь с хрустальными стёклами."),
    steps: [
      L("ჩამოასხი სანთლები, თითო ნახევარი გირვანქა წონისა.", "Make the candles, half a pound each.", "Отлей свечи, по полфунта каждая."),
      L("ხანჯლით ან საჭრეთელით ამოკვეთე სურ. 84-ის ნიშნები.", "Engrave the characters of Fig. 84 with the Dagger or Burin.", "Вырежи кинжалом или резцом знаки рис. 84."),
      L("წაიკითხე ფსალმუნები და ლოცვა, შემდეგ — ცვილის ექსორციზმი (ქვემოთ).", "Recite the Psalms and the prayer, then the Exorcism of the wax (below).", "Прочти псалмы и молитву, затем экзорцизм воска (ниже)."),
      L("აპკურე ხელოვნების წყალი და შეაბოლე ჩვეული სურნელებით.", "Sprinkle with the Water of the Art and cense with the usual perfumes.", "Окропи водой Искусства и окури обычными благовониями."),
      L("ანთებისას წარმოთქვი ცეცხლის ექსორციზმი; ანთებული სანთელი ჩადგი ფარანში.", "When lighting them say the Exorcism of the Fire; set the lit candle in the lantern.", "Зажигая, произнеси экзорцизм огня; поставь зажжённую свечу в фонарь."),
    ],
    words: [
      { label: L("ცვილის ექსორციზმი", "Exorcism of the wax", "Экзорцизм воска"), text: "I exorcise thee, O Creature of wax, by Him Who alone hath created all things by His Word, and by the virtue of Him Who is pure truth, that thou cast out from thee every Phantasm, Perversion, and Deceit of the Enemy, and may the Virtue and Power of God enter into thee, so that thou mayest give us light, and chase far from us all fear or terror." },
    ],
    gaps: [
      L("ფსალმუნების სიაში OCR კითხულობს „cli.“ (151-ე ფსალმუნი მხოლოდ ბერძნულ ბიბლიაშია) — ფაქსიმილესთან შესამოწმებელია, ამიტომ ნომრებს აქ არ ვასახელებთ.", "In the Psalm list the OCR reads “cli.” (Psalm 151 exists only in the Greek Bible) — to be checked against the facsimile, so we do not list the numbers here.", "В списке псалмов OCR читает «cli.» (151-й псалом есть только в греческой Библии) — нужно сверить с факсимиле, поэтому номера здесь не приводим."),
      L("სურ. 84 ჯერ არ არის გადმოტანილი.", "Figure 84 is not yet reproduced.", "Рисунок 84 пока не воспроизведён."),
    ],
  },
  {
    id: "key-i-13-carpet", category: "divination", cls: "C",
    source: { ...KEY, ref: "Book I, ch. XIII (from Lansdowne MS 1203)", pages: "49–50" },
    title: L("მაგიური ხალიჩა — კითხვა ინტელექტებისთვის", "The Magic Carpet for questioning the Intelligences", "Магический ковёр для вопрошания Разумов"),
    purpose: L("პასუხის მიღება ნებისმიერ საკითხზე, რისი გაგებაც გსურს (ტექსტის მიხედვით — დამალული ნივთის აღმოჩენაც).", "To obtain an answer on any matter you wish to learn (in the text, also to discover a hidden thing).", "Получить ответ на любой вопрос, который хочешь узнать (по тексту — также найти скрытую вещь)."),
    timing: L("ხალიჩის კურთხევა: სავსე მთვარე თხის რქაში, მზის საათში. კითხვა: სავსე ან ახალი მთვარის ღამე, შუაღამიდან განთიადამდე.", "Blessing the carpet: full Moon in Capricorn, in the hour of the Sun. The questioning: a night of full or new Moon, from midnight to daybreak.", "Освящение ковра: полнолуние в Козероге, в час Солнца. Вопрошание: ночь полнолуния или новолуния, от полуночи до рассвета."),
    materials: L("ახალი თეთრი შალის ხალიჩა; ჯოხი (Wand); საკმეველი და სასაკმევლე ახალი ცეცხლით; ცისფრად შეღებილი „ქალწული“ ეტრატის ზოლი; მტრედის ბუმბულის კალამი.", "A carpet of white new wool; the Wand; a censer with new fire and incense; a strip of virgin parchment coloured azure blue; a pen made from a dove's feather.", "Ковёр из новой белой шерсти; жезл; кадильница с новым огнём и благовонием; полоска «девственного» пергамента лазурного цвета; перо из пера голубя."),
    steps: [
      L("ხალიჩის კურთხევა: წადი სოფლად, ადამიანის სახლებისგან შორს, სუფთა ადგილას. გაშალე ხალიჩა ისე, რომ ერთი კუთხე აღმოსავლეთისკენ იყოს, მეორე დასავლეთისკენ; გარშემო შემოხაზე წრე.", "Blessing the carpet: go into the country, away from any habitation, to a clean place. Spread the carpet with one point to the east and another to the west, and draw a Circle around it.", "Освящение ковра: уйди за город, вдали от жилья, в чистое место. Расстели ковёр так, чтобы один угол смотрел на восток, другой — на запад; очерти вокруг Круг."),
      L("დადექი აღმოსავლეთის კუთხეზე, ჯოხი ჰაერში აწიე და მოუხმე: მიქაელს (აღმოსავლეთი), რაფაელს (ჩრდილოეთი), გაბრიელს (დასავლეთი), მურიელს (სამხრეთი).", "Stand on the eastern point, hold the Wand in the air and call upon Michael (east), Raphael (north), Gabriel (west) and Muriel (south).", "Встань на восточный угол, подними жезл и призови Михаила (восток), Рафаила (север), Гавриила (запад) и Мюриэля (юг)."),
      L("დაბრუნდი აღმოსავლეთზე, მოიხმე სახელი AGLA და მარცხენა ხელით აიღე ეს კუთხე; იგივე გაიმეორე ყველა კუთხეზე, ისე რომ ხალიჩა მიწას არ ეხებოდეს.", "Return to the east, invoke the Name AGLA and take that point of the carpet in your left hand; do the same at each point, so that the carpet no longer touches the ground.", "Вернись на восток, призови имя AGLA и возьми этот угол левой рукой; сделай то же у каждого угла, чтобы ковёр не касался земли."),
      L("აღმოსავლეთისკენ მობრუნებულმა წარმოთქვი ლოცვა (ქვემოთ), შემდეგ დაკეცე ხალიჩა სიტყვებით Recabustira… და შეინახე.", "Turning again to the east, say the Prayer (below); then fold the carpet with the words Recabustira… and keep it carefully.", "Повернувшись к востоку, прочти молитву (ниже); затем сложи ковёр со словами Recabustira… и бережно храни."),
      L("კითხვის წინა საღამოს: ცისფერ ეტრატზე მტრედის კალმით დაწერე ნიშანი და სახელი (ფიგ. 9).", "On the evening before the questioning: write the Character and Name (Figure 9) on the azure parchment with the dove-feather pen.", "Накануне вечером: напиши на лазурном пергаменте пером голубя знак и имя (рис. 9)."),
      L("კითხვის ღამეს: თავი და სხეული ხალიჩით დაიფარე; სასაკმევლე ცეცხლით ხალიჩის ქვეშ დადგი და საკმეველი დაყარე; პირქვე დაემხე, ჯოხი ვერტიკალურად დაიჭირე და ნიკაპი მას დააყრდენი; მარჯვენა ხელით ეტრატი შუბლზე მიიდე და წარმოთქვი სიტყვები (ქვემოთ).", "On the night: cover your head and body with the carpet; set the censer with fire beneath it and cast on incense; lie face down, hold the Wand upright and rest your chin on it; with your right hand hold the parchment to your forehead and say the words (below).", "В ночь вопрошания: покрой ковром голову и тело; поставь кадильницу с огнём под ковёр и брось благовоние; ляг ниц, держи жезл вертикально и упрись в него подбородком; правой рукой прижми пергамент ко лбу и произнеси слова (ниже)."),
      L("ტექსტის მიხედვით, ამის შემდეგ მკაფიოდ გაიგონებ პასუხს, რომელსაც ეძებ.", "According to the text, you will then distinctly hear the answer you sought.", "По тексту, после этого ты отчётливо услышишь искомый ответ."),
    ],
    words: [
      { label: L("ხალიჩის კურთხევის ლოცვა", "Prayer of blessing the carpet", "Молитва освящения ковра"), text: "Agla, Agla, Agla, Agla; O God Almighty Who art the Life of the Universe and Who rulest over the four divisions of its vast form by the strength and virtue of the Four Letters of Thy Holy Name Tetragrammaton, Yod, He, Vau, He, bless in Thy Name this covering which I hold as Thou hast blessed the Mantle of Elijah in the hands of Elisha, so that being covered by Thy Wings, nothing may be able to injure me." },
      { label: L("დაკეცვის სიტყვები", "Words of folding", "Слова складывания"), text: "Recabustira, Cabustira, Bustira, Tira, Ra, A." },
      { label: L("კითხვის სიტყვები", "Words of the questioning", "Слова вопрошания"), text: "Vegale, Hamicata, Umsa, Terata, Yeh, Dah, Ma, Baxasoxa, Un, Horah, Himesere; O God the Vast One send unto me the Inspiration of Thy Light, make me to discover the secret thing which I ask of Thee, whatsoever such or such a thing may be, make me to search it out by the aid of Thy holy Ministers Raziel, Tzaphniel, Matmoniel; Lo, Thou hast desired truth in the young, and in the hidden thing shalt Thou make me know wisdom. Recabustira, Cabustira, Bustira, Tira, Ra, A, Karkahita, Kahita, Hita, Ta." },
    ],
    gaps: [
      L("ფიგ. 9-ის ნიშანი გამოსახულებაა; საიტზე ჯერ არ არის გადმოტანილი.", "The Character of Figure 9 is a drawing; it is not yet reproduced on the site.", "Знак рис. 9 — рисунок; на сайте пока не воспроизведён."),
      L("მატერსის შენიშვნა: მის წყაროებში მიქაელი ჩვეულებრივ სამხრეთშია, რაფაელი აღმოსავლეთში, ურიელი ჩრდილოეთში; ის ფიქრობს, რომ წრეში მზის მიმართულებით უნდა შემობრუნდე.", "Mathers' note: in his sources Michael is usually South, Raphael East, Auriel North; he also thinks one should turn sunwise.", "Примечание Мазерса: обычно Михаил — юг, Рафаил — восток, Уриил — север; он считает, что поворачиваться нужно по солнцу."),
      L("„კითხვის სიტყვებს“ მატერსი დამახინჯებულ ებრაულად მიიჩნევს.", "Mathers considers the words of the questioning to be corrupted Hebrew.", "Мазерс считает слова вопрошания искажённым ивритом."),
    ],
  },
  {
    id: "key-i-15-favour", category: "favour", cls: "C",
    source: { ...KEY, ref: "Book I, ch. XV (from Add. MS 10862)", pages: "53–54" },
    title: L("კეთილგანწყობისა და სიყვარულის ცდა", "The Experiment of seeking Favour and Love", "Опыт обретения благосклонности и любви"),
    purpose: L("ზოგადი კეთილგანწყობისა და მადლის მოპოვება (სხვისი ნების დამორჩილება ტექსტში არ არის).", "To obtain grace and favour in general (the text does not bind anyone's will).", "Обрести благосклонность и милость вообще (текст не подчиняет чужую волю)."),
    timing: L("თუ ცდა დღესა და საათზეა დამოკიდებული — იმ დღესა და საათზე, რომელსაც საათების თავი ადგენს (I.2).", "If the Experiment depends on the day and hour, at the day and hour given in the chapter on the hours (I.2).", "Если опыт зависит от дня и часа — в день и час из главы о часах (I.2)."),
    materials: L("რაც ცდას სჭირდება (წერა, საკმეველი, წყალი და ესოპი, ნიშნები); სუფთა აბრეშუმი.", "Whatever the Experiment needs (writing, perfume, water and hyssop, characters); clean silk.", "Всё, что нужно опыту (письмо, благовония, вода с иссопом, знаки); чистый шёлк."),
    steps: [
      L("მოამზადე ცდა წიგნის შესაბამისი თავების მიხედვით: წერა — კალმისა და მელნის თავით, შებოლება — საკმევლის თავით, აპკურება — წყლისა და ესოპის თავით, ნიშნები — ნიშნების თავით.", "Prepare the Experiment by the relevant chapters: writing by the chapter on pen and ink, censing by the chapter on suffumigations, sprinkling by the chapter on water and hyssop, characters by the chapter on characters.", "Подготовь опыт по соответствующим главам: письмо — по главе о пере и чернилах, окуривание — по главе о благовониях, окропление — по главе о воде и иссопе, знаки — по главе о знаках."),
      L("დადე სუფთა ადგილას და წარმოთქვი მასზე ორაცია (ქვემოთ).", "Place it in a clean place and say the Oration over it (below).", "Положи в чистое место и прочти над ним орацию (ниже)."),
      L("გაახვიე სუფთა აბრეშუმში და დამარხე დღე-ღამით ოთხი გზის შესაყარზე.", "Wrap it in clean silk and bury it for a day and a night where four roads meet.", "Заверни в чистый шёлк и закопай на сутки на перекрёстке четырёх дорог."),
      L("როცა ვინმესგან კეთილგანწყობა გჭირდება: წესისამებრ კვლავ აკურთხე, მარჯვენა ხელში დაიჭირე და ითხოვე.", "When you need grace or favour from anyone: consecrate it again by the rule, hold it in your right hand and ask.", "Когда нужна чья-то милость: снова освяти по правилу, возьми в правую руку и проси."),
      L("მეორე ვარიანტი (იმავე თავიდან): დაწერე წესისამებრ სიტყვები SATOR… (ქვემოთ).", "A second form (same chapter): write the words SATOR… (below) as prescribed.", "Второй вариант (та же глава): напиши по правилу слова SATOR… (ниже)."),
      L("ტექსტის გაფრთხილება: თუ ცდას ფრთხილად და სწორად არ შეასრულებ, შედეგი არ იქნება.", "The text warns: if the Experiment is not done carefully and rightly, it will not succeed.", "Текст предупреждает: если опыт сделан небрежно и неправильно, успеха не будет."),
    ],
    words: [
      { label: L("ორაცია", "The Oration", "Орация"), text: "O Adonai, most Holy, Most Righteous, and most Mighty God, Who hast made all things through Thy Mercy and Righteousness wherewith Thou art filled, grant unto us that we may be found worthy that this Experiment may be found consecrated and perfect, so that the Light may issue from Thy Most Holy Seat, O Adonai, which may obtain for us favour and love. Amen." },
      { label: L("მადლისა და სიყვარულის სიტყვები", "Words for grace and love", "Слова для милости и любви"), text: "Sator, Arepo, Tenet, Opera, Rotas, Iah, Iah, Iah, Enam, Iah, Iah, Iah, Kether, Chokmah, Binah, Gedulah, Geburah, Tiphereth, Netzach, Hod, Yesod, Malkuth, Abraham, Isaac, Jacob, Shadrach, Meshach, Abednego, be ye all present in my aid and for whatsoever I shall desire to obtain." },
    ],
    gaps: [
      L("თავი არ ამბობს, რა არის თავად „ცდის“ საგანი — ის მხოლოდ ზოგად ჩარჩოს იძლევა.", "The chapter does not say what the object of the “Experiment” itself is; it only gives the general frame.", "Глава не говорит, что именно является предметом «опыта», — даёт лишь общую рамку."),
      L("მატერსი აღნიშნავს, რომ SATOR-ის ფორმულა Sloane MS 1307-შიც გვხვდება (გვ. 76).", "Mathers notes the SATOR incantation also occurs in Sloane MS 1307, p. 76.", "Мазерс отмечает, что формула SATOR есть и в Sloane MS 1307, с. 76."),
    ],
  },
  {
    id: "key-ii-2-master", category: "preparation", cls: "C",
    source: { ...KEY, ref: "Book II, ch. II", pages: "75–77" },
    title: L("როგორ უნდა მართოს ოსტატმა საკუთარი თავი", "How the Master of the Art should govern himself", "Как Мастер Искусства должен управлять собой"),
    purpose: L("ოსტატის გონებრივი და სხეულებრივი მომზადება ნებისმიერი ოპერაციისთვის.", "The Master's mental and bodily preparation for any Operation.", "Умственная и телесная подготовка Мастера к любой Операции."),
    timing: L("სამი დღე ოპერაციამდე; ლოცვა: დილით 1-ჯერ, შუადღისას 2-ჯერ, ნაშუადღევს 3-ჯერ, საღამოს 4-ჯერ, ძილის წინ 5-ჯერ.", "Three days before the Operation; the prayer: once in the morning, twice about noon, thrice in the afternoon, four times in the evening, five times before sleep.", "Три дня до Операции; молитва: утром 1 раз, около полудня 2, после полудня 3, вечером 4, перед сном 5 раз."),
    steps: [
      L("გაათავისუფლე გონება ყოველგვარი საქმისა და უცხო ფიქრისგან.", "Free your mind from all business and from all extraneous ideas.", "Освободи ум от всех дел и посторонних мыслей."),
      L("კარგად შეისწავლე ოპერაცია და ამისთვის განკუთვნილ ქაღალდზე გადაწერე, შესაბამისი კონიურაციებითა და ექსორციზმებით. ჩაინიშნე დღე, საათი და რა უნდა მომზადდეს.", "Study the Operation thoroughly and write it out on paper set aside for that purpose, with its conjurations and exorcisms. Note the day, the hour and what must be prepared.", "Тщательно изучи Операцию и перепиши её на специально отведённой бумаге, с заклинаниями и экзорцизмами. Отметь день, час и что нужно подготовить."),
      L("მოძებნე შესაფერისი, ფარული ადგილი, სადაც არავინ იცის და ვერავინ დაგინახავს.", "Find a fitting secret place that no one knows and where no one can see you.", "Найди подходящее тайное место, о котором никто не знает и где тебя не увидят."),
      L("გაიხადე, განიბანე ექსორციზმებული წყლით თავიდან ფეხებამდე და წარმოთქვი ორი ლოცვა (პირველი ქვემოთაა); მთლიანად ჩაყურყუმელავდი, გაიმშრალე სუფთა თეთრი სელის პირსახოცით და ჩაიცვი თეთრი სელის სამოსი.", "Undress, bathe in exorcised water from head to foot, saying the two prayers (the first is below); immerse yourself completely, dry yourself with a clean white linen towel and put on white linen garments.", "Разденься, омойся заклятой водой с головы до ног, читая две молитвы (первая ниже); погрузись полностью, вытрись чистым белым льняным полотенцем и надень белые льняные одежды."),
      L("შემდეგი სამი დღე მოერიდე ფუჭ, ამაო და უწმინდურ საუბარს და ყველა ცოდვას; ყოველდღე წარმოთქვი ლოცვა „Herachio…“ (ქვემოთ) დადგენილი რაოდენობით.", "For the next three days avoid idle, vain and impure talk and all sin; each day say the prayer “Herachio…” (below) the set number of times.", "Следующие три дня избегай пустых, суетных и нечистых речей и всякого греха; каждый день читай молитву «Herachio…» (ниже) установленное число раз."),
      L("მეოთხე დღეს დაელოდე ოპერაციის საათს. საათზე დაწყებული სამუშაო შეგიძლია ბოლომდე გააგრძელო — ძალა დასაწყისიდან მოდის და მომდევნო საათებზეც ვრცელდება.", "On the appointed day wait for the hour of the Operation. Begun at that hour, the work may be continued to the end: its force comes from the beginning and extends over the following hours.", "В назначенный день дождись часа Операции. Начатую в этот час работу можно продолжать до конца: сила идёт от начала и распространяется на последующие часы."),
    ],
    words: [
      { label: L("განბანვის ლოცვა", "Prayer of the bath", "Молитва омовения"), text: "O Lord Adonai, Who hast formed me Thine unworthy servant in Thine Image and resemblance of vile and of abject earth; deign to bless and to sanctify this Water, so that it may be for the health and purification of my soul, and of my body, so that no foolishness or deceitfulness may therein in any way have place." },
      { label: L("სამი დღის ლოცვა", "The prayer of the three days", "Молитва трёх дней"), text: "Herachio, Asac, Asacro, Bedrimulael, Tilath, Arabonas, Ierahlem, Ideodoc, Archarzel, Zophiel, Blautel, Baracata, Edoniel, Elohim, Emagro, Abragateh, Samoel, Geburahel, Cadato, Era, Elohi, Achsah, Ebmisha, Imachedel, Daniel, Dama, Elamos, Izachel, Bael, Segon, Gemon, Demas. O Lord God, Who art seated upon the Heavens, and Who regardest the Abysses beneath, grant unto me Thy Grace I beseech Thee, so that what I conceive in my mind I may accomplish in my work, through Thee, O God, the Sovereign Ruler of all, Who livest and reignest unto the Ages of the Ages. Amen." },
    ],
    gaps: [
      L("წყლის ექსორციზმი — II.11; სამოსი — II.6; მარხვა — II.4.", "Exorcising the water — II.11; garments — II.6; fasting — II.4.", "Заклятие воды — II.11; одежды — II.6; пост — II.4."),
      L("II.3 (მოწაფეები) ჩვენ არ გადმოგვაქვს: იქ ბავშვის მონაწილეობაა აღწერილი.", "We do not reproduce II.3 (the Disciples): it describes involving a child.", "II.3 (ученики) не воспроизводим: там описано участие ребёнка."),
    ],
  },
  {
    id: "key-ii-7-place", category: "preparation", cls: "C",
    source: { ...KEY, ref: "Book II, ch. VII", pages: "84–86" },
    title: L("ოპერაციის ადგილი და გზა მისკენ", "The place of the Operation and the way to it", "Место Операции и путь к нему"),
    purpose: L("ადგილის შერჩევა, განწმენდა და მასთან მისვლის წესი.", "Choosing and purifying the place, and the rule for going there.", "Выбор и очищение места и правило пути к нему."),
    timing: L("თუ დრო სხვაგან არ არის მითითებული — ღამით.", "If no time is set elsewhere — at night.", "Если время не указано особо — ночью."),
    steps: [
      L("აირჩიე ადამიანებისგან მოშორებული ადგილი: ტბის ნაპირი, ტყე, მიტოვებული სახლი, მთა, გამოქვაბული, ბაღი; ტექსტის მიხედვით საუკეთესოა ოთხი გზის შესაყარი ღამით. თუ ეს არ შეიძლება — შენი სახლი ან ოთახიც გამოდგება, თუ განწმენდილი და ნაკურთხია.", "Choose a place away from human dwellings: a lake shore, a forest, a deserted house, a mountain, a cave, a garden; the text holds a crossroads of four ways at night to be best. If you cannot, your own house or room will do, once purified and consecrated.", "Выбери место вдали от жилья: берег озера, лес, заброшенный дом, гора, пещера, сад; по тексту лучше всего — перекрёсток четырёх дорог ночью. Если нельзя — подойдёт и дом или комната, если очищены и освящены."),
      L("ადგილი უნდა იყოს ფართო, სუფთა და ყველა მხრიდან შემოსაზღვრული (ღობით, ბუჩქებით, ხეებით ან კედლით).", "The place should be spacious, clear, and bounded on all sides by hedges, shrubs, trees or walls.", "Место должно быть просторным, чистым и ограждённым со всех сторон (изгородью, кустами, деревьями или стенами)."),
      L("თავად დაასუფთავე ადგილი და დასუფთავებისას წაიკითხე ფსალმუნები 2, 67, 54.", "Clean the place yourself, reciting Psalms 2, 67 and 54 while you do.", "Сам убери место, читая при этом псалмы 2, 67 и 54."),
      L("შეაბოლე ხელოვნების საკმევლით და მოაპკურე წყლითა და ესოპით.", "Perfume it with the incense of the Art and sprinkle it with water and hyssop.", "Окури благовониями Искусства и окропи водой с иссопом."),
      L("როცა ოპერაციისთვის მიდიხარ: გზაზე დაბალი, მკაფიო ხმით წარმოთქვი ლოცვა „Zazaii…“ (ქვემოთ); ოსტატი გზას წყლითა და ესოპით აპკურებს, მოწაფეები მარხვის ლოცვას იმეორებენ.", "When you go to perform the Operation, say the prayer “Zazaii…” (below) on the way in a low, clear voice; the Master sprinkles the path with water and hyssop, the Disciples repeat the prayer of the fasting days.", "Идя на Операцию, по дороге тихо и внятно читай молитву «Zazaii…» (ниже); Мастер окропляет путь водой с иссопом, ученики повторяют молитву дней поста."),
      L("ნივთების განაწილება: პირველი მოწაფე — სასაკმევლე, ცეცხლი, საკმეველი; მეორე — წიგნი, ქაღალდი, კალმები, მელანი, სურნელები; მესამე — დანა და ნამგალი; ოსტატი — კვერთხი და ჯოხი.", "Carrying the things: the first Disciple — censer, fire, incense; the second — the Book, paper, pens, ink, perfumes; the third — the Knife and the Sickle; the Master — the Staff and the Wand.", "Кто что несёт: первый ученик — кадильницу, огонь, благовоние; второй — Книгу, бумагу, перья, чернила, ароматы; третий — Нож и Серп; Мастер — Посох и Жезл."),
      L("ადგილზე: ნაკურთხი ფოლადის იარაღით შემოხაზე წრე, შეაბოლე და მოაპკურე. ახალი ხის საყვირზე (ერთ მხარეს Elohim Gibor, Elohim Tzabaoth; მეორეზე ნიშნები) დაუკარი ოთხ მხარეს — აღმოსავლეთი, სამხრეთი, დასავლეთი, ჩრდილოეთი — და წარმოთქვი მოწოდება (ქვემოთ).", "At the place: trace the Circle with a consecrated steel implement, perfume and sprinkle it. Sound a trumpet of new wood (one side: Elohim Gibor, Elohim Tzabaoth; the other: characters) to the four quarters — east, south, west, north — and say the summons (below).", "На месте: очерти Круг освящённым стальным орудием, окури и окропи. Протруби в трубу из нового дерева (с одной стороны Elohim Gibor, Elohim Tzabaoth; с другой — знаки) на четыре стороны — восток, юг, запад, север — и произнеси призыв (ниже)."),
    ],
    words: [
      { label: L("გზის ლოცვა", "Prayer on the way", "Молитва в пути"), text: "Zazaii, Zamaii, Puidamon Most Powerful, Sedon Most Strong, El, Yod He Vau He, Iah, Agla, assist me an unworthy sinner who have had the boldness to pronounce these Holy Names which no man should name and invoke save in very great danger. Therefore have I recourse unto these Most Holy Names, being in great peril both of soul and of body. Pardon me if I have sinned in any manner, for I trust in Thy protection alone, especially on this journey." },
      { label: L("საყვირის შემდეგ", "After the trumpet", "После трубы"), text: "Hear ye, and be ye ready, in whatever part of the Universe ye may be, to obey the Voice of God the Mighty One, and the Names of the Creator. We let you know by this signal and sound that ye will be convoked hither, wherefore hold ye yourselves in readiness to obey our commands." },
    ],
    gaps: [
      L("საყვირის ნიშნები ფიგურებზეა (59, 66) და საიტზე ჯერ არ არის.", "The trumpet's characters are in Figures 59 and 66 and are not yet on the site.", "Знаки трубы — на рис. 59 и 66; на сайте пока нет."),
      L("წრის აგება — II.9; საკმეველი — II.10; წყალი და ესოპი — II.11.", "Constructing the Circle — II.9; incense — II.10; water and hyssop — II.11.", "Построение Круга — II.9; благовония — II.10; вода и иссоп — II.11."),
    ],
  },
  {
    id: "key-ii-8-instruments", category: "consecration", cls: "C",
    source: { ...KEY, ref: "Book II, ch. VIII (burin from Lansdowne MS 1203)", pages: "86–89" },
    title: L("ჯოხი, კვერთხი, ხმალი და საჭრეთელი", "The Wand, the Staff, the Sword and the Burin", "Жезл, посох, меч и резец"),
    purpose: L("ხელოვნების ძირითადი იარაღების დამზადება და კურთხევა.", "Making and consecrating the main instruments of the Art.", "Изготовление и освящение главных орудий Искусства."),
    timing: L("ჯოხი და კვერთხი — მერკურის დღეს, მზის ამოსვლისას; ხმალი — მერკურის დღეს, 1-ელ ან მე-15 საათზე; საჭრეთელი — მარსის ან ვენერას დღესა და საათზე.", "Wand and Staff — day of Mercury, at sunrise; Sword — day of Mercury, at the 1st or 15th hour; Burin — day and hour of Mars or of Venus.", "Жезл и посох — день Меркурия, на восходе; меч — день Меркурия, 1-й или 15-й час; резец — день и час Марса или Венеры."),
    materials: L("ჯოხი: თხილის ხე; კვერთხი: ანწლი, ლერწამი ან ვარდის ხე — ორივე „ქალწული“ (ერთი წლის ზრდის) ხე, ერთი დარტყმით მოჭრილი. ახალი ხმალი. საჭრეთელი. აბრეშუმი შესახვევად.", "Wand: hazel or nut tree; Staff: elder, cane or rosewood — both of virgin wood (one year's growth), cut at a single stroke. A new sword. A burin. Silk for wrapping.", "Жезл: орешник; посох: бузина, тростник или розовое дерево — оба из «девственного» (однолетнего) дерева, срезанные одним ударом. Новый меч. Резец. Шёлк для обёртывания."),
    steps: [
      L("ჯოხი და კვერთხი: მოჭერი ერთი დარტყმით, მერკურის დღეს მზის ამოსვლისას; მერკურის დღესა და საათზე ამოკვეთე ან დაწერე ნიშნები (ფიგ. 68–69); წარმოთქვი კურთხევა (ქვემოთ), შეაბოლე და სუფთა ადგილას შეინახე.", "Wand and Staff: cut at one stroke on the day of Mercury at sunrise; in the day and hour of Mercury engrave or write the characters (Figs. 68–69); say the blessing (below), perfume them and keep them in a clean place.", "Жезл и посох: срежь одним ударом в день Меркурия на восходе; в день и час Меркурия вырежи или напиши знаки (рис. 68–69); произнеси благословение (ниже), окури и храни в чистом месте."),
      L("ხმალი: ახალი ხმალი გაწმინდე და გააპრიალე მერკურის დღეს, 1-ელ ან მე-15 საათზე; ერთ მხარეს დაწერე ებრაულად Yod He Vau He, Adonai, Eheieh, Yayai, მეორეზე Elohim Gibor; მოაპკურე, შეაბოლე და წარმოთქვი ხმლის კონიურაცია (ქვემოთ); გაახვიე აბრეშუმში.", "Sword: clean and polish a new sword on the day of Mercury at the 1st or 15th hour; write in Hebrew on one side Yod He Vau He, Adonai, Eheieh, Yayai, on the other Elohim Gibor; sprinkle, cense and say the conjuration of the sword (below); wrap it in silk.", "Меч: очисти и отполируй новый меч в день Меркурия, в 1-й или 15-й час; на одной стороне напиши на иврите Yod He Vau He, Adonai, Eheieh, Yayai, на другой Elohim Gibor; окропи, окури и прочти заклинание меча (ниже); заверни в шёлк."),
      L("საჭრეთელი (ნიშნების ამოსაკვეთად): მარსის ან ვენერას დღესა და საათზე ამოკვეთე მასზე ნიშნები (ფიგ. 80), მოაპკურე, შეაბოლე და წარმოთქვი ლოცვა „Asophiel…“ (ქვემოთ). ასევე იკურთხება ნემსიც.", "Burin (for engraving characters): in the day and hour of Mars or Venus engrave its characters (Fig. 80), sprinkle, cense and say the prayer “Asophiel…” (below). The needle may be consecrated the same way.", "Резец (для вырезания знаков): в день и час Марса или Венеры вырежи на нём знаки (рис. 80), окропи, окури и прочти молитву «Asophiel…» (ниже). Так же освящается игла."),
    ],
    words: [
      { label: L("ჯოხისა და კვერთხის კურთხევა", "Blessing of the Wand and the Staff", "Благословение жезла и посоха"), text: "Adonai, Most Holy, deign to bless and to consecrate this Wand, and this Staff, that they may obtain the necessary virtue, through Thee, O Most Holy Adonai, whose kingdom endureth unto the Ages of the Ages. Amen." },
      { label: L("ხმლის კონიურაცია (დასაწყისი)", "Conjuration of the Sword (opening)", "Заклинание меча (начало)"), text: "I conjure thee, O Sword, by these Names, Abrahach, Abrach, Abracadabra, Yod He Vau He, that thou serve me for a strength and defence in all Magical Operations, against all mine Enemies, visible and invisible." },
      { label: L("საჭრეთლის ლოცვა", "Prayer of the Burin", "Молитва резца"), text: "Asophiel, Asophiel, Asophiel, Pentagrammaton, Athanatos, Eheieh Asher Eheieh, Qadosch, Qadosch, Qadosch; O God Eternal, and my Father, bless this Instrument prepared in Thine honour, so that it may only serve for a good use and end, for Thy Glory. Amen." },
    ],
    gaps: [
      L("თეთრტარიანი და შავტარიანი დანების, ხანჯლის, ნამგლისა და შუბის დამზადება ცხოველის სისხლს მოითხოვს — ამ ნაწილს არ გადმოვიტანთ.", "Making the white- and black-hilted knives, scimitar, sickle, dagger and lance requires animal blood; we do not reproduce that part.", "Изготовление ножей с белой и чёрной рукоятью, ятагана, серпа, кинжала и копья требует крови животных; эту часть не воспроизводим."),
      L("ნიშნები ფიგურებზეა (61–80) და საიტზე ჯერ არ არის.", "The characters are in Figures 61–80 and are not yet on the site.", "Знаки — на рис. 61–80; на сайте пока нет."),
      L("მოწაფეების სამი ხმალი მხოლოდ Sloane MS 1307-შია აღწერილი.", "The three Swords of the Disciples are described only in Sloane MS 1307.", "Три меча учеников описаны только в Sloane MS 1307."),
    ],
  },
  {
    id: "key-ii-14-ink", category: "consecration", cls: "C",
    source: { ...KEY, ref: "Book II, ch. XIV", pages: "97–98" },
    title: L("კალამი, მელანი და საღებავები", "The Pen, the Ink and the Colours", "Перо, чернила и краски"),
    purpose: L("ყველაფრის მომზადება, რითაც ხელოვნებაში წერენ.", "Preparing everything used for writing in the Art.", "Подготовка всего, чем пишут в Искусстве."),
    materials: L("მამალი ბატის მარჯვენა ფრთის მესამე ბუმბული; საკალმე დანა; თიხის ან სხვა სამელნე; მელანი; ახალი სუფთა ყუთი საღებავებისთვის (ყვითელი ან ოქროსფერი, წითელი, ცისფერი, მწვანე, ყავისფერი).", "The third feather of the right wing of a male gosling; the penknife of the Art; an inkstand of earth or other matter; ink; a new clean box for the colours (yellow or gold, red, azure, green, brown).", "Третье перо правого крыла гусака; перочинный нож Искусства; чернильница из глины или иного материала; чернила; новая чистая коробка для красок (жёлтая или золотая, красная, лазурная, зелёная, коричневая)."),
    steps: [
      L("ბუმბულის ამოღებისას წარმოთქვი სიტყვები „Adrai…“ (ქვემოთ).", "While plucking the feather, say the words “Adrai…” (below).", "Выдёргивая перо, произнеси слова «Adrai…» (ниже)."),
      L("წამალე ხელოვნების საკალმე დანით, შეაბოლე, მოაპკურე და აბრეშუმში შეინახე.", "Sharpen it with the penknife of the Art, perfume it, sprinkle it and keep it in silk.", "Очини перочинным ножом Искусства, окури, окропи и храни в шёлке."),
      L("სამელნეზე ხელოვნების საჭრეთლით ამოკვეთე სახელები: Yod, He, Vau, He, Metatron, Iah Iah Iah, Qadosch, Elohim Tzabaoth (ფიგ. 85).", "Engrave on the inkstand with the Burin of Art the Names: Yod, He, Vau, He, Metatron, Iah Iah Iah, Qadosch, Elohim Tzabaoth (Fig. 85).", "Вырежи на чернильнице резцом Искусства имена: Yod, He, Vau, He, Metatron, Iah Iah Iah, Qadosch, Elohim Tzabaoth (рис. 85)."),
      L("მელნის ჩასხმისას წარმოთქვი მელნის ექსორციზმი (ქვემოთ).", "While pouring in the ink, say the exorcism of the ink (below).", "Наливая чернила, произнеси заклятие чернил (ниже)."),
      L("საღებავები ჩვეული წესით: ექსორციზმი, შებოლება, აპკურება.", "The colours in the usual way: exorcise, perfume and sprinkle them.", "Краски — обычным порядком: заклясть, окурить, окропить."),
    ],
    words: [
      { label: L("ბუმბულის სიტყვები", "Words of the feather", "Слова пера"), text: "Adrai, Hahlii, Tamaii, Tilonas, Athamas, Zianor, Adonai, banish from this pen all deceit and error, so that it may be of virtue and efficacy to write all that I desire. Amen." },
      { label: L("მელნის ექსორციზმი", "Exorcism of the ink", "Заклятие чернил"), text: "I exorcise thee, O Creature of Ink, by Anaireton, by Simulator, and by the Name Adonai, and by the Name of Him through Whom all things were made, that thou be unto me an aid and succour in all things which I wish to perform by thine aid." },
    ],
    gaps: [
      L("მელნის შემადგენლობას თავი არ იძლევა.", "The chapter does not give a recipe for the ink.", "Состав чернил глава не даёт."),
      L("მერცხლისა და ყვავის კალამი (II.15) ცალკე თავია.", "The pen of the swallow and the crow (II.15) is a separate chapter.", "Перо ласточки и ворона (II.15) — отдельная глава."),
    ],
  },
  {
    id: "key-ii-17-parchment", category: "consecration", cls: "C",
    source: { ...KEY, ref: "Book II, ch. XVII (the simpler method)", pages: "100–103" },
    title: L("ეტრატის ან ქაღალდის კურთხევა (მარტივი გზა)", "Consecrating parchment or paper (the simpler way)", "Освящение пергамента или бумаги (простой способ)"),
    purpose: L("ეტრატის მომზადება, რომ მასზე დაწერილმა სახელებმა და ნიშნებმა ძალა მიიღონ.", "Preparing parchment so that the Names and Characters written on it receive their power.", "Подготовка пергамента, чтобы написанные на нём имена и знаки обрели силу."),
    materials: L("ნებისმიერი ეტრატი; ნაკლებად მნიშვნელოვანი ოპერაციებისთვის — ახალი ქაღალდი, ატლასი ან აბრეშუმი; სასაკმევლე და საკმეველი; ექსორციზმებული წყალი.", "Any parchment; for lesser operations new paper, satin or silk; a censer with incense; exorcised water.", "Любой пергамент; для менее важных операций — новая бумага, атлас или шёлк; кадильница с благовонием; заклятая вода."),
    steps: [
      L("„ქალწული“ ქაღალდი ნიშნავს ახალს, სუფთას, რომელიც არაფრისთვის გამოუყენებიათ.", "“Virgin” paper means new, clean paper that has never served any other purpose.", "«Девственная» бумага — новая, чистая, ни для чего не использованная."),
      L("ეტრატზე წარმოთქვი ექსორციზმი; მოამზადე სასაკმევლე და წარმოთქვი „Be ye present…“ (ქვემოთ).", "Exorcise the parchment; prepare the censer and say “Be ye present…” (below).", "Закляни пергамент; приготовь кадильницу и произнеси «Be ye present…» (ниже)."),
      L("წაიკითხე ფსალმუნები 72, 117, 134 და „Benedicite omnia opera“.", "Recite Psalms 72, 117, 134 and the “Benedicite omnia opera”.", "Прочти псалмы 72, 117, 134 и «Benedicite omnia opera»."),
      L("წარმოთქვი ბოლო კონიურაცია (ქვემოთ), მოაპკურე და აბრეშუმში შეინახე.", "Say the final conjuration (below), sprinkle it and keep it in silk.", "Прочти заключительное заклинание (ниже), окропи и храни в шёлке."),
      L("ტექსტის შენიშვნა: ქალი მენსტრუაციის დროს ეტრატს არ უნდა ხედავდეს (ეპოქის წესი, ვიმეორებთ როგორც ისტორიულ ცნობას).", "The text adds that a menstruating woman should not see the parchment (a rule of its age, repeated here only as a historical note).", "Текст добавляет, что женщина во время месячных не должна видеть пергамент (правило эпохи, приводим лишь как историческую справку)."),
    ],
    words: [
      { label: L("საკმევლისას", "Over the censer", "Над кадильницей"), text: "Be ye present to aid me, and may my operation be accomplished through you; Zazaii, Zalmaii, Dalmaii, Adonai, Anaphaxeton, Cedrion, Cripon, Prion, Anaireton, Elion, Octinomon, Zevanion, Alazaion, Zideon, Agla, On, Yod He Vau He, Artor, Dinotor, Holy Angels of God; be present and infuse virtue into this Parchment, so that it may obtain such power through you that all Names or Characters thereon written may receive due power, and that all deceit and hindrance may depart therefrom, through God the Lord merciful and gracious, Who liveth and reigneth through all the Ages. Amen." },
      { label: L("ბოლო კონიურაცია", "Final conjuration", "Заключительное заклинание"), text: "I conjure thee, O parchment by all the Holy Names, that thou obtainest efficacy and strength, and becomest exorcised and consecrated, so that none of the things which may be written upon thee shall be effaced from the Book of Truth." },
    ],
    gaps: [
      L("თავის ძირითადი მეთოდი („ქალწული“ და „დაუბადებელი“ ეტრატი) ცხოველის მოკვლას მოითხოვს — არ გადმოგვაქვს.", "The chapter's main method (“virgin” and “unborn” parchment) requires killing an animal; we do not reproduce it.", "Основной способ главы («девственный» и «нерождённый» пергамент) требует убийства животного; не воспроизводим."),
      L("ბოლო კონიურაციის ბოლო სიტყვები OCR-ში მოჭრილია; „Book of Truth“ — მატერსის ტექსტის სავარაუდო წაკითხვა.", "The end of the final conjuration is cut off in the OCR; “Book of Truth” is the likely reading of Mathers' text.", "Конец заключительного заклинания обрезан в OCR; «Book of Truth» — вероятное прочтение текста Мазерса."),
    ],
  },
  {
    id: "key-ii-18-wax-earth", category: "consecration", cls: "C",
    source: { ...KEY, ref: "Book II, ch. XVIII", pages: "103–104" },
    title: L("ცვილი და ქალწული მიწა", "Wax and Virgin Earth", "Воск и девственная земля"),
    purpose: L("ცვილისა და მიწის მომზადება გამოსახულებების, სანთლების და სხვა ნივთებისთვის.", "Preparing wax and earth for images, candles and other things.", "Подготовка воска и земли для изображений, свечей и прочего."),
    materials: L("ცვილი იმ ფუტკრებისგან, რომლებმაც ის პირველად გააკეთეს, და რომელიც სხვა რამეში არ გამოუყენებიათ; მიწა, საკუთარი ხელით ამოთხრილი.", "Wax from bees that made it for the first time, never used for anything else; earth dug with your own hands.", "Воск от пчёл, сделавших его впервые, ни для чего не использованный; земля, выкопанная собственными руками."),
    steps: [
      L("მიწა ამოთხარე ხელით და ხელითვე აქციე ცომად — არანაირი იარაღით არ შეეხო, რომ არ „წაბილწო“.", "Dig the earth with your hands and work it into a paste by hand — touch it with no instrument, lest it be defiled.", "Выкопай землю руками и руками же преврати в тесто — не касайся никаким орудием, чтобы не осквернить."),
      L("მუშაობის დაწყებამდე წარმოთქვი კონიურაცია „Extabor…“ (ქვემოთ).", "Before beginning the work, say the conjuration “Extabor…” (below).", "Перед началом работы произнеси заклинание «Extabor…» (ниже)."),
      L("წაიკითხე ფსალმუნები: 131, 15, 102, 8, 84, 68, 72, 133, 113, 126, 46, 47, 22, 51, 130, 139, 49, 110, 53.", "Recite Psalms 131, 15, 102, 8, 84, 68, 72, 133, 113, 126, 46, 47, 22, 51, 130, 139, 49, 110, 53.", "Прочти псалмы 131, 15, 102, 8, 84, 68, 72, 133, 113, 126, 46, 47, 22, 51, 130, 139, 49, 110, 53."),
      L("წარმოთქვი ექსორციზმი (ქვემოთ), მოაპკურე ცვილი და შეინახე. მიწა ყოველ ჯერზე ახლიდან უნდა მოამზადო.", "Say the exorcism (below), sprinkle the wax and put it aside. The earth must be prepared afresh each time.", "Произнеси заклятие (ниже), окропи воск и отложи. Землю нужно готовить заново каждый раз."),
    ],
    words: [
      { label: L("კონიურაცია", "Conjuration", "Заклинание"), text: "Extabor, Hetabor, Sittacibor, Adonai, Onzo, Zomen, Menor, Asmodal, Ascobai, Comatos, Erionas, Profas, Alkomas, Conamas, Papuendos, Osiandos, Espiacent, Damnath, Eheres, Golades, Telantes, Cophi, Zades, ye Angels of God be present, for I invoke ye in my work, so that through you it may find virtue and accomplishment." },
      { label: L("ექსორციზმი", "Exorcism", "Заклятие"), text: "I exorcise thee, O Creature of Wax (or of Earth), that through the Holy Name of God and His Holy Angels thou receive blessing, so that thou mayest be sanctified and blessed, and obtain the virtue which we desire, through the Most Holy Name of Adonai. Amen." },
    ],
    gaps: [
      L("რა გამოსახულება კეთდება ცვილისგან, ეს თავი არ ამბობს — ეს ცალკეულ ცდებზეა დამოკიდებული.", "The chapter does not say which images are made from the wax; that depends on each experiment.", "Какие изображения делать из воска, глава не говорит — это зависит от конкретного опыта."),
    ],
  },
  {
    id: "key-ii-19-20-needle-silk", category: "consecration", cls: "C",
    source: { ...KEY, ref: "Book II, ch. XIX–XX", pages: "104–105" },
    title: L("ნემსი, რკინის იარაღები და აბრეშუმის ქსოვილი", "The Needle, iron instruments and the Silken Cloth", "Игла, железные орудия и шёлковая ткань"),
    purpose: L("ფოლადის იარაღების კურთხევა და აბრეშუმის მომზადება, რომელშიც ყველა ნაკურთხ იარაღს ახვევენ.", "Consecrating steel instruments and preparing the silk in which every consecrated instrument is wrapped.", "Освящение стальных орудий и подготовка шёлка, в который заворачивают все освящённые орудия."),
    timing: L("ფოლადის იარაღები — იუპიტერის დღესა და საათზე.", "Steel instruments — in the day and hour of Jupiter.", "Стальные орудия — в день и час Юпитера."),
    materials: L("ნემსი, საჭრეთელი და სხვა ფოლადის იარაღი; ნებისმიერი ფერის აბრეშუმი, გარდა შავისა და ნაცრისფრისა; სურნელოვანი საკმეველი; სანელებლები.", "Needle, burin and other steel instruments; silk of any colour except black or grey; sweet incense; spices.", "Игла, резец и другие стальные орудия; шёлк любого цвета, кроме чёрного и серого; благоуханный ладан; пряности."),
    steps: [
      L("ფოლადის იარაღი დაამზადე იუპიტერის დღესა და საათზე; დასრულებისას წარმოთქვი კონიურაცია (ქვემოთ).", "Make the steel instrument in the day and hour of Jupiter; when finished, say the conjuration (below).", "Изготовь стальное орудие в день и час Юпитера; по окончании прочти заклинание (ниже)."),
      L("წაიკითხე ფსალმუნები 3, 9, 31, 42, 60, 51, 130; შეაბოლე, მოაპკურე, გაახვიე აბრეშუმში და წარმოთქვი „Dani, Zumech…“ (ქვემოთ).", "Recite Psalms 3, 9, 31, 42, 60, 51, 130; perfume, sprinkle, wrap in silk and say “Dani, Zumech…” (below).", "Прочти псалмы 3, 9, 31, 42, 60, 51, 130; окури, окропи, заверни в шёлк и произнеси «Dani, Zumech…» (ниже)."),
      L("აბრეშუმი: დაწერე მასზე სიტყვები და ნიშნები (ფიგ. 90), შეაბოლე სურნელოვანი საკმევლით, მოაპკურე და წაიკითხე ფსალმუნები 82, 72, 134, 64.", "The silk: write on it the words and Characters of Figure 90, perfume it with sweet incense, sprinkle it and recite Psalms 82, 72, 134, 64.", "Шёлк: напиши на нём слова и знаки рис. 90, окури благоуханным ладаном, окропи и прочти псалмы 82, 72, 134, 64."),
      L("შვიდი დღე შეინახე სანელებლებთან ერთად; შემდეგ ამ აბრეშუმში ახვიე ხელოვნების ყველა იარაღი.", "Keep it seven days with sweet spices; then use this silk to wrap all the instruments of the Art.", "Храни семь дней с пряностями; затем заворачивай в этот шёлк все орудия Искусства."),
    ],
    words: [
      { label: L("ფოლადის კონიურაცია", "Conjuration of the steel", "Заклинание стали"), text: "I conjure thee, O Instrument of Steel, by God the Father Almighty, by the Virtue of the Heavens, of the Stars, and of the Angels who preside over them; by the virtue of stones, herbs, and animals; by the virtue of hail, snow, and wind; that thou receivest such virtue that thou mayest obtain without deceit the end which I desire in all things wherein I shall use thee; through God the Creator of the Ages, and Emperor of the Angels. Amen." },
      { label: L("მცველი ანგელოზები", "The guarding Angels", "Ангелы-хранители орудия"), text: "Dani, Zumech, Agalmaturod, Gadiel, Pani, Caneloas, Merod, Gamidoi, Baldoi, Metrator, Angels most holy, be present for a guard unto this instrument." },
    ],
    gaps: [
      L("ფიგ. 90-ის ნიშნები საიტზე ჯერ არ არის.", "The characters of Figure 90 are not yet on the site.", "Знаки рис. 90 на сайте пока нет."),
    ],
  },
  {
    id: "key-ii-21-book", category: "consecration", cls: "C",
    source: { ...KEY, ref: "Book II, ch. XXI (consecration of the Book from Lansdowne MS 1203)", pages: "106–107" },
    title: L("ნიშნების წერა და მაგიური წიგნის კურთხევა", "Writing Characters and consecrating the Magical Book", "Написание знаков и освящение Магической книги"),
    purpose: L("ნიშნების შეცდომის გარეშე წერა და საკუთარი ლოცვების წიგნის (გრიმუარის) კურთხევა.", "Writing characters without error, and consecrating your own book of prayers (the grimoire).", "Писать знаки без ошибки и освятить свою книгу молитв (гримуар)."),
    timing: L("შვიდი დღე, შაბათიდან დაწყებული; ყოველდღე იმ დღისა და საათის პლანეტის საკმეველი.", "Seven days, beginning on Saturday; each day the incense of the planet ruling the day and hour.", "Семь дней, начиная с субботы; каждый день — благовоние планеты дня и часа."),
    materials: L("პატარა წიგნი (ლოცვები, ანგელოზების სახელები ლიტანიის სახით, მათი ბეჭდები და ნიშნები; პირველ ფურცელზე დიდი პენტაკლი); პატარა მაგიდა თეთრი გადასაფარებლით და უჯრით; ჩამოკიდებული ლამპარი; თეთრი ფარდა; სამოსი.", "A small book (prayers, the Angels' names as litanies, their seals and characters; the Great Pentacle on the first leaf); a small table with a white cloth and a drawer; a hanging lamp; a white curtain; the vestments.", "Небольшая книга (молитвы, имена ангелов в виде литаний, их печати и знаки; Великий пентакль на первом листе); столик с белой скатертью и ящиком; подвесная лампа; белый занавес; облачение."),
    steps: [
      L("ნიშნების წერისას, თუ შეცდომის გეშინია: დასაწყისში დაწერე Eheieh Asher Eheieh, ბოლოს Ain Soph; შუაში — რაც გჭირდება. წარმოთქვი ლოცვა (ქვემოთ) და შემდეგ დაწერე ნიშნები.", "When writing characters and you fear to fail: write Eheieh Asher Eheieh at the beginning and Ain Soph at the end, and what you need between them. Say the prayer (below), then write the characters.", "Если боишься ошибиться в знаках: напиши в начале Eheieh Asher Eheieh, в конце Ain Soph, а между ними — что нужно. Прочти молитву (ниже) и затем пиши знаки."),
      L("წიგნის კურთხევა: მაგიდაზე თეთრი გადასაფარებელი, ზედ წიგნი, გადაშლილი დიდ პენტაკლზე; ზემოდან ჩამოკიდებული ლამპარი აანთე; მაგიდა თეთრი ფარდით შემოფარგლე.", "Consecrating the Book: lay it on the white-covered table, open at the Great Pentacle; light the lamp hanging above the centre; surround the table with a white curtain.", "Освящение книги: положи её на стол с белой скатертью, раскрытой на Великом пентакле; зажги лампу, подвешенную над центром; окружи стол белым занавесом."),
      L("ჩაიცვი სამოსი, მუხლებზე დაჩოქილმა წაიკითხე ლოცვა „Adonai Elohim…“ (I.14) და შეაბოლე დღის პლანეტის საკმევლით.", "Put on the vestments, kneel and say the prayer “Adonai Elohim…” (Book I, ch. XIV), and cense with the incense of the day's planet.", "Облачись, на коленях прочти молитву «Adonai Elohim…» (Книга I, гл. XIV) и окури благовонием планеты дня."),
      L("შვიდი დღე გაიმეორე; ლამპარი დღე და ღამე უნდა იწვოდეს, ფარდა დახურული. კურთხევისას მოიხმე ყველა ანგელოზი, ვისი სახელიც წიგნშია.", "Repeat for seven days; the lamp must burn day and night, the curtains closed. During the consecration call upon all the Angels named in the book.", "Повторяй семь дней; лампа горит день и ночь, занавес закрыт. При освящении призови всех ангелов, чьи имена в книге."),
      L("ბოლოს წიგნი მაგიდის უჯრაში შეინახე. ყოველ გამოყენებაზე: სამოსი, ლამპარი, იგივე ლოცვა მუხლებზე.", "Finally shut the Book in the drawer under the table. Each time you use it: vestments, lamp, and the same prayer on your knees.", "Затем убери книгу в ящик под столом. При каждом использовании: облачение, лампа и та же молитва на коленях."),
      L("ტექსტის რჩევა: ნუ წამოიწყებ არაფერს უწმინდურს — ეს „სუფთა სულებს“ მხოლოდ განდევნის.", "The text advises: undertake nothing unclean, for that will only drive the pure spirits away.", "Совет текста: не предпринимай ничего нечистого — это лишь отгонит чистых духов."),
    ],
    words: [
      { label: L("ნიშნების ლოცვა", "Prayer before writing characters", "Молитва перед написанием знаков"), text: "Most Wise and Most High Creator of all things, I pray Thee for Thy grace and mercy that Thou mayest grant such virtue and power unto these Holy Names, that Thou mayest keep these characters from all deceit and error, through Thee, O Most Holy Adonai. Amen." },
    ],
    gaps: [
      L("ლოცვა „Adonai Elohim…“ I.14-შია; აქ არ მეორდება.", "The prayer “Adonai Elohim…” is in Book I, ch. XIV and is not repeated here.", "Молитва «Adonai Elohim…» — в Книге I, гл. XIV; здесь не повторяется."),
      L("შენი პირადი გრიმუარი საიტზე (/magia/grimoire) ამ თავის ციფრული ანალოგია: ჩაწერე იქ შენი ლოცვები და სახელები.", "Your personal grimoire on the site (/magia/grimoire) is a digital counterpart of this chapter: write your prayers and names there.", "Твой личный гримуар на сайте (/magia/grimoire) — цифровой аналог этой главы: записывай туда свои молитвы и имена."),
    ],
  },
  {
    id: "key-ii-15-16-22-animals", category: "consecration", cls: "C", archival: true,
    source: { ...KEY, ref: "Book II, ch. XVI, XVII (unborn parchment), XXII", pages: "99–103, 108–109" },
    title: L("ცხოველის სისხლი, ეტრატი და მსხვერპლი (არქივი)", "Animal blood, parchment and sacrifices (archive)", "Кровь животных, пергамент и жертвы (архив)"),
    purpose: L("ისტორიული ცნობა: „გასაღების“ ის თავები, რომლებიც ცხოველისთვის ზიანის მიყენებას ან მოკვლას მოითხოვს — ღამურის სისხლი (II.16), „დაუბადებელი“ ეტრატი (II.17), მსხვერპლი სულებისთვის (II.22).", "Historical record: the chapters of the Key that require harming or killing animals — bat's blood (II.16), “unborn” parchment (II.17), sacrifices to the spirits (II.22).", "Историческая справка: главы «Ключа», требующие вреда или убийства животных — кровь летучей мыши (II.16), «нерождённый» пергамент (II.17), жертвы духам (II.22)."),
    steps: [],
    gaps: [
      L("ინსტრუქციებს არ ვიძლევით. თავად მატერსიც II.16-ის შენიშვნაში წერს, რომ სისხლის გამოყენება შავ მაგიას უკავშირდება და თავიდან უნდა იქნას აცილებული.", "We give no instructions. Mathers himself, in his note to II.16, says the use of blood is connected with Black Magic and should be avoided.", "Инструкций не даём. Сам Мазерс в примечании к II.16 пишет, что использование крови связано с чёрной магией и его следует избегать."),
    ],
  },
  {
    id: "agrippa-iii-53-oracles", category: "preparation", cls: "B",
    source: { ...AGR3, ref: "Book III, ch. LIII–LVI", pages: "108–113" },
    title: L("როგორ მოემზადო ორაკულის მისაღებად", "How to prepare to receive oracles", "Как подготовиться к принятию оракулов"),
    purpose: L("გონებისა და სხეულის განწმენდა, რომ „უფრო ჭეშმარიტი და ქმედითი“ ორაკული მიიღო — სიზმრით, წილისყრით თუ სხვა გზით.", "Purifying mind and body so as to receive “truer and more efficacious” oracles — by dream, by lots or otherwise.", "Очищение ума и тела, чтобы получать «более истинные и действенные» оракулы — во сне, жребием или иначе."),
    steps: [
      L("თანდათანობით: აგრიპას მიხედვით, გონება სინათლეს ნაბიჯ-ნაბიჯ ეჩვევა; დამწყები ყველაფერს ერთბაშად ვერ მიიღებს.", "Gradually: for Agrippa the mind grows used to the light step by step; a beginner cannot receive everything at once.", "Постепенно: по Агриппе, ум привыкает к свету шаг за шагом; новичок не может принять всё сразу."),
      L("სისუფთავე (LIV): სისუფთავე საკვებში, საქმეებში და განწყობებში. პითაგორელები მდინარეში ბანაობდნენ, თეთრ სელის სამოსს იცვამდნენ და სუფთა ოთახში ცხოვრობდნენ.", "Cleanness (LIV): in food, in works and in affections. The Pythagoreans washed in a river, put on white linen and lived in a pure chamber.", "Чистота (LIV): в пище, в делах и в чувствах. Пифагорейцы омывались в реке, надевали белый лён и жили в чистой комнате."),
      L("თავშეკავება (LV): ზომიერი, „მშრალი“ საკვები, ზედმეტის გარეშე; ერიდე სიხარბეს, შურს, უსაქმურობასა და ფუფუნებას.", "Abstinence (LV): moderate, “dry” food, nothing superfluous; avoid covetousness, envy, idleness and luxury.", "Воздержание (LV): умеренная, «сухая» пища, без излишеств; избегай алчности, зависти, праздности и роскоши."),
      L("სიმშვიდე: დააწყნარე ვნებები — სიხარული, შიში, მწუხარება და იმედი (ბოეციუსის ლექსი ქვემოთ); აგრიპა მარტოობასაც ურჩევს, როგორც გზას აზრის გასაწმენდად.", "Tranquillity: calm the passions — joy, fear, grief and hope (Boethius' verse below); Agrippa also recommends solitude as a way to clear the mind.", "Спокойствие: усмири страсти — радость, страх, печаль и надежду (стих Боэция ниже); Агриппа советует и уединение, чтобы очистить ум."),
      L("სინანული და მოწყალება (LVI): აგრიპა მათ „განწმენდის უდიდეს ნაწილად“ თვლის.", "Penitence and alms (LVI): Agrippa counts them “the greatest part of purgations”.", "Покаяние и милостыня (LVI): Агриппа считает их «величайшей частью очищений»."),
    ],
    words: [
      { label: L("ბოეციუსი (აგრიპასთან, LV)", "Boethius (in Agrippa, LV)", "Боэций (у Агриппы, LV)"), text: "If truth thou wouldst discover with clear sight, And walk in the right path, then from thee quit Joy, fear, grief, hope expel; for where these raign, The mind is dark, and bound." },
      { label: L("ჰესიოდე (აგრიპასთან, LIV)", "Hesiod (in Agrippa, LIV)", "Гесиод (у Агриппы, LIV)"), text: "None dare with hands unwashed unto Jove Wine pour forth, nor unto the gods above; For then they do refuse for to be heard, Though being pray'd unto." },
    ],
    gaps: [
      L("ეს ფილოსოფიური მომზადებაა და არა ეტაპობრივი რიტუალი; კონკრეტული საშუალებები — სიზმრები (LI) და წილისყრა (LII) — ცალკე თავებშია.", "This is a philosophical preparation, not a step-by-step rite; the concrete means — dreams (LI) and lots (LII) — are in separate chapters.", "Это философская подготовка, а не пошаговый обряд; конкретные средства — сны (LI) и жребий (LII) — в отдельных главах."),
      L("LVII-ის ზოგი „განწმენდის“ საშუალება (ცხოველის ნაწილები) არ გადმოგვაქვს.", "Some of the “expiation” means in LVII (animal parts) are not reproduced.", "Некоторые средства «очищения» из LVII (части животных) не воспроизводим."),
    ],
  },
  {
    id: "agrippa-iii-62-consecration", category: "consecration", cls: "B",
    source: { ...AGR3, ref: "Book III, ch. LXII", pages: "121–123" },
    title: L("კურთხევის მეთოდი: „გახსენება“", "The method of consecration: “commemoration”", "Метод освящения: «воспоминание»"),
    purpose: L("ნებისმიერი საგნის — წყლის, ცეცხლის, ზეთის, ადგილის, წიგნის, ხმლის — კურთხევის ზოგადი წესი.", "A general rule for consecrating anything — water, fire, oil, a place, a book, a sword.", "Общее правило освящения любой вещи — воды, огня, масла, места, книги, меча."),
    steps: [
      L("აგრიპას მიხედვით, კურთხევის ძალა ორ რამეზეა დამოკიდებული: მაკურთხებლის სიწმინდესა და რწმენაზე, და ლოცვის ძალაზე.", "For Agrippa the power of a consecration rests on two things: the holiness and faith of the one consecrating, and the power of the prayer.", "По Агриппе, сила освящения держится на двух вещах: святости и вере освящающего и силе молитвы."),
      L("ლოცვაში „გაიხსენე“ ის წმინდა ამბები, რომლებიც საგანს ეხმიანება, და უწოდე ღმერთს შესაბამისი სახელით.", "In the prayer “commemorate” the sacred histories that echo the thing, and call God by fitting names.", "В молитве «вспомни» священные истории, созвучные вещи, и назови Бога подходящими именами."),
      L("წყალი: მყარი წყლებს შორის, სამოთხის წყარო, წითელი ზღვა, იორდანე, წყალი კლდიდან; სახელები: „ცოცხალი წყარო, ცოცხალი წყალი, ცოცხალი მდინარე“.", "Water: the firmament amid the waters, the fountain of paradise, the Red Sea, the Jordan, water from the rock; names: “living fountain, living water, living river”.", "Вода: твердь среди вод, источник рая, Красное море, Иордан, вода из скалы; имена: «живой источник, живая вода, живая река»."),
      L("ცეცხლი: მოსეს ანთებული მაყვლოვანი, ცეცხლის სვეტი, აღთქმის კარვის ჩაუქრობელი ცეცხლი; სახელები: „მშთანთქმელი ცეცხლი, ღვთის ნათელი, ღვთის ბრწყინვალება“.", "Fire: Moses' burning bush, the pillar of fire, the unquenchable fire of the tabernacle; names: “a consuming fire, the light of God, the brightness of God”.", "Огонь: неопалимая купина Моисея, огненный столп, неугасимый огонь скинии; имена: «огнь поядающий, свет Божий, сияние Божие»."),
      L("ადგილი: სინას მთა, აღთქმის კარავი, სოლომონის ტაძარი, თაბორის მთა; სახელები: „ღვთის ტახტი, ღვთის საკურთხეველი, ღვთის სამყოფელი“. წიგნი: მცნებების ფილები, „სიცოცხლის წიგნი“, „ღვთის სიბრძნე“.", "A place: Mount Sinai, the tabernacle, Solomon's temple, Mount Tabor; names: “the throne of God, the altar of God, the habitation of God”. A book: the tablets of the commandments, “the book of life”, “the wisdom of God”.", "Место: гора Синай, скиния, храм Соломона, гора Фавор; имена: «престол Божий, алтарь Божий, обитель Божия». Книга: скрижали заповедей, «книга жизни», «премудрость Божия»."),
      L("სხვა საგნებისთვის იმავე პრინციპით მოძებნე წმინდა წერილში შესაბამისი ამბები და სახელები.", "For other things, look in holy writ for fitting histories and names on the same principle.", "Для других вещей по тому же принципу ищи в Писании подходящие истории и имена."),
    ],
    words: [
      { label: L("წყლის სახელები", "Names for water", "Имена для воды"), text: "a living fountain, living water, a living river" },
      { label: L("ცეცხლის სახელები", "Names for fire", "Имена для огня"), text: "a consuming fire, and a melting fire … the shining of God, the light of God, the brightness of God" },
    ],
    gaps: [
      L("აგრიპა მზა ლოცვის ტექსტს არ იძლევა — მხოლოდ მეთოდს და მაგალითებს; ლოცვას თავად აწყობ.", "Agrippa gives no ready prayer text — only the method and examples; you compose the prayer yourself.", "Агриппа не даёт готового текста молитвы — только метод и примеры; молитву составляешь сам."),
    ],
  },
  {
    id: "sworn-li-16-court", category: "favour", cls: "B",
    source: { ...SWORN, ref: "ch. LI.16–17", pages: "128–131" },
    title: L("თხოვნა მნიშვნელოვანი სასამართლო საქმის წინ", "A request before a major case in court", "Просьба перед важным делом в суде"),
    purpose: L("წიგნის მიხედვით — სიბრძნე და მჭევრმეტყველება საკუთარი საქმის წარდგენისას, როცა საქმის დასასრული განუსაზღვრელია.", "According to the book — wisdom and eloquence in presenting one's own case, when its outcome cannot be foreseen.", "По книге — мудрость и красноречие при изложении своего дела, когда его исход нельзя предвидеть."),
    timing: L("წინა დღე და საქმის წარდგენის დღე.", "The day before and the day of pleading the case.", "Накануне и в день изложения дела."),
    steps: [
      L("სასამართლოში წასვლის წინა დღეს იმარხე პურითა და წყლით.", "On the day before you go to court, fast on bread and water.", "Накануне похода в суд постись на хлебе и воде."),
      L("შემდეგ ჩუმად, ორჯერ წარმოთქვი სამი ლოცვა თანმიმდევრობით: XXXIX, XL და XLI — „Semoht gechel …“, „Omnipotens, sempiterne Deus …“, „Semoht lamen …“.", "Then quietly say three prayers twice, in order: XXXIX, XL and XLI — “Semoht gechel …”, “Omnipotens, sempiterne Deus …”, “Semoht lamen …”.", "Затем тихо прочти дважды три молитвы по порядку: XXXIX, XL и XLI — «Semoht gechel …», «Omnipotens, sempiterne Deus …», «Semoht lamen …»."),
      L("წიგნის პირობა: უნდა იყო „სუფთა და უბიწო“.", "The book's condition: you must be “clean and chaste”.", "Условие книги: нужно быть «чистым и целомудренным»."),
    ],
    gaps: [
      L("ლოცვების სრული ტექსტი წიგნის XXXIX–XLI თავებშია; აქ მხოლოდ დასაწყისებია, რადგან გამოცემა საავტორო უფლებითაა დაცული.", "The full prayers are in chapters XXXIX–XLI of the book; here we give only their openings, and the translation is under copyright.", "Полные тексты молитв — в главах XXXIX–XLI книги; здесь даны только начала, а перевод защищён авторским правом."),
      L("რას ნიშნავს „სიწმინდე“ ამ შემთხვევაში, წიგნი ცალკე არ აზუსტებს.", "The book does not say separately what “cleanness” involves here.", "Что здесь означает «чистота», книга отдельно не уточняет."),
    ],
  },
  {
    id: "sworn-cxxxix-cxl-wand-whistle", category: "preparation", cls: "B",
    source: { ...SWORN, ref: "ch. CXXXIX.6–7, CXL.2–6", pages: "295–297" },
    title: L("ჯოხი და სასტვენი", "The wand and the whistle", "Жезл и свисток"),
    purpose: L("„ფიცის წიგნის“ ორი ინსტრუმენტის დამზადება ჰაერის სულებთან სამუშაოდ (III წიგნი).", "Making two instruments of the Sworn Book for the work with the spirits of the air (Book III).", "Изготовление двух инструментов «Клятвенной книги» для работы с духами воздуха (книга III)."),
    materials: L("ჯოხი (წინა თავებში — თხილის); სასტვენისთვის: თეთრი სპილენძი, ვერცხლი, ოქრო ან თხილის ხე.", "A wand (hazel, per the earlier chapters); for the whistle: white copper, silver, gold or hazel wood.", "Жезл (по предыдущим главам — ореховый); для свистка: белая медь, серебро, золото или орешник."),
    steps: [
      L("ჯოხი ოთხწახნაგა უნდა იყოს. ოთხ გვერდზე დაწერე: Adonay, Sabaoth, Hiskiros, Emanuel, შუაში გამოსახე სოლომონის ხუთკუთხედი, ხელის დასაჭერ ადგილას — ჯვარი.", "The wand must have four sides. Write on its four sides: Adonay, Sabaoth, Hiskiros, Emanuel, draw Solomon's pentagon in the middle, and a cross where it is held.", "Жезл должен быть четырёхгранным. На четырёх гранях напиши: Adonay, Sabaoth, Hiskiros, Emanuel, посередине изобрази пятиугольник Соломона, в месте хвата — крест."),
      L("სასტვენი შვიდწახნაგა უნდა იყოს, ზომით — როგორც გინდა, სიგრძით — სამი თითის სიგანე.", "The whistle must be seven-sided, as thick as you like, three finger-breadths long.", "Свисток — семигранный, толщиной по желанию, длиной в три пальца."),
      L("ზედა ბოლოზე ამოკვეთე „On“, ქვედაზე — „Beel“; შვიდ გვერდზე, ნახვრეტების გვერდიდან დაწყებული, ჰაერის შვიდი მეფე აღმოსავლეთიდან ჩრდილოეთამდე: Barthan, Formione, Yammax, Sarabocres, Harthan, Abaa, Maymon.", "Engrave “On” on the top end and “Beel” on the lower end; on the seven sides, beginning with the side of the finger holes, the seven kings of the air, east to north: Barthan, Formione, Yammax, Sarabocres, Harthan, Abaa, Maymon.", "На верхнем конце вырежи «On», на нижнем — «Beel»; на семи гранях, начиная с грани с отверстиями, — семь королей воздуха от востока к северу: Barthan, Formione, Yammax, Sarabocres, Harthan, Abaa, Maymon."),
      L("სასტვენი იმავე ლოცვით იკურთხება, რომლითაც ბეჭდის მელანი; შეცვლილი სიტყვები: „მოგიწოდა, ახმიანდე სულთა მოსახმობად“.", "The whistle is blessed with the same prayer as the ink of the seal, with changed words: “commanded you to sound in calling the spirits”.", "Свисток освящается той же молитвой, что и чернила печати, с изменёнными словами: «повелел тебе звучать, призывая духов»."),
      L("წიგნის წესი: როცა კეთილ ანგელოზებს უხმობ, სასტვენი, ჯოხი და მახვილები არ უნდა გქონდეს და წრის გარეთ დგახარ.", "The book's rule: when good angels are called, you must not have the whistle, the wand or the swords, and you stand outside the circle.", "Правило книги: когда призывают добрых ангелов, у тебя не должно быть ни свистка, ни жезла, ни мечей, и ты стоишь вне круга."),
    ],
    gaps: [
      L("ბეჭდის მელნის კურთხევა (CXXXVII) სისხლს ეხება, ამიტომ მის ტექსტს აქ არ ვიძლევით.", "The blessing of the seal's ink (CXXXVII) concerns blood, so we do not give its text here.", "Освящение чернил печати (CXXXVII) касается крови, поэтому его текст здесь не приводим."),
      L("„Beel“ — გაურკვეველია, ღვთის სახელია თუ სულისა; ხელნაწერებში ვარიანტიცაა („bael“).", "“Beel” is unclear — a name of God or of a spirit; the manuscripts also read “bael”.", "«Beel» неясно — имя Бога или духа; в рукописях есть и вариант «bael»."),
    ],
  },
  {
    id: "pgm-vii-359-dream-wick", category: "divination", cls: "A",
    source: { ...PGM, ref: "PGM VII. 359–69 (tr. W. C. Grese)", pages: "PDF p. 172" },
    title: L("სიზმრისეული ორაკულის თხოვნა: სელის პატრუქი", "Request for a dream oracle: the linen wick", "Просьба о сновидческом оракуле: льняной фитиль"),
    purpose: L("სიზმარში პასუხის მიღება იმაზე, რისი გაგებაც გსურს.", "To receive in a dream an answer about what you wish to know.", "Получить во сне ответ о том, что хочешь узнать."),
    timing: L("საღამოს, დაძინების წინ.", "In the evening, before going to sleep.", "Вечером, перед сном."),
    materials: L("სუფთა სელის ზოლი; სუფთა ზეითუნის ზეთი; ლამპარი.", "A strip of clean linen; pure olive oil; a lamp.", "Полоска чистого льна; чистое оливковое масло; лампа."),
    steps: [
      L("სუფთა სელის ზოლზე დაწერე პაპირუსში მოცემული სახელი (მაგიური სიტყვების რიგი).", "On a strip of clean linen write the name given in the papyrus (a sequence of magical words).", "На полоске чистого льна напиши имя, данное в папирусе (ряд магических слов)."),
      L("ზოლი დაახვიე პატრუქად, დაასხი სუფთა ზეითუნის ზეთი და აანთე.", "Roll it into a wick, pour pure olive oil over it and light it.", "Сверни её в фитиль, полей чистым оливковым маслом и зажги."),
      L("საღამოს, დაძინების წინ, „ყოველმხრივ სუფთა“ მიდი ლამპართან და შვიდჯერ წარმოთქვი პაპირუსის ფორმულა.", "In the evening, before sleep, being “pure in every respect”, go to the lamp and say the papyrus's formula seven times.", "Вечером перед сном, будучи «чистым во всех отношениях», подойди к лампе и семь раз произнеси формулу папируса."),
      L("ჩააქრე სინათლე და დაიძინე.", "Put out the light and go to sleep.", "Погаси свет и ложись спать."),
    ],
    gaps: [
      L("ფორმულის ტექსტს არ ვაქვეყნებთ: ბეცის თარგმანი საავტორო უფლებით არის დაცული. ის ღმერთს მიმართავს — „ვინც აზანზარებს, ქუხს… მთვარეს გარს ერტყმის“ — და სთხოვს, გაუმხილოს ის, რისი ცოდნაც სურს.", "We do not publish the formula: Betz's translation is under copyright. It addresses a god who “shakes, thunders… surrounds the moon” and asks him to reveal what one wishes to know.", "Текст формулы не публикуем: перевод Бетца защищён авторским правом. Она обращается к богу, который «сотрясает, гремит… окружает луну», и просит открыть желаемое."),
      L("რას ნიშნავს „სიწმინდე“, პაპირუსი არ აზუსტებს.", "The papyrus does not specify what “purity” involves.", "Папирус не уточняет, в чём состоит «чистота»."),
      L("სარჩევში ეს ტექსტი სხვა ნომრით (VII. 335–47) იკითხება; ვეყრდნობით ტექსტის სათაურსა და აშიის სტრიქონების ნომრებს (360, 365).", "The table of contents reads a different number (VII. 335–47); we follow the heading above the text and the margin line numbers (360, 365).", "В оглавлении читается другой номер (VII. 335–47); мы следуем заголовку над текстом и номерам строк на полях (360, 365)."),
    ],
  },
  {
    id: "pgm-xxiib-27-lamp", category: "divination", cls: "A",
    source: { ...PGM, ref: "PGM XXIIb. 27–31 (tr. D. E. Aune)", pages: "PDF p. 303" },
    title: L("სიზმრისეული ორაკულის თხოვნა ლამპარისადმი", "Request for a dream oracle, to a lamp", "Просьба о сновидческом оракуле, к лампе"),
    purpose: L("სიზმრით გაიგო, მიზანშეწონილია თუ არა შენი თხოვნა.", "To learn through a dream whether your petition is appropriate.", "Узнать во сне, уместна ли твоя просьба."),
    timing: L("ღამით, ჩვეულებრივი ლამპრის წინ.", "At night, before your everyday lamp.", "Ночью, перед обычной лампой."),
    materials: L("შენი ყოველდღიური ლამპარი.", "Your everyday lamp.", "Твоя обычная лампа."),
    steps: [
      L("განიწმინდე შენი ყოველდღიური ლამპრის წინ.", "Purify yourself before your everyday lamp.", "Очисться перед своей обычной лампой."),
      L("ელაპარაკე ლამპრის ალს, სანამ ის არ ჩაქრება: მიესალმე და მოიხსენიე ღვთაებები, რომლებისკენაც ის გზას „უნათებს“ (ჰარსენტეფთა, ჰარსენტეხთა, ოსირის-მიქაელი).", "Speak to the lamplight until it goes out: greet it and name the gods to whom it “lights the way” (Harsentephtha, Harsentechtha, Osiris-Michael).", "Говори с пламенем лампы, пока оно не погаснет: приветствуй его и назови богов, к которым оно «освещает путь» (Харсентефта, Харсентехта, Осирис-Михаил)."),
      L("სთხოვე ნიშანი: თუ თხოვნა მიზანშეწონილია — გაჩვენოს წყალი და კორომი; თუ არა — წყალი და ქვა.", "Ask for a sign: if the petition is appropriate, to be shown water and a grove; if not, water and a stone.", "Попроси знак: если просьба уместна — показать воду и рощу; если нет — воду и камень."),
    ],
    gaps: [
      L("როგორ უნდა „განიწმინდო“, ტექსტი არ ამბობს. ფორმულის ტექსტს არ ვაქვეყნებთ (თარგმანი დაცულია).", "The text does not say how to purify oneself. We do not publish the formula (the translation is under copyright).", "Текст не говорит, как очищаться. Формулу не публикуем (перевод защищён)."),
    ],
  },
  {
    id: "pgm-xxiib-32-morsel", category: "divination", cls: "A",
    source: { ...PGM, ref: "PGM XXIIb. 32–35 (tr. D. E. Aune)", pages: "PDF p. 303" },
    title: L("სიზმრისეული ორაკული: ბოლო ლუკმა", "Dream oracle: the last morsel", "Сновидческий оракул: последний кусок"),
    purpose: L("სიზმარში მოლაპარაკე ფიგურისგან პასუხი „კი“ ან „არა“.", "A “yes” or “no” answer from a figure speaking in a dream.", "Ответ «да» или «нет» от фигуры, говорящей во сне."),
    timing: L("ღამით, დაძინების წინ.", "At night, before sleep.", "Ночью, перед сном."),
    materials: L("ვახშმის ბოლო ლუკმა; ღვინო; ლამპარი.", "The last morsel of your meal; wine; a lamp.", "Последний кусок еды; вино; лампа."),
    steps: [
      L("აიღე საჭმლის ბოლო ლუკმა და აჩვენე ლამპარს; ჩვენებისას წარმოთქვი მოხმობა.", "Take your last morsel of food and show it to the lamp, saying the invocation as you do.", "Возьми последний кусок еды и покажи его лампе, произнося при этом призывание."),
      L("შემდეგ დაღეჭე ლუკმა, ზემოდან დალიე ღვინო და დაიძინე ისე, რომ არავის ელაპარაკო.", "Then chew the morsel, drink wine on top of it, and go to sleep without speaking to anyone.", "Затем разжуй кусок, запей вином и ложись спать, ни с кем не разговаривая."),
      L("ნიშანი: თუ საქმე „ნებადართულია“, სიზმარში გამოჩნდება კურტიზანი; თუ არა — ჯარისკაცი.", "The sign: if the matter is granted, a courtesan appears in the dream; if not, a soldier.", "Знак: если дело «дозволено», во сне явится куртизанка; если нет — солдат."),
    ],
    gaps: [
      L("მოხმობის ტექსტი პაპირუსში დაზიანებულია — მხოლოდ ფრაგმენტები და სახელი LAMPSYS იკითხება. დაკარგულ ნაწილს არ ვავსებთ.", "The invocation is damaged in the papyrus — only fragments and the name LAMPSYS survive. We do not fill in what is lost.", "Текст призывания в папирусе повреждён — сохранились лишь фрагменты и имя LAMPSYS. Утраченное мы не дополняем."),
    ],
  },
  {
    id: "shr-2-123-childbirth", category: "protection", cls: "B",
    source: { ...SHR, ref: "Second Firmament, eighth step, 2:123–27", pages: "54–55" },
    title: L("მშობიარის და ახალშობილის დაცვის ამულეტი", "Amulet protecting a woman in childbirth and her child", "Амулет для защиты роженицы и младенца"),
    purpose: L("„ბოროტი სულის“ განდევნა, რომ არ მიეკაროს მშობიარე ქალს და არ მოკლას ბავშვი.", "To drive off an “evil spirit” so that it does not come to a woman in childbirth or kill her child.", "Отогнать «злого духа», чтобы он не приблизился к роженице и не убил ребёнка."),
    timing: L("ორსულობამდე — ოქროს ფირფიტა; მშობიარობისას — ოთხი ვერცხლის ფირფიტა.", "Before the pregnancy — the gold lamella; at the time of birth — four silver lamellae.", "До беременности — золотая пластинка; во время родов — четыре серебряные."),
    materials: L("ოქროს ფირფიტა; ვერცხლის მილისებრი ბუდე; ოთხი ვერცხლის ფირფიტა.", "A gold lamella; a silver tubular case; four silver lamellae.", "Золотая пластинка; серебряный трубчатый футляр; четыре серебряные пластинки."),
    steps: [
      L("ორსულობამდე ოქროს ფირფიტაზე დაწერე მეორე ცის მერვე საფეხურის ანგელოზთა სახელები.", "Before the pregnancy, write the names of the angels of the eighth step of the Second Firmament on a gold lamella.", "До беременности напиши на золотой пластинке имена ангелов восьмой ступени Второго небосвода."),
      L("ჩადე ვერცხლის მილისებრ ბუდეში; ქალი მას ატარებს.", "Place it in a silver tubular case; the woman wears it.", "Помести её в серебряный трубчатый футляр; женщина носит его."),
      L("მშობიარობისას იგივე სახელები დაწერე ოთხ ვერცხლის ფირფიტაზე და დადე სახლის ოთხ მხარეს.", "At the time of birth, write the same names on four silver lamellae and place them at the four sides of the house.", "Во время родов напиши те же имена на четырёх серебряных пластинках и положи их по четырём сторонам дома."),
    ],
    gaps: [
      L("ანგელოზთა სახელები ებრაულ ტექსტშია; მორგანის თარგმანი დაცულია, ამიტომ სიას არ ვაქვეყნებთ. მთარგმნელის შენიშვნით, მე-16 „სახელი“ შესაძლოა სახელი კი არა, მათი დიდებულების აღწერაა.", "The angels' names are in the Hebrew text; Morgan's translation is under copyright, so we do not publish the list. The translator notes that the 16th “name” may be a description of their majesty rather than a name.", "Имена ангелов — в еврейском тексте; перевод Моргана защищён, поэтому список не публикуем. Переводчик отмечает, что 16-е «имя», возможно, описание их величия, а не имя."),
      L("„ოთხი მხარე“ — მთარგმნელის აზრით, ალბათ ოთხი კედლის შუა და არა კუთხეები.", "“Four sides” — in the translator's view probably the middle of the four walls, not the corners.", "«Четыре стороны» — по мнению переводчика, вероятно, середина четырёх стен, а не углы."),
      L("ეს ისტორიული ტექსტია და სამედიცინო დახმარებას არ ცვლის.", "This is a historical text and does not replace medical care.", "Это исторический текст, он не заменяет медицинскую помощь."),
    ],
  },
  {
    id: "shr-4-43-sun-night", category: "invocation", cls: "B",
    source: { ...SHR, ref: "Fourth Firmament, 4:43–61", pages: "70–71" },
    title: L("მზის ხილვა ღამით", "Seeing the Sun at night", "Видение Солнца ночью"),
    purpose: L("ღამით, ჩრდილოეთით მიმავალი მზის ხილვა და მისთვის კითხვის დასმა „ღრმა საიდუმლოებებზე“.", "To see the Sun at night on his course in the north and to ask him about “the secret of the depths”.", "Увидеть Солнце ночью на его пути на севере и спросить его о «тайне глубин»."),
    timing: L("სამკვირიანი განწმენდის შემდეგ, ღამის მესამე საათზე.", "After three weeks of purification, in the third hour of the night watches.", "После трёх недель очищения, в третий час ночной стражи."),
    materials: L("თეთრი სამოსი.", "White garments.", "Белые одежды."),
    steps: [
      L("სამი კვირა „დღეებისა“ განიწმინდე ყოველგვარი უწმინდური საჭმლისა და სასმლისგან და ყოველი უწმინდური რამისგან.", "For three weeks of days purify yourself from all impure food and drink and from every unclean thing.", "Три недели дней очищайся от всякой нечистой пищи и питья и от всего нечистого."),
      L("ღამის მესამე საათზე, თეთრ სამოსში გახვეული, 21-ჯერ წარმოთქვი მზის სახელი და იმ ანგელოზთა სახელები, რომლებიც მას ღამით მიუძღვიან.", "In the third hour of the night, wrapped in white garments, say twenty-one times the name of the Sun and the names of the angels who lead him at night.", "В третий час ночи, облачившись в белое, произнеси двадцать один раз имя Солнца и имена ангелов, ведущих его ночью."),
      L("შემდეგ წარმოთქვი ფიცით მიმართვა ჰაერში მფრენ ანგელოზებს — ღვთის სახელებით, რომ გიჩვენონ მზე მის ძალაში.", "Then say the adjuration to the angels who fly through the air of the firmament — by the names of God — that they show you the Sun in his power.", "Затем произнеси заклятие к ангелам, летящим в воздухе небосвода, — именами Бога, — чтобы они показали тебе Солнце в его силе."),
      L("ტექსტის მიხედვით, ამის შემდეგ ჩრდილოეთიდან ქუხილი გაისმის და ელვის მსგავსი სინათლე გამოჩნდება; მხილველი პირქვე ემხობა და ლოცულობს „წმინდა ჰელიოსს“.", "According to the text, a peal of thunder is then heard from the north and something like lightning appears; the seer falls on his face and prays to “Holy Helios”.", "По тексту, затем с севера слышен раскат грома и появляется нечто подобное молнии; видящий падает ниц и молится «Святому Гелиосу»."),
    ],
    gaps: [
      L("მზისა და ღამის ანგელოზთა სახელები წინა სტრიქონებშია; თარგმანი დაცულია და მათ არ ვაქვეყნებთ.", "The names of the Sun and of the night angels are in the preceding lines; the translation is under copyright and we do not publish them.", "Имена Солнца и ночных ангелов — в предыдущих строках; перевод защищён, мы их не публикуем."),
      L("ლოცვა ჰელიოსისადმი ებრაულ ტექსტში ბერძნულიდანაა გადაწერილი — ეს გვიანანტიკური სინკრეტიზმის ცნობილი მაგალითია.", "The prayer to Helios is transliterated Greek within the Hebrew text — a well-known example of late-antique syncretism.", "Молитва Гелиосу — транслитерированный греческий внутри еврейского текста — известный пример позднеантичного синкретизма."),
    ],
  },
  {
    id: "shr-1-160-love", category: "invocation", cls: "B", archival: true,
    source: { ...SHR, ref: "First Firmament, fifth encampment, 1:160–69", pages: "36–37" },
    title: L("„მთვარესთან და ვარსკვლავებთან ლაპარაკი“ (სასიყვარულო შებოჭვა)", "“Speaking with the Moon and stars” (love binding)", "«Разговор с Луной и звёздами» (любовное привязывание)"),
    purpose: L("სხვა ადამიანის გულის იძულებითი „მიბმა“ — სათაური „მთვარესთან ლაპარაკია“, შინაარსი კი სასიყვარულო შელოცვა.", "To bind another person's heart against their will — the heading speaks of “speaking with the Moon”, but the content is a love compulsion.", "Принудительно «привязать» сердце другого человека — заголовок говорит о «разговоре с Луной», а содержание — любовное принуждение."),
    steps: [],
    gaps: [
      L("არქივში მხოლოდ ისტორიული ჩანაწერია: რიტუალი სხვა ადამიანის ნებას აიძულებს და ცხოველის მოკვლას მოითხოვს. ასეთი რიტუალების ნაბიჯებს არ ვაქვეყნებთ.", "Kept as a historical record only: the rite seeks to override another person's will and requires killing an animal. We do not publish steps for such rites.", "Только историческая запись: ритуал направлен на подавление воли другого человека и требует убийства животного. Шаги таких ритуалов мы не публикуем."),
      L("ისტორიულად საინტერესოა, რომ იგივე ტიპის სასიყვარულო შელოცვები ბერძნულ მაგიურ პაპირუსებშიც გვხვდება.", "Historically notable: love compulsions of the same type also appear in the Greek Magical Papyri.", "Исторически примечательно: любовные принуждения того же типа встречаются и в греческих магических папирусах."),
    ],
  },
  {
    id: "sword-preparation", category: "preparation", cls: "B",
    source: { ...SWORD, ref: "Part I, the angels' instruction to Moses", pages: "PDF pp. 3–7" },
    title: L("„მახვილის“ გამოყენებისთვის სამდღიანი მომზადება", "The three-day preparation for using the “Sword”", "Трёхдневная подготовка к использованию «Меча»"),
    purpose: L("განწმენდა, რის შემდეგაც, ტექსტის მიხედვით, „მახვილის“ — ღვთის სახელების გრძელი ფორმულის — გამოყენება შეიძლება.", "Purification after which, according to the text, the “Sword” — a long formula of divine names — may be used.", "Очищение, после которого, по тексту, можно пользоваться «Мечом» — длинной формулой божественных имён."),
    timing: L("სამი დღე.", "Three days.", "Три дня."),
    materials: L("ტყავი და მელანი (სახელების ჩასაწერად).", "Leather and ink (for writing the names).", "Кожа и чернила (для записи имён)."),
    steps: [
      L("სამი დღით ადრე განთავისუფლდი შემთხვევითი „წაბილწვისა“ და ყოველივე უწმინდურისგან.", "Three days beforehand, free yourself from accidental pollution and from everything unclean.", "За три дня освободись от случайной нечистоты и от всего нечистого."),
      L("ჭამე და სვი მხოლოდ საღამოობით, ერთხელ; პური — წმინდა ადამიანის ხელიდან, ან ჯერ ხელი მარილით დაიბანე (მთარგმნელს „მარილი“ საეჭვოდ მიაჩნია); სვი მხოლოდ წყალი.", "Eat and drink once, each evening; bread from a pure man, or first wash your hands in salt (the translator marks “salt” as uncertain); drink only water.", "Ешь и пей один раз, вечером; хлеб — от чистого человека, или сначала омой руки солью (переводчик помечает «соль» как сомнительное); пей только воду."),
      L("არავინ უნდა იცოდეს შენი განზრახვა — ტექსტის თქმით, ეს საიდუმლოებები მხოლოდ ფარულად სრულდება.", "No one may know your intention — the text says these mysteries are practised only in secret.", "Никто не должен знать о твоём намерении — по тексту, эти тайны совершаются лишь втайне."),
      L("პირველ დღეს ერთხელ (და მეტი არა) იბანავე; ლოცულობ დღეში სამჯერ და ყოველი ლოცვის შემდეგ ამბობ კურთხევას (ქვემოთ).", "On the first day bathe once and no more; pray three times daily and after each prayer say the Blessing (below).", "В первый день омойся один раз, не более; молись трижды в день и после каждой молитвы произноси благословение (ниже)."),
      L("სამი დღის განმავლობაში ტყავზე მელნით დაწერილ სახელებს თან ატარებ და ლოცვის წინ და მერე წარმოთქვამ.", "During the three days carry the names written in ink on leather and invoke them before and after prayer.", "В течение трёх дней носи с собой имена, написанные чернилами на коже, и призывай их до и после молитвы."),
    ],
    words: [
      { label: L("კურთხევა (დასაწყისი)", "The Blessing (opening)", "Благословение (начало)"), text: "Blessed art thou, QWSYM, O Lord our God, King of the Universe, who openest the gates of the East and cleavest the windows of the firmament of the Orient, and givest light to the whole world and its inhabitants, with the multitude of His mercies, with His mysteries and secrets, and teachest Thy people Thy secrets and mysteries…" },
    ],
    gaps: [
      L("სახელების სრული სია ტექსტში არ არის გადმოცემული — გამომცემელი წერს, რომ დანარჩენი H, Waw და Yod ასოების „გიგანტური რიგია“. ჩვენც არ ვავსებთ.", "The full list of names is not reproduced — the editor notes that the rest is a “gigantic string” of the letters H, Waw and Yod. We do not fill it in either.", "Полный список имён не воспроизведён — издатель пишет, что остальное — «гигантская цепочка» букв Хе, Вав и Йуд. Мы тоже не дополняем."),
      L("ციფრულ გამოცემაში გასტერის ტექსტს რედაქტორის ჩანართები ერთვის (ფრჩხილებში); ორიგინალის გვერდები გამოცემაში დაკარგულია, ამიტომ PDF-ის გვერდს ვუთითებთ.", "The digital edition adds editorial insertions (in brackets) to Gaster's text; the original page numbers are lost, so we cite the PDF page.", "В цифровом издании к тексту Гастера добавлены вставки редактора (в скобках); исходные страницы утеряны, поэтому указываем страницу PDF."),
    ],
  },
  {
    id: "sword-ii-8-dream", category: "divination", cls: "B",
    source: { ...SWORD, ref: "Part II, no. 8", pages: "PDF p. 23" },
    title: L("ცნობის მიღება სიზმრით", "To get information through a dream", "Получить сведения через сон"),
    purpose: L("სიზმარში ცნობის მიღება.", "To receive information in a dream.", "Получить сведения во сне."),
    materials: L("ბალზამი; პაპირუსი („ხარტის ჰიერატიკონ“); ლამპარი; ზეთისხილის ჯოხი.", "Balm; papyrus (“khartis hieratikon”); a light; a stick of olive wood.", "Бальзам; папирус («хартис иератикон»); светильник; палочка оливкового дерева."),
    steps: [
      L("ბალზამით დაწერე პაპირუსზე „მახვილი“.", "With balm, write the “Sword” on papyrus.", "Бальзамом напиши «Меч» на папирусе."),
      L("სინათლის წინ წარმოთქვი „მახვილი“.", "Recite the “Sword” in front of a light.", "Произнеси «Меч» перед светильником."),
      L("სინათლე ზეთისხილის ჯოხით ჩააქრე და დაწექი.", "Put out the light with a stick of olive wood and lie down.", "Погаси свет палочкой оливкового дерева и ложись."),
    ],
    gaps: [
      L("ტექსტი ცალსახად არ ამბობს, რა იწერება პაპირუსზე — „მახვილი“ (მთლიანი ფორმულა) თუ მისი ნაწილი.", "The text does not say unambiguously what is written on the papyrus — the whole “Sword” formula or part of it.", "Текст не говорит однозначно, что пишется на папирусе — вся формула «Меча» или её часть."),
      L("სამდღიანი მომზადება (იხ. ზემოთ) „მახვილის“ ყოველი გამოყენების წინაპირობაა.", "The three-day preparation (above) is the precondition for any use of the “Sword”.", "Трёхдневная подготовка (выше) — условие любого использования «Меча»."),
    ],
  },
  {
    id: "arbatel-21-olympic", category: "invocation", cls: "B",
    source: { ...ARB, ref: "Aphorism 21 (Second Septenary)", pages: "194–195" },
    title: L("ოლიმპიური სულის მოხმობა", "Calling an Olympic Spirit", "Призыв олимпийского духа"),
    purpose: L("„ოლიმპიური სულისგან“ (ცის შვიდი მმართველიდან ერთ-ერთი — არატრონი, ბეთორი, ფალეგი, ოხი, ჰაგითი, ოფიელი, ფული) სწავლება ან დახმარება.", "Teaching or help from an Olympic Spirit (one of the seven governors of the heavens — Aratron, Bethor, Phaleg, Och, Hagith, Ophiel, Phul).", "Наставление или помощь от олимпийского духа (одного из семи правителей неба — Аратрон, Бетор, Фалег, Ох, Хагит, Офиэль, Фул)."),
    timing: L("მზის ამოსვლის დაკვირვებით, სულის „ბუნების“ შესაბამის დღესა და საათზე (მაგ., არატრონი — შაბათის პირველ საათზე, აფორიზმი 16).", "Observing the sunrise of that day and the nature of the Spirit (e.g. Aratron appears in the first hour of Saturday, Aphorism 16).", "Наблюдая восход Солнца в тот день и природу духа (напр., Аратрон является в первый час субботы, афоризм 16)."),
    steps: [
      L("დააკვირდი იმ დღის მზის ამოსვლას და გაარკვიე, რა „ბუნებისაა“ სასურველი სული (მისი პლანეტა — პლანეტარული საათები ამ საიტის საკურთხევლის გვერდზეა).", "Observe the sunrise of that day and determine the nature of the Spirit you desire (its planet — planetary hours are on this site's Sanctuary page).", "Наблюдай восход Солнца того дня и определи природу желаемого духа (его планету — планетарные часы есть на странице Святилища)."),
      L("წარმოთქვი ლოცვა (ქვემოთ).", "Say the prayer (below).", "Произнеси молитву (ниже)."),
      L("სული არ შეაჩერო სრულ საათზე მეტხანს, თუ ის შენდამი „შინაურულად“ არ არის განწყობილი.", "Do not detain the Spirit longer than a full hour, unless he is familiarly attached to you.", "Не удерживай духа дольше полного часа, если он не расположен к тебе «по-домашнему»."),
      L("გაუშვი დამშვიდობების სიტყვებით (ქვემოთ).", "Dismiss him with the words of licence (below).", "Отпусти его словами прощания (ниже)."),
    ],
    words: [
      { label: L("ლოცვა (მართლწერა განახლებულია)", "The prayer (spelling modernised)", "Молитва (орфография осовременена)"), text: "Omnipotent and eternal God, who hast ordained the whole creation for thy praise and glory, and for the salvation of man, I beseech thee that thou wouldst send thy Spirit N. N. of the solar order, who shall inform and teach me those things which I shall ask of him; or, that he may bring me medicine against the dropsy, &c. Nevertheless not my will be done, but thine, through Jesus Christ thy only begotten Son, our Lord. Amen." },
      { label: L("გაშვება", "The licence to depart", "Отпускание"), text: "Forasmuch as thou camest in peace, and quietly, and hast answered unto my petitions; I give thanks unto God, in whose Name thou camest: and now thou mayst depart in peace unto thy orders; and return to me again when I shall call thee by thy name, or by thy order, or by thy office, which is granted from the Creator. Amen." },
    ],
    gaps: [
      L("„მზის რიგი“ და „წყალმანკის წამალი“ ლოცვაში მაგალითებია — საჭიროა სულის რიგისა და თხოვნის ჩანაცვლება.", "“Of the solar order” and “medicine against the dropsy” are examples in the prayer, to be replaced by the Spirit's order and the request.", "«Солнечного чина» и «лекарство от водянки» — примеры в молитве, их заменяют чином духа и просьбой."),
      L("ტექსტი ხაზს უსვამს, რომ მაგი უნდა იყოს ღვთისმოშიში, პატიოსანი და „სიბრძნის გარდა არაფრის მოსურნე“ (აფ. 21-ის დასაწყისი). სულების ნიშნები ჯერ არ არის გადმოტანილი.", "The text stresses that the magician must be godly, honest and “covetous of nothing but wisdom” (start of Aph. 21). The Spirits' characters are not yet reproduced.", "Текст подчёркивает, что маг должен быть благочестивым, честным и «не жаждущим ничего, кроме мудрости» (начало аф. 21). Знаки духов пока не воспроизведены."),
      L("ტექსტი სკანის OCR-ით არის წაკითხული; ძველი „ſ“ შეცვლილია „s“-ით.", "Read from the scan's OCR; the old long “ſ” is rendered as “s”.", "Прочитано по OCR скана; старое длинное «ſ» передано как «s»."),
    ],
  },
  {
    id: "heptameron-working", category: "invocation", cls: "C",
    source: { work: "Heptameron, or Magical Elements (attr. Peter de Abano)", edition: "tr. Robert Turner, London 1655 (in Agrippa's Fourth Book; Askin facsimile)", publicDomain: true, ref: "Of the manner of working", pages: "81–82" },
    title: L("მუშაობის წესი (ჰეპტამერონი)", "The manner of working (Heptameron)", "Порядок работы (Гептамерон)"),
    purpose: L("კვირის დღის ანგელოზების მოხმობა წრეში — ჰეპტამერონის ძირითადი ოპერაცია.", "Calling the angels of the day of the week into the Circle — the core operation of the Heptameron.", "Призыв ангелов дня недели в Круг — основная операция Гептамерона."),
    timing: L("სამდღიანი განწმენდის შემდეგ; ანგელოზები და შელოცვა — ოპერაციის დღის შესაბამისი (დღეების ცხრილი ჰეპტამერონშივეა).", "After three days of purification; the angels and the conjuration follow the day of the operation (the table of days is in the Heptameron itself).", "После трёх дней очищения; ангелы и заклинание — по дню операции (таблица дней — в самом Гептамероне)."),
    materials: L("თიხის ჭურჭელი ცეცხლით; სურნელები; წიგნი; სამოსი და პენტაკლი; ხმალი, რომლის ერთ მხარეს წერია AGLA, მეორეზე — ON; ნაკურთხი წყალი.", "An earthen vessel of fire; perfumes; the book; the garment and pentacle; a sword with AGLA written on one side and ON on the other; holy water.", "Глиняный сосуд с огнём; благовония; книга; одеяние и пентакль; меч с надписью AGLA на одной стороне и ON на другой; святая вода."),
    steps: [
      L("ოსტატი სამი სრული დღე მარხულობს, ინახავს უბიწოებას და თავს იკავებს ყოველგვარი ფუფუნებისგან.", "For three whole days the Master fasts, keeps chastity and abstains from all luxury.", "Три полных дня Мастер постится, хранит целомудрие и воздерживается от всякой роскоши."),
      L("პროცესია: ერთი მსახური ცეცხლიან ჭურჭელს და სურნელებს ატარებს, მეორე — წიგნს, მესამე — სამოსსა და პენტაკლს, ოსტატი — ხმალს; გზაში ოსტატი ლიტანიებს კითხულობს, მსახურები პასუხობენ.", "Procession: one servant carries the vessel of fire and the perfumes, another the book, another the garment and pentacle, and the Master the sword; on the way the Master reads litanies, the servants answering.", "Шествие: один слуга несёт сосуд с огнём и благовония, другой — книгу, третий — одеяние и пентакль, Мастер — меч; по пути Мастер читает литании, слуги отвечают."),
      L("ადგილზე ხაზავს წრეს (წინა თავის მიხედვით) და აპკურებს ნაკურთხ წყალს სიტყვებით „Asperges me, Domine…“.", "At the place he draws the Circle (as taught in the previous chapter) and sprinkles it with holy water, saying “Asperges me, Domine…”.", "На месте он чертит Круг (по предыдущей главе) и кропит его святой водой со словами «Asperges me, Domine…»."),
      L("სუფთა სამოსით, პენტაკლებითა და სურნელებით შედის წრეში და იხმობს ოთხი მხარის ანგელოზებს, რომლებიც კვირის შვიდ დღეს, შვიდ პლანეტას, ფერებსა და მეტალებს მართავენ; მუხლმოყრილი ამბობს მოკლე ლოცვას (ქვემოთ).", "Clothed in pure garments, with pentacles and perfumes, he enters the Circle and calls the angels of the four quarters who govern the seven planets, the seven days, colours and metals; kneeling, he says the short prayer (below).", "В чистых одеждах, с пентаклями и благовониями он входит в Круг и призывает ангелов четырёх сторон, управляющих семью планетами, семью днями, цветами и металлами; преклонив колени, произносит краткую молитву (ниже)."),
      L("შემდეგ იხმობს იმ დღის ჰაერის ანგელოზებს ოთხი მხრიდან და წრეში ჩაწერილ ყველა სახელს; წარმოთქვამს ფიცით მიმართვას ღვთის სახელებით (Hagios, Ischyros, Athanatos, Agla, On, Tetragrammaton…).", "Then he calls the angels of the air ruling that day from the four quarters, and all the names written in the Circle, and says the adjuration by the names of God (Hagios, Ischyros, Athanatos, Agla, On, Tetragrammaton…).", "Затем он призывает ангелов воздуха этого дня с четырёх сторон и все имена, написанные в Круге, и произносит заклятие именами Бога (Hagios, Ischyros, Athanatos, Agla, On, Tetragrammaton…)."),
      L("ბოლოს კითხულობს დღისთვის განკუთვნილ შელოცვას. თუ სულები „ჯიუტობენ“, ტექსტი შემდგომ ექსორციზმებს გვთავაზობს.", "Finally he reads the conjuration assigned to the day. If the spirits are obstinate, the text supplies further exorcisms.", "Наконец он читает заклинание, назначенное на этот день. Если духи «упорствуют», текст даёт дальнейшие экзорцизмы."),
    ],
    words: [
      { label: L("მოკლე ლოცვა (ლათინური)", "Short prayer (Latin)", "Краткая молитва (латынь)"), text: "O Angeli supradicti, estote adjutores meae petitioni, et in adjutorium mihi, in meis rebus et petitionibus." },
    ],
    gaps: [
      L("დღეების ანგელოზები, ფერები, მეტალები და შელოცვები ჰეპტამერონის შემდეგ თავებშია; წრის შედგენა — წინა თავში. აქ ჯერ არ არის გადმოტანილი.", "The angels, colours, metals and conjurations of each day are in the following chapters of the Heptameron; the composition of the Circle in the preceding one. Not yet reproduced here.", "Ангелы, цвета, металлы и заклинания каждого дня — в следующих главах Гептамерона; построение Круга — в предыдущей. Здесь пока не воспроизведены."),
      L("„სულიწმიდის მესა“ ხმალზე — კათოლიკური ლიტურგიის ელემენტია; ტექსტი არ აზუსტებს, ვინ და როგორ აღავლენს მას.", "The “Mass of the Holy Ghost” said over the sword is a Catholic liturgical element; the text does not specify who says it or how.", "«Месса Святого Духа» над мечом — элемент католической литургии; текст не уточняет, кто и как её служит."),
      L("მიკუთვნება პეტრე აბანოელისადმი (1250–1317) სადავოა: გამოცემის რედაქტორი მას შესაძლებლად თვლის, ბევრი მკვლევარი — ფსევდოეპიგრაფად. რედაქტორის თქმით, ტექსტი შესაძლოა პირველად ვენეციაში, 1496 წელს დაიბეჭდა, 1565 წლიდან კი აგრიპასთან ერთად გამოდიოდა.", "The attribution to Peter of Abano (1250–1317) is disputed: the edition's editor thinks it possible, many scholars treat it as pseudepigraphic. According to the editor, it may first have been printed at Venice in 1496, and from 1565 it was bound with Agrippa.", "Атрибуция Петру Абанскому (1250–1317) спорна: редактор издания считает её возможной, многие исследователи — псевдоэпиграфической. По словам редактора, текст, возможно, впервые напечатан в Венеции в 1496 году, а с 1565 года издавался вместе с Агриппой."),
    ],
  },
  {
    id: "pgm-vii-215-aphrodite", category: "favour", cls: "A",
    source: { ...PGM, ref: "PGM VII. 215–18 (tr. H. Martin, Jr.)", pages: "PDF p. 167" },
    title: L("აფროდიტეს „სტელა“: მეგობრობა, კეთილგანწყობა, წარმატება", "The “Stele” of Aphrodite: friendship, favour, success", "«Стела» Афродиты: дружба, благосклонность, успех"),
    purpose: L("მეგობრობის, კეთილგანწყობის, წარმატებისა და მეგობრების მოპოვება.", "To gain friendship, favour, success and friends.", "Обрести дружбу, благосклонность, успех и друзей."),
    materials: L("კალის ფირფიტა; ბრინჯაოს საჭრეთელი.", "A strip of tin; a bronze stylus.", "Оловянная пластинка; бронзовый стилус."),
    steps: [
      L("კალის ფირფიტაზე ბრინჯაოს საჭრეთელით ამოკვეთე პაპირუსში მოცემული ნიშნები.", "Engrave the characters given in the papyrus on a strip of tin with a bronze stylus.", "Вырежи на оловянной пластинке бронзовым стилусом знаки, данные в папирусе."),
      L("ატარე თან; ტექსტის მოთხოვნით, ტარებისას „სუფთა“ უნდა იყო.", "Carry it with you; the text requires that you be “pure” while carrying it.", "Носи с собой; текст требует, чтобы ты был «чист», нося её."),
    ],
    gaps: [
      L("ნიშნები პაპირუსში ნახატადაა და თარგმანში ტექსტად არ არის გადმოცემული — ჯერ არ გვაქვს. „სიწმინდე“ არ არის დაზუსტებული.", "The characters are a drawing in the papyrus and are not given as text in the translation — we do not have them yet. “Purity” is not specified.", "Знаки в папирусе даны рисунком и в переводе не переданы текстом — у нас их пока нет. «Чистота» не уточнена."),
      L("კალა ტრადიციულად იუპიტერის მეტალია (იხ. ატლასი), მაგრამ პაპირუსი ამ ფირფიტას აფროდიტეს უკავშირებს.", "Tin is traditionally Jupiter's metal (see the Atlas), yet the papyrus ties this plate to Aphrodite.", "Олово традиционно — металл Юпитера (см. Атлас), но папирус связывает эту пластинку с Афродитой."),
    ],
  },
  {
    id: "sword-ii-9-favour", category: "favour", cls: "B",
    source: { ...SWORD, ref: "Part II, no. 9", pages: "PDF p. 23" },
    title: L("დიდ ადამიანთან მისვლა: ვარდის ზეთი", "Going before a great man: rose oil", "Идти к великому человеку: розовое масло"),
    purpose: L("რომ „დიდმა ადამიანმა“ (მმართველმა, მოსამართლემ, უფროსმა) მოგისმინოს.", "That a “great man” (a ruler, judge or superior) will hearken to you.", "Чтобы «великий человек» (правитель, судья, начальник) тебя выслушал."),
    materials: L("ვარდის ზეთი.", "Rose oil.", "Розовое масло."),
    steps: [
      L("აიღე ვარდის ზეთი და მასზე წარმოთქვი „მახვილი“.", "Take rose oil and repeat the “Sword” over it.", "Возьми розовое масло и произнеси над ним «Меч»."),
      L("ზეთი წაისვი ხელებსა და სახეზე და ისე წადი.", "Anoint your hands and face with it, and go.", "Помажь им руки и лицо — и иди."),
    ],
    words: [{ label: L("ტექსტი (გასტერი)", "Text (Gaster)", "Текст (Гастер)"), text: "If thou wishest to go to a great man, take rose-oil, repeat the \"Sword\" over the oil, and anoint thy hands and face with it, and he will hearken unto thee." }],
    gaps: [
      L("„მახვილი“ ღვთის სახელების გრძელი ფორმულაა, რომლის სრული ტექსტი გამოცემაში არ არის; წინაპირობაა სამდღიანი მომზადება (იხ. ზემოთ).", "The “Sword” is a long formula of divine names whose full text is not in the edition; the three-day preparation (above) is its precondition.", "«Меч» — длинная формула божественных имён, полного текста которой нет в издании; условие — трёхдневная подготовка (выше)."),
    ],
  },
  {
    id: "albertus-aetites-love", category: "love", cls: "C",
    source: { ...ALB, ref: "Book of stones: “If thou wilt engender love between any two”", pages: "PDF p. 46" },
    title: L("არწივის ქვა: სიყვარული ცოლ-ქმარს შორის", "The eagle-stone: love between husband and wife", "Орлиный камень: любовь между мужем и женой"),
    purpose: L("სიყვარულის გაძლიერება ცოლსა და ქმარს შორის — ორმხრივი, უკვე არსებულ კავშირში.", "To strengthen love between husband and wife — mutual, within an existing bond.", "Укрепить любовь между мужем и женой — взаимную, в уже существующем союзе."),
    materials: L("აეტიტი („არწივის ქვა“) — წყაროს აღწერით, მეწამული ფერის ქვა, რომლის შიგნითაც სხვა ქვა ჟღარუნებს.", "Aetites (the “eagle-stone”) — in the source's description, a purple stone with another stone rattling inside it.", "Аэтит («орлиный камень») — по описанию источника, пурпурный камень, внутри которого гремит другой камень."),
    steps: [
      L("წყაროს მიხედვით, ქვა მარცხენა მხარზე ჩამოკიდებული უნდა ატარონ — ეს „აგროვებს სიყვარულს ქმარსა და ცოლს შორის“.", "According to the source, the stone is hung on the left shoulder — this “gathers love between the husband and the wife”.", "По источнику, камень подвешивают на левое плечо — это «собирает любовь между мужем и женой»."),
    ],
    gaps: [
      L("ტექსტი გოთური შრიფტის სკანიდანაა და OCR ცუდად იკითხება — ფაქსიმილესთან შესამოწმებელია.", "The text comes from a black-letter scan and the OCR is poor — to be checked against the facsimile.", "Текст из скана готическим шрифтом, OCR плохой — нужно сверить с факсимиле."),
      L("იქვე წყარო ქვას ორსულებისთვის „სასარგებლოდ“ თვლის — ეს შუა საუკუნეების რწმენაა და არა სამედიცინო რჩევა.", "The same passage calls the stone “profitable” to pregnant women — a medieval belief, not medical advice.", "Там же источник называет камень «полезным» беременным — это средневековое поверье, а не медицинский совет."),
    ],
  },
  {
    id: "albertus-favour-honour", category: "favour", cls: "C",
    source: { ...ALB, ref: "Book of stones: “If thou wilt have favour and honour”", pages: "PDF p. 40" },
    title: L("ქვა კეთილგანწყობისა და პატივისთვის", "A stone for favour and honour", "Камень для благосклонности и почёта"),
    purpose: L("კეთილგანწყობა, პატივი და — „ძველი ფილოსოფოსების“ თქმით — მჭევრმეტყველება.", "Favour, honour and — according to “the ancient philosophers” — eloquence.", "Благосклонность, почёт и — по словам «древних философов» — красноречие."),
    steps: [
      L("წყარო ასახელებს ქვას, რომელიც კეთილგანწყობასა და პატივს „აძლევს“ მის მატარებელს.", "The source names a stone that “gives” favour and honour to whoever carries it.", "Источник называет камень, который «даёт» благосклонность и почёт носящему его."),
    ],
    gaps: [
      L("ქვის სახელი სკანში ამოუკითხავია, ამიტომ მას არ ვასახელებთ — ფაქსიმილესთან შემოწმებამდე ეს ჩანაწერი არასრულია.", "The stone's name is illegible in the scan, so we do not name it — until checked against the facsimile this entry is incomplete.", "Название камня в скане неразборчиво, поэтому мы его не называем — до сверки с факсимиле запись неполна."),
    ],
  },
  {
    id: "shr-1-170-kindness", category: "favour", cls: "B", archival: true,
    source: { ...SHR, ref: "First Firmament, fifth encampment, 1:170–75", pages: "38" },
    title: L("„სიკეთის გამოწვევა“: კეთილგანწყობა ყველას თვალში", "“Acts of kindness”: favour in the eyes of every man", "«Акты доброты»: благосклонность в глазах каждого"),
    purpose: L("ადამიანების კეთილგანწყობა, სიკეთე და პატივი.", "Favour, kindness and honour from people.", "Благосклонность, доброта и почёт со стороны людей."),
    steps: [],
    gaps: [
      L("მიზანი უწყინარია, მაგრამ რიტუალი წინა რიტუალის ნარჩენ კვერს იყენებს, რომელიც მამლის დაკვლით მზადდება — ამიტომ ნაბიჯებს არ ვაქვეყნებთ. ცხრა დღის განმავლობაში ყოველ განთიადზე სახის დაბანა ღვინით ტექსტის ნაწილია.", "The aim is harmless, but the rite uses the remaining cake of the previous rite, prepared by killing a cock — so we do not publish the steps. Washing the face at dawn for nine days with wine is part of the text.", "Цель безобидна, но ритуал использует оставшуюся лепёшку предыдущего обряда, приготовленную с убийством петуха, — поэтому шаги не публикуем. Омовение лица вином на рассвете девять дней — часть текста."),
    ],
  },
  {
    id: "abramelin-six-moons", category: "preparation", cls: "B",
    source: { ...ABRA, ref: "Book II, ch. VII–IX, XI", pages: "64–77" },
    title: L("აბრამელინის ექვსთვიანი ოპერაცია", "The Abramelin operation of six Moons", "Шестимесячная операция Абрамелина"),
    purpose: L("„წმინდა მფარველი ანგელოზის“ ცოდნა და საუბარი — ლოცვის, განწმენდისა და განმარტოების გზით; დანარჩენი მაგია, წიგნის მიხედვით, მხოლოდ ამის შემდეგაა შესაძლებელი.", "The knowledge and conversation of the Holy Guardian Angel — through prayer, purification and retreat; according to the book, all further magic is possible only after this.", "Познание и беседа со Святым Ангелом-Хранителем — через молитву, очищение и уединение; по книге, вся дальнейшая магия возможна лишь после этого."),
    timing: L("იწყება აღდგომის (პასექის) დღესასწაულის მომდევნო დილით; გრძელდება ექვს მთვარეს (თვეს), სამ ორთვიან ეტაპად. წიგნი დღისა და საათის არჩევას (და პლანეტარულ საათებს) განზრახ უარყოფს.", "Begins on the morning after the Feast of Easter (Passover); lasts six Moons (months), in three two-month phases. The book deliberately rejects the election of day and hour (and planetary hours).", "Начинается утром после праздника Пасхи; длится шесть Лун (месяцев), в три двухмесячных этапа. Книга сознательно отвергает выбор дня и часа (и планетарные часы)."),
    materials: L("ორატორია (სალოცავი ოთახი) ფანჯრით და მიმდებარე ღია ტერასით, რომელიც მდინარის ქვიშით (ორი თითის სისქით) იფარება; ფიჭვის იატაკი; ოთახის შუაში ხის, შიგნით ღრუ საკურთხეველი; ზეითუნის ზეთის ლამპარი; ბრინჯაოს ან ვერცხლის სასაკმეველი; თეთრი სელის პერანგი და ალისფერი აბრეშუმის სამოსი ოქროთი; აბრეშუმის სარტყელი; აბრეშუმისა და ოქროს გვირგვინი; ნუშის ხის ჯოხი. წმინდა ზეთი: მირონი 1 ნაწ., დარიჩინი 2, გალანგალი ½, ზეითუნის ზეთი — მათი წონის ნახევარი. საკმეველი: ლადანი 1, სტაქტე ½, ალოეს ხე ¼ (ან კედარი, ვარდი, ციტრუსი).", "An oratory with a window and an adjoining open terrace covered with river sand two fingers deep; a floor of white pine; in the middle a wooden altar, hollow inside like a cupboard; a lamp of olive oil; a censer of bronze or silver; a white linen tunic and a robe of crimson silk with gold; a silk girdle; a crown of silk and gold; a wand of almond wood. Holy oil: myrrh 1 part, cinnamon 2, galangal ½, olive oil half the weight of these. Perfume: incense 1, storax ½, lign-aloes ¼ (or cedar, rose, citron).", "Молельня (оратория) с окном и примыкающей открытой террасой, засыпанной речным песком на два пальца; пол из белой сосны; посередине деревянный алтарь, полый внутри как шкаф; лампада с оливковым маслом; курильница из бронзы или серебра; белая льняная туника и одеяние из алого шёлка с золотом; шёлковый пояс; венец из шёлка и золота; жезл из миндального дерева. Святое масло: мирра 1 часть, корица 2, калган ½, оливковое масло — половина их веса. Курение: ладан 1, стиракс ½, алойное дерево ¼ (или кедр, роза, цитрон)."),
    steps: [
      L("მომზადება (აღდგომამდე): შეარჩიე ადგილი — ტყეში საკურთხეველი ფიცრულით და ყვავილების ღობით შვიდი ნაბიჯის მანძილზე, ან ქალაქში ორატორია ტერასით (თ. XI). საძინებელი გაწმინდე, შეაბოლე, საწოლი ახალი იყოს.", "Preparation (before Easter): choose the place — in a wood, an altar under a shelter of branches with a hedge of flowers seven paces around; in a town, an oratory with a terrace (ch. XI). Clean and perfume the bedchamber; the bed should be new.", "Подготовка (до Пасхи): выбери место — в лесу алтарь под навесом из ветвей с изгородью из цветов в семи шагах; в городе — молельню с террасой (гл. XI). Вычисти и окури спальню; постель должна быть новой."),
      L("1–2 მთვარე: ყოველ დილით, მზის ამოსვლამდე მეოთხედი საათით ადრე, დაბანილი და სუფთა სამოსით შედი ორატორიაში, გააღე ფანჯარა, დაიჩოქე საკურთხევლის წინ, მადლობა შესწირე, აღიარე ცოდვები და ითხოვე ანგელოზი-მეგზური. იგივე — საღამოს, მზის ჩასვლის შემდეგ. დღეში ორი საათი წმინდა წერილის კითხვა; ზომიერება საჭმელში, სასმელსა და ძილში; შეძლებისდაგვარად განმარტოება.", "Moons 1–2: every morning, a quarter of an hour before sunrise, washed and in fresh clothing, enter the oratory, open the window, kneel before the altar, give thanks, confess your sins and ask for the Angel as your guide. The same in the evening after sunset. Two hours a day of reading Scripture; moderation in food, drink and sleep; retreat as far as possible.", "Луны 1–2: каждое утро за четверть часа до восхода, омывшись и в чистой одежде, войди в молельню, открой окно, преклони колени перед алтарём, возблагодари, исповедуй грехи и проси Ангела-путеводителя. То же вечером после заката. Два часа в день — чтение Писания; умеренность в еде, питье и сне; насколько возможно — уединение."),
      L("3–4 მთვარე: იგივე, მაგრამ ორატორიაში შესვლამდე ხელისა და სახის დაბანა; ლოცვა გახანგრძლივდეს; ყოველ შაბათის წინა დღეს — მთელი სხეულის დაბანა და („კაბალისტური“) მარხვა.", "Moons 3–4: the same, but wash hands and face before entering the oratory; lengthen the prayer; every Sabbath eve wash the whole body and keep the (“Qabalistical”) fast.", "Луны 3–4: то же, но перед входом в молельню омывай руки и лицо; удлиняй молитву; каждый канун субботы — омовение всего тела и («каббалистический») пост."),
      L("5–6 მთვარე: ლოცვა დღეში სამჯერ — დილით, შუადღეს და საღამოს, ყოველ ჯერზე აღსარებით; საკმეველი საკურთხეველზე მუდმივად; ლოცვის ბოლოს წმინდა ანგელოზებს სთხოვე შუამდგომლობა. ყველა საქმე, გარდა მოყვასისადმი სიკეთისა, გადადე; განმარტოება ოჯახისა და მსახურების გარდა.", "Moons 5–6: prayer three times a day — morning, noon and evening, each time with confession; perfume kept on the altar continually; at the end of the prayer ask the holy Angels to intercede. Leave all business except works of charity; shun all society but your family and servants.", "Луны 5–6: молитва трижды в день — утром, в полдень и вечером, каждый раз с исповедью; курение на алтаре постоянно; в конце молитвы проси святых Ангелов о заступничестве. Оставь все дела, кроме дел милосердия; избегай всякого общества, кроме семьи и слуг."),
      L("ავადმყოფობის შემთხვევაში ოპერაცია არ წყდება: ლოცვა საწოლიდან გრძელდება, სანამ ორატორიაში დაბრუნებას შეძლებ.", "If illness prevents you from going to the oratory, the operation is not abandoned: pray from your bed until you can return.", "Если болезнь не пускает в молельню, операция не прерывается: молись в постели, пока не сможешь вернуться."),
    ],
    words: [
      { label: L("რატომ არ აძლევს წიგნი ლოცვის ტექსტს (თ. VII)", "Why the book gives no prayer text (ch. VII)", "Почему книга не даёт текста молитвы (гл. VII)"), text: "It is absolutely necessary that your prayer should issue from the midst of your heart, because simply setting down prayers in writing, the hearing of them will in no way explain unto you how really to pray. This is the reason that I have not wished to give unto you any special form of prayers and orations, so that ye yourselves may learn from and of yourselves how to pray." },
    ],
    gaps: [
      L("გაგრძელება — ანგელოზის ხილვის შვიდი დღე (თ. XIII), სულების მოხმობა (თ. XIV–XVIII) და ოპერატორის წესები (თ. XX) — ცალკე ჩანაწერებადაა ქვემოთ.", "The continuation — the seven days of the Angel's vision (ch. XIII), the convocation of the spirits (ch. XIV–XVIII) and the operator's rules (ch. XX) — are separate entries below.", "Продолжение — семь дней видения Ангела (гл. XIII), созыв духов (гл. XIV–XVIII) и правила оператора (гл. XX) — отдельными записями ниже."),
      L("მეთერსის თარგმანი გვიანდელ ფრანგულ ხელნაწერს ეფუძნება; გერმანული ვერსია (დენი, 2006) ზოგ დეტალში განსხვავდება — ხანგრძლივობა იქ 18 თვეა.", "Mathers translated a later French manuscript; the German version (Dehn, 2006) differs in some details — there the duration is 18 months.", "Мазерс переводил поздний французский манускрипт; немецкая версия (Ден, 2006) расходится в деталях — там срок 18 месяцев."),
    ],
  },
  {
    id: "abramelin-xiii-angel", category: "invocation", cls: "B",
    source: { ...ABRA, ref: "Book II, ch. XIII", pages: "81–85" },
    title: L("აბრამელინი: კურთხევის დღე და მფარველი ანგელოზის ხილვა", "Abramelin: the day of consecration and the vision of the Guardian Angel", "Абрамелин: день освящения и видение Ангела-Хранителя"),
    purpose: L("ექვსთვიანი მომზადების დაგვირგვინება: სამ დღეში ოპერატორი „წმინდა მფარველი ანგელოზის“ ხილვასა და საუბარს იღებს. ეს შვიდდღიანი ციკლის პირველი ნაწილია (1 დღე კურთხევა, 2 დღე ლოცვა და ხილვა; შემდეგ 3 დღე სულების მოხმობა).", "The crown of the six-month preparation: over three days the operator receives the vision and conversation of the Holy Guardian Angel. This is the first part of a seven-day cycle (1 day of consecration, 2 days of prayer and vision; then 3 days of the convocation of the spirits).", "Венец шестимесячной подготовки: за три дня оператор получает видение и беседу Святого Ангела-Хранителя. Это первая часть семидневного цикла (1 день освящения, 2 дня молитвы и видения; затем 3 дня созыва духов)."),
    timing: L("ექვსი მთვარის დასრულების მომდევნო დილით, განთიადამდე. ამ შვიდ დღეს ოპერატორი არავის ელაპარაკება (გარდა ბავშვისა-მხილველისა), ცალკე ცხოვრობს და ზომიერად იკვებება მხოლოდ მზის ჩასვლის შემდეგ.", "The morning after the six Moons are complete, before dawn. During these seven days the operator speaks to no one (except the child-seer), lives apart and eats soberly only after sunset.", "Утром после завершения шести Лун, до рассвета. Все семь дней оператор ни с кем не говорит (кроме ребёнка-провидца), живёт отдельно и скромно ест лишь после заката."),
    materials: L("ორატორია და ტერასა (იხ. ექვსთვიანი ოპერაცია); გლოვის სამოსი; ფერფლი სასაკმევლიდან; ლამპარი; საკმეველი; პატარა კვადრატული ვერცხლის ფირფიტა საკურთხეველზე; თეთრი სამოსი მესამე დღისთვის; სურვილისამებრ — უმანკო ბავშვი-მხილველი (მეთერსის შენიშვნით, საჭირო არ არის, თუ ოპერატორს თავად აქვს ხილვის უნარი).", "The oratory and terrace (see the six-Moon operation); a robe of mourning; ashes from the censer; the lamp; the perfume; a small square plate of silver on the altar; the white vestment for the third day; optionally an innocent child as seer (Mathers notes it is unnecessary if the operator has developed clairvoyance himself).", "Молельня и терраса (см. шестимесячную операцию); траурное одеяние; пепел из курильницы; лампада; курение; маленькая квадратная серебряная пластинка на алтаре; белое одеяние для третьего дня; по желанию — невинный ребёнок-провидец (Мазерс отмечает, что он не нужен, если оператор сам развил ясновидение)."),
    steps: [
      L("1-ლი დღე (კურთხევა): ადექი ადრე, არ დაიბანო და ჩვეულებრივად არ ჩაიცვა — ჩაიცვი გლოვის სამოსი და შედი ფეხშიშველი. სასაკმევლიდან ფერფლი დაიყარე თავზე, აანთე ლამპარი, ცხელი ნახშირი ჩადე სასაკმეველში, გააღე ფანჯრები და დაბრუნდი კართან.", "Day 1 (consecration): rise early; do not wash or put on your ordinary clothes — wear the robe of mourning and enter barefoot. Put ashes from the censer on your head, light the lamp, put hot coals in the censer, open the windows and return to the door.", "День 1 (освящение): встань рано, не умывайся и не надевай обычную одежду — надень траурное одеяние и войди босиком. Посыпь голову пеплом из курильницы, зажги лампаду, положи горячие угли в курильницу, открой окна и вернись к двери."),
      L("კართან პირქვე დაემხე; ბავშვმა საკმეველი დაყაროს და საკურთხევლის წინ დაიჩოქოს. ილოცე მგზნებარედ — წიგნის მიხედვით, ოთახს აღავსებს არაბუნებრივი ნათება და გამოუთქმელი სურნელი.", "Prostrate yourself at the door, face to the ground; the child puts the perfume on the censer and kneels before the altar. Pray with fervour — according to the book, a supernatural splendour fills the room with an inexpressible fragrance.", "Пади ниц у двери; ребёнок кладёт курение в курильницу и встаёт на колени перед алтарём. Молись с жаром — по книге, комнату наполняет сверхъестественное сияние и невыразимое благоухание."),
      L("სთხოვე ანგელოზს, ვერცხლის ფირფიტაზე დაწეროს ნიშანი ან რჩევა. ბავშვი ფირფიტას მოგიტანს — დაწერილი მაშინვე გადაიწერე და ფირფიტა საკურთხეველზე დააბრუნე. გამოდი; ფანჯარა ღია დატოვე, ლამპარი ანთებული; იმ დღეს ორატორიაში აღარ შეხვიდე.", "Ask the Angel to write a sign or counsel on the silver plate. The child brings you the plate — copy at once what is written and return the plate to the altar. Leave; keep the window open and the lamp burning; do not enter the oratory again that day.", "Попроси Ангела написать на серебряной пластинке знак или совет. Ребёнок приносит пластинку — сразу перепиши написанное и верни её на алтарь. Выйди; окно оставь открытым, лампаду горящей; в этот день в молельню больше не входи."),
      L("მე-2 დღე: იმავე გლოვის სამოსით, პირქვე, ორი-სამი საათი ილოცე, რომ ღმერთმა წმინდა ანგელოზთა ხილვა მოგანიჭოს; შემდეგ შუადღეს ერთი საათი და საღამოს — კიდევ.", "Day 2: in the same robe of mourning, prostrate, pray for two or three hours that God may grant you the vision of His holy Angels; then one more hour at noon and again in the evening.", "День 2: в том же траурном одеянии, ниц, молись два-три часа, чтобы Бог даровал видение Своих святых Ангелов; затем ещё час в полдень и снова вечером."),
      L("მე-3 დღე: წინა საღამოს მთელი სხეული დაიბანე. დილით, ფეხშიშველი, ჩაიცვი თეთრი სამოსი, დაიჩოქე საკურთხევლის წინ და მადლობა შესწირე. წიგნის მიხედვით, ამ დღეს ანგელოზი ეცხადება „შეუდარებელი სილამაზით“, გესაუბრება, გასწავლის და აგიხსნის, როგორ დაიმორჩილო ბოროტი სულები. დღე მასთან საუბარში გაატარე და ყველაფერი ჩაიწერე.", "Day 3: the evening before, wash your whole body. In the morning, barefoot, put on the white vestment, kneel before the altar and give thanks. According to the book, on this day the Angel appears “in unequalled beauty”, converses with you, instructs you and explains how to bring the evil spirits into submission. Spend the day in conversation with him and write everything down.", "День 3: накануне вечером омой всё тело. Утром, босиком, надень белое одеяние, встань на колени перед алтарём и возблагодари. По книге, в этот день Ангел является «в несравненной красоте», беседует, наставляет и объясняет, как подчинить злых духов. Проведи день в беседе с ним и всё запиши."),
      L("მზის ჩასვლისას — საღამოს ლოცვა ჩვეულებრივი საკმევლით და მადლობა; ნათება ქრება. დახურე კარი, ფანჯრები ღია დატოვე, ლამპარი ანთებული.", "At sunset, the evening prayer with the ordinary perfume and thanksgiving; the splendour disappears. Close the door, leave the windows open and the lamp burning.", "На закате — вечерняя молитва с обычным курением и благодарение; сияние исчезает. Закрой дверь, окна оставь открытыми, лампаду горящей."),
    ],
    words: [
      { label: L("წიგნის სიტყვები მესამე დღეზე (თ. XIII)", "The book's words on the third day (ch. XIII)", "Слова книги о третьем дне (гл. XIII)"), text: "Observe that on the third day you should remain in familiar conversation with your Guardian Angel. You should quit the Oratory for a short time in the afternoon, remaining without about an hour; then for the rest of the day you shall remain therein, receiving from the Holy Angel distinct and ample information regarding the Evil Spirits and the manner of bringing them into submission, carefully writing down and taking notes of all these matters." },
    ],
    gaps: [
      L("ლოცვის ტექსტს წიგნი არ იძლევა — ლოცვა „გულიდან“ უნდა იყოს (თ. VII). მოხმობის ფორმასაც, წიგნის თქმით, ანგელოზი ასწავლის.", "The book gives no prayer text — the prayer must come “from the heart” (ch. VII). It also says the Angel himself teaches the form of the convocation.", "Текста молитвы книга не даёт — молитва должна идти «от сердца» (гл. VII). Форме созыва, по книге, учит сам Ангел."),
      L("ბავშვი-მხილველი თ. I.XII-შია აღწერილი; დღეს ეს ნაწილი მხოლოდ ისტორიული ცნობაა.", "The child-seer is described in Book I, ch. XII; today this part is a historical detail only.", "Ребёнок-провидец описан в кн. I, гл. XII; сегодня это лишь историческая подробность."),
    ],
  },
  {
    id: "abramelin-xiv-xviii-convocation", category: "invocation", cls: "B",
    source: { ...ABRA, ref: "Book II, ch. XIV–XVIII (names: ch. XIX)", pages: "86–104" },
    title: L("აბრამელინი: სულების მოხმობის სამი დღე", "Abramelin: the three days of the convocation of the spirits", "Абрамелин: три дня созыва духов"),
    purpose: L("ანგელოზის ხილვის შემდეგ ოპერატორი იხმობს სულთა იერარქიას, ფიცს აფიცებს „სიმბოლოებზე“ (III წიგნის კვადრატებზე) და იღებს ოთხ „ოჯახურ სულს“ (ფამილიარს). წიგნის აზრით, მიზანი მათი დამორჩილებაა „ღვთის დიდებისთვის, საკუთარი და მოყვასის სიკეთისთვის“.", "After the Angel's vision the operator convokes the hierarchy of spirits, makes them swear upon the “symbols” (the squares of Book III) and receives four Familiar Spirits. In the book's view the aim is their submission “unto the Honour and Glory of God, and to your own good and that of all the Human Race”.", "После видения Ангела оператор созывает иерархию духов, приводит их к клятве на «символах» (квадратах III книги) и получает четырёх духов-фамилиаров. По книге, цель — их подчинение «во славу Божию, на благо своё и всего рода человеческого»."),
    timing: L("შვიდდღიანი ციკლის ბოლო სამი დღე, ანგელოზის ხილვის შემდეგ, განთიადამდე.", "The last three days of the seven-day cycle, after the Angel's vision, before dawn.", "Последние три дня семидневного цикла, после видения Ангела, до рассвета."),
    materials: L("ორატორია ქვიშიანი ტერასით; თეთრი სამოსი, ზემოდან ალისფერი აბრეშუმისა და ოქროს მანტია, სარტყელი, გვირგვინი; ნუშის ჯოხი; საკმეველი; III წიგნის სიმბოლოები (კვადრატები), წინასწარ გადაწერილი.", "The oratory with the sanded terrace; the white vestment with the robe of crimson silk and gold over it, the girdle, the crown; the almond wand; the perfume; the symbols (squares) of Book III, copied beforehand.", "Молельня с засыпанной песком террасой; белое одеяние и поверх него мантия из алого шёлка с золотом, пояс, венец; миндальный жезл; курение; символы (квадраты) III книги, заранее переписанные."),
    steps: [
      L("ყოველ დილით: აანთე ნახშირი და ლამპარი; ჩაიცვი თეთრი სამოსი, ზედ მანტია, სარტყელი და გვირგვინი; ჯოხი საკურთხეველზე დადე, საკმეველი დაყარე, დაიჩოქე და ილოცე ოპერაციის დასრულებისთვის; სთხოვე ანგელოზს დახმარება.", "Each morning: light the coals and the lamp; put on the white vestment, the robe over it, the girdle and the crown; lay the wand on the altar, add the perfume, kneel and pray for the completion of the operation; ask the Angel's help.", "Каждое утро: зажги угли и лампаду; надень белое одеяние, поверх мантию, пояс и венец; положи жезл на алтарь, добавь курение, встань на колени и молись о завершении операции; проси помощи Ангела."),
      L("ჯოხი მარჯვენა ხელში აიღე და ილოცე, რომ მას მოსეს, აარონისა და ელიას კვერთხის ძალა მიენიჭოს. დადექი საკურთხევლის გვერდით, სახით კარისა და ტერასისკენ (ბუნებაში — დასავლეთის მხარეს).", "Take the wand in your right hand and pray that it be given the power of the rods of Moses, Aaron and Elijah. Stand beside the altar facing the door and the terrace (in the country, on the western side).", "Возьми жезл в правую руку и молись, чтобы ему была дана сила жезлов Моисея, Аарона и Илии. Встань у алтаря лицом к двери и террасе (на природе — с западной стороны)."),
      L("1-ლი დღე: მოუხმე ოთხ უზენაეს მთავარს (სახელები — თ. XIX). მოხმობა შენი ენით და გულით, თამამად, მაგრამ ზომიერად და ბრაზის გარეშე. როცა ტერასის ქვიშაზე გამოჩნდებიან, გამოუცხადე, რა ძალით მოითხოვ, და აფიცე ჯოხზე, რომ ყოველ მოწოდებაზე გამოცხადდებიან და მეორე დილით რვა ქვე-მთავარს გამოგზავნიან.", "Day 1: convoke the four superior Princes (names in ch. XIX). Convoke in your own language and from the heart, boldly but with moderation and without anger. When they appear on the sand of the terrace, declare by what authority you make your demand and make them swear on the wand that they will appear whenever called and will send the eight Sub-Princes the next morning.", "День 1: созови четырёх верховных князей (имена — гл. XIX). Созывай на своём языке и от сердца, смело, но умеренно и без гнева. Когда они появятся на песке террасы, объяви, чьей властью требуешь, и приведи их к клятве на жезле, что они явятся по каждому зову и на следующее утро пришлют восемь подкнязей."),
      L("მე-2 დღე: გაუმეორე მოხმობა თორმეტივეს ერთად; რვა ქვე-მთავარი იფიცებს იმავეს. ოთხს (ორიენსი, პაიმონი, არიტონი, ამაიმონი) სთხოვე ოჯახური სული; ტერასაზე დადე იმ სულების სია, რომლებიც გინდა, რომ მეორე დილით გამოცხადდნენ.", "Day 2: repeat the convocation to all twelve together; the eight Sub-Princes swear the same oath. Ask the four (Oriens, Paimon, Ariton, Amaimon) for your Familiar Spirits; put outside on the terrace a written list of the spirits you want to appear the next morning.", "День 2: повтори созыв для всех двенадцати вместе; восемь подкнязей приносят ту же клятву. Попроси четверых (Ориенс, Паймон, Аритон, Амаймон) о фамилиарах; выложи на террасе список духов, которые должны явиться на следующее утро."),
      L("მე-3 დღე: ქვე-მთავრები თავიანთი ლაშქრით ცხადდებიან. თითოეული ფიცს დებს მისთვის განკუთვნილ სიმბოლოებზე, რომლებიც კარის ზღურბლთან დევს: ასტაროთი, მაგოთი, ასმოდეუსი, ბელზებუთი, შემდეგ წყვილებად და ბოლოს ცალ-ცალკე. ოთხი ფამილიარის სახელი და მსახურების დრო (თითოეულს 6 საათი) ჩაიწერე.", "Day 3: the Sub-Princes appear with their hosts. Each swears on the symbols assigned to him, laid at the threshold of the door: Astaroth, Magoth, Asmodeus, Beelzebub, then in pairs and finally one by one. Write down the names of the four Familiars and their hours of service (six hours each).", "День 3: подкнязья являются со своими воинствами. Каждый клянётся на отведённых ему символах, положенных у порога: Астарот, Магот, Асмодей, Вельзевул, затем попарно и, наконец, поодиночке. Запиши имена четырёх фамилиаров и их часы службы (по 6 часов)."),
      L("დათხოვნა (თ. XVI): დიდი ცერემონია საჭირო არ არის — უთხარი, რომ ახლა თავიანთ ადგილას წავიდნენ და ფიცი ახსოვდეთ.", "Dismissal (ch. XVI): no great ceremony is needed — tell them that for now they may go to their appointed place and should remember their oath.", "Отпуск (гл. XVI): большой церемонии не нужно — скажи, что сейчас они могут удалиться в своё место и пусть помнят клятву."),
      L("სულების ცდუნებებზე (თ. XVII): ისინი საყვედურს გეტყვიან ცოდვებზე, რწმენაზე დაგიწყებენ კამათს, მსხვერპლს ან „შეთანხმებას“ მოგთხოვენ. პასუხი მოკლე და მშვიდი: მსხვერპლი მხოლოდ ღმერთს ეკუთვნის, შეთანხმებას არ დადებ, არაფერს დაჰპირდე.", "On the spirits' temptations (ch. XVII): they will reproach you with your sins, dispute your faith, demand a sacrifice or “terms”. Answer briefly and calmly: sacrifice belongs to God alone; make no pact; promise nothing.", "Об искушениях духов (гл. XVII): они будут укорять грехами, спорить о вере, требовать жертвы или «договора». Отвечай кратко и спокойно: жертва принадлежит только Богу; договора не заключай; ничего не обещай."),
    ],
    words: [
      { label: L("ოპერატორის პასუხი სულებს (თ. XVII)", "The operator's answer to the spirits (ch. XVII)", "Ответ оператора духам (гл. XVII)"), text: "God our Lord hath condemned and sentenced you to serve me, and I do not treat as an equal with those who are accustomed to obey." },
      { label: L("მოხმობის ენაზე (თ. XIV)", "On the language of the conjuration (ch. XIV)", "О языке заклинания (гл. XIV)"), text: "You should perform the Conjuration in your mother tongue, or in a language that you well understand, and conjure the Spirits by the authority of and their obedience to the Holy Patriarchs, rehearsing unto them examples of their ruin and fall, of the sentence which God hath pronounced against them, and of their obligation unto servitude." },
    ],
    gaps: [
      L("მოხმობის ტექსტს წიგნი განზრახ არ იძლევა: იგი უნდა შეადგინო თავად, ანგელოზის სწავლებით; დაწერილი სხვისი ფორმულები, წიგნის თქმით, სულებს უფრო ჯიუტს ხდის.", "The book deliberately gives no conjuration text: you are to compose it yourself, as the Angel teaches; written formulas of others, it says, only make the spirits more stubborn.", "Текста заклинания книга сознательно не даёт: его нужно составить самому, по наставлению Ангела; чужие записанные формулы, по книге, лишь делают духов упрямее."),
      L("იერარქია (თ. XIX): ოთხი მთავარი — ლუციფერი, ლევიათანი, სატანა, ბელიალი; რვა ქვე-მთავარი — ასტაროთი, მაგოთი, ასმოდეუსი, ბელზებუთი, ორიენსი, პაიმონი, არიტონი, ამაიმონი. მათ ქვეშ მყოფი ასობით სახელის სია აქ არ არის გადატანილი.", "Hierarchy (ch. XIX): four Princes — Lucifer, Leviathan, Satan, Belial; eight Sub-Princes — Astaroth, Magoth, Asmodeus, Beelzebub, Oriens, Paimon, Ariton, Amaimon. The list of hundreds of names under them is not reproduced here.", "Иерархия (гл. XIX): четыре князя — Люцифер, Левиафан, Сатана, Белиал; восемь подкнязей — Астарот, Магот, Асмодей, Вельзевул, Ориенс, Паймон, Аритон, Амаймон. Список сотен имён под ними здесь не воспроизводится."),
      L("წიგნი ამ სამ დღეს მხოლოდ ექვსი მთვარისა და ანგელოზის ხილვის შემდეგ უშვებს; მის გარეშე მცდელობას თავად უწოდებს „ღმერთის დაცინვას“, რაც ოპერატორის წინააღმდეგ ბრუნდება.", "The book allows these three days only after the six Moons and the Angel's vision; an attempt without them it calls “mocking God”, which turns against the operator.", "Книга допускает эти три дня лишь после шести Лун и видения Ангела; попытку без них сама называет «насмешкой над Богом», которая обращается против оператора."),
    ],
  },
  {
    id: "abramelin-xx-rules", category: "preparation", cls: "B",
    source: { ...ABRA, ref: "Book II, ch. XX", pages: "123–128" },
    title: L("აბრამელინი: ოპერატორის წესები ოპერაციის შემდეგ", "Abramelin: the operator's rules after the operation", "Абрамелин: правила оператора после операции"),
    purpose: L("როგორ მოიქცე მიღებული „სიბრძნით“, რომ იგი, წიგნის სიტყვით, „ხმალივით“ ბოროტებისკენ არ შემობრუნდეს.", "How to conduct yourself with the “wisdom” received so that it does not turn, in the book's words, into a sword “for all kinds of evil and for hurt unto your neighbour”.", "Как обращаться с полученной «мудростью», чтобы она, по словам книги, не стала мечом «для всякого зла и во вред ближнему»."),
    steps: [
      L("ოპერაციის შემდეგ მთელი კვირა ადიდე ღმერთი; ამ შვიდ დღეს არც მძიმე საქმე, არც სულების მოხმობა.", "After the operation, praise God for a whole week; during these seven days no servile work and no convocation of spirits.", "После операции целую неделю славь Бога; в эти семь дней ни тяжёлой работы, ни созыва духов."),
      L("შაბათს არასოდეს იმოქმედო მაგიურად; ანგელოზის გამოცხადებული არავის გაუმხილო, გარდა მისა, ვინც ეს ოპერაცია გადმოგცა.", "Never work magic on the Sabbath; reveal what the Angel confided to no one except the one who passed the operation on to you.", "Никогда не твори магию в субботу; не открывай доверенного Ангелом никому, кроме того, кто передал тебе операцию."),
      L("ხელოვნება მოყვასის წინააღმდეგ არ გამოიყენო; წიგნი შურისძიებასაც კი შეწყალებით ჩანაცვლებას გირჩევს: „ქვეყნად შენდობაზე დამსახურებული საქმე არ არსებობს“.", "Do not use the art against your neighbour; the book advises replacing even vengeance with pardon: “there is not in the world a more meritorious action than to pardon”.", "Не используй искусство против ближнего; книга советует даже месть заменить прощением: «нет в мире поступка достойнее, чем простить»."),
      L("თუ ანგელოზი რაიმე ოპერაციას გიკრძალავს, ნუ გაჯიუტდები; ნუ სთხოვ მას ნიშანს ბოროტი მიზნისთვის.", "If the Angel dissuades you from an operation, do not persist; never ask him for a symbol for an evil end.", "Если Ангел отговаривает от операции, не упорствуй; никогда не проси у него символа для злой цели."),
      L("ნუ გამოიყენებ სიტყვებს, რომელთა მნიშვნელობაც არ იცი; დაიცავი სხეულისა და სამოსის სისუფთავე; ერთდროულად ბევრ ოპერაციას ნუ დაიწყებ.", "Never use words you do not understand; keep purity of body and clothing; do not begin many operations at once.", "Не употребляй слов, которых не понимаешь; соблюдай чистоту тела и одежды; не начинай много операций одновременно."),
      L("ასაკი: წიგნის მიხედვით, ოპერაციას 25 წლამდე და 50 წლის შემდეგ არ იწყებენ; თუ მისი ბოლომდე მიყვანის მტკიცე განზრახვა არ გაქვს, საერთოდ ნუ დაიწყებ.", "Age: according to the book, the operation is not begun before 25 or after 50; if you do not firmly intend to carry it through, do not begin at all.", "Возраст: по книге, операцию не начинают до 25 и после 50 лет; если нет твёрдого намерения довести её до конца, не начинай вовсе."),
    ],
    words: [
      { label: L("ხელოვნება როგორც ხმალი (თ. XX)", "The art as a sword (ch. XX)", "Искусство как меч (гл. XX)"), text: "Because this Art is like a Sword in your hand, capable of serving for all kinds of evil and for hurt unto your neighbour. But in putting it into practice for that sole end for which it hath been made, namely for vanquishing therewith the Demon and Enemies, then shall you be making a good use hereof." },
    ],
    gaps: [
      L("თ. XX-ს 19-ზე მეტი წესი აქვს; აქ მთავარია შეჯამებული. წესი (3) ტექსტში შეიცავს გამონაკლისს „სამართლიანი შურისძიებისთვის“ — ARCANORA ამ გამონაკლისს არ ავრცელებს.", "Ch. XX has more than nineteen rules; the main ones are summarised here. Rule (3) in the text contains an exception “for a just vengeance” — ARCANORA does not promote that exception.", "В гл. XX более девятнадцати правил; здесь кратко изложены главные. Правило (3) в тексте содержит исключение «для справедливой мести» — ARCANORA это исключение не продвигает."),
    ],
  },
  {
    id: "abramelin-iii-harmful", category: "invocation", cls: "B", archival: true,
    source: { ...ABRA, ref: "Book III, ch. VIII, XIII, XX, XXII, XXIII", pages: "186, 196, 220, 225, 227" },
    title: L("აბრამელინის III წიგნის მავნე თავები", "The harmful chapters of Abramelin's Book III", "Вредоносные главы III книги Абрамелина"),
    purpose: L("III წიგნი ოცდაათ თავში ასობით ასოთა კვადრატს („სიმბოლოს“) შეიცავს. ნაწილი მიზნად ისახავს ზიანს: ქარიშხლის აღძვრა (VIII), მკვდრის „აღდგენა“ სულის მეშვეობით (XIII), სიძულვილი, შუღლი და ზარალი (XX), შელოცვა და „ყოველგვარი ბოროტი საქმე“ — წიგნი თავად ამბობს „არ უნდა ვისარგებლოთ“ (XXII), შენობების დანგრევა (XXIII).", "Book III holds hundreds of letter squares (“symbols”) in thirty chapters. Some aim at harm: exciting tempests (VIII), “raising” a corpse through a spirit (XIII), hatred, discord and damage (XX), spells and “every kind of Evil Work” — the book itself says “We should not avail ourselves hereof” (XXII), demolishing buildings (XXIII).", "III книга содержит сотни буквенных квадратов («символов») в тридцати главах. Часть направлена на вред: вызывание бури (VIII), «оживление» трупа через духа (XIII), ненависть, раздоры и ущерб (XX), порча и «всякое злое дело» — книга сама говорит «нам не следует этим пользоваться» (XXII), разрушение зданий (XXIII)."),
    steps: [],
    gaps: [
      L("მხოლოდ ისტორიული ჩანაწერი: ამ თავების კვადრატებს არ ვაქვეყნებთ. ჩანაწერი აჩვენებს, რომ იმავე წიგნში, რომელიც ზნეობრივ მომზადებას ითხოვს, ზიანის „ინსტრუმენტებიცაა“ — და რომ თავად ავტორი (თ. II.XX) მათ გამოყენებას კრძალავს.", "Historical record only: the squares of these chapters are not published. The record shows that the same book that demands moral preparation also contains “instruments” of harm — and that the author himself (II.XX) forbids their use.", "Только историческая запись: квадраты этих глав не публикуются. Запись показывает, что в той же книге, что требует нравственной подготовки, есть и «инструменты» вреда — и что сам автор (II.XX) запрещает их применять."),
    ],
  },
  {
    id: "psalm-4-luck", category: "favour", cls: "C",
    source: { ...PSALMS, ref: "Psalm 4", pages: "82–83 (New York 1880)" },
    title: L("მე-4 ფსალმუნი: როცა წარმატება არ გწყალობს", "Psalm 4: when luck has been against you", "Псалом 4: когда удача не сопутствует"),
    purpose: L("„თუ აქამდე უიღბლო იყავი, მიუხედავად ყველა ძალისხმევისა“ — წამოწყების წინ კეთილი ბედისთვის; ვარიანტი — სხვისგან თხოვნის შესრულებისთვის.", "“If you have been unlucky hitherto, in spite of every effort” — for a good outcome before an undertaking; a variant — for having a request granted by another.", "«Если до сих пор тебе не везло, несмотря на все усилия» — для доброго исхода перед начинанием; вариант — чтобы другой исполнил твою просьбу."),
    timing: L("მზის ამოსვლამდე, სამჯერ; მაღალ თანამდებობის პირთან საქმისთვის — შვიდჯერ ზედიზედ.", "Before sunrise, three times; for a matter before high officials — seven times in succession.", "До восхода солнца, трижды; для дела перед высокими властями — семь раз подряд."),
    steps: [
      L("მზის ამოსვლამდე სამჯერ წაიკითხე მე-4 ფსალმუნი თავმდაბლად და ერთგულებით.", "Before sunrise, pray Psalm 4 three times with humility and devotion.", "До восхода солнца трижды прочти 4-й псалом со смирением и благоговением."),
      L("კითხვისას გონებაში გქონდეს წმინდა სახელი „იჰეიე“ (Jiheje — „არის და იქნება“) და ყოველ ჯერზე წარმოთქვი თანმხლები ლოცვა (იხ. ორიგინალი).", "While praying, keep the holy name Jiheje (“He is and will be”) in mind and each time say the accompanying prayer (see the original).", "Во время чтения держи в уме святое имя Jiheje («Он есть и будет») и каждый раз произноси сопутствующую молитву (см. оригинал)."),
      L("შემდეგ მშვიდად შეუდექი ჩაფიქრებულ საქმეს.", "Then go in peace to carry out your intended undertaking.", "Затем спокойно приступай к задуманному делу."),
      L("თუ საქმე სხვის ნებაზეა დამოკიდებული, ლოცვა შეცვალე ვარიანტით: „მომეცი მადლი, კეთილგანწყობა და წყალობა N.-ის თვალში…“.", "If the matter depends on another person, change the prayer to the variant: “Let me find grace, favor and mercy in the eyes of N.…”.", "Если дело зависит от другого человека, замени молитву вариантом: «Дай мне найти благодать, благосклонность и милость в глазах N.…»."),
    ],
    words: [
      { label: L("ლოცვა (ორიგინალი)", "The prayer (original)", "Молитва (оригинал)"), text: "May it please Thee, oh, Jiheje, to prosper my ways, steps and doings. Grant that my desire may be amply fulfilled, and let my wishes be satisfied even this day, for the sake of Thy great, mighty and praiseworthy name. Amen! — Selah!" },
      { label: L("ვარიანტი სხვის მიმართ (ორიგინალი)", "The variant towards another (original)", "Вариант к другому (оригинал)"), text: "Let me find grace, favor and mercy in the eyes of N., son of R., so that he may grant my petition, etc." },
      { label: L("სახელის წყარო", "Source of the name", "Источник имени"), text: "The holy name is called: Jiheje, (He is and will be,) and is composed of the four final letters of the words. Teppillati, verse 2; Selah, verse 5; Jehovah, verse 6; and Toschiweni, verse 9." },
    ],
    gaps: [
      L("წყარო: 1880 წლის ნიუ-იორკული გამოცემა, სელიგის 1788 წლის თარგმანიდან; „პრაქტიკული კაბალის“ ფრაგმენტად წარდგენილი გვიანდელი ხალხური ტექსტი. მთარგმნელი ამბობს, რომ ღმერთის სახელი ებრაულად „გონებაში უნდა გქონდეს“ და ხმამაღლა არ წარმოითქმის, დანარჩენი კი — შენს ენაზე. ლოცვაში „N.“-ის ნაცვლად ადამიანის სახელი და დედის სახელი ითქმის.", "Source: the New York edition of 1880, from Selig's translation of 1788; a late folk text presented as a fragment of the “practical Kabbalah”. The translator says the holy name is to be “retained in the mind” in Hebrew and never uttered, everything else in your own language. In the prayer, “N.” stands for a person's name followed by the mother's name.", "Источник: нью-йоркское издание 1880 г., по переводу Зелига 1788 г.; поздний народный текст, поданный как фрагмент «практической каббалы». Переводчик говорит, что святое имя нужно «держать в уме» на иврите и не произносить вслух, всё остальное — на своём языке. В молитве «N.» — имя человека и имя его матери."),
    ],
  },
  {
    id: "psalm-57-undertakings", category: "favour", cls: "C",
    source: { ...PSALMS, ref: "Psalm 57", pages: "94 (New York 1880)" },
    title: L("57-ე ფსალმუნი: წარმატება ყველა საქმეში", "Psalm 57: good fortune in all undertakings", "Псалом 57: удача во всех начинаниях"),
    purpose: L("ვისაც სურს, „ყველა წამოწყებაში იღბლიანი იყოს“.", "For whoever “wishes to be fortunate in all his undertakings”.", "Для того, кто «желает быть удачливым во всех своих начинаниях»."),
    timing: L("ყოველდღე, დილის ლოცვის შემდეგ.", "Daily, after the morning prayer.", "Ежедневно, после утренней молитвы."),
    steps: [
      L("ყოველდღე, დილის ლოცვის შემდეგ, წაიკითხე 57-ე ფსალმუნი.", "Every day, after the morning prayer, pray Psalm 57.", "Каждый день после утренней молитвы читай 57-й псалом."),
      L("მუდმივად გონებაში გქონდეს წმინდა სახელი „ხაი“ (Chai — „ცოცხალი“).", "Keep the holy name Chai (“Living”) constantly in mind.", "Постоянно держи в уме святое имя Chai («Живой»)."),
    ],
    words: [
      { label: L("ორიგინალი", "Original", "Оригинал"), text: "Whosoever wishes to be fortunate in all his undertakings should pray this Psalm daily after the morning prayer in the church, and with it the holy name Chai, signifying Living, which name he should keep constantly in his mind. The two letters of this name are contained in the words: Chonneni, verse 2, and in Elohim, verse 6." },
    ],
    gaps: [
      L("ამ ფსალმუნისთვის წიგნი ცალკე ლოცვას არ იძლევა. ორიგინალში — „ეკლესიაში დილის ლოცვის შემდეგ“.", "The book gives no separate prayer for this psalm. The original says “after the morning prayer in the church”.", "Отдельной молитвы для этого псалма книга не даёт. В оригинале — «после утренней молитвы в церкви»."),
      L("წყარო: 1880 წლის ნიუ-იორკული გამოცემა, სელიგის 1788 წლის თარგმანიდან; „პრაქტიკული კაბალის“ ფრაგმენტად წარდგენილი გვიანდელი ხალხური ტექსტი. მთარგმნელი ამბობს, რომ ღმერთის სახელი ებრაულად „გონებაში უნდა გქონდეს“ და ხმამაღლა არ წარმოითქმის, დანარჩენი კი — შენს ენაზე. ლოცვაში „N.“-ის ნაცვლად ადამიანის სახელი და დედის სახელი ითქმის.", "Source: the New York edition of 1880, from Selig's translation of 1788; a late folk text presented as a fragment of the “practical Kabbalah”. The translator says the holy name is to be “retained in the mind” in Hebrew and never uttered, everything else in your own language. In the prayer, “N.” stands for a person's name followed by the mother's name.", "Источник: нью-йоркское издание 1880 г., по переводу Зелига 1788 г.; поздний народный текст, поданный как фрагмент «практической каббалы». Переводчик говорит, что святое имя нужно «держать в уме» на иврите и не произносить вслух, всё остальное — на своём языке. В молитве «N.» — имя человека и имя его матери."),
    ],
  },
  {
    id: "psalm-5-favour", category: "favour", cls: "C",
    source: { ...PSALMS, ref: "Psalm 5", pages: "83 (New York 1880)" },
    title: L("მე-5 ფსალმუნი: ხელმძღვანელის კეთილგანწყობა", "Psalm 5: the favour of those in authority", "Псалом 5: благосклонность начальства"),
    purpose: L("როცა საქმე გაქვს ხელისუფალთან ან უფროსთან და მისი კეთილგანწყობა გინდა; ასევე — როცა გულმოდგინების მიუხედავად საქმე არ მიდის.", "When you have business with those in authority and want their favour; also when, despite all industry, your business does not prosper.", "Когда у тебя дело к власти или начальству и ты хочешь их благосклонности; также — когда, несмотря на усердие, дело не идёт."),
    timing: L("მზის ამოსვლისას და ჩასვლისას, სამჯერ (ზეთით).", "At sunrise and at sunset, three times (with the oil).", "На восходе и на закате солнца, трижды (с маслом)."),
    materials: L("სუფთა ზეითუნის ზეთი.", "Pure olive oil.", "Чистое оливковое масло."),
    steps: [
      L("მზის ამოსვლისას და ჩასვლისას წაიკითხე მე-5 ფსალმუნი სუფთა ზეითუნის ზეთზე — სამჯერ.", "At sunrise and at sunset pray Psalm 5 over pure olive oil — three times.", "На восходе и закате прочти 5-й псалом над чистым оливковым маслом — трижды."),
      L("კითხვისას განუწყვეტლივ იფიქრე წმინდა სახელზე „ხანანია“ (Chananjah — „მოწყალე ღმერთი“).", "While praying, think unceasingly of the holy name Chananjah (“merciful God”).", "Во время чтения непрестанно думай о святом имени Chananjah («милосердный Бог»)."),
      L("ზეთით სცხე სახე, ხელები და ფეხები და წარმოთქვი ლოცვა (იხ. ორიგინალი).", "Anoint your face, hands and feet with the oil and say the prayer (see the original).", "Помажь маслом лицо, руки и ноги и произнеси молитву (см. оригинал)."),
      L("თუ საქმე არ მიდის და „ცუდი მაზალის“ (ბედის) გეშინია — ფსალმუნი ყოველდღე ბოლო მუხლამდე წაიკითხე.", "If your business does not prosper and you fear an “evil Masal” (ill star), pray the psalm daily to the last verse.", "Если дело не идёт и ты боишься «злого мазаля» (дурной звезды), читай псалом ежедневно до последнего стиха."),
    ],
    words: [
      { label: L("ლოცვა (ორიგინალი)", "The prayer (original)", "Молитва (оригинал)"), text: "Be merciful unto me, for the sake of thy great, adorable and holy name, Chananjah, turn the heart of my prince to me, and grant that he may regard me with gracious eyes, and let me find favor and courtesy with him. Amen! Selah!" },
      { label: L("სახელის წყარო", "Source of the name", "Источник имени"), text: "The holy name is found in the words; Chapez, verse 5; Nechini, verse 9; Nechona, verse 10; Hadichemo, verse 12; and Kazinna, verse 14." },
    ],
    gaps: [
      L("წყარო: 1880 წლის ნიუ-იორკული გამოცემა, სელიგის 1788 წლის თარგმანიდან; „პრაქტიკული კაბალის“ ფრაგმენტად წარდგენილი გვიანდელი ხალხური ტექსტი. მთარგმნელი ამბობს, რომ ღმერთის სახელი ებრაულად „გონებაში უნდა გქონდეს“ და ხმამაღლა არ წარმოითქმის, დანარჩენი კი — შენს ენაზე. ლოცვაში „N.“-ის ნაცვლად ადამიანის სახელი და დედის სახელი ითქმის.", "Source: the New York edition of 1880, from Selig's translation of 1788; a late folk text presented as a fragment of the “practical Kabbalah”. The translator says the holy name is to be “retained in the mind” in Hebrew and never uttered, everything else in your own language. In the prayer, “N.” stands for a person's name followed by the mother's name.", "Источник: нью-йоркское издание 1880 г., по переводу Зелига 1788 г.; поздний народный текст, поданный как фрагмент «практической каббалы». Переводчик говорит, что святое имя нужно «держать в уме» на иврите и не произносить вслух, всё остальное — на своём языке. В молитве «N.» — имя человека и имя его матери."),
    ],
  },
  {
    id: "psalm-8-goodwill", category: "favour", cls: "C",
    source: { ...PSALMS, ref: "Psalm 8 (and 47)", pages: "85, 93 (New York 1880)" },
    title: L("მე-8 ფსალმუნი: ადამიანების სიყვარული და კეთილგანწყობა საქმეში", "Psalm 8: people's love and good will in business", "Псалом 8: любовь и расположение людей в делах"),
    purpose: L("„თუ გინდა, ყველა ადამიანის სიყვარული და კეთილგანწყობა მოიპოვო საქმიან ურთიერთობაში“.", "“If you wish to secure the love and good will of all men in your business transactions”.", "«Если хочешь снискать любовь и расположение всех людей в своих делах»."),
    timing: L("სამი დღე ზედიზედ, მზის ჩასვლის შემდეგ.", "Three days in succession, after sundown.", "Три дня подряд, после заката."),
    materials: L("ცოტაოდენი ზეითუნის ზეთი.", "A small quantity of olive oil.", "Немного оливкового масла."),
    steps: [
      L("სამი დღე ზედიზედ, მზის ჩასვლის შემდეგ, წაიკითხე მე-8 ფსალმუნი.", "For three days in succession, after sundown, pray Psalm 8.", "Три дня подряд после заката читай 8-й псалом."),
      L("განუწყვეტლივ იფიქრე სახელზე „რეხმიალ“ (Rechmial — „სიყვარულის, მადლისა და წყალობის დიდი და ძლიერი ღმერთი“).", "Think continually of the name Rechmial (“great and strong God of love, of grace and mercy”).", "Непрестанно думай об имени Rechmial («великий и сильный Бог любви, благодати и милости»)."),
      L("ყოველ ჯერზე ლოცვა წარმოთქვი ცოტაოდენ ზეითუნის ზეთზე და ზეთით სცხე სახე, ხელები და ფეხები.", "Each time say the prayer over a little olive oil and anoint your face, hands and feet.", "Каждый раз произноси молитву над небольшим количеством оливкового масла и помажь лицо, руки и ноги."),
    ],
    words: [
      { label: L("ლოცვა (ორიგინალი)", "The prayer (original)", "Молитва (оригинал)"), text: "May it please thee, Oh, Rechmial Eel, to grant that I may obtain love, grace and favor in the eyes of men according to thy holy will. Amen! — Selah!" },
      { label: L("სახელის წყარო", "Source of the name", "Источник имени"), text: "The letters composing the holy name are found in the words: Addir, verse 2; Jareach, verse 4; Adam, verse 5; Melohim, verse 6; Tanischilehu, verse 7." },
      { label: L("47-ე ფსალმუნი (ორიგინალი)", "Psalm 47 (original)", "Псалом 47 (оригинал)"), text: "Do you wish to be beloved, respected and well received by all your fellow-men, pray this Psalm seven times daily." },
    ],
    gaps: [
      L("ეს „სიყვარული“ ზოგადი კეთილგანწყობაა და არა კონკრეტული ადამიანის გრძნობის მოპოვება; სხვის ნებაზე ზემოქმედების რეცეპტებს ARCANORA ნაბიჯებად არ აქვეყნებს.", "This “love” is general good will, not winning a particular person's feelings; ARCANORA does not publish recipes that act on another person's will as steps.", "Эта «любовь» — общее расположение, а не завоевание чувств конкретного человека; рецепты воздействия на чужую волю ARCANORA шагами не публикует."),
      L("წყარო: 1880 წლის ნიუ-იორკული გამოცემა, სელიგის 1788 წლის თარგმანიდან; „პრაქტიკული კაბალის“ ფრაგმენტად წარდგენილი გვიანდელი ხალხური ტექსტი. მთარგმნელი ამბობს, რომ ღმერთის სახელი ებრაულად „გონებაში უნდა გქონდეს“ და ხმამაღლა არ წარმოითქმის, დანარჩენი კი — შენს ენაზე. ლოცვაში „N.“-ის ნაცვლად ადამიანის სახელი და დედის სახელი ითქმის.", "Source: the New York edition of 1880, from Selig's translation of 1788; a late folk text presented as a fragment of the “practical Kabbalah”. The translator says the holy name is to be “retained in the mind” in Hebrew and never uttered, everything else in your own language. In the prayer, “N.” stands for a person's name followed by the mother's name.", "Источник: нью-йоркское издание 1880 г., по переводу Зелига 1788 г.; поздний народный текст, поданный как фрагмент «практической каббалы». Переводчик говорит, что святое имя нужно «держать в уме» на иврите и не произносить вслух, всё остальное — на своём языке. В молитве «N.» — имя человека и имя его матери."),
    ],
  },
  {
    id: "psalm-17-traveller", category: "protection", cls: "C",
    source: { ...PSALMS, ref: "Psalm 17", pages: "87 (New York 1880)" },
    title: L("მე-17 ფსალმუნი: მოგზაურის დაცვა", "Psalm 17: protection for the traveller", "Псалом 17: защита путника"),
    purpose: L("მოგზაურის დაცვა გზაში — წიგნის მიხედვით, ოცდაოთხი საათით.", "Protection on the road for a traveller — according to the book, for twenty-four hours.", "Защита путника в дороге — по книге, на двадцать четыре часа."),
    timing: L("დილით ადრე, გზის დაწყებამდე.", "Early in the morning, before setting out.", "Рано утром, перед дорогой."),
    steps: [
      L("დილით ადრე, მგზნებარედ წაიკითხე მე-17 ფსალმუნი.", "Early in the morning, pray Psalm 17 with ardour.", "Рано утром с жаром прочти 17-й псалом."),
      L("წარმოთქვი ლოცვა სახელით „იაჰ“ (Jah) (იხ. ორიგინალი).", "Say the prayer in the name Jah (see the original).", "Произнеси молитву с именем Jah (см. оригинал)."),
    ],
    words: [
      { label: L("ლოცვა (ორიგინალი)", "The prayer (original)", "Молитва (оригинал)"), text: "May it be thy holy will, Oh, Jah, Jenora, to make my journey prosperous, to lead me in pleasant paths, to protect me from all evil, and to bring me safely back to my loved ones, for thy mighty and adorable name's sake. Amen." },
      { label: L("სახელის წყარო", "Source of the name", "Источник имени"), text: "The two letters of the holy name Jah are taken from the words, Shoddini, verse 9, and Mirmah, verse 1." },
    ],
    gaps: [
      L("ლოცვა უსაფრთხოების ჩვეულ ზომებს არ ცვლის. იმავე წიგნში მოგზაურებისთვის მოხსენიებულია 22-ე და 33-ე ფსალმუნებიც.", "The prayer does not replace ordinary safety precautions. The same book also names Psalms 22 and 33 for travellers.", "Молитва не заменяет обычных мер безопасности. Та же книга называет для путников также псалмы 22 и 33."),
      L("წყარო: 1880 წლის ნიუ-იორკული გამოცემა, სელიგის 1788 წლის თარგმანიდან; „პრაქტიკული კაბალის“ ფრაგმენტად წარდგენილი გვიანდელი ხალხური ტექსტი. მთარგმნელი ამბობს, რომ ღმერთის სახელი ებრაულად „გონებაში უნდა გქონდეს“ და ხმამაღლა არ წარმოითქმის, დანარჩენი კი — შენს ენაზე. ლოცვაში „N.“-ის ნაცვლად ადამიანის სახელი და დედის სახელი ითქმის.", "Source: the New York edition of 1880, from Selig's translation of 1788; a late folk text presented as a fragment of the “practical Kabbalah”. The translator says the holy name is to be “retained in the mind” in Hebrew and never uttered, everything else in your own language. In the prayer, “N.” stands for a person's name followed by the mother's name.", "Источник: нью-йоркское издание 1880 г., по переводу Зелига 1788 г.; поздний народный текст, поданный как фрагмент «практической каббалы». Переводчик говорит, что святое имя нужно «держать в уме» на иврите и не произносить вслух, всё остальное — на своём языке. В молитве «N.» — имя человека и имя его матери."),
    ],
  },
  {
    id: "honorius-oraison-protection", category: "protection", cls: "C",
    source: { ...HON, ref: "Oraison pour se garantir du mauvais esprit", pages: "PDF p. 112" },
    title: L("ლოცვა ბოროტი სულისგან დასაცავად", "Prayer for protection from the evil spirit", "Молитва для защиты от злого духа"),
    purpose: L("დაცვა „ბოროტი სულისგან“ — მოკლე ლოცვა „საიდუმლოებების კრებულიდან“.", "Protection “from the evil spirit” — a short prayer from the “collection of secrets”.", "Защита «от злого духа» — краткая молитва из «собрания секретов»."),
    steps: [
      L("წარმოთქვი ლოცვა (ფრანგული ორიგინალი ქვემოთაა; შეგიძლია შენს ენაზეც თქვა — თარგმანი: „ო, ყოვლისშემძლე მამაო! ო, დედაო, დედათა შორის უნაზესო! … ო, ძეო, ყველა ძის ყვავილო! ო, ყველა ფორმის ფორმაო! სულო, გონებავ, ყოველივეს ჰარმონიავ და რიცხვო, შეგვინახე, დაგვიცავი, გვიწინამძღვრე და მოწყალე იყავ ჩვენდამი. ამინ.“).", "Say the prayer (the French original is below; you may also say it in your own language — translation: “O Father Almighty! O Mother, tenderest of mothers! … O Son, flower of all sons! O form of all forms! Soul, spirit, harmony and number of all things, keep us, protect us, guide us and be favourable to us. Amen.”).", "Произнеси молитву (французский оригинал ниже; можно и на своём языке — перевод: «О Отче Всемогущий! О Мать, нежнейшая из матерей! … О Сын, цвет всех сыновей! О форма всех форм! Душа, дух, гармония и число всех вещей, сохрани нас, защити нас, веди нас и будь к нам благосклонен. Аминь»)."),
    ],
    words: [
      { label: L("ლოცვა (ფრანგული ორიგინალი)", "The prayer (French original)", "Молитва (французский оригинал)"), text: "O Père Tout-Puissant! O Mère, la plus tendre des Mères! O Exemplaire admirable des sentimens et de la tendresse des mères! O Fils, la fleur de tous les fils! O forme de toutes les formes! Ame, esprit, harmonie et nombre de toutes choses, conservez-nous, protégez-nous, conduisez-nous, et soyez-nous propice. Amen." },
    ],
    gaps: [
      L("წყარო დროს, ადგილსა და მასალას არ უთითებს. ტექსტი OCR-იდანაა, ორთოგრაფია ორიგინალისაა (sentimens).", "The source gives no time, place or materials. The text is from OCR; the spelling is the original's (sentimens).", "Источник не указывает ни времени, ни места, ни материалов. Текст из OCR; орфография оригинала (sentimens)."),
    ],
  },
  {
    id: "honorius-divining-rod", category: "divination", cls: "C",
    source: { ...HON, ref: "Pour faire la baguette devinatoire et la faire tourner", pages: "PDF p. 122" },
    title: L("მკითხაობის ჯოხის მომზადება", "Making the divining rod", "Изготовление гадательной лозы"),
    purpose: L("თხილის ორკაპა ჯოხი, რომელიც, წიგნის მიხედვით, „ყველაფერს აღმოაჩენს, რისი ცოდნაც მსურს“.", "A forked hazel rod which, according to the book, will “discover all that I would wish to know”.", "Раздвоенная ореховая лоза, которая, по книге, «откроет всё, что я пожелаю знать»."),
    timing: L("მზის ამოსვლის მომენტში.", "At the moment the sun appears on the horizon.", "В момент появления солнца над горизонтом."),
    materials: L("ველური თხილის „ქალწული“ (ჯერ არ მოჭრილი) ორკაპა ტოტი; დანა.", "A “virgin” (never cut) forked branch of wild hazel; a blade.", "«Девственная» (ещё не срезанная) раздвоенная ветка лесного орешника; нож."),
    steps: [
      L("მზის ამოსვლისას მარცხენა ხელით დაიჭირე ველური თხილის ახალი ორკაპა ტოტი.", "As the sun rises, take hold of a virgin branch of wild hazel with your left hand.", "При восходе солнца возьми левой рукой нетронутую ветку лесного орешника."),
      L("მარჯვენა ხელით სამი დარტყმით მოჭერი და წარმოთქვი პირველი ფორმულა (იხ. ორიგინალი).", "Cut it with your right hand in three strokes, saying the first formula (see the original).", "Срежь её правой рукой в три удара, произнося первую формулу (см. оригинал)."),
      L("გამოყენებისას ჯოხი ორივე ხელით ორკაპა ბოლოებით მაგრად დაიჭირე და წარმოთქვი მეორე ფორმულა.", "To use it, hold the rod firmly in both hands by the two ends of the fork and say the second formula.", "Для работы крепко держи лозу обеими руками за концы развилки и произноси вторую формулу."),
    ],
    words: [
      { label: L("მოჭრისას (ფრანგული ორიგინალი)", "When cutting (French original)", "При срезании (французский оригинал)"), text: "Je te ramasse au nom d'Eloïm, Mutrathon, Adonay et Semiphoras, afin que tu aies la vertu de la verge de Moyse et de Jacob, pour découvrir tout ce que je voudrais savoir." },
      { label: L("გამოყენებისას (ფრანგული ორიგინალი)", "When using (French original)", "При работе (французский оригинал)"), text: "Je te commande au nom d'Eloim, Matrathon, Adonay et Semiphoras de me relever..." },
    ],
    gaps: [
      L("მეორე ფორმულა წყაროშივე წყდება მრავალწერტილით; სახელი ერთგან „Mutrathon“-ად, მეორეგან „Matrathon“-ად იწერება (ორიგინალის მიხედვით). მკითხაობის ჯოხის „ძალა“ მეცნიერულად დადასტურებული არ არის.", "The second formula breaks off with an ellipsis in the source itself; the name is spelt “Mutrathon” once and “Matrathon” once (as in the original). The rod's “power” is not scientifically supported.", "Вторая формула обрывается многоточием в самом источнике; имя написано один раз «Mutrathon», другой — «Matrathon» (как в оригинале). «Сила» лозы научно не подтверждена."),
    ],
  },
  {
    id: "honorius-sacrifice-pact", category: "invocation", cls: "C", archival: true,
    source: { ...HON, ref: "Conjuration with a kid; the pact with Lucifuge Rofocale", pages: "PDF p. 56 ff." },
    title: L("ჰონორიუსის გრიმუარი: შეწირვა და „პაქტი“", "The Grimoire of Pope Honorius: sacrifice and the “pact”", "Гримуар папы Гонория: жертва и «пакт»"),
    purpose: L("კრებულის ცენტრალური ოპერაცია მოითხოვს ცხოველის (ქალწული თიკნის) დაკვლასა და დაწვას, მისი სისხლით შეღებილი დანით „აფეთქების ჯოხის“ მოჭრას და „პაქტს“ ლუციფუგე როფოკალესთან — ეს მასალა „დიდ გრიმუართან“ საერთოა.", "The collection's central operation requires killing and burning an animal (a virgin kid), cutting a “blasting rod” with the blade still stained with its blood, and a “pact” with Lucifuge Rofocale — material shared with the Grand Grimoire.", "Центральная операция сборника требует убить и сжечь животное (девственного козлёнка), срезать «разящий жезл» ножом, ещё окрашенным его кровью, и заключить «пакт» с Люцифуге Рофокале — материал, общий с «Большим гримуаром»."),
    steps: [],
    gaps: [
      L("მხოლოდ ისტორიული ჩანაწერი: ცხოველის მოკვლისა და „პაქტის“ ნაბიჯებს არ ვაქვეყნებთ. ჩანაწერი აჩვენებს, რომ ერთ პატარა წიგნში გვერდიგვერდ დგას ქრისტიანული ლოცვები და დემონური პაქტი — „შავი“ გრიმუარების ტიპური ნიშანი.", "Historical record only: the steps of killing the animal and of the “pact” are not published. The record shows how one small book puts Christian prayers side by side with a demonic pact — a typical mark of the “black” grimoires.", "Только историческая запись: шаги убийства животного и «пакта» не публикуются. Запись показывает, как в одной маленькой книге христианские молитвы соседствуют с демоническим пактом — типичная черта «чёрных» гримуаров."),
    ],
  },
  {
    id: "sword-ii-10-strife", category: "invocation", cls: "B", archival: true,
    source: { ...SWORD, ref: "Part II, nos. 6, 10, 11", pages: "PDF p. 23" },
    title: L("მავნე რეცეპტები „მახვილის“ კრებულში", "Harmful recipes in the “Sword” collection", "Вредоносные рецепты в собрании «Меча»"),
    purpose: L("კრებულის ნაწილი მიზნად ისახავს სხვისი ნების იძულებას, ცოლ-ქმრის დაშორებას და საზოგადოებაში შუღლის გაღვივებას.", "Part of the collection aims to compel another's will, separate a husband and wife, and stir strife in a community.", "Часть собрания направлена на принуждение чужой воли, разлучение мужа и жены и разжигание раздора в общине."),
    steps: [],
    gaps: [
      L("მხოლოდ ისტორიული ჩანაწერი: ამ რეცეპტების ნაბიჯებს არ ვაქვეყნებთ. მათი არსებობა აჩვენებს, რომ ერთსა და იმავე კრებულში სამკურნალო, დამცავი და მავნე ფორმულები ერთად იყო — ეს გვიანანტიკური და შუა საუკუნეების „პრაქტიკული“ მაგიისთვის ტიპურია.", "Historical record only: we do not publish the steps of these recipes. Their presence shows that healing, protective and harmful formulas stood side by side in one collection — typical of late-antique and medieval practical magic.", "Только историческая запись: шаги этих рецептов не публикуем. Их наличие показывает, что лечебные, защитные и вредоносные формулы стояли рядом в одном собрании — типично для позднеантичной и средневековой практической магии."),
    ],
  },
];
