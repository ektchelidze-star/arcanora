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
      L("ოპერაციის დასრულება — „კეთილი სულების მოხმობა“ (თ. XIII) და შემდეგ სულების მოხმობა (თ. XIV–XX) — ცალკე ჩანაწერებად დაემატება.", "The completion — “the convocation of the good spirits” (ch. XIII) and then of the spirits (ch. XIV–XX) — will be added as separate entries.", "Завершение — «созыв добрых духов» (гл. XIII) и затем духов (гл. XIV–XX) — будет добавлено отдельными записями."),
      L("მეთერსის თარგმანი გვიანდელ ფრანგულ ხელნაწერს ეფუძნება; გერმანული ვერსია (დენი, 2006) ზოგ დეტალში განსხვავდება — ხანგრძლივობა იქ 18 თვეა.", "Mathers translated a later French manuscript; the German version (Dehn, 2006) differs in some details — there the duration is 18 months.", "Мазерс переводил поздний французский манускрипт; немецкая версия (Ден, 2006) расходится в деталях — там срок 18 месяцев."),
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
