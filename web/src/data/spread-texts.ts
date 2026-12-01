/**
 * Spread names, how-to instructions (Tarot Academy) and position meanings, in ka/en/ru.
 * Written in our own words from the knowledge files cited in src/data/spreads.ts (no book quotations).
 */
import type { T3 } from "./names";
import type { SpreadId } from "./spreads";

const t3 = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

export const SPREAD_TEXT: Record<SpreadId, { name: T3; howTo: T3; tradition: T3 }> = {
  single: {
    name: t3("ერთი ბარათი", "Single card", "Одна карта"),
    tradition: t3("რიდი · დიახ/არა", "Reed · yes/no", "Рид · да/нет"),
    howTo: t3(
      "ჩამოაყალიბეთ ერთი მკაფიო კითხვა. ერთი ბარათი პასუხის ძირითად ტონს აჩვენებს: სწორი უფრო „დიახისკენ“ იხრება, შებრუნებული ფრთხილობისკენ.",
      "Ask one clear question. A single card shows the main tone of the answer: upright leans toward “yes”, reversed toward caution.",
      "Сформулируйте один ясный вопрос. Одна карта показывает основной тон ответа: прямая склоняется к «да», перевёрнутая — к осторожности."),
  },
  "past-present-future": {
    name: t3("წარსული · აწმყო · მომავალი", "Past · Present · Future", "Прошлое · Настоящее · Будущее"),
    tradition: t3("ბაკლენდი (მოკლე ფორმა)", "Buckland (compact form)", "Бакленд (краткая форма)"),
    howTo: t3(
      "სამი ბარათი მარცხნიდან მარჯვნივ. ჯერ თითოეულს ცალკე წაიკითხეთ, მერე ნახეთ, როგორ გადადის ამბავი ერთიდან მეორეში: „იყავით… ხართ… იქნებით…“.",
      "Three cards from left to right. Read each one on its own, then see how the story moves from one to the next: “you were… you are… you will be…”.",
      "Три карты слева направо. Сначала прочтите каждую отдельно, затем посмотрите, как история переходит от одной к другой: «вы были… вы есть… вы будете…»."),
  },
  "past-present-future-surprises": {
    name: t3("წარსული · აწმყო · მომავალი + 2 სიურპრიზი", "Past · Present · Future + 2 surprises", "Прошлое · Настоящее · Будущее + 2 сюрприза"),
    tradition: t3("ბაკლენდი", "Buckland", "Бакленд"),
    howTo: t3(
      "ბაკლენდთან დასტის ზედა და ქვედა ბარათი განზე დგება, როგორც „სიურპრიზები“. სამი ძირითადი ბარათის შემდეგ ბოლოს წაიკითხეთ ორი სიურპრიზი: მოულოდნელი ძალები, კარგიც და ცუდიც.",
      "In Buckland’s method the top and bottom cards of the deck are set aside as “surprises”. After the three main cards, read the two surprises last: unexpected forces, good or bad.",
      "У Бакленда верхняя и нижняя карты колоды откладываются как «сюрпризы». После трёх основных карт прочтите два сюрприза: неожиданные силы, хорошие или плохие."),
  },
  "papus-quick": {
    name: t3("პაპიუსის სწრაფი გაშლა", "Papus: rapid spread", "Быстрый расклад Папюса"),
    tradition: t3("პაპიუსი, 1889", "Papus, 1889", "Папюс, 1889"),
    howTo: t3(
      "მცირე საქმისთვის. მცირე არკანიდან მხოლოდ კითხვის მასტი გამოიყენება: საქმე = კვერთხები, სიყვარული = თასები, დავა = მახვილები, ფული = პენტაკლები. ოთხი ბარათი ჯვრად (დასაწყისი, აპოგეა, დაბრკოლება, დაცემა/შედეგი), ცენტრში სამი დიდი არკანა: წარსულის, აწმყოს და მომავლის გავლენა.",
      "For small matters. Only the suit of the question is used: work = wands, love = cups, conflict = swords, money = pentacles. Four cards form a cross (beginning, apogee, obstacle, fall/outcome) and three majors in the centre show the influence of past, present and future.",
      "Для небольших дел. Используется только масть вопроса: дело = жезлы, любовь = кубки, спор = мечи, деньги = пентакли. Четыре карты крестом (начало, апогей, препятствие, спад/итог), в центре три старших аркана: влияние прошлого, настоящего и будущего."),
  },
  "celtic-cross-buckland": {
    name: t3("კელტური ჯვარი (ბაკლენდი)", "Celtic Cross (Buckland)", "Кельтский крест (Бакленд)"),
    tradition: t3("ბაკლენდი", "Buckland", "Бакленд"),
    howTo: t3(
      "ღრმა კითხვისთვის. პირველი ორი ბარათი ერთმანეთზე ჯვრად დევს: რა ფარავს და რა კვეთს. მე-7 ბარათი თავად თქვენ ხართ: შეადარეთ 1-ს და 4-ს. მე-10 დაახლოებით ერთი წლის შედეგს აჩვენებს.",
      "For deep questions. The first two cards cross each other: what covers and what crosses. Card 7 is you yourself: compare it with 1 and 4. Card 10 shows the outcome over roughly a year.",
      "Для глубоких вопросов. Первые две карты лежат крестом: что покрывает и что пересекает. Седьмая карта — это вы сами: сравните её с 1 и 4. Десятая показывает итог примерно за год."),
  },
  "celtic-cross-reed": {
    name: t3("კელტური ჯვარი (რიდი)", "Celtic Cross (Reed)", "Кельтский крест (Рид)"),
    tradition: t3("ელენ კენონ რიდი", "Ellen Cannon Reed", "Эллен Кэннон Рид"),
    howTo: t3(
      "რიდის ვერსიაში ცენტრი აწმყოა, ქვემოთ წარსული, ზემოთ მომავალი. თუ კარის ბარათი ამოვა, ის შემდეგი ბარათის საქმის სტადიას აჩვენებს: ერთად წაიკითხეთ.",
      "In Reed’s version the centre is the present, below is the past and above is the future. If a court card appears, it shows the stage of the matter of the next card: read them together.",
      "В версии Рид центр — настоящее, внизу прошлое, вверху будущее. Если выпадает придворная карта, она показывает стадию дела следующей карты: читайте их вместе."),
  },
  "reed-four-seasons": {
    name: t3("ოთხი სეზონი", "Four Seasons", "Четыре сезона"),
    tradition: t3("რიდი", "Reed", "Рид"),
    howTo: t3(
      "საქმის განვითარება დროში. რვა ბარათი წრეზე: გაზაფხული, ზაფხული, შემოდგომა, ზამთარი და თითოეულის გავლენა. წაიკითხეთ ამ რიგით: 1 → 8 → 3 → 2 → 5 → 4 → 7 → 6.",
      "How a matter develops over time. Eight cards in a circle: spring, summer, autumn, winter and the influence on each. Read in this order: 1 → 8 → 3 → 2 → 5 → 4 → 7 → 6.",
      "Развитие дела во времени. Восемь карт по кругу: весна, лето, осень, зима и влияние на каждую. Читайте в таком порядке: 1 → 8 → 3 → 2 → 5 → 4 → 7 → 6."),
  },
  "buckland-seven-star": {
    name: t3("შვიდქიმიანი ვარსკვლავი", "Seven Star", "Семиконечная звезда"),
    tradition: t3("ბაკლენდი · „ბებიის გაშლა“", "Buckland · “grandmother’s spread”", "Бакленд · «бабушкин расклад»"),
    howTo: t3(
      "21 ბარათი შვიდ წყობად, თითოში სამი, საათის ისრის მიმართულებით ზედა მარჯვნიდან. ყოველ წყობაში აირჩიეთ ბარათი, რომელიც ყველაზე მეტს „ამბობს“, ან სამივე გადმოაბრუნეთ და ერთი-ორი წაიკითხეთ.",
      "21 cards in seven piles of three, clockwise from the top right. In each pile pick the card that “speaks” most, or turn all three and read one or two.",
      "21 карта в семи стопках по три, по часовой стрелке от правого верха. В каждой стопке выберите карту, которая «говорит» больше всего, или откройте все три и прочтите одну-две."),
  },
  "papus-elaborate": {
    name: t3("პაპიუსის დეტალური გაშლა", "Papus: elaborate spread", "Подробный расклад Папюса"),
    tradition: t3("პაპიუსი, 1889", "Papus, 1889", "Папюс, 1889"),
    howTo: t3(
      "დიდი მოვლენისთვის ან ცხოვრების გზისთვის. სამი წრე: გარეთ 12 მცირე (განგება; 1–4 წარსული, 4–7 აწმყო, 7–12 მომავალი), შუაში 4 დიდი (ფატუმი: დასაწყისის, აპოგეის, დაცემის და დასასრულის ხასიათი), ცენტრში 3 დიდი (ნება: წარსული, აწმყო, მომავალი) და თქვენი სიგნიფიკატორი.",
      "For a major event or the path of a life. Three circles: outside, 12 minors (providence; 1–4 past, 4–7 present, 7–12 future); in the middle, 4 majors (fate: the character of beginning, apogee, fall and end); in the centre, 3 majors (will: past, present, future) and your significator.",
      "Для большого события или жизненного пути. Три круга: снаружи 12 младших (провидение; 1–4 прошлое, 4–7 настоящее, 7–12 будущее), в середине 4 старших (судьба: характер начала, апогея, спада и конца), в центре 3 старших (воля: прошлое, настоящее, будущее) и ваш сигнификатор."),
  },
  "wirth-cross": {
    name: t3("ვირტის ჯვარი", "Wirth's cross", "Крест Вирта"),
    tradition: t3("ვირტი, 1927 (პელადანი — დე გუაიტა)", "Wirth, 1927 (Péladan — de Guaita)", "Вирт, 1927 (Пеладан — де Гуаита)"),
    howTo: t3(
      "მხოლოდ 22 დიდი არკანი. კითხვა აწმყოს ეხებოდეს: სწორია თუ არა ჩემი გადაწყვეტილება? ვენდო თუ არა ამ ადამიანს? აურიე და, პირველი რიცხვი, რომელიც გონებაში მოგივა (1–22), იმდენი ბარათი გადადე; ბოლო გადააბრუნე — ეს „მომხრეა“ (მარცხნივ). დააბრუნე ყველა ბარათი, ხელახლა აურიე და ასევე ამოიღე „მოწინააღმდეგე“ (მარჯვნივ), შემდეგ „მსაჯული“ (ზემოთ) და „განაჩენი“ (ქვემოთ). ერთი და იგივე არკანი შეიძლება განმეორდეს. ცენტრში „სინთეზს“ ARCANORA თავად გამოითვლის.",
      "Only the 22 majors. The question should be about the present: is my decision right? should I trust this person? Shuffle; set aside as many cards as the first number (1–22) that comes to mind and turn up the last — that is “for” (left). Return all cards, reshuffle, and draw “against” (right) the same way, then the “judge” (top) and the “sentence” (bottom). The same arcanum may recur. ARCANORA works out the central “synthesis” itself.",
      "Только 22 старших аркана. Вопрос — о настоящем: верно ли моё решение? стоит ли доверять этому человеку? Перетасуйте; отложите столько карт, какое число (1–22) первым придёт на ум, и откройте последнюю — это «за» (слева). Верните все карты, снова перетасуйте и так же вытяните «против» (справа), затем «судью» (сверху) и «приговор» (снизу). Один и тот же аркан может повториться. Центральный «синтез» ARCANORA вычислит сама."),
  },
  "waite-42": {
    name: t3("უეიტის 42-ბარათიანი მეთოდი", "Waite: the 42-card method", "Метод Уэйта на 42 карты"),
    tradition: t3("უეიტი, 1910", "Waite, 1910", "Уэйт, 1910"),
    howTo: t3(
      "როცა კონკრეტული კითხვა არ გაქვს და ცხოვრების გზის ზოგადი სურათი გინდა. აურიე მთელი დასტა, რამდენიმე ბარათი შეაბრუნე, გადაჭერი მარცხენა ხელით. დაალაგე ექვს რიგად, თითოში შვიდი ბარათი. პირველი რიგის მარჯვნივ დადე შენი ბარათი: მამაკაცისთვის მოგვი, ქალისთვის ქურუმი ქალი. წაიკითხე მარჯვნიდან მარცხნივ, ზედა რიგის №1-დან ქვედა რიგის №7-მდე. თუ კონკრეტული პერიოდი გაინტერესებს, აურევამდე დაასახელე.",
      "When there is no definite question and you want the general course of a life. Shuffle the whole pack, turn some cards round, cut with the left hand. Lay six lines of seven. Put your card to the right of the first line: the Magician for a man, the High Priestess for a woman. Read right to left, from No. 1 of the top line to No. 7 of the bottom line. If you want a specific period, name it before shuffling.",
      "Когда нет определённого вопроса и нужна общая картина жизненного пути. Перетасуйте всю колоду, переверните несколько карт, снимите левой рукой. Разложите шесть рядов по семь. Справа от первого ряда положите свою карту: Мага для мужчины, Верховную Жрицу для женщины. Читайте справа налево, от №1 верхнего ряда до №7 нижнего. Если интересует конкретный срок, назовите его до тасования."),
  },
  "waite-35": {
    name: t3("უეიტის 35-ბარათიანი მეთოდი", "Waite: the 35-card method", "Метод Уэйта на 35 карт"),
    tradition: t3("უეიტი, 1910", "Waite, 1910", "Уэйт, 1910"),
    howTo: t3(
      "42-ბარათიანი გაშლის გაგრძელება, როცა რამე გაურკვეველი რჩება. აიღე დარჩენილი 35 ბარათი, აურიე და გადაჭერი. დაალაგე ექვს რიგად: 7, 6, 5, 4, 2 და 11 ბარათი. რიგები: 1. სახლი და გარემო; 2. პიროვნება; 3. გარე მოვლენები; 4. მოულოდნელობა; 5. ნუგეში; 6. გასაღები, რომელიც დანარჩენ რიგებს ხსნის. წაიკითხე მარცხნიდან მარჯვნივ, ზედა რიგიდან.",
      "A continuation of the 42-card reading when something stays unclear. Take the 35 cards left over, shuffle and cut. Lay six lines of 7, 6, 5, 4, 2 and 11 cards. Lines: 1. house and surroundings; 2. the person; 3. outside events; 4. the unexpected; 5. consolation; 6. the key that explains the others. Read left to right from the top line.",
      "Продолжение расклада на 42 карты, если что-то осталось неясным. Возьмите оставшиеся 35 карт, перетасуйте и снимите. Разложите шесть рядов: 7, 6, 5, 4, 2 и 11 карт. Ряды: 1. дом и окружение; 2. человек; 3. внешние события; 4. неожиданное; 5. утешение; 6. ключ к остальным рядам. Читайте слева направо, с верхнего ряда."),
  },
  "year-ahead": {
    name: t3("წელი წინ", "Year ahead", "Год вперёд"),
    tradition: t3("დინი", "Dean", "Дин"),
    howTo: t3(
      "12 ბარათი საათის ციფერბლატივით, თითო თვეზე, მიმდინარე თვიდან დაწყებული. ტაროს დრო მხოლოდ დამატებითი მოწმეა: თუ ასტროლოგია იმავე თვეს აჩვენებს, ეს აღსანიშნავია, მაგრამ მტკიცებულება არ არის.",
      "12 cards like a clock face, one for each month, starting from the current month. Tarot timing is only an extra witness: if astrology points to the same month that is worth noting, but it is not proof.",
      "12 карт как циферблат, по одной на месяц, начиная с текущего. Время по Таро — лишь дополнительный свидетель: если астрология указывает на тот же месяц, это стоит отметить, но это не доказательство."),
  },
};

