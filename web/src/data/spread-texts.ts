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
  "gypsy-seven": {
    name: t3("ბოშური შვიდიანი", "Gypsy Seven", "Цыганская семёрка"),
    tradition: t3("ბაკლენდი · სწრაფი", "Buckland · quick", "Бакленд · быстрый"),
    howTo: t3(
      "სიგნიფიკატორი (ან შენი მონეტა თუ ნივთი) მარცხნივ დადე, მის მარჯვნივ კი შვიდი ბარათი ხაზად. ბაკლენდი შებრუნებულ ბარათებს არ კითხულობს. წაიკითხე მარცხნიდან მარჯვნივ: შინაგანი „მე“, გარემო, წარსული, იმედები, ახლობლები, წინააღმდეგობა, შედეგი.",
      "Put the significator (or your coin or object) on the left and seven cards in a line to its right. Buckland does not read reversals. Read from left to right: inner self, surroundings, past, hopes, close ones, opposition, outcome.",
      "Положи сигнификатор (или свою монету, вещь) слева, справа от него — семь карт в ряд. Бакленд не читает перевёрнутые карты. Читай слева направо: внутреннее «я», окружение, прошлое, надежды, близкие, противодействие, итог."),
  },
  "astro-circle": {
    name: t3("ასტროლოგიური წრე", "Astrological Circle", "Астрологический круг"),
    tradition: t3("ბაკლენდი · ცხოვრების მიმოხილვა", "Buckland · life overview", "Бакленд · обзор жизни"),
    howTo: t3(
      "12 ბარათი წრეზე, „ცხრა საათის“ მიმართულებიდან, საათის ისრის საწინააღმდეგოდ — ყოველი ბარათი ერთ ასტროლოგიურ სახლს შეესაბამება. ზოგადი ცხოვრებისეული კითხვისთვისაა: ჯერ ყოველი სახლი ცალკე, მერე ნახე, რომელ სფეროებში გროვდება ძლიერი ბარათები.",
      "12 cards in a circle from the “nine o'clock” point, counter-clockwise — each card stands for one astrological house. It is for a general life question: read each house first, then see in which areas the strong cards gather.",
      "12 карт по кругу от точки «девять часов» против часовой стрелки — каждая карта соответствует одному астрологическому дому. Для общего жизненного вопроса: сначала каждый дом отдельно, затем посмотри, в каких сферах собираются сильные карты."),
  },
  council: {
    name: t3("საბჭო", "The Council", "Совет"),
    tradition: t3("ბაკლენდი", "Buckland", "Бакленд"),
    howTo: t3(
      "სიგნიფიკატორი ცენტრში, 12 ბარათი მის გარშემო (დიაგრამის მიხედვით). წაიკითხე ჯგუფებად: 7 → [10, 3, 9] → 6 → [10, 2, 12] → [9, 1, 11] → 5 → [12, 4, 11] → 8. ზოგი ბარათი ორ ჯგუფში მონაწილეობს — ასე „საბჭო“ ერთმანეთს ეთათბირება.",
      "The significator in the centre, 12 cards around it (see the diagram). Read in groups: 7 → [10, 3, 9] → 6 → [10, 2, 12] → [9, 1, 11] → 5 → [12, 4, 11] → 8. Some cards take part in two groups — that is how the “council” confers.",
      "Сигнификатор в центре, 12 карт вокруг него (см. схему). Читай группами: 7 → [10, 3, 9] → 6 → [10, 2, 12] → [9, 1, 11] → 5 → [12, 4, 11] → 8. Некоторые карты входят в две группы — так «совет» совещается."),
  },
  "lucky-thirteen": {
    name: t3("იღბლიანი ცამეტი", "Lucky Thirteen", "Счастливая тринадцать"),
    tradition: t3("ბაკლენდი", "Buckland", "Бакленд"),
    howTo: t3(
      "კითხვის დამსმელი მარცხენა ხელით ორად ჭრის; მარჯვენა წყობიდან ზედა 13 ბარათი ნახევარწრეზე. წაიკითხე სამ-სამად, ოღონდ ყოველი სამეულის ბოლო ბარათი შემდეგის პირველია: შორეული წარსული · ახლო წარსული · აწმყო · აწმყო · უახლოესი მომავალი · შორეული მომავალი. ყოველ სამეულში ამბავი ეძებე.",
      "The querent cuts with the left hand; the top 13 cards of the right pile go in a half-circle. Read in threes, but the last card of each three is the first of the next: distant past · recent past · present · present · near future · distant future. Look for the story in each three.",
      "Спрашивающий снимает левой рукой; верхние 13 карт правой стопки кладутся полукругом. Читай тройками, но последняя карта каждой тройки — первая в следующей: далёкое прошлое · недавнее прошлое · настоящее · настоящее · ближайшее будущее · далёкое будущее. В каждой тройке ищи историю."),
  },
  fan: {
    name: t3("მარაო", "The Fan", "Веер"),
    tradition: t3("ბაკლენდი", "Buckland", "Бакленд"),
    howTo: t3(
      "13 ბარათი მარაოსავით სიგნიფიკატორის ზემოთ. წაიკითხე ხუთეულებად (ერთის ბოლო ბარათი შემდეგის პირველია): 1–5 წარსული, 5–9 აწმყო, 9–13 მომავალი. ბოლოს სამი შუა ბარათი — მე-3, მე-7 და მე-11 — ერთად წაიკითხე როგორც შეჯამება.",
      "13 cards fanned above the significator. Read in fives (the last card of one five is the first of the next): 1–5 past, 5–9 present, 9–13 future. Finally read the three middle cards — 3, 7 and 11 — together as a summary.",
      "13 карт веером над сигнификатором. Читай пятёрками (последняя карта одной — первая следующей): 1–5 прошлое, 5–9 настоящее, 9–13 будущее. В конце прочти вместе три средние карты — 3-ю, 7-ю и 11-ю — как итог."),
  },
  "etteilla-seven": {
    name: t3("ეტეიას შვიდიანი ხაზი", "Etteilla's line of seven", "Семёрка Эттейлы"),
    tradition: t3("ეტეია, პაპიუსის მიხედვით", "Etteilla, after Papus", "Эттейла по Папюсу"),
    howTo: t3(
      "კონკრეტულ კითხვაზე: მთელი დასტა აურიე და გაჭერი, პირველი შვიდი ბარათი ხაზად დადე. ძველი ფრანგული წესით ხაზი მარჯვნიდან მარცხნივ იკითხება და პასუხი ერთ ამბად ეწყობა.",
      "For a precise question: shuffle and cut the whole deck and lay the first seven cards in a line. By the old French rule the line is read from right to left, and the answer is put together as one story.",
      "Для точного вопроса: перетасуй и сними всю колоду, первые семь карт положи в ряд. По старому французскому правилу ряд читается справа налево, а ответ складывается в одну историю."),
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
  "gypsy7-1": t3("შინაგანი „მე“", "Inner self", "Внутреннее «я»"),
  "gypsy7-2": t3("გარშემო მოქმედი ძალები", "Forces around you", "Силы вокруг"),
  "gypsy7-3": t3("წარსულის გავლენები", "Past influences", "Влияния прошлого"),
  "gypsy7-4": t3("იმედები და ოცნებები", "Hopes and dreams", "Надежды и мечты"),
  "gypsy7-5": t3("ოჯახი და მეგობრები", "Family and friends", "Семья и друзья"),
  "gypsy7-6": t3("წინააღმდეგი ძალები", "Opposing forces", "Противодействующие силы"),
  "gypsy7-7": t3("საბოლოო შედეგი", "Final outcome", "Итог"),
  "house-1": t3("1 სახლი: პიროვნება, გარეგნობა", "1st house: personality, appearance", "1-й дом: личность, внешность"),
  "house-2": t3("2: ფინანსები, ქონება, ღირებულებები", "2nd: finances, possessions, values", "2-й: финансы, имущество, ценности"),
  "house-3": t3("3: განათლება, კომუნიკაცია, მოკლე გზა, და-ძმა", "3rd: education, communication, short trips, siblings", "3-й: образование, общение, короткие поездки, братья и сёстры"),
  "house-4": t3("4: სახლი, დედასთან ურთიერთობა", "4th: home, relationship with the mother", "4-й: дом, отношения с матерью"),
  "house-5": t3("5: შემოქმედება, რომანი, შვილები", "5th: creativity, romance, children", "5-й: творчество, роман, дети"),
  "house-6": t3("6: ჯანმრთელობა, სამსახური, შინაური ცხოველები", "6th: health, work, pets", "6-й: здоровье, работа, домашние животные"),
  "house-7": t3("7: ურთიერთობა, ქორწინება", "7th: relationships, marriage", "7-й: отношения, брак"),
  "house-8": t3("8: სხვისი ფული, განახლება", "8th: other people's money, renewal", "8-й: чужие деньги, обновление"),
  "house-9": t3("9: რწმენა, ფილოსოფია, შორი გზა", "9th: faith, philosophy, long journeys", "9-й: вера, философия, дальние поездки"),
  "house-10": t3("10: კარიერა, სოციალური მდგომარეობა", "10th: career, social standing", "10-й: карьера, общественное положение"),
  "house-11": t3("11: მეგობრები, საზოგადოება", "11th: friends, community", "11-й: друзья, общество"),
  "house-12": t3("12: საიდუმლოებები, ფარული საქმეები", "12th: secrets, hidden matters", "12-й: тайны, скрытые дела"),
  "council-1": t3("1 — მარჯვნივ", "1 — right", "1 — справа"),
  "council-2": t3("2 — მარცხნივ", "2 — left", "2 — слева"),
  "council-3": t3("3 — ზემოთ", "3 — above", "3 — сверху"),
  "council-4": t3("4 — ქვემოთ", "4 — below", "4 — снизу"),
  "council-5": t3("5 — შორს მარჯვნივ", "5 — far right", "5 — далеко справа"),
  "council-6": t3("6 — შორს მარცხნივ", "6 — far left", "6 — далеко слева"),
  "council-7": t3("7 — შორს ზემოთ (კითხვა იწყება)", "7 — far above (reading starts)", "7 — далеко сверху (начало чтения)"),
  "council-8": t3("8 — შორს ქვემოთ (კითხვა მთავრდება)", "8 — far below (reading ends)", "8 — далеко снизу (конец чтения)"),
  "council-9": t3("9 — ზედა-მარჯვნივ", "9 — upper right", "9 — сверху справа"),
  "council-10": t3("10 — ზედა-მარცხნივ", "10 — upper left", "10 — сверху слева"),
  "council-11": t3("11 — ქვედა-მარჯვნივ", "11 — lower right", "11 — снизу справа"),
  "council-12": t3("12 — ქვედა-მარცხნივ", "12 — lower left", "12 — снизу слева"),
  "lucky13-1": t3("შორეული წარსული", "Distant past", "Далёкое прошлое"),
  "lucky13-2": t3("შორეული წარსული", "Distant past", "Далёкое прошлое"),
  "lucky13-3": t3("შორეული → ახლო წარსული", "Distant → recent past", "Далёкое → недавнее прошлое"),
  "lucky13-4": t3("ახლო წარსული", "Recent past", "Недавнее прошлое"),
  "lucky13-5": t3("ახლო წარსული → აწმყო", "Recent past → present", "Недавнее прошлое → настоящее"),
  "lucky13-6": t3("აწმყო", "Present", "Настоящее"),
  "lucky13-7": t3("აწმყო (ორ სამეულში)", "Present (in two threes)", "Настоящее (в двух тройках)"),
  "lucky13-8": t3("აწმყო", "Present", "Настоящее"),
  "lucky13-9": t3("აწმყო → უახლოესი მომავალი", "Present → near future", "Настоящее → ближайшее будущее"),
  "lucky13-10": t3("უახლოესი მომავალი", "Near future", "Ближайшее будущее"),
  "lucky13-11": t3("უახლოესი → შორეული მომავალი", "Near → distant future", "Ближайшее → далёкое будущее"),
  "lucky13-12": t3("შორეული მომავალი", "Distant future", "Далёкое будущее"),
  "lucky13-13": t3("შორეული მომავალი", "Distant future", "Далёкое будущее"),
  "fan-1": t3("წარსული", "Past", "Прошлое"),
  "fan-2": t3("წარსული", "Past", "Прошлое"),
  "fan-3": t3("წარსული — შუა (შეჯამებაში)", "Past — middle (in the summary)", "Прошлое — середина (в итоге)"),
  "fan-4": t3("წარსული", "Past", "Прошлое"),
  "fan-5": t3("წარსული → აწმყო", "Past → present", "Прошлое → настоящее"),
  "fan-6": t3("აწმყო", "Present", "Настоящее"),
  "fan-7": t3("აწმყო — შუა (შეჯამებაში)", "Present — middle (in the summary)", "Настоящее — середина (в итоге)"),
  "fan-8": t3("აწმყო", "Present", "Настоящее"),
  "fan-9": t3("აწმყო → მომავალი", "Present → future", "Настоящее → будущее"),
  "fan-10": t3("მომავალი", "Future", "Будущее"),
  "fan-11": t3("მომავალი — შუა (შეჯამებაში)", "Future — middle (in the summary)", "Будущее — середина (в итоге)"),
  "fan-12": t3("მომავალი", "Future", "Будущее"),
  "fan-13": t3("მომავალი", "Future", "Будущее"),
  "ett7-1": t3("1-ლი ბარათი", "Card 1", "Карта 1"),
  "ett7-2": t3("მე-2 ბარათი", "Card 2", "Карта 2"),
  "ett7-3": t3("მე-3 ბარათი", "Card 3", "Карта 3"),
  "ett7-4": t3("მე-4 ბარათი", "Card 4", "Карта 4"),
  "ett7-5": t3("მე-5 ბარათი", "Card 5", "Карта 5"),
  "ett7-6": t3("მე-6 ბარათი", "Card 6", "Карта 6"),
  "ett7-7": t3("მე-7 ბარათი", "Card 7", "Карта 7"),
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
