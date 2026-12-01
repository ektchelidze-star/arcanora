/**
 * Hermeticism — a study path (owner's Phase II list). Original passages are quoted only from public-domain
 * translations: G. R. S. Mead, Thrice-Greatest Hermes (1906; books/HERMETICISM/6.pdf, thricegreatesthe02…),
 * Isaac Newton's translation of the Emerald Tablet (c. 1680, in books/HERMETICISM/The Emerald Tablet of Hermes.pdf).
 * Historical framing in our own words after Fowden, The Egyptian Hermes (1986) and Hanegraaff (2022, preview).
 */
import type { Lang } from "@/lib/i18n";
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

export interface Station { id: string; title: T3; when: T3; what: T3; passage?: { text: string; ref: string }; questions: T3[]; source: string }

export const HERMETIC_PATH: Station[] = [
  {
    id: "who", source: "Fowden, The Egyptian Hermes (1986); Hanegraaff, Hermetic Spirituality (2022)",
    title: L("ვინ არის ჰერმეს ტრისმეგისტოსი?", "Who is Hermes Trismegistus?", "Кто такой Гермес Трисмегист?"),
    when: L("ელინისტური ეგვიპტე, ახ. წ. I–III ს.", "Hellenistic Egypt, 1st–3rd c. CE", "Эллинистический Египет, I–III вв. н. э."),
    what: L("„სამგზის უდიდესი“ ჰერმესი ბერძნული ჰერმესისა და ეგვიპტური თოთის შერწყმაა. მის სახელზე დაწერილი ტექსტები ორ ჯგუფად იყოფა: „ტექნიკური“ (ასტროლოგია, ალქიმია, მაგია) და „ფილოსოფიური“ (ღმერთზე, სამყაროსა და სულის ხსნაზე). რენესანსში ისინი მოსეზე ძველად მიიჩნიეს; 1614 წელს ისააკ კაზობონმა ენით აჩვენა, რომ ახ. წ. პირველი საუკუნეებისაა. ეს კარგი მაგალითია, რატომ გვჭირდება წყაროს დათარიღება.",
      "“Thrice-greatest” Hermes is a fusion of the Greek Hermes and the Egyptian Thoth. The texts under his name fall into two groups: “technical” (astrology, alchemy, magic) and “philosophical” (on God, the cosmos and the soul's salvation). The Renaissance took them to be older than Moses; in 1614 Isaac Casaubon showed from their language that they belong to the first centuries CE. It is a good example of why dating a source matters.",
      "«Трижды величайший» Гермес — слияние греческого Гермеса и египетского Тота. Тексты под его именем делятся на две группы: «технические» (астрология, алхимия, магия) и «философские» (о Боге, космосе и спасении души). Возрождение считало их древнее Моисея; в 1614 году Исаак Казобон по языку показал, что они относятся к первым векам н. э. Хороший пример того, почему важна датировка источника."),
    questions: [L("რით განსხვავდება „ტექნიკური“ და „ფილოსოფიური“ ჰერმეტიკა?", "How do the “technical” and “philosophical” Hermetica differ?", "Чем различаются «технические» и «философские» герметики?"), L("რატომ შეცვალა კაზობონის დათარიღებამ ამ ტექსტების ავტორიტეტი?", "Why did Casaubon's dating change these texts' authority?", "Почему датировка Казобона изменила авторитет этих текстов?")],
  },
  {
    id: "poimandres", source: "Corpus Hermeticum I, tr. G. R. S. Mead (1906)",
    title: L("პოიმანდრესი — „ადამიანთა მწყემსი“ (CH I)", "Poemandres, the Shepherd of Men (CH I)", "Поймандр, Пастырь людей (CH I)"),
    when: L("კორპუსის პირველი ტრაქტატი", "The first treatise of the Corpus", "Первый трактат Корпуса"),
    what: L("ხილვა: მედიტაციაში გონება მაღლა ადის და ჰერმესს ეცხადება პოიმანდრესი — „ძალაუფლების გონება“. ის აჩვენებს, როგორ წარმოიშვა სამყარო სინათლიდან და სიტყვიდან (ლოგოსი), როგორ ჩამოვიდა „ადამიანი“ შვიდი სფეროს გავლით და როგორ ადის სული უკან, ყოველ სფეროს თავის ვნებას უბრუნებს. ეს ჰერმეტიკის ცენტრალური მითია: დაცემა და ამაღლება ცოდნის (გნოზისის) გზით.",
      "A vision: in meditation the mind is raised up and Poemandres, “the Mind of Sovereignty”, appears to Hermes. He shows how the world arose from Light and Word (Logos), how “Man” descended through the seven spheres, and how the soul rises back, returning to each sphere its passion. It is the central Hermetic myth: fall and ascent through knowledge (gnosis).",
      "Видение: в медитации ум возносится, и Гермесу является Поймандр — «Ум владычества». Он показывает, как мир возник из Света и Слова (Логоса), как «Человек» сошёл через семь сфер и как душа поднимается обратно, возвращая каждой сфере её страсть. Центральный герметический миф: падение и восхождение через знание (гнозис)."),
    passage: { text: "It chanced once on a time my mind was meditating on the things that are, my thought was raised to a great height, the senses of my body being held back — just as men who are weighed down with sleep after a fill of food, or from fatigue of body.", ref: "CH I.1 (Mead)" },
    questions: [L("რატომ იწყება ცოდნა გრძნობების „შეჩერებით“?", "Why does knowledge begin by “holding back” the senses?", "Почему знание начинается с «удержания» чувств?"), L("რას აბრუნებს სული შვიდ სფეროს და რას ნიშნავს ეს ადამიანის ხასიათისთვის?", "What does the soul give back to the seven spheres, and what does that mean for human character?", "Что душа возвращает семи сферам и что это значит для характера человека?")],
  },
  {
    id: "cup", source: "Corpus Hermeticum IV, tr. Mead (1906)",
    title: L("თასი ანუ მონადა (CH IV)", "The Cup or Monad (CH IV)", "Чаша, или Монада (CH IV)"),
    when: L("მოკლე ტრაქტატი ჰერმესისა და ტატის დიალოგად", "A short treatise, Hermes in dialogue with Tat", "Короткий трактат, диалог Гермеса и Тата"),
    what: L("ღმერთმა გონებით სავსე დიდი თასი ჩამოუშვა და მაცნე გამოგზავნა: ვისაც შეუძლია, ამ თასით „მოინათლოს“. ყველა ადამიანს აქვს სიტყვა (ლოგოსი), მაგრამ გონება (ნუსი) — მხოლოდ მას, ვინც მის მიღებას აირჩევს. ეს ჰერმეტიკის „არჩევანის“ თემაა.",
      "God filled a great Cup with Mind and sent a herald: whoever can, let him be “baptised” in it. All humans have speech (logos), but Mind (nous) only those who choose to receive it. This is the Hermetic theme of choice.",
      "Бог наполнил великую Чашу Умом и послал глашатая: кто может, пусть «крестится» в ней. Слово (логос) есть у всех людей, но Ум (нус) — лишь у тех, кто выбирает принять его. Это герметическая тема выбора."),
    passage: { text: "Baptize thyself with this Cup's baptism, what heart can do so, thou that hast faith thou canst ascend to him that hath sent down the Cup, thou that dost know for what thou didst come into being!", ref: "CH IV.4 (Mead)" },
    questions: [L("რა განსხვავებაა „სიტყვასა“ და „გონებას“ შორის ამ ტექსტში?", "What is the difference between “word” and “mind” in this text?", "В чём разница между «словом» и «умом» в этом тексте?")],
  },
  {
    id: "mind", source: "Corpus Hermeticum XI, tr. Mead (1906)",
    title: L("გონება ჰერმესს (CH XI)", "Mind unto Hermes (CH XI)", "Ум — Гермесу (CH XI)"),
    when: L("ჰერმეტიკის ერთ-ერთი ყველაზე თამამი ტექსტი", "One of the boldest Hermetic texts", "Один из самых смелых герметических текстов"),
    what: L("„მსგავსი მსგავსით შეიცნობა“: ღმერთის შესაცნობად ადამიანმა გონება მთელ სამყარომდე უნდა „გაზარდოს“ — ყველა დრო, ადგილი და მდგომარეობა ერთდროულად წარმოიდგინოს. ეს წარმოსახვის ვარჯიშია და არა თავის გაღმერთება: ტექსტი ზრდიან, არა ამპარტავან გონებაზე ლაპარაკობს.",
      "“Like is known by like”: to know God, one must “grow” the mind to the size of the cosmos — imagine all times, places and states at once. It is an exercise of imagination, not self-deification: the text speaks of an expanding, not a proud, mind.",
      "«Подобное познаётся подобным»: чтобы познать Бога, нужно «вырастить» ум до размеров космоса — вообразить все времена, места и состояния сразу. Это упражнение воображения, а не самообожествление: текст говорит о расширяющемся, а не гордом уме."),
    passage: { text: "If, then, thou dost not make thyself like unto God, thou canst not know Him. For like is knowable unto like [alone]. Make, [then,] thyself to grow to the same stature as the Greatness which transcends all measure; leap forth from every body; transcend all time; become Eternity; and [thus] shalt thou know God.", ref: "CH XI.20 (Mead)" },
    questions: [L("სცადე ტექსტის ვარჯიში ხუთი წუთით: რა იცვლება აღქმაში?", "Try the text's exercise for five minutes: what changes in your perception?", "Попробуй упражнение текста пять минут: что меняется в восприятии?")],
  },
  {
    id: "rebirth", source: "Corpus Hermeticum XIII, tr. Mead (1906)",
    title: L("საიდუმლო ქადაგება მთაზე: ხელახლა დაბადება (CH XIII)", "The Secret Sermon on the Mountain: rebirth (CH XIII)", "Тайная проповедь на горе: возрождение (CH XIII)"),
    when: L("ინიციაციური დიალოგი", "An initiatory dialogue", "Посвятительный диалог"),
    what: L("ტატი სთხოვს ჰერმესს ხელახლა დაბადების საიდუმლოს. ადამიანში თორმეტი „მტანჯველია“ (ზოდიაქოს წრესთან დაკავშირებული), რომლებსაც ღმერთის ათი „ძალა“ განდევნის: ცოდნა — უცოდინრობას, სიხარული — მწუხარებას, თავშეკავება — უზომობას… ეს ხასიათის ფსიქოლოგიური რუკაა: ვნება და მისი საწინააღმდეგო ძალა.",
      "Tat asks Hermes for the secret of rebirth. Within a person are twelve “torments” (linked to the circle of the zodiac), which the ten “Powers” of God drive out: Knowledge drives out Not-knowing, Joy drives out Grief, Self-control drives out Intemperance… It is a psychological map of character: a passion and its counter-power.",
      "Тат просит Гермеса о тайне возрождения. В человеке двенадцать «мучителей» (связанных с кругом зодиака), которых изгоняют десять «Сил» Бога: Знание — Незнание, Радость — Печаль, Самообладание — Невоздержанность… Это психологическая карта характера: страсть и противоположная ей сила."),
    passage: { text: "Torment the first is this Not-knowing, son; the second one is Grief; the third, Intemperance; the fourth, Concupiscence; the fifth, Unrighteousness; the sixth is Avarice; the seventh, Error; the eighth is Envy; the ninth, Guile; the tenth is Anger; eleventh, Rashness; the twelfth is Malice.", ref: "CH XIII.7 (Mead)" },
    questions: [L("რომელი „მტანჯველია“ შენთვის ყველაზე ნაცნობი და რომელი „ძალა“ უპირისპირდება მას?", "Which “torment” is most familiar to you, and which “Power” stands against it?", "Какой «мучитель» тебе знаком больше всего и какая «Сила» ему противостоит?")],
  },
  {
    id: "emerald", source: "The Emerald Tablet — Arabic (c. 8th–9th c.), Latin (12th c.); Newton's translation c. 1680 (Dobbs 1988)",
    title: L("ზურმუხტის ფირფიტა", "The Emerald Tablet", "Изумрудная скрижаль"),
    when: L("არაბული, დაახლ. VIII–IX ს.; ლათინური XII ს.", "Arabic, c. 8th–9th c.; Latin 12th c.", "Арабская, ок. VIII–IX вв.; латинская XII в."),
    what: L("ყველაზე ცნობილი „ჰერმესის“ ტექსტი სინამდვილეში არაბული ალქიმიური ტრადიციიდან მოდის (ბალინასის „ქმნილების საიდუმლოს წიგნი“) და ელინისტურ კორპუსზე გვიანდელია. მისი ფრაზა „რაც ქვემოთაა, ზემოთასავითაა“ ალქიმიის, ასტროლოგიისა და მაგიის საერთო პრინციპად იქცა. ნიუტონმაც თარგმნა.",
      "The most famous “Hermes” text actually comes from the Arabic alchemical tradition (Balinas' Book of the Secret of Creation) and is later than the Hellenistic Corpus. Its phrase “that which is below is like that which is above” became the shared principle of alchemy, astrology and magic. Newton translated it too.",
      "Самый известный текст «Гермеса» на деле происходит из арабской алхимической традиции («Книга тайны творения» Балинаса) и позже эллинистического Корпуса. Его фраза «что внизу, то подобно тому, что вверху» стала общим принципом алхимии, астрологии и магии. Его переводил и Ньютон."),
    passage: { text: "Tis true without lying, certain most true. That wch is below is like that wch is above that wch is above is like yt wch is below to do ye miracles of one only thing.", ref: "Emerald Tablet 1–2, tr. Isaac Newton (c. 1680)" },
    questions: [L("სად ხედავ „ზემოთა“ და „ქვემოთა“ შესაბამისობას ამ საიტის სხვა სისტემებში (ატლასი, ასტროლოგია)?", "Where do you see the correspondence of “above” and “below” in the site's other systems (Atlas, astrology)?", "Где ты видишь соответствие «верха» и «низа» в других системах сайта (Атлас, астрология)?")],
  },
  {
    id: "alchemy", source: "Rosarium philosophorum (1550); Splendor Solis (c. 1532–35); M. Maier, Atalanta fugiens (1617)",
    title: L("ჰერმეტული ალქიმია სურათებში", "Hermetic alchemy in images", "Герметическая алхимия в образах"),
    when: L("XVI–XVII ს.", "16th–17th c.", "XVI–XVII вв."),
    what: L("რენესანსში ჰერმეტიკა სურათების ენით ილაპარაკა: „ფილოსოფოსთა ვარდის ბაღი“ ქორწინებისა და სიკვდილ-აღდგომის სერიით გადმოსცემს ნივთიერების (და სულის) გარდაქმნას; „მზის ბრწყინვალება“ — 22 მინიატურით; მაიერის „გაქცეული ატალანტა“ — 50 ემბლემით, ლექსით და მუსიკით. სიმბოლოები იკითხება როგორც პროცესის ეტაპები: შავი (ნიგრედო), თეთრი (ალბედო), წითელი (რუბედო).",
      "In the Renaissance, Hermeticism spoke in images: the Rosarium philosophorum conveys the transformation of matter (and soul) through a series of marriage, death and resurrection; Splendor Solis through 22 miniatures; Maier's Atalanta fugiens through 50 emblems with verse and music. The symbols read as stages of a process: black (nigredo), white (albedo), red (rubedo).",
      "В эпоху Возрождения герметизм заговорил образами: «Розарий философов» передаёт преображение вещества (и души) серией брака, смерти и воскресения; «Сияние солнца» — 22 миниатюрами; «Убегающая Аталанта» Майера — 50 эмблемами со стихами и музыкой. Символы читаются как этапы процесса: чёрный (нигредо), белый (альбедо), красный (рубедо)."),
    questions: [L("რა შეიძლება ნიშნავდეს „სიკვდილი და აღდგომა“ ადამიანის შინაგანი ცვლილების ენაზე?", "What might “death and resurrection” mean in the language of inner change?", "Что может означать «смерть и воскресение» на языке внутреннего изменения?")],
  },
  {
    id: "kybalion", source: "The Kybalion, by “Three Initiates” (1908); attributed to W. W. Atkinson",
    title: L("კიბალიონი — თანამედროვე ჰერმეტიზმი", "The Kybalion — modern Hermeticism", "Кибалион — современный герметизм"),
    when: L("1908 წ., ჩიკაგო", "1908, Chicago", "1908 г., Чикаго"),
    what: L("„შვიდი ჰერმეტული პრინციპის“ წიგნი უძველესად წარმოჩნდება, მაგრამ 1908 წლის ამერიკული „ახალი აზროვნების“ (New Thought) მოძრაობის ნაწარმოებია და მის პრინციპებს კორპუსში პირდაპირი ანალოგი ხშირად არ აქვს. ამიტომ მას ცალკე, როგორც XX საუკუნის ინტერპრეტაციას ვკითხულობთ — ღირებულს, მაგრამ არა ანტიკურს.",
      "This book of “seven Hermetic principles” presents itself as ancient, but it is a 1908 work of the American New Thought movement, and its principles often have no direct counterpart in the Corpus. So we read it separately, as a 20th-century interpretation — valuable, but not ancient.",
      "Книга «семи герметических принципов» выдаёт себя за древнюю, но это произведение американского движения «Новой мысли» 1908 года, и у её принципов часто нет прямого аналога в Корпусе. Поэтому мы читаем её отдельно, как интерпретацию XX века — ценную, но не античную."),
    questions: [L("შეადარე კიბალიონის „შესაბამისობის პრინციპი“ ზურმუხტის ფირფიტას: რა ემთხვევა და რა არა?", "Compare the Kybalion's “principle of correspondence” with the Emerald Tablet: what matches and what does not?", "Сравни «принцип соответствия» Кибалиона со Скрижалью: что совпадает, а что нет?")],
  },
];