const W35_LINE = [
  t3("სახლი და გარემო", "the house and surroundings", "дом и окружение"),
  t3("პიროვნება ან კითხვის საგანი", "the person or subject", "человек или предмет вопроса"),
  t3("რაც გარეთ ხდება: მოვლენები, ადამიანები", "what passes outside: events, people", "что происходит вовне: события, люди"),
  t3("მოულოდნელობა", "a surprise, the unexpected", "неожиданность"),
  t3("ნუგეში — არბილებს წინა რიგების არახელსაყრელს", "consolation — softens what is unfavourable above", "утешение — смягчает неблагоприятное выше"),
  t3("გასაღები სხვა რიგების გამოცანების ასახსნელად", "the key to the riddles of the other lines", "ключ к загадкам других рядов"),
];
const GENERATED: Record<string, T3> = Object.fromEntries([
  ...Array.from({ length: 42 }, (_, i) => { const l = Math.floor(i / 7) + 1, k = (i % 7) + 1;
    return [`w42-${l}-${k}`, t3(`რიგი ${l} · №${k}`, `Line ${l} · No. ${k}`, `Ряд ${l} · №${k}`)]; }),
  ...[7, 6, 5, 4, 2, 11].flatMap((n, l) => Array.from({ length: n }, (_, k) => [`w35-${l + 1}-${k + 1}`,
    t3(`${l + 1}. ${W35_LINE[l].ka} · ${k + 1}`, `${l + 1}. ${W35_LINE[l].en} · ${k + 1}`, `${l + 1}. ${W35_LINE[l].ru} · ${k + 1}`)])),
]);

export const POSITION_TEXT: Record<string, T3> = {
  ...GENERATED,
  "wirth-for": t3("მომხრე — რაც საქმის სასარგებლოდაა", "For — what pleads in favour", "За — что говорит в пользу"),
  "wirth-against": t3("მოწინააღმდეგე — რაც წინააღმდეგაა", "Against — what opposes", "Против — что препятствует"),
  "wirth-judge": t3("მსაჯული — რაც საქმეს განიხილავს", "The judge — what weighs the case", "Судья — что рассматривает дело"),
  "wirth-sentence": t3("განაჩენი", "The sentence", "Приговор"),
  answer: t3("პასუხი", "Answer", "Ответ"),
  past: t3("წარსული", "Past", "Прошлое"), present: t3("აწმყო", "Present", "Настоящее"), future: t3("მომავალი", "Future", "Будущее"),
  "surprise-1": t3("სიურპრიზი 1", "Surprise 1", "Сюрприз 1"), "surprise-2": t3("სიურპრიზი 2", "Surprise 2", "Сюрприз 2"),

  "papus-beginning": t3("დასაწყისი", "Beginning", "Начало"), "papus-apogee": t3("აპოგეა", "Apogee", "Апогей"),
  "papus-obstacle": t3("დაბრკოლება", "Obstacle", "Препятствие"), "papus-fall": t3("დაცემა / შედეგი", "Fall / outcome", "Спад / итог"),
  "papus-influence-past": t3("წარსულის გავლენა", "Influence of the past", "Влияние прошлого"),
  "papus-influence-present": t3("აწმყოს გავლენა", "Influence of the present", "Влияние настоящего"),
  "papus-influence-future": t3("მომავლის გავლენა (განმსაზღვრელი)", "Influence of the future (decisive)", "Влияние будущего (решающее)"),

  "cc-buckland-1": t3("რა ფარავს: მოქმედი ძალები", "What covers: forces at work", "Что покрывает: действующие силы"),
  "cc-buckland-2": t3("რა კვეთს: დაბრკოლებები", "What crosses: obstacles", "Что пересекает: препятствия"),
  "cc-buckland-3": t3("იდეალები, მიზნები", "Ideals and goals", "Идеалы, цели"),
  "cc-buckland-4": t3("ბაზისური „მე“: ღრმა ფიქრები და გრძნობები", "The basic self: deep thoughts and feelings", "Базовое «я»: глубокие мысли и чувства"),
  "cc-buckland-5": t3("წარსული", "Past", "Прошлое"),
  "cc-buckland-6": t3("უახლოესი მომავალი (5–6 თვე)", "Near future (5–6 months)", "Ближайшее будущее (5–6 месяцев)"),
  "cc-buckland-7": t3("თავად კლიენტი", "The querent", "Сам вопрошающий"),
  "cc-buckland-8": t3("ახლო მეგობრები და ოჯახი", "Close friends and family", "Близкие друзья и семья"),
  "cc-buckland-9": t3("იმედები და შიშები", "Hopes and fears", "Надежды и страхи"),
  "cc-buckland-10": t3("საბოლოო შედეგი (~12 თვე)", "Final outcome (~12 months)", "Итог (~12 месяцев)"),

  "cc-reed-1": t3("აწმყო გავლენები", "Present influences", "Влияния настоящего"),
  "cc-reed-2": t3("აწმყო მოვლენები, რომლებიც თქვენზე იმოქმედებს", "Present events that will affect you", "События настоящего, которые повлияют на вас"),
  "cc-reed-3": t3("წარსული მოვლენები, რომლებიც თქვენზე მოქმედებს", "Past events that affect you", "События прошлого, влияющие на вас"),
  "cc-reed-4": t3("წარსული, გამავალი გავლენები", "Past, passing influences", "Прошлые, уходящие влияния"),
  "cc-reed-5": t3("მომავალი მოვლენები", "Future events", "Будущие события"),
  "cc-reed-6": t3("მომავალი გავლენები", "Future influences", "Будущие влияния"),
  "cc-reed-7": t3("გარემო", "Environment", "Окружение"),
  "cc-reed-8": t3("თქვენი ძალა", "Your strength", "Ваша сила"),
  "cc-reed-9": t3("იმედები და შიშები", "Hopes and fears", "Надежды и страхи"),
  "cc-reed-10": t3("საბოლოო შედეგი", "Final outcome", "Итог"),

  "seasons-1": t3("გაზაფხული: საქმის დასაწყისი", "Spring: the matter begins", "Весна: начало дела"),
  "seasons-2": t3("გავლენა ზაფხულზე", "Influence on summer", "Влияние на лето"),
  "seasons-3": t3("ზაფხული: საქმე გრძელდება", "Summer: the matter continues", "Лето: дело продолжается"),
  "seasons-4": t3("გავლენა შემოდგომაზე", "Influence on autumn", "Влияние на осень"),
  "seasons-5": t3("შემოდგომა: მოსავალი, დასრულება", "Autumn: harvest, completion", "Осень: урожай, завершение"),
  "seasons-6": t3("გავლენა ზამთარზე", "Influence on winter", "Влияние на зиму"),
  "seasons-7": t3("ზამთარი: რა ვისწავლოთ, რა გავაკეთოთ", "Winter: what to learn and do", "Зима: чему научиться, что сделать"),
  "seasons-8": t3("გავლენა გაზაფხულზე", "Influence on spring", "Влияние на весну"),

  "star-pile-1": t3("რაც მთავრდება", "What is ending", "Что заканчивается"),
  "star-pile-2": t3("რაც იწყება", "What is beginning", "Что начинается"),
  "star-pile-3": t3("იმედები და შიშები", "Hopes and fears", "Надежды и страхи"),
  "star-pile-4": t3("შინაგანი ძალა", "Inner strength", "Внутренняя сила"),
  "star-pile-5": t3("დადებითი ენერგიები", "Positive energies", "Положительные энергии"),
  "star-pile-6": t3("უარყოფითი ენერგიები", "Negative energies", "Отрицательные энергии"),
  "star-pile-7": t3("საბოლოო შედეგი", "Final outcome", "Итог"),

  "papus-character-beginning": t3("ფატუმი I: დასაწყისის ხასიათი", "Fate I: character of the beginning", "Судьба I: характер начала"),
  "papus-character-apogee": t3("ფატუმი II: აპოგეის ხასიათი", "Fate II: character of the apogee", "Судьба II: характер апогея"),
  "papus-character-fall": t3("ფატუმი III: დაცემის ხასიათი", "Fate III: character of the fall", "Судьба III: характер спада"),
  "papus-character-end": t3("ფატუმი IV: დასასრულის ხასიათი", "Fate IV: character of the end", "Судьба IV: характер конца"),
  "papus-past": t3("ნება V: წარსული", "Will V: the past", "Воля V: прошлое"),
  "papus-present": t3("ნება VI: აწმყო", "Will VI: the present", "Воля VI: настоящее"),
  "papus-future": t3("ნება VII: მომავალი", "Will VII: the future", "Воля VII: будущее"),
  significator: t3("სიგნიფიკატორი (შენ)", "Significator (you)", "Сигнификатор (вы)"),
};

/** Papus houses 1–12: phase of life/event (1–4 past, 4–7 present, 7–12 future). */
for (let h = 1; h <= 12; h++) {
  const phase = h <= 3 ? t3("წარსული", "past", "прошлое") : h === 4 ? t3("წარსული → აწმყო", "past → present", "прошлое → настоящее")
    : h <= 6 ? t3("აწმყო", "present", "настоящее") : h === 7 ? t3("აწმყო → მომავალი", "present → future", "настоящее → будущее") : t3("მომავალი", "future", "будущее");
  POSITION_TEXT[`papus-house-${h}`] = t3(`განგება ${h}: ${phase.ka}`, `Providence ${h}: ${phase.en}`, `Провидение ${h}: ${phase.ru}`);
}
