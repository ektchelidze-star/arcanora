/**
 * Tarot Academy (charter §5.2): 17 lessons in five levels. Content is drawn from the project's tarot syntheses
 * (public-kb/knowledge/tarot-synthesis.md, tarot-reading-protocol.md and the per-book notes: Waite, Papus, Lévi, Etteilla,
 * Buckland, Reed, Dean, Crowley). Lessons teach reasoning; quizzes are deterministic (answer index stored here).
 */
import type { Lang } from "@/lib/i18n";
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

export interface Quiz { q: T3; options: T3[]; answer: number; why: T3 }
export interface TarotLesson {
  id: string; level: 1 | 2 | 3 | 4 | 5; title: T3; minutes: number;
  sections: { h: T3; p: T3[] }[];
  keys: T3[]; exercise: T3; quiz: Quiz[];
  links?: { href: string; label: T3 }[];
  sources: string;
}

export const LEVELS: Record<1 | 2 | 3 | 4 | 5, T3> = {
  1: L("I. საფუძვლები", "I. Foundations", "I. Основы"),
  2: L("II. სიმბოლური წაკითხვა", "II. Symbolic interpretation", "II. Символическое толкование"),
  3: L("III. წაკითხვის ტექნიკა", "III. Reading techniques", "III. Техники чтения"),
  4: L("IV. ღრმა წაკითხვა", "IV. Advanced reading", "IV. Глубокое чтение"),
  5: L("V. დამოუკიდებელი პრაქტიკა", "V. Independent practice", "V. Самостоятельная практика"),
};

export const TAROT_LESSONS: TarotLesson[] = [
  // ---------------------------------------------------------------- Level I
  {
    id: "history", level: 1, minutes: 7, sources: "Court de Gébelin 1781; Etteilla; Lévi 1856; Papus 1889; Waite 1910; Crowley 1944",
    title: L("ტაროს ისტორია და სამი დიდი დასტა", "The history of Tarot and the three great decks", "История Таро и три великие колоды"),
    sections: [
      { h: L("თამაშიდან სიმბოლომდე", "From game to symbol", "От игры к символу"), p: [
        L("ტარო XV საუკუნის ჩრდილოეთ იტალიაში გაჩნდა, როგორც ბანქოს თამაში (tarocchi): ჩვეულებრივ ოთხ მასტს დაემატა ილუსტრირებული „ტრიუმფები“. სამასი წლის განმავლობაში ის, უპირველესად, თამაში იყო.", "Tarot appeared in fifteenth-century northern Italy as a card game (tarocchi): illustrated “triumphs” were added to the four ordinary suits. For three hundred years it was first of all a game.", "Таро появилось в Северной Италии XV века как карточная игра (tarocchi): к четырём обычным мастям добавили иллюстрированные «триумфы». Триста лет это была прежде всего игра."),
        L("1781 წელს ანტუან კურ დე ჟებელენმა („პირველყოფილი სამყარო“, ტ. VIII) გამოაცხადა, რომ ტარო ეგვიპტური სიბრძნის წიგნია. ეს ისტორიულად არ დასტურდება, მაგრამ სწორედ აქედან იწყება ტაროს ოკულტური კითხვა. მალე ეტეიამ პირველი სამკითხაო დასტა და სახელმძღვანელო შექმნა.", "In 1781 Antoine Court de Gébelin (Le Monde primitif, vol. VIII) declared Tarot an Egyptian book of wisdom. History does not support this, but the occult reading of Tarot begins here. Soon Etteilla created the first divination deck and manual.", "В 1781 году Антуан Кур де Жебелен («Первобытный мир», т. VIII) объявил Таро египетской книгой мудрости. История этого не подтверждает, но именно отсюда начинается оккультное чтение Таро. Вскоре Эттейла создал первую гадательную колоду и руководство."),
        L("1850-იან წლებში ელიფას ლევიმ 22 ტრიუმფი 22 ებრაულ ასოს დაუკავშირა. პაპიუსმა (1889) ეს სისტემად აქცია, ოქროს განთიადის ორდენმა (1888) კი ასტროლოგია და კაბალა ერთ სქემაში გააერთიანა. ყველა თანამედროვე სკოლა ამ ხაზიდან მოდის.", "In the 1850s Éliphas Lévi linked the 22 trumps to the 22 Hebrew letters. Papus (1889) turned this into a system, and the Order of the Golden Dawn (1888) joined astrology and Kabbalah into one scheme. Every modern school descends from this line.", "В 1850-х Элифас Леви связал 22 козыря с 22 еврейскими буквами. Папюс (1889) превратил это в систему, а орден Золотой Зари (1888) соединил астрологию и каббалу в одну схему. Все современные школы идут от этой линии."),
      ] },
      { h: L("სამი დასტა — სამი ენა", "Three decks — three languages", "Три колоды — три языка"), p: [
        L("მარსელის ტარო (XVII–XVIII სს. სტანდარტი): მცირე არკანას ნომრიან ბარათებზე სცენები არ არის, მხოლოდ ნიშნების რაოდენობა. 8 = სამართლიანობა, 11 = ძალა.", "Tarot de Marseille (the 17th–18th-century standard): the numbered minor cards have no scenes, only the count of pips. 8 = Justice, 11 = Strength.", "Марсельское Таро (стандарт XVII–XVIII вв.): на числовых картах младших арканов нет сцен, только число знаков. 8 = Справедливость, 11 = Сила."),
        L("რაიდერ-უეიტ-სმითი (1909, ა. ე. უეიტი და პამელა კოლმან სმითი): ყველა 78 ბარათზე სცენაა, ამიტომ მისი „კითხვა“ სურათიდან შეიძლება. უეიტმა 8 და 11 გაცვალა: 8 = ძალა, 11 = სამართლიანობა.", "Rider–Waite–Smith (1909, A. E. Waite and Pamela Colman Smith): all 78 cards carry a scene, so it can be read from the picture. Waite swapped 8 and 11: 8 = Strength, 11 = Justice.", "Райдер–Уэйт–Смит (1909, А. Э. Уэйт и Памела Колман Смит): на всех 78 картах сцены, поэтому её можно «читать» по картинке. Уэйт поменял 8 и 11: 8 = Сила, 11 = Справедливость."),
        L("თოთი (კროული და ფრიდა ჰარისი, დახატულია 1938–43, გამოიცა 1969): ასტროლოგიური და კაბალისტური, შებრუნებული ბარათების გარეშე; ბარათს მეზობლები აძლიერებს ან ასუსტებს. აქ 8 = Adjustment, 11 = Lust.", "Thoth (Crowley and Frieda Harris, painted 1938–43, published 1969): astrological and kabbalistic, read without reversals; a card is strengthened or weakened by its neighbours. Here 8 = Adjustment, 11 = Lust.", "Тот (Кроули и Фрида Харрис, написана в 1938–43, издана в 1969): астрологическая и каббалистическая, без перевёрнутых карт; карту усиливают или ослабляют соседи. Здесь 8 = Adjustment, 11 = Lust."),
        L("მთავარი წესი: დასტები ურთიერთშემცვლელი არ არის. ყოველთვის იმ დასტის სისტემით კითხულობ, რომელიც ხელში გიჭირავს.", "The main rule: the decks are not interchangeable. Always read by the system of the deck in your hands.", "Главное правило: колоды не взаимозаменяемы. Всегда читай по системе той колоды, что у тебя в руках."),
      ] },
    ],
    keys: [
      L("ტარო XV საუკუნის იტალიური თამაშია; ოკულტური კითხვა 1781 წლიდან იწყება.", "Tarot is a 15th-century Italian game; occult reading starts in 1781.", "Таро — итальянская игра XV века; оккультное чтение начинается с 1781 года."),
      L("„ეგვიპტური წარმოშობა“ ლეგენდაა, არა ისტორია.", "The “Egyptian origin” is legend, not history.", "«Египетское происхождение» — легенда, а не история."),
      L("მარსელი, რაიდერი და თოთი სამი სხვადასხვა ენაა: ნომრებიც კი განსხვავდება.", "Marseille, Rider and Thoth are three different languages: even the numbers differ.", "Марсель, Райдер и Тот — три разных языка: даже номера различаются."),
    ],
    exercise: L("აიღე შენი დასტა და განსაზღვრე: რომელ ტრადიციას ეკუთვნის? რა ნომერი აწერია ძალას და სამართლიანობას? მცირე ბარათებზე სცენებია თუ მხოლოდ ნიშნები?", "Take your deck and decide: which tradition does it belong to? What number do Strength and Justice carry? Are the minor cards scenes or only pips?", "Возьми свою колоду и определи: к какой традиции она относится? Какой номер у Силы и Справедливости? На младших картах сцены или только знаки?"),
    quiz: [
      { q: L("სად და როდის გაჩნდა ტარო?", "Where and when did Tarot appear?", "Где и когда появилось Таро?"),
        options: [L("ძველ ეგვიპტეში", "In ancient Egypt", "В Древнем Египте"), L("XV საუკუნის ჩრდილოეთ იტალიაში, როგორც თამაში", "In 15th-century northern Italy, as a game", "В Северной Италии XV века, как игра"), L("XIX საუკუნის ინგლისში", "In 19th-century England", "В Англии XIX века")],
        answer: 1, why: L("ეგვიპტური წარმოშობა კურ დე ჟებელენის 1781 წლის ჰიპოთეზაა; ისტორიული წყაროები XV საუკუნის იტალიურ თამაშზე მიუთითებს.", "The Egyptian origin is Court de Gébelin's 1781 hypothesis; historical sources point to a 15th-century Italian game.", "Египетское происхождение — гипотеза Кур де Жебелена 1781 года; исторические источники указывают на итальянскую игру XV века.") },
      { q: L("რაიდერ-უეიტის დასტაში რა ნომერი აქვს ძალას?", "What number does Strength have in the Rider–Waite deck?", "Какой номер у Силы в колоде Райдер–Уэйт?"),
        options: [L("8", "8", "8"), L("11", "11", "11"), L("21", "21", "21")],
        answer: 0, why: L("უეიტმა ოქროს განთიადის სისტემით 8 და 11 გაცვალა. მარსელში ძალა 11-ია.", "Waite swapped 8 and 11 following the Golden Dawn. In the Marseille deck Strength is 11.", "Уэйт поменял 8 и 11 по системе Золотой Зари. В Марселе Сила — 11.") },
      { q: L("რომელ დასტას არ აქვს შებრუნებული ბარათები, მათ ნაცვლად კი ელემენტურ ღირსებებს იყენებს?", "Which deck reads without reversals, using elemental dignities instead?", "Какая колода читается без перевёрнутых карт, используя вместо них элементальные достоинства?"),
        options: [L("მარსელი", "Marseille", "Марсель"), L("რაიდერ-უეიტი", "Rider–Waite", "Райдер–Уэйт"), L("თოთი", "Thoth", "Тот")],
        answer: 2, why: L("კროულის თოთში ბარათის სიძლიერეს მეზობლების ელემენტები განსაზღვრავს.", "In Crowley's Thoth a card's strength is set by the elements of its neighbours.", "В Тоте Кроули силу карты определяют элементы её соседей.") },
    ],
  },
  {
    id: "structure", level: 1, minutes: 6, sources: "Papus 1889; Waite 1910; Dean; Reed",
    title: L("78 ბარათის აგებულება", "The structure of the 78 cards", "Строение 78 карт"),
    sections: [
      { h: L("ორი ნაწილი", "Two parts", "Две части"), p: [
        L("დასტა ორი ნაწილისგან შედგება: 22 დიდი არკანა (ტრიუმფები, 0-დან 21-მდე) და 56 მცირე არკანა. დიდი არკანა ცხოვრების დიდ ძალებსა და ეტაპებს აჩვენებს, მცირე — ყოველდღიურ მოვლენებს, ადამიანებს და განწყობებს.", "The deck has two parts: 22 Major Arcana (the trumps, 0 to 21) and 56 Minor Arcana. The Majors show the great forces and stages of life; the Minors show everyday events, people and moods.", "Колода состоит из двух частей: 22 старших аркана (козыри, от 0 до 21) и 56 младших. Старшие показывают большие силы и этапы жизни, младшие — повседневные события, людей и настроения."),
        L("56 მცირე ბარათი ოთხ მასტად იყოფა: კვერთხები, თასები, მახვილები და პენტაკლები (თოთში — დისკები). ყოველ მასტში 10 ნომრიანი ბარათია (ტუზიდან ათამდე) და 4 კარის ბარათი.", "The 56 Minor cards are divided into four suits: Wands, Cups, Swords and Pentacles (Disks in Thoth). Each suit has 10 numbered cards (Ace to Ten) and 4 court cards.", "56 младших карт делятся на четыре масти: Жезлы, Кубки, Мечи и Пентакли (в Тоте — Диски). В каждой масти 10 числовых карт (от Туза до Десятки) и 4 придворные."),
      ] },
      { h: L("როგორ იკითხება ეს გაშლაში", "What this means in a spread", "Что это значит в раскладе"), p: [
        L("თუ გაშლის ნახევარზე მეტი დიდი არკანაა, მოქმედებენ ძლიერი ძალები, რომლებიც შენს კონტროლს ნაწილობრივ სცდება (ბაკლენდი, რიდი). თუ თითქმის მხოლოდ მცირე ბარათებია, საქმე შენს ყოველდღიურ ხელშია.", "If more than half of a spread is Major Arcana, strong forces partly beyond your control are at work (Buckland, Reed). If it is almost all Minor cards, the matter is in your everyday hands.", "Если больше половины расклада — старшие арканы, действуют сильные силы, отчасти вне твоего контроля (Бакленд, Рид). Если почти одни младшие, дело в твоих повседневных руках."),
      ] },
    ],
    keys: [
      L("22 დიდი + 56 მცირე = 78.", "22 Major + 56 Minor = 78.", "22 старших + 56 младших = 78."),
      L("მასტი = 10 ნომრიანი + 4 კარის ბარათი.", "A suit = 10 numbered + 4 court cards.", "Масть = 10 числовых + 4 придворные."),
      L("დიდი არკანის წილი გაშლაში გეუბნება, რამდენად „ბედისწერულია“ სიტუაცია.", "The share of Majors in a spread tells you how “fated” a situation is.", "Доля старших арканов в раскладе говорит, насколько ситуация «судьбоносна»."),
    ],
    exercise: L("დაალაგე დასტა ხუთ წყობად: დიდი არკანა და ოთხი მასტი. დათვალე თითოეული — 22, 14, 14, 14, 14 უნდა გამოვიდეს.", "Sort your deck into five piles: the Majors and the four suits. Count each — you should get 22, 14, 14, 14, 14.", "Разложи колоду на пять стопок: старшие арканы и четыре масти. Пересчитай — должно получиться 22, 14, 14, 14, 14."),
    quiz: [
      { q: L("რამდენი ბარათია ერთ მასტში?", "How many cards are in one suit?", "Сколько карт в одной масти?"),
        options: [L("10", "10", "10"), L("14", "14", "14"), L("22", "22", "22")], answer: 1,
        why: L("10 ნომრიანი (ტუზი–10) და 4 კარის ბარათი.", "10 numbered (Ace–10) and 4 court cards.", "10 числовых (Туз–10) и 4 придворные.") },
      { q: L("ხუთბარათიან გაშლაში ოთხი დიდი არკანაა. რას ნიშნავს ეს?", "A five-card spread has four Majors. What does it suggest?", "В раскладе из пяти карт четыре старших аркана. Что это значит?"),
        options: [L("სიტუაცია წვრილმანია", "The situation is trivial", "Ситуация мелкая"), L("მოქმედებენ ძლიერი ძალები, ცვლილება მნიშვნელოვანია", "Strong forces are at work; the change is significant", "Действуют сильные силы, перемена значительна"), L("გაშლა არასწორადაა გაკეთებული", "The spread was done wrong", "Расклад сделан неправильно")], answer: 1,
        why: L("დიდი არკანის სიჭარბე მნიშვნელოვან ცხოვრებისეულ ძალებზე მიუთითებს.", "A majority of Majors points to significant life forces.", "Преобладание старших арканов указывает на значимые жизненные силы.") },
    ],
    links: [{ href: "/tarot/dictionary", label: L("78 ბარათის ლექსიკონი", "Dictionary of the 78 cards", "Словарь 78 карт") }],
  },
  {
    id: "suits", level: 1, minutes: 8, sources: "Lévi; Papus; Golden Dawn; Crowley; Reed; Etteilla",
    title: L("ოთხი მასტი და ოთხი ელემენტი", "The four suits and the four elements", "Четыре масти и четыре стихии"),
    sections: [
      { h: L("ერთი ჩონჩხი", "One skeleton", "Один скелет"), p: [
        L("ლევიდან მოყოლებული ყველა სკოლა მასტებს ღვთის ოთხასოიან სახელს (იოდ-ჰე-ვაუ-ჰე) და ოთხ ელემენტს უკავშირებს. ეს არის ტაროს „ჩონჩხი“: თუ მასტის ელემენტი იცი, მისი თემაც იცი.", "From Lévi on, every school links the suits to the four-letter Name (Yod-He-Vau-He) and to the four elements. This is the “skeleton” of Tarot: know a suit's element and you know its theme.", "Начиная с Леви, все школы связывают масти с четырёхбуквенным Именем (Йод-Хе-Вав-Хе) и четырьмя стихиями. Это «скелет» Таро: знаешь стихию масти — знаешь её тему."),
        L("კვერთხები = ცეცხლი: საქმე, ინიციატივა, ნება, ენერგია. თასები = წყალი: სიყვარული, გრძნობა, ოჯახი. მახვილები = ჰაერი: აზრი, სიტყვა, კონფლიქტი, სამართალი. პენტაკლები = მიწა: ფული, სხეული, მატერია, შრომა.", "Wands = Fire: work, initiative, will, energy. Cups = Water: love, feeling, family. Swords = Air: thought, word, conflict, justice. Pentacles = Earth: money, body, matter, labour.", "Жезлы = Огонь: дело, инициатива, воля, энергия. Кубки = Вода: любовь, чувство, семья. Мечи = Воздух: мысль, слово, конфликт, правосудие. Пентакли = Земля: деньги, тело, материя, труд."),
      ] },
      { h: L("„შინ“ და „გარეთ“", "“At home” and “outside”", "«Дома» и «снаружи»"), p: [
        L("პაპიუსი ამატებს: კვერთხები და თასები შინაურ წრეს ეხება, მახვილები და პენტაკლები — გარე სამყაროს. ეტეია და პაპიუსი მასტებს ტემპერამენტსაც აკავშირებენ: კვერთხები და მახვილები მკვეთრი ტიპია, თასები და პენტაკლები — რბილი. ამას ხასიათად კითხულობ, არა გარეგნობად.", "Papus adds: Wands and Cups concern the home circle, Swords and Pentacles the outer world. Etteilla and Papus also tie the suits to temperament: Wands and Swords are the sharp type, Cups and Pentacles the soft one. Read this as character, not appearance.", "Папюс добавляет: Жезлы и Кубки касаются домашнего круга, Мечи и Пентакли — внешнего мира. Эттейла и Папюс связывают масти и с темпераментом: Жезлы и Мечи — резкий тип, Кубки и Пентакли — мягкий. Читай это как характер, а не внешность."),
        L("ერთი გამონაკლისი: ელენ რიდის დასტაში კვერთხები ჰაერია, მახვილები — ცეცხლი. ეს მხოლოდ რიდის დასტით გამოიყენება.", "One exception: in Ellen Reed's deck Wands are Air and Swords are Fire. Use this only with Reed's deck.", "Одно исключение: в колоде Эллен Рид Жезлы — Воздух, Мечи — Огонь. Применяй это только с колодой Рид."),
      ] },
    ],
    keys: [
      L("კვერთხები-ცეცხლი, თასები-წყალი, მახვილები-ჰაერი, პენტაკლები-მიწა.", "Wands-Fire, Cups-Water, Swords-Air, Pentacles-Earth.", "Жезлы-Огонь, Кубки-Вода, Мечи-Воздух, Пентакли-Земля."),
      L("მასტების სიჭარბე გაშლაში აჩვენებს, ცხოვრების რომელი სფერო დომინირებს.", "The dominant suit in a spread shows which area of life leads.", "Преобладающая масть в раскладе показывает, какая сфера жизни ведущая."),
      L("ის მასტი, რომელიც გაშლაში არ არის, ხშირად ისაა, რაც გაკლია.", "The suit missing from a spread is often what you lack.", "Масть, отсутствующая в раскладе, часто — то, чего тебе не хватает."),
    ],
    exercise: L("გაშალე შენი ბოლო გაშლა (ან ნებისმიერი 5 ბარათი) და დათვალე მასტები. რომელი სფეროა წამყვანი და რომელი — აკლია?", "Lay out your last spread (or any 5 cards) and count the suits. Which area leads, and which is missing?", "Разложи свой последний расклад (или любые 5 карт) и посчитай масти. Какая сфера ведущая, а какой не хватает?"),
    quiz: [
      { q: L("კითხვა ფულსა და სამსახურის ხელფასზეა. რომელი მასტია ყველაზე „თემატური“?", "The question is about money and salary. Which suit is most on-theme?", "Вопрос о деньгах и зарплате. Какая масть больше всего по теме?"),
        options: [L("თასები", "Cups", "Кубки"), L("პენტაკლები", "Pentacles", "Пентакли"), L("მახვილები", "Swords", "Мечи")], answer: 1,
        why: L("პენტაკლები მიწის ელემენტია: ფული, მატერია, შრომის შედეგი.", "Pentacles are Earth: money, matter, the fruit of labour.", "Пентакли — Земля: деньги, материя, плоды труда.") },
      { q: L("რომელი მასტია ჰაერის ელემენტი (რაიდერი, თოთი)?", "Which suit is Air (Rider, Thoth)?", "Какая масть — Воздух (Райдер, Тот)?"),
        options: [L("კვერთხები", "Wands", "Жезлы"), L("მახვილები", "Swords", "Мечи"), L("პენტაკლები", "Pentacles", "Пентакли")], answer: 1,
        why: L("მახვილები აზრი და სიტყვაა — ჰაერი. მხოლოდ რიდის დასტაშია პირიქით.", "Swords are thought and word — Air. Only Reed's deck reverses this.", "Мечи — мысль и слово, Воздух. Только в колоде Рид наоборот.") },
      { q: L("პაპიუსის მიხედვით, რომელი მასტები ეხება „შინაურ წრეს“?", "According to Papus, which suits concern the home circle?", "По Папюсу, какие масти касаются домашнего круга?"),
        options: [L("კვერთხები და თასები", "Wands and Cups", "Жезлы и Кубки"), L("მახვილები და პენტაკლები", "Swords and Pentacles", "Мечи и Пентакли"), L("მხოლოდ თასები", "Cups only", "Только Кубки")], answer: 0,
        why: L("კვერთხები და თასები შინაგანი წრეა, მახვილები და პენტაკლები — გარე სამყარო.", "Wands and Cups are the inner circle; Swords and Pentacles the outer world.", "Жезлы и Кубки — внутренний круг, Мечи и Пентакли — внешний мир.") },
    ],
  },
  {
    id: "image", level: 1, minutes: 7, sources: "Buckland; Lévi",
    title: L("სურათის კითხვა: ჯერ დანახვა, მერე ცოდნა", "Reading the picture: see first, know second", "Чтение образа: сначала увидеть, потом знать"),
    sections: [
      { h: L("ბაკლენდის პრინციპი", "Buckland's principle", "Принцип Бакленда"), p: [
        L("რეიმონდ ბაკლენდის მთავარი წესი: სურათი უპირველესია. ბარათს რომ ამოაბრუნებ, ჯერ ის დაინახე, რაც თვალში გეცემა — ფიგურა, ფერი, ცხოველი, მიმართულება, ამინდი — და მხოლოდ შემდეგ გაიხსენე წიგნის მნიშვნელობა.", "Raymond Buckland's main rule: the picture comes first. When you turn a card, first notice what strikes you — a figure, a colour, an animal, a direction, the weather — and only then recall the book meaning.", "Главное правило Рэймонда Бакленда: образ первичен. Открыв карту, сначала заметь, что бросается в глаза — фигуру, цвет, животное, направление, погоду, — и только потом вспомни книжное значение."),
        L("ლევი ამას ანალოგიას უწოდებს: სიმბოლო ცოცხალ სიტუაციას უნდა „მოერგოს“. ერთი და იგივე ბარათი სხვადასხვა კითხვაში სხვადასხვა დეტალით „ლაპარაკობს“.", "Lévi calls this analogy: the symbol must “fit” the living situation. The same card “speaks” through different details in different questions.", "Леви называет это аналогией: символ должен «подойти» к живой ситуации. Одна и та же карта «говорит» разными деталями в разных вопросах."),
      ] },
      { h: L("ოთხი კითხვა სურათს", "Four questions to the picture", "Четыре вопроса к образу"), p: [
        L("1) ვინ ან რა არის ცენტრში? 2) საით იყურება ან მოძრაობს ფიგურა — შენკენ, შენგან, წინ, უკან? 3) რა ფერი და განწყობა ჭარბობს? 4) რომელი დეტალი ეხმიანება შენს კითხვას? ეს უკანასკნელი ყველაზე მნიშვნელოვანია.", "1) Who or what is at the centre? 2) Where does the figure look or move — toward you, away, forward, back? 3) Which colour and mood prevail? 4) Which detail echoes your question? The last matters most.", "1) Кто или что в центре? 2) Куда смотрит или движется фигура — к тебе, от тебя, вперёд, назад? 3) Какой цвет и настроение преобладают? 4) Какая деталь откликается на твой вопрос? Последнее важнее всего."),
      ] },
    ],
    keys: [
      L("დაკვირვება ინტერპრეტაციას წინ უსწრებს.", "Observation comes before interpretation.", "Наблюдение предшествует толкованию."),
      L("ერთი დეტალი, რომელიც კითხვას ეხმიანება, ხშირად მთელ ბარათს ხსნის.", "One detail that echoes the question often unlocks the whole card.", "Одна деталь, откликающаяся на вопрос, часто открывает всю карту."),
    ],
    exercise: L("ამოიღე ერთი ბარათი, წიგნში ნუ ჩაიხედავ. ხუთი წუთი დაწერე მხოლოდ ის, რასაც ხედავ (არა მნიშვნელობას). შემდეგ შეადარე ლექსიკონს: რა დაემთხვა?", "Pull one card without opening a book. For five minutes write only what you see (not meanings). Then compare with the dictionary: what matched?", "Вытяни одну карту, не открывая книгу. Пять минут пиши только то, что видишь (не значения). Потом сравни со словарём: что совпало?"),
    quiz: [
      { q: L("ბაკლენდის მიხედვით, რით იწყება ბარათის კითხვა?", "According to Buckland, where does reading a card begin?", "По Бакленду, с чего начинается чтение карты?"),
        options: [L("წიგნის მნიშვნელობით", "With the book meaning", "С книжного значения"), L("იმით, რაც სურათზე თვალში გეცემა", "With what strikes you in the picture", "С того, что бросается в глаза на картинке"), L("ნომრით", "With the number", "С номера")], answer: 1,
        why: L("„სურათი უპირველესია“ — ცოდნა ფონად დგას.", "“The picture comes first” — knowledge stays in the background.", "«Образ первичен» — знание остаётся фоном.") },
    ],
  },
  // ---------------------------------------------------------------- Level II
  {
    id: "numbers", level: 2, minutes: 9, sources: "Papus; Reed (Qabalah); Crowley",
    title: L("რიცხვები 1–10: ციკლის ფაზა", "Numbers 1–10: the phase of a cycle", "Числа 1–10: фаза цикла"),
    sections: [
      { h: L("სამი ფაზა", "Three phases", "Три фазы"), p: [
        L("პაპიუსი ნომრიან ბარათებს ციკლად კითხულობს: 1–3 დასაწყისია, 4–6 წინააღმდეგობა და ბრძოლა, 7–9 წონასწორობა და შედეგი, 10 კი გარდამავალი — მას შემდეგი ბარათი განმარტავს.", "Papus reads the numbered cards as a cycle: 1–3 is the beginning, 4–6 resistance and struggle, 7–9 balance and result, and 10 is transitional — the next card explains it.", "Папюс читает числовые карты как цикл: 1–3 — начало, 4–6 — сопротивление и борьба, 7–9 — равновесие и результат, а 10 — переходная, её объясняет следующая карта."),
        L("რიდი და კროული იმავე რიცხვებს სიცოცხლის ხის სფეროებს უკავშირებენ: 1 კეთერი (თესლი), 2 ხოხმა, 3 ბინა, 4 ხესედი, 5 გებურა, 6 თიფერეთი, 7 ნეცახი, 8 ჰოდი, 9 იესოდი, 10 მალხუთი.", "Reed and Crowley tie the same numbers to the spheres of the Tree of Life: 1 Kether (seed), 2 Chokmah, 3 Binah, 4 Chesed, 5 Geburah, 6 Tiphareth, 7 Netzach, 8 Hod, 9 Yesod, 10 Malkuth.", "Рид и Кроули связывают те же числа со сферами Древа жизни: 1 Кетер (семя), 2 Хокма, 3 Бина, 4 Хесед, 5 Гебура, 6 Тиферет, 7 Нецах, 8 Ход, 9 Йесод, 10 Малкут."),
      ] },
      { h: L("რიცხვი × მასტი", "Number × suit", "Число × масть"), p: [
        L("ნომრიანი ბარათის არსი = რიცხვის ფაზა × მასტის ელემენტი. მაგალითად, ხუთიანი ყოველთვის ბრძოლაა: კვერთხებში — კონკურენცია, თასებში — იმედგაცრუება, მახვილებში — დამარცხება, პენტაკლებში — მატერიალური შფოთვა. ეს კროულის სათაურებს ზუსტად ემთხვევა.", "The core of a numbered card = the number's phase × the suit's element. Fives, for example, are always struggle: in Wands competition, in Cups disappointment, in Swords defeat, in Pentacles material worry. This matches Crowley's titles exactly.", "Суть числовой карты = фаза числа × стихия масти. Например, пятёрки — всегда борьба: в Жезлах — соперничество, в Кубках — разочарование, в Мечах — поражение, в Пентаклях — материальная тревога. Это точно совпадает с названиями Кроули."),
        L("ფრთხილად შვიდიანებთან: პაპიუსთან ისინი წარმატებაა, კროულთან ხშირად ილუზია. ჩვენი წესი: 7 შედეგამდე მიიყვანს, ოღონდ გამოცდის გავლით. კარგი მეზობლებით — წარმატება, ცუდით — ილუზია.", "Careful with Sevens: for Papus they are success, for Crowley often illusion. Our rule: 7 leads to the result, but through a test. With good neighbours — success; with bad ones — illusion.", "Осторожно с семёрками: у Папюса это успех, у Кроули часто иллюзия. Наше правило: 7 ведёт к результату, но через испытание. С хорошими соседями — успех, с плохими — иллюзия."),
      ] },
    ],
    keys: [
      L("1–3 დასაწყისი · 4–6 ბრძოლა · 7–9 შედეგი · 10 გარდამავალი.", "1–3 beginning · 4–6 struggle · 7–9 result · 10 transition.", "1–3 начало · 4–6 борьба · 7–9 результат · 10 переход."),
      L("რიცხვი × ელემენტი = ბარათის ბირთვი, დაზეპირების გარეშე.", "Number × element = the card's core, without memorising.", "Число × стихия = суть карты, без зубрёжки."),
      L("ბევრი ერთნაირი ფაზა გაშლაში გიჩვენებს, სად დგას საქმე.", "Many cards of one phase in a spread show where the matter stands.", "Много карт одной фазы в раскладе показывают, где стоит дело."),
    ],
    exercise: L("ლექსიკონში ჩაუხედავად გამოიყვანე: რა უნდა ნიშნავდეს თასების სამიანი (3 = დასაწყისის რეალიზაცია, წყალი = გრძნობა)? შემდეგ შეამოწმე.", "Without the dictionary, derive what the Three of Cups should mean (3 = the beginning realised, Water = feeling). Then check.", "Не заглядывая в словарь, выведи, что должна значить Тройка Кубков (3 = реализация начала, Вода = чувство). Потом проверь."),
    quiz: [
      { q: L("გაშლაში ბევრი ოთხიანი, ხუთიანი და ექვსიანია. სად დგას საქმე?", "A spread has many Fours, Fives and Sixes. Where does the matter stand?", "В раскладе много четвёрок, пятёрок и шестёрок. Где стоит дело?"),
        options: [L("ახლა იწყება", "It is just beginning", "Только начинается"), L("ბრძოლისა და დაბრკოლების ფაზაშია", "In the phase of struggle and obstacles", "В фазе борьбы и препятствий"), L("უკვე დასრულდა", "It is already finished", "Уже завершилось")], answer: 1,
        why: L("4–6 პაპიუსის „წინააღმდეგობის“ ფაზაა.", "4–6 is Papus's phase of resistance.", "4–6 — фаза «сопротивления» у Папюса.") },
      { q: L("რას ნიშნავს ათიანი პაპიუსთან?", "What does a Ten mean for Papus?", "Что значит Десятка у Папюса?"),
        options: [L("საბოლოო წარმატებას", "Final success", "Окончательный успех"), L("გაურკვეველს — შემდეგი ბარათი განმარტავს", "Undetermined — the next card explains it", "Неопределённое — объясняет следующая карта"), L("დასაწყისს", "A beginning", "Начало")], answer: 1,
        why: L("10 ციკლის ბოლოა და ახლის კარი; მის მიმართულებას მეზობელი აჩვენებს.", "10 ends a cycle and opens the next; its direction comes from the neighbour.", "10 завершает цикл и открывает новый; направление показывает сосед.") },
      { q: L("რომელ სფეროს უკავშირდება ექვსიანები?", "Which sphere do the Sixes belong to?", "С какой сферой связаны шестёрки?"),
        options: [L("თიფერეთი", "Tiphareth", "Тиферет"), L("მალხუთი", "Malkuth", "Малкут"), L("ბინა", "Binah", "Бина")], answer: 0,
        why: L("6 = თიფერეთი, ხის ცენტრი: ბრძოლის შედეგი, ჰარმონია.", "6 = Tiphareth, the centre of the Tree: the result of struggle, harmony.", "6 = Тиферет, центр Древа: итог борьбы, гармония.") },
    ],
  },
  {
    id: "court", level: 2, minutes: 8, sources: "Golden Dawn; Crowley; Reed; Etteilla; Papus",
    title: L("კარის ბარათები: ადამიანი, სიტუაცია, სტადია", "Court cards: person, situation, stage", "Придворные карты: человек, ситуация, стадия"),
    sections: [
      { h: L("ოთხი ფიგურა", "Four figures", "Четыре фигуры"), p: [
        L("ყოველ მასტში ოთხი კარის ბარათია. რაიდერში: მეფე, დედოფალი, მხედარი, ვალეტი (მსახური). თოთში: რაინდი, დედოფალი, პრინცი, პრინცესა. ისინი ელემენტის „ქვე-ელემენტებია“: მეფე/რაინდი — ცეცხლი, დედოფალი — წყალი, მხედარი/პრინცი — ჰაერი, ვალეტი/პრინცესა — მიწა.", "Each suit has four court cards. Rider: King, Queen, Knight, Page. Thoth: Knight, Queen, Prince, Princess. They are “sub-elements”: King/Knight — Fire, Queen — Water, Knight/Prince — Air, Page/Princess — Earth.", "В каждой масти четыре придворные карты. Райдер: Король, Королева, Рыцарь, Паж. Тот: Рыцарь, Королева, Принц, Принцесса. Это «подстихии»: Король/Рыцарь Тота — Огонь, Королева — Вода, Рыцарь/Принц — Воздух, Паж/Принцесса — Земля."),
        L("ამიტომ თასების მეფე = „წყლის ცეცხლი“: გრძნობის ძლიერი, მმართველი მხარე. მახვილების დედოფალი = „ჰაერის წყალი“: გონებით გაფილტრული გრძნობა.", "So the King of Cups = “Fire of Water”: the strong, ruling side of feeling. The Queen of Swords = “Water of Air”: feeling filtered through the mind.", "Поэтому Король Кубков = «Огонь Воды»: сильная, правящая сторона чувства. Королева Мечей = «Вода Воздуха»: чувство, пропущенное через ум."),
      ] },
      { h: L("სამი წაკითხვა ერთდროულად", "Three readings at once", "Три прочтения сразу"), p: [
        L("1) ადამიანი: მეფე — ზრდასრული კაცი ან ავტორიტეტი, დედოფალი — ზრდასრული ქალი, მხედარი — ახალგაზრდა, მოძრაობა, მოსვლა-წასვლა, ვალეტი — ბავშვი, ახალგაზრდა, ცნობა ან წერილი. ადამიანს ხასიათით ირჩევ, არა თმის ფერით (კროული).", "1) A person: King — a mature man or authority, Queen — a mature woman, Knight — a young person, movement, comings and goings, Page — a child, a youth, news or a letter. Choose the person by character, not hair colour (Crowley).", "1) Человек: Король — зрелый мужчина или авторитет, Королева — зрелая женщина, Рыцарь — молодой человек, движение, приезды-отъезды, Паж — ребёнок, юноша, весть или письмо. Человека выбирай по характеру, а не по цвету волос (Кроули)."),
        L("2) სიტუაცია: ბარათის ელემენტის ხარისხი საქმეში. 3) სტადია (რიდი): მეფე — ზამთარი, არჩევანი; დედოფალი — გაზაფხული, თესვა; მხედარი/პრინცი — ზაფხული, ფორმა; ვალეტი/პრინცესა — შემოდგომა, მოსავალი. სტადია გეუბნება, სად დგას შემდეგი ბარათის საქმე.", "2) A situation: the quality of the card's element in the matter. 3) A stage (Reed): King — winter, choice; Queen — spring, sowing; Knight/Prince — summer, form; Page/Princess — autumn, harvest. The stage tells you where the next card's matter stands.", "2) Ситуация: качество стихии карты в деле. 3) Стадия (Рид): Король — зима, выбор; Королева — весна, посев; Рыцарь/Принц — лето, форма; Паж/Принцесса — осень, урожай. Стадия говорит, где стоит дело следующей карты."),
      ] },
    ],
    keys: [
      L("კარის ბარათი = ელემენტის ელემენტი.", "A court card = an element of an element.", "Придворная карта = стихия стихии."),
      L("ჯერ იკითხე: ადამიანია, სიტუაცია თუ სტადია? კონტექსტი გადაწყვეტს.", "First ask: a person, a situation or a stage? Context decides.", "Сначала спроси: человек, ситуация или стадия? Решает контекст."),
      L("რამდენიმე ერთნაირი ფიგურა (მაგ. 3 მხედარი) თავისთავად ნიშანია.", "Several of one rank (e.g. 3 Knights) is a sign in itself.", "Несколько одинаковых фигур (например, 3 Рыцаря) — уже знак."),
    ],
    exercise: L("აირჩიე კარის ბარათი, რომელიც შენ საუკეთესოდ გამოგხატავს, ხასიათით. დაასაბუთე ორი სიტყვით: რომელი ელემენტის რომელი ელემენტი ხარ?", "Choose the court card that best describes you by character. Justify it in two words: which element of which element are you?", "Выбери придворную карту, которая лучше всего описывает тебя по характеру. Обоснуй двумя словами: какая ты стихия какой стихии?"),
    quiz: [
      { q: L("რა არის კვერთხების დედოფალი ელემენტებით?", "What is the Queen of Wands in elements?", "Что такое Королева Жезлов в стихиях?"),
        options: [L("ცეცხლის წყალი", "Water of Fire", "Вода Огня"), L("წყლის ცეცხლი", "Fire of Water", "Огонь Воды"), L("ჰაერის მიწა", "Earth of Air", "Земля Воздуха")], answer: 0,
        why: L("დედოფალი = წყალი, კვერთხები = ცეცხლი: გრძნობიერი, მზრუნველი ცეცხლი.", "Queen = Water, Wands = Fire: a feeling, nurturing fire.", "Королева = Вода, Жезлы = Огонь: чувственный, заботливый огонь.") },
      { q: L("რიდის მიხედვით, მეფე რომელ სტადიას აჩვენებს?", "In Reed's scheme, which stage does a King show?", "По Рид, какую стадию показывает Король?"),
        options: [L("თესვა", "Sowing", "Посев"), L("არჩევანი (ზამთარი)", "Choice (winter)", "Выбор (зима)"), L("მოსავალი", "Harvest", "Урожай")], answer: 1,
        why: L("მეფე = ზამთარი: ჯერ უნდა აირჩიო, რას დათესავ.", "King = winter: you must first choose what to sow.", "Король = зима: сначала нужно выбрать, что сеять.") },
    ],
  },
  {
    id: "majors", level: 2, minutes: 10, sources: "Lévi; Papus; Golden Dawn; Sefer Yetzirah (Kaplan); Reed",
    title: L("დიდი არკანა: სამი შვიდეული, ასოები, ასტროლოგია", "The Major Arcana: three sevens, letters, astrology", "Старшие арканы: три семёрки, буквы, астрология"),
    sections: [
      { h: L("სამი შვიდეული", "Three sevens", "Три семёрки"), p: [
        L("პაპიუსი და ლევი 21 ნომრიან ტრიუმფს სამ შვიდეულად ყოფენ: 1–7 გონება და სულიერი ძალები, 8–14 ზნეობა და არჩევანი, 15–21 მატერიალური მოვლენები. შეშლილი (0) მთელი გზის გარეთ ან ბოლოს დგას.", "Papus and Lévi divide the 21 numbered trumps into three sevens: 1–7 mind and spiritual forces, 8–14 morality and choice, 15–21 material events. The Fool (0) stands outside the road or at its end.", "Папюс и Леви делят 21 нумерованный козырь на три семёрки: 1–7 — ум и духовные силы, 8–14 — нравственность и выбор, 15–21 — материальные события. Шут (0) стоит вне пути или в его конце."),
      ] },
      { h: L("22 ასო", "22 letters", "22 буквы"), p: [
        L("ლევიდან მოყოლებული 22 ტრიუმფი 22 ებრაულ ასოს შეესაბამება. „სეფერ იეცირა“ ასოებს სამ ჯგუფად ყოფს: 3 დედა ასო (ელემენტები: შეშლილი, ჩამოკიდებული, განკითხვა), 7 ორმაგი ასო (პლანეტები: მაგი, ქურუმი ქალი, იმპერატრიცა, ბორბალი, კოშკი, მზე, სამყარო) და 12 მარტივი (ზოდიაქოს ნიშნები).", "From Lévi on, the 22 trumps correspond to the 22 Hebrew letters. The Sefer Yetzirah divides the letters into three groups: 3 mothers (elements: Fool, Hanged Man, Judgement), 7 doubles (planets: Magician, High Priestess, Empress, Wheel, Tower, Sun, World) and 12 simples (zodiac signs).", "Начиная с Леви, 22 козыря соответствуют 22 еврейским буквам. «Сефер Йецира» делит буквы на три группы: 3 матери (стихии: Шут, Повешенный, Суд), 7 двойных (планеты: Маг, Жрица, Императрица, Колесо, Башня, Солнце, Мир) и 12 простых (знаки зодиака)."),
        L("ორმაგი ასოს ბარათი ორ პოლუსს შორის დგას: მაგი — სიცოცხლე/სიკვდილი, ბორბალი — სიმდიდრე/სიღარიბე, სამყარო — ბატონობა/მონობა. კარგ მდგომარეობაში რბილი პოლუსი ჟღერს, ცუდში — მყარი.", "A double-letter card stands between two poles: Magician — life/death, Wheel — wealth/poverty, World — dominion/servitude. In a good position the soft pole sounds; in a bad one, the hard pole.", "Карта двойной буквы стоит между двумя полюсами: Маг — жизнь/смерть, Колесо — богатство/бедность, Мир — господство/рабство. В хорошем положении звучит мягкий полюс, в плохом — жёсткий."),
        L("ყურადღება: ფრანგულ სკოლაში (პაპიუსი) შეშლილი 21-ე ადგილზეა და ასოები სხვაგვარადაა განაწილებული. ეს ალტერნატიული ხედვაა — რაიდერსა და თოთში ოქროს განთიადის განაწილებას იყენებ.", "Note: in the French school (Papus) the Fool is in 21st place and the letters fall differently. That is an alternative view; with Rider and Thoth use the Golden Dawn attribution.", "Внимание: во французской школе (Папюс) Шут стоит на 21-м месте и буквы распределены иначе. Это альтернативный взгляд; с Райдером и Тотом используй распределение Золотой Зари."),
      ] },
      { h: L("ვირტის თერთმეტი წყვილი", "Wirth's eleven pairs", "Одиннадцать пар Вирта"), p: [
        L("ოსვალდ ვირტი (1927) 22 არკანას ორ რიგად ალაგებს და აწყვილებს ბარათებს, რომელთა ნომრების ჯამი 23-ია (შეშლილი = 22). წყვილი ერთი თემის ორი პოლუსია: იმპერატორი (4) — შინაგანი ნათელი და ნება, მზე (19) — უნივერსალური ნათელი; ეტლი (7) — ტრიუმფი, კოშკი (16) — თავდაჯერებულობის დაცემა; ძალა (11) — რეალიზებადი იდეა, ჩამოკიდებული (12) — უტოპია.", "Oswald Wirth (1927) lays the 22 arcana in two rows and pairs the cards whose numbers add to 23 (Fool = 22). A pair is two poles of one theme: the Emperor (4) — inner light and will, the Sun (19) — universal light; the Chariot (7) — triumph, the Tower (16) — the fall of presumption; Strength (11) — the achievable idea, the Hanged Man (12) — utopia.", "Освальд Вирт (1927) раскладывает 22 аркана в два ряда и объединяет в пары карты с суммой номеров 23 (Шут = 22). Пара — два полюса одной темы: Император (4) — внутренний свет и воля, Солнце (19) — вселенский свет; Колесница (7) — триумф, Башня (16) — падение самонадеянности; Сила (11) — осуществимая идея, Повешенный (12) — утопия."),
        L("წაკითხვაში წყვილი ბარათის „ჩრდილს“ აჩვენებს: ეტლის წარმატება კოშკის რისკს ატარებს, თუ თავდაჯერებულობად იქცევა. ვირტი მარსელის ნომრებს იყენებს: 8 = სამართლიანობა (წყვილი — ეშმაკი), 11 = ძალა.", "In a reading the pair shows the card's “shadow”: the Chariot's success carries the Tower's risk if it turns into presumption. Wirth uses Marseille numbers: 8 = Justice (paired with the Devil), 11 = Strength.", "В чтении пара показывает «тень» карты: успех Колесницы несёт риск Башни, если превращается в самонадеянность. Вирт использует марсельские номера: 8 = Справедливость (пара — Дьявол), 11 = Сила."),
      ] },
    ],
    keys: [
      L("ვირტის წყვილი: ნომრების ჯამი 23 (შეშლილი = 22) — ბარათი და მისი ჩრდილი.", "Wirth's pair: numbers adding to 23 (Fool = 22) — a card and its shadow.", "Пара Вирта: сумма номеров 23 (Шут = 22) — карта и её тень."),
      L("1–7 გონება · 8–14 არჩევანი · 15–21 მატერია.", "1–7 mind · 8–14 choice · 15–21 matter.", "1–7 ум · 8–14 выбор · 15–21 материя."),
      L("3 დედა, 7 ორმაგი, 12 მარტივი ასო = ელემენტი, პლანეტა, ნიშანი.", "3 mothers, 7 doubles, 12 simples = element, planet, sign.", "3 матери, 7 двойных, 12 простых = стихия, планета, знак."),
      L("ორმაგი ასოს ბარათი ორ პოლუსს შორის ირხევა — კონტექსტი ირჩევს.", "A double-letter card swings between two poles — context chooses.", "Карта двойной буквы колеблется между полюсами — выбирает контекст."),
    ],
    exercise: L("დაალაგე 22 დიდი არკანა სამ რიგად (1–7, 8–14, 15–21) და შეშლილი ცალკე. ყოველ რიგს ერთი სიტყვით დაარქვი სათაური. შენი სიტყვები ემთხვევა „გონებას, არჩევანს, მატერიას“?", "Lay the 22 Majors in three rows (1–7, 8–14, 15–21) with the Fool apart. Title each row in one word. Do your words match “mind, choice, matter”?", "Разложи 22 старших аркана в три ряда (1–7, 8–14, 15–21), Шута отдельно. Назови каждый ряд одним словом. Совпадают ли твои слова с «умом, выбором, материей»?"),
    quiz: [
      { q: L("რომელ შვიდეულს ეკუთვნის კოშკი (16)?", "Which seven does the Tower (16) belong to?", "К какой семёрке относится Башня (16)?"),
        options: [L("გონება (1–7)", "Mind (1–7)", "Ум (1–7)"), L("არჩევანი (8–14)", "Choice (8–14)", "Выбор (8–14)"), L("მატერიალური მოვლენები (15–21)", "Material events (15–21)", "Материальные события (15–21)")], answer: 2,
        why: L("15–21 გარე, ხელშესახები მოვლენებია.", "15–21 are outer, tangible events.", "15–21 — внешние, ощутимые события.") },
      { q: L("რომელი ბარათია „დედა ასოს“ ბარათი?", "Which card is a “mother letter” card?", "Какая карта — карта «буквы-матери»?"),
        options: [L("ჩამოკიდებული", "The Hanged Man", "Повешенный"), L("იმპერატორი", "The Emperor", "Император"), L("მზე", "The Sun", "Солнце")], answer: 0,
        why: L("დედა ასოები: შეშლილი (ალეფი), ჩამოკიდებული (მემი), განკითხვა (შინი).", "The mothers: Fool (Aleph), Hanged Man (Mem), Judgement (Shin).", "Матери: Шут (Алеф), Повешенный (Мем), Суд (Шин).") },
      { q: L("ვირტის მიხედვით, რომელია იმპერატრიცას (3) წყვილი?", "According to Wirth, which card pairs with the Empress (3)?", "По Вирту, какая карта в паре с Императрицей (3)?"),
        options: [L("განკითხვა (20)", "Judgement (20)", "Суд (20)"), L("იმპერატორი (4)", "The Emperor (4)", "Император (4)"), L("სამყარო (21)", "The World (21)", "Мир (21)")], answer: 0,
        why: L("3 + 20 = 23: დაკვირვება და სწავლა ↔ შთაგონება და ენთუზიაზმი.", "3 + 20 = 23: observation and study ↔ inspiration and enthusiasm.", "3 + 20 = 23: наблюдение и учёба ↔ вдохновение и энтузиазм.") },
      { q: L("ლევის მიხედვით, განდეგილის ნამდვილი სახელია „სიფრთხილე“. რომელ სამ ბარათთან ერთად ქმნის ის ოთხ კარდინალურ სათნოებას?", "For Lévi the Hermit's true name is “Prudence”. With which three cards does it make the four cardinal virtues?", "По Леви истинное имя Отшельника — «Благоразумие». С какими тремя картами оно составляет четыре кардинальные добродетели?"),
        options: [L("სამართლიანობა, ძალა, ზომიერება", "Justice, Strength, Temperance", "Справедливость, Сила, Умеренность"), L("მზე, მთვარე, ვარსკვლავი", "Sun, Moon, Star", "Солнце, Луна, Звезда"), L("მაგი, პაპი, იმპერატორი", "Magician, Pope, Emperor", "Маг, Папа, Император")], answer: 0,
        why: L("„რიტუალი“, თ. XXII: განდეგილი-სიფრთხილე ავსებს სამართლიანობას, ძალასა და ზომიერებას.", "Rituel, ch. XXII: the Hermit-Prudence completes Justice, Strength and Temperance.", "«Ритуал», гл. XXII: Отшельник-Благоразумие дополняет Справедливость, Силу и Умеренность.") },
    ],
    links: [{ href: "/kabbalah", label: L("სიცოცხლის ხე და 22 ასო", "The Tree of Life and the 22 letters", "Древо жизни и 22 буквы") }],
  },
  {
    id: "dignities", level: 2, minutes: 7, sources: "Golden Dawn (Book T); Crowley",
    title: L("ელემენტური ღირსებები: მეზობლების ძალა", "Elemental dignities: the power of neighbours", "Элементальные достоинства: сила соседей"),
    sections: [
      { h: L("ოთხი ურთიერთობა", "Four relationships", "Четыре отношения"), p: [
        L("ოქროს განთიადის მეთოდით ბარათი ორ მეზობელთან ერთად იკითხება. იგივე ელემენტი აძლიერებს (კარგს — უკეთესად, ცუდს — უარესად). მეგობრული ელემენტები (ცეცხლი + ჰაერი, წყალი + მიწა) ეხმარება. მტრული (ცეცხლი ↔ წყალი, ჰაერი ↔ მიწა) ასუსტებს. ნეიტრალური (ცეცხლი ↔ მიწა, ჰაერი ↔ წყალი) ზომიერად მოქმედებს.", "In the Golden Dawn method a card is read with its two neighbours. The same element strengthens (the good better, the bad worse). Friendly elements (Fire + Air, Water + Earth) help. Hostile ones (Fire ↔ Water, Air ↔ Earth) weaken. Neutral ones (Fire ↔ Earth, Air ↔ Water) act moderately.", "По методу Золотой Зари карта читается с двумя соседями. Та же стихия усиливает (хорошее — лучше, плохое — хуже). Дружественные (Огонь + Воздух, Вода + Земля) помогают. Враждебные (Огонь ↔ Вода, Воздух ↔ Земля) ослабляют. Нейтральные (Огонь ↔ Земля, Воздух ↔ Вода) действуют умеренно."),
        L("„ცუდად განლაგებული“ ბარათი შებრუნებულის ანალოგია. თოთისთვის ეს მეთოდი აუცილებელია, რაიდერისთვის — დამატებითი ფენა. დიდი არკანის ელემენტს მისი ასტროლოგია განსაზღვრავს (მაგ. იმპერატორი = ვერძი = ცეცხლი).", "A “badly placed” card is the equivalent of a reversal. For Thoth this method is essential; for Rider it is an extra layer. A Major's element comes from its astrology (e.g. the Emperor = Aries = Fire).", "«Плохо расположенная» карта — аналог перевёрнутой. Для Тота этот метод обязателен, для Райдера — дополнительный слой. Стихию старшего аркана задаёт его астрология (например, Император = Овен = Огонь)."),
      ] },
    ],
    keys: [
      L("ერთი ელემენტი აძლიერებს · მეგობრული ეხმარება · მტრული ასუსტებს.", "Same element strengthens · friendly helps · hostile weakens.", "Та же стихия усиливает · дружественная помогает · враждебная ослабляет."),
      L("მტრული წყვილები: ცეცხლი-წყალი და ჰაერი-მიწა.", "Hostile pairs: Fire-Water and Air-Earth.", "Враждебные пары: Огонь-Вода и Воздух-Земля."),
    ],
    exercise: L("გაშალე სამი ბარათი რიგში. შუა ბარათი რომელ მდგომარეობაშია: გაძლიერებული, დახმარებული, დასუსტებული თუ ნეიტრალური? დაასაბუთე ელემენტებით.", "Lay three cards in a row. Is the middle card strengthened, helped, weakened or neutral? Justify by the elements.", "Разложи три карты в ряд. Средняя карта усилена, поддержана, ослаблена или нейтральна? Обоснуй стихиями."),
    quiz: [
      { q: L("თასების ბარათი ორ კვერთხს შორის დგას. რა მდგომარეობაშია?", "A Cups card stands between two Wands. What is its state?", "Карта Кубков стоит между двумя Жезлами. В каком она состоянии?"),
        options: [L("გაძლიერებული", "Strengthened", "Усилена"), L("დასუსტებული", "Weakened", "Ослаблена"), L("ნეიტრალური", "Neutral", "Нейтральна")], answer: 1,
        why: L("წყალი და ცეცხლი მტრულია — ბარათი „ცუდად განლაგებულია“.", "Water and Fire are hostile — the card is “badly placed”.", "Вода и Огонь враждебны — карта «плохо расположена».") },
      { q: L("რომელი წყვილია მეგობრული?", "Which pair is friendly?", "Какая пара дружественная?"),
        options: [L("ცეცხლი + ჰაერი", "Fire + Air", "Огонь + Воздух"), L("ჰაერი + მიწა", "Air + Earth", "Воздух + Земля"), L("ცეცხლი + წყალი", "Fire + Water", "Огонь + Вода")], answer: 0,
        why: L("ცეცხლი ჰაერით იკვებება; წყალი და მიწაც მეგობრებია.", "Fire feeds on Air; Water and Earth are friends too.", "Огонь питается Воздухом; Вода и Земля тоже друзья.") },
    ],
  },
  // ---------------------------------------------------------------- Level III
  {
    id: "question", level: 3, minutes: 6, sources: "Lévi; Crowley; Dean",
    title: L("კითხვის ჩამოყალიბება", "Forming the question", "Формулировка вопроса"),
    sections: [
      { h: L("კარგი კითხვა", "A good question", "Хороший вопрос"), p: [
        L("ლევი და კროული თანხმდებიან: კითხვა მიზანმიმართული უნდა იყოს. ერთ საკითხს ერთხელ შლი, ჩაფიქრებულად. ერთი და იგივე კითხვის გამეორება „სხვა პასუხის“ საპოვნელად კითხვას აუქმებს.", "Lévi and Crowley agree: the question must be focused. Ask about one matter once, thoughtfully. Repeating the same question to find “another answer” cancels the reading.", "Леви и Кроули согласны: вопрос должен быть сфокусирован. Об одном деле раскладывай один раз, вдумчиво. Повтор того же вопроса ради «другого ответа» обесценивает чтение."),
        L("კარგი კითხვა ღიაა და შენზეა: „რა უნდა ვიცოდე ამ სამსახურის შეთავაზებაზე?“, „როგორ ავაშენო ეს ურთიერთობა?“. სუსტი კითხვა სხვის ფიქრს ან ზუსტ თარიღს ეძებს: „ფიქრობს თუ არა ჩემზე?“, „რა დღეს მოვა?“.", "A good question is open and about you: “What should I know about this job offer?”, “How can I build this relationship?”. A weak one seeks someone else's thoughts or an exact date: “Is he thinking of me?”, “On what day will it come?”.", "Хороший вопрос открыт и о тебе: «Что мне важно знать об этом предложении работы?», «Как мне выстроить эти отношения?». Слабый ищет чужие мысли или точную дату: «Думает ли он обо мне?», «В какой день это случится?»."),
        L("დიახ/არა კითხვისთვის დინი „სამჯერ იკითხე“ მეთოდს იძლევა: სამი ბარათი, კითხვის გამეორებით. 3 „დიახ“ — დანამდვილებით, 2 — სავარაუდოდ, დრო დასჭირდება, დანარჩენი — არა.", "For yes/no Dean gives the “ask three times” method: three cards, repeating the question. 3 “yes” — certainly, 2 — probably, with time, otherwise — no.", "Для да/нет Дин даёт метод «спроси трижды»: три карты с повторением вопроса. 3 «да» — наверняка, 2 — вероятно, со временем, иначе — нет."),
      ] },
    ],
    keys: [
      L("ერთი კითხვა — ერთი გაშლა.", "One question — one spread.", "Один вопрос — один расклад."),
      L("„რა / როგორ“ კითხვები უფრო მეტს გაძლევს, ვიდრე „როდის / ვინ“.", "“What / how” questions give more than “when / who”.", "Вопросы «что / как» дают больше, чем «когда / кто»."),
    ],
    exercise: L("ჩაიწერე შენთვის მნიშვნელოვანი კითხვა. შემდეგ გადაწერე ისე, რომ ის ღია იყოს და შენს მოქმედებაზე იყოს ორიენტირებული.", "Write down a question that matters to you. Then rewrite it so it is open and focused on your own action.", "Запиши важный для тебя вопрос. Затем перепиши его так, чтобы он был открытым и про твои действия."),
    quiz: [
      { q: L("რომელია უკეთესი კითხვა?", "Which is the better question?", "Какой вопрос лучше?"),
        options: [L("„მოვა თუ არა ზუსტად 15 მარტს?“", "“Will it come on exactly March 15?”", "«Придёт ли ровно 15 марта?»"), L("„რა უნდა გავითვალისწინო ამ შეთავაზებაში?“", "“What should I consider in this offer?”", "«Что мне учесть в этом предложении?»"), L("„რას ფიქრობს ის ახლა?“", "“What is he thinking right now?”", "«О чём он сейчас думает?»")], answer: 1,
        why: L("ღია კითხვა, რომელიც შენს არჩევანზეა, ტაროს რჩევის ბუნებას შეესაბამება.", "An open question about your choice fits the advisory nature of Tarot.", "Открытый вопрос о твоём выборе соответствует советующей природе Таро.") },
      { q: L("გაშლა არ მოგეწონა. რას აკეთებ?", "You didn't like the spread. What do you do?", "Расклад не понравился. Что делаешь?"),
        options: [L("ვიმეორებ, სანამ კარგი არ მოვა", "Repeat until a good one comes", "Повторяю, пока не выйдет хороший"), L("ვკითხულობ როგორც გაფრთხილებას და ვეძებ, რა არის ჩემს ხელში", "Read it as a warning and look for what is in my hands", "Читаю как предупреждение и ищу, что в моих руках")], answer: 1,
        why: L("ლევი: ტარო ყოველთვის რჩევას იძლევა; სირთულე გაკვეთილია, არა განაჩენი.", "Lévi: Tarot always gives advice; difficulty is a lesson, not a verdict.", "Леви: Таро всегда даёт совет; трудность — урок, а не приговор.") },
    ],
  },
  {
    id: "spreads", level: 3, minutes: 8, sources: "Waite; Buckland; Reed; Dean; Papus",
    title: L("გაშლა და პოზიციები", "Spreads and positions", "Расклады и позиции"),
    sections: [
      { h: L("პოზიცია ცვლის მნიშვნელობას", "The position changes the meaning", "Позиция меняет значение"), p: [
        L("გაშლა კითხვების ჩარჩოა: ყოველი პოზიცია ერთი ქვეკითხვაა. ერთი და იგივე ბარათი „წარსულში“ და „რჩევაში“ სხვადასხვანაირად იკითხება. ამიტომ ბარათის კითხვამდე წაიკითხე პოზიციის კითხვა.", "A spread is a frame of questions: each position is one sub-question. The same card reads differently in “past” and in “advice”. So read the position's question before the card.", "Расклад — рамка вопросов: каждая позиция — один подвопрос. Одна и та же карта по-разному читается в «прошлом» и в «совете». Поэтому прежде карты прочти вопрос позиции."),
      ] },
      { h: L("რომელი გაშლა როდის", "Which spread when", "Какой расклад когда"), p: [
        L("სწრაფი კითხვა: ერთი ბარათი ან სამი (წარსული · აწმყო · მომავალი). დიახ/არა: დინის „სამჯერ იკითხე“. ღრმა სიტუაცია: კელტური ჯვარი (10 ბარათი, უეიტი). ურთიერთობა ან დრო: ბაკლენდის „ბოშური შვიდიანი“, რიდის „ოთხი სეზონი“. ცხოვრების მიმოხილვა: ასტროლოგიური წრე (12 სახლი).", "A quick question: one card or three (past · present · future). Yes/no: Dean's “ask three times”. A deep situation: the Celtic Cross (10 cards, Waite). A relationship or timing: Buckland's Gypsy Seven, Reed's Four Seasons. A life overview: the Astrological Circle (12 houses).", "Быстрый вопрос: одна карта или три (прошлое · настоящее · будущее). Да/нет: «спроси трижды» Дина. Глубокая ситуация: Кельтский крест (10 карт, Уэйт). Отношения или сроки: «Цыганская семёрка» Бакленда, «Четыре сезона» Рид. Обзор жизни: Астрологический круг (12 домов)."),
        L("ARCANORA-ზე გაშლას შენი დასტით აკეთებ და ბარათებს თავად შეიყვან — საიტი ბარათებს არ ირჩევს. გაშლის გვერდზე ყოველი პოზიციის კითხვა წერია.", "On ARCANORA you lay out the spread with your own deck and enter the cards yourself — the site does not pick cards. Each position's question is shown on the spread page.", "На ARCANORA ты делаешь расклад своей колодой и сам вводишь карты — сайт карты не выбирает. На странице расклада указан вопрос каждой позиции."),
      ] },
    ],
    keys: [
      L("პოზიცია = ქვეკითხვა.", "Position = sub-question.", "Позиция = подвопрос."),
      L("გაშლის სიდიდე კითხვის სიღრმეს უნდა შეესაბამებოდეს.", "The size of the spread should match the depth of the question.", "Размер расклада должен соответствовать глубине вопроса."),
    ],
    exercise: L("აიღე ერთი ბარათი და წაიკითხე ის სამ სხვადასხვა პოზიციაში: „წარსული“, „დაბრკოლება“, „რჩევა“. დაწერე სამი სხვადასხვა წინადადება.", "Take one card and read it in three positions: “past”, “obstacle”, “advice”. Write three different sentences.", "Возьми одну карту и прочти её в трёх позициях: «прошлое», «препятствие», «совет». Напиши три разных предложения."),
    quiz: [
      { q: L("რომელი გაშლაა ყველაზე შესაფერისი რთული, მრავალმხრივი სიტუაციისთვის?", "Which spread suits a complex, many-sided situation best?", "Какой расклад лучше всего подходит для сложной, многогранной ситуации?"),
        options: [L("ერთი ბარათი", "One card", "Одна карта"), L("კელტური ჯვარი", "The Celtic Cross", "Кельтский крест"), L("დიახ/არა", "Yes/no", "Да/нет")], answer: 1,
        why: L("კელტური ჯვრის 10 პოზიცია სიტუაციის ფენებს ხსნის: საფუძველს, დაბრკოლებას, გარემოს, იმედს, შედეგს.", "The Celtic Cross's 10 positions open the layers: foundation, obstacle, environment, hopes, outcome.", "10 позиций Кельтского креста раскрывают слои: основание, препятствие, окружение, надежды, итог.") },
    ],
    links: [{ href: "/tarot", label: L("ტაროს გაშლები", "Tarot spreads", "Расклады Таро") }],
  },
  {
    id: "five-questions", level: 3, minutes: 9, sources: "Project synthesis (Buckland, Dean, Crowley, Etteilla, Papus, Reed, Lévi)",
    title: L("ერთი ბარათი, ხუთი კითხვა", "One card, five questions", "Одна карта, пять вопросов"),
    sections: [
      { h: L("ალგორითმი", "The algorithm", "Алгоритм"), p: [
        L("ყოველ ბარათზე გონებაში ხუთ კითხვას სვამ, მაგრამ წერ ერთ, შერწყმულ აზრს. 1) რას ვხედავ? — სურათის დეტალი, რომელიც ამ სიტუაციას ეხმიანება. 2) რა არის ბირთვი? — დასტის ძირითადი მნიშვნელობა (რაიდერი — დინი, თოთი — კროული). 3) ციკლის სად? — რიცხვის ფაზა ან დიდი არკანის შვიდეული. 4) ძლიერია თუ სუსტი? — შებრუნება ან მეზობლები. 5) როდის და რა კონკრეტულად? — მაგალითად, ეტეიას სიტყვა: „წერილი“, „მოგზაურობა“, „სასამართლო“.", "On each card you ask five questions in your mind, but write one merged thought. 1) What do I see? — the detail that echoes this situation. 2) What is the core? — the deck's main meaning (Rider — Dean, Thoth — Crowley). 3) Where in the cycle? — the number's phase or the Major's seven. 4) Strong or weak? — reversal or neighbours. 5) When and what exactly? — e.g. Etteilla's word: “letter”, “journey”, “court case”.", "На каждой карте ты мысленно задаёшь пять вопросов, но пишешь одну слитную мысль. 1) Что я вижу? — деталь, откликающаяся на ситуацию. 2) В чём суть? — основное значение колоды (Райдер — Дин, Тот — Кроули). 3) Где в цикле? — фаза числа или семёрка старшего аркана. 4) Сильна или слаба? — переворот или соседи. 5) Когда и что конкретно? — например, слово Эттейлы: «письмо», «поездка», «суд»."),
        L("შედეგი — ერთი-ორი წინადადება სიტუაციის ენაზე. არა „დინი ამბობს…, ეტეია ამბობს…“, არამედ: „აქ შებრუნებული პენტაკლების ორიანი ნიშნავს ოფიციალურ წერილს, რომელიც უფროსის უსამართლობიდან მოდის“.", "The result is one or two sentences in the language of the situation. Not “Dean says…, Etteilla says…”, but: “here the reversed Two of Pentacles means an official letter coming from a superior's unfairness”.", "Результат — одно-два предложения на языке ситуации. Не «Дин говорит…, Эттейла говорит…», а: «здесь перевёрнутая Двойка Пентаклей означает официальное письмо, вызванное несправедливостью начальника»."),
      ] },
    ],
    keys: [
      L("ხედავ → ბირთვი → ციკლი → ძალა → კონკრეტიკა.", "See → core → cycle → strength → specifics.", "Вижу → суть → цикл → сила → конкретика."),
      L("წერ ერთ ცოცხალ აზრს, არა წყაროების სიას.", "Write one living thought, not a list of sources.", "Пиши одну живую мысль, а не список источников."),
    ],
    exercise: L("აიღე ერთი ბარათი და კონკრეტული კითხვა. გაიარე ხუთივე კითხვა წერილობით, შემდეგ ყველაფერი ორ წინადადებაში შეკუმშე.", "Take one card and a concrete question. Go through all five questions in writing, then compress everything into two sentences.", "Возьми одну карту и конкретный вопрос. Пройди все пять вопросов письменно, затем сожми всё в два предложения."),
    quiz: [
      { q: L("რომელი კითხვით იწყება ალგორითმი?", "Which question starts the algorithm?", "С какого вопроса начинается алгоритм?"),
        options: [L("„რა არის ბარათის ნომერი?“", "“What is the card's number?”", "«Какой номер у карты?»"), L("„რას ვხედავ?“", "“What do I see?”", "«Что я вижу?»"), L("„როდის მოხდება?“", "“When will it happen?”", "«Когда это случится?»")], answer: 1,
        why: L("დაკვირვება ყოველთვის ინტერპრეტაციას წინ უსწრებს.", "Observation always comes before interpretation.", "Наблюдение всегда предшествует толкованию.") },
      { q: L("როგორ უნდა გამოიყურებოდეს საბოლოო წაკითხვა?", "What should the final reading look like?", "Как должно выглядеть итоговое прочтение?"),
        options: [L("ყველა წყაროს მნიშვნელობის სია", "A list of every source's meaning", "Список значений из всех источников"), L("ერთი-ორი წინადადება სიტუაციის ენაზე", "One or two sentences in the situation's language", "Одно-два предложения на языке ситуации")], answer: 1,
        why: L("წყაროები ფონია; წაკითხვა ერთი ხმით ლაპარაკობს.", "Sources are background; the reading speaks with one voice.", "Источники — фон; чтение говорит одним голосом.") },
    ],
  },
  {
    id: "whole-spread", level: 3, minutes: 9, sources: "Buckland; Reed; Dean; Etteilla; Papus",
    title: L("მთელი გაშლის წაკითხვა", "Reading the whole spread", "Чтение всего расклада"),
    sections: [
      { h: L("ჯერ მთლიანი სურათი", "The whole picture first", "Сначала общая картина"), p: [
        L("ცალკეულ ბარათებამდე შეხედე გაშლას მთლიანად. შემოწმების სია: 1) დიდი არკანის წილი. 2) რომელი მასტი ჭარბობს და რომელი აკლია. 3) ფაზების ბალანსი (ბევრი 1–3 = იწყება, 4–6 = ბრძოლა, 7–9 = შედეგი). 4) ერთნაირი ბარათები (რამდენიმე ტუზი, მხედარი…). 5) შებრუნებულების წილი.", "Before single cards, look at the spread as a whole. The checklist: 1) the share of Majors. 2) Which suit dominates and which is missing. 3) The balance of phases (many 1–3 = starting, 4–6 = struggle, 7–9 = result). 4) Repeated ranks (several Aces, Knights…). 5) The share of reversals.", "Прежде отдельных карт посмотри на расклад целиком. Список проверки: 1) доля старших арканов. 2) Какая масть преобладает и какой нет. 3) Баланс фаз (много 1–3 = начинается, 4–6 = борьба, 7–9 = результат). 4) Повторы (несколько Тузов, Рыцарей…). 5) Доля перевёрнутых."),
        L("შემდეგ ბარათებს ამბად აკავშირებ: „იყავი… ხარ… იქნები…“. ბოლოს ყოფ, რა ჩანს განსაზღვრულად და რა არის შენს ხელში (პაპიუსი, ლევი: „ორი მესამედი წინასწარ ჩანს, ერთი მესამედი ნებაზეა“).", "Then link the cards into a story: “you were… you are… you will be…”. Finally separate what looks fixed from what is in your hands (Papus, Lévi: “two thirds can be foreseen, one third rests on the will”).", "Затем свяжи карты в историю: «было… есть… будет…». В конце раздели, что выглядит определённым, а что в твоих руках (Папюс, Леви: «две трети видны заранее, одна треть — на воле»)."),
      ] },
    ],
    keys: [
      L("მთლიანი → ნაწილები → ამბავი → რა არის შენს ხელში.", "Whole → parts → story → what is in your hands.", "Целое → части → история → что в твоих руках."),
      L("ის, რაც გაშლაში არ არის, ისეთივე ინფორმაციაა, როგორც ის, რაც არის.", "What is absent from a spread is as informative as what is present.", "То, чего нет в раскладе, так же информативно, как то, что есть."),
    ],
    exercise: L("აიღე ნებისმიერი 7-ბარათიანი გაშლა. ჯერ გაიარე შემოწმების სია (5 პუნქტი) და ჩაიწერე სამი დასკვნა, სანამ რომელიმე ბარათის მნიშვნელობას გაიხსენებ.", "Take any 7-card spread. First run the checklist (5 points) and write three conclusions before recalling any single card's meaning.", "Возьми любой расклад из 7 карт. Сначала пройди список проверки (5 пунктов) и запиши три вывода, прежде чем вспоминать значение какой-либо карты."),
    quiz: [
      { q: L("გაშლაში არც ერთი თასია. რაზე შეიძლება მიუთითებდეს?", "A spread has no Cups at all. What might that suggest?", "В раскладе нет ни одного Кубка. На что это может указывать?"),
        options: [L("გრძნობები და ურთიერთობები ამ საქმეში ფონზეა ან აკლია", "Feelings and relationships are in the background or lacking here", "Чувства и отношения здесь на заднем плане или их не хватает"), L("არაფერზე", "Nothing", "Ни на что")], answer: 0,
        why: L("აკლია ის სფერო, რომლის მასტიც არ ჩანს.", "The area whose suit is absent is what is lacking.", "Не хватает той сферы, чьей масти нет.") },
      { q: L("რას ყოფ დასკვნაში ყოველთვის?", "What do you always separate in the conclusion?", "Что ты всегда разделяешь в выводе?"),
        options: [L("კარგ და ცუდ ბარათებს", "Good and bad cards", "Хорошие и плохие карты"), L("რა ჩანს განსაზღვრულად და რა არის შენს ხელში", "What looks fixed and what is in your hands", "Что выглядит определённым и что в твоих руках")], answer: 1,
        why: L("პაპიუსის და ლევის „ფატუმი, ნება, განგება“.", "Papus's and Lévi's “fate, will, providence”.", "«Фатум, воля, провидение» Папюса и Леви.") },
    ],
  },
  // ---------------------------------------------------------------- Level IV
  {
    id: "reversals", level: 4, minutes: 8, sources: "Dean; Reed; Buckland; Lévi",
    title: L("შებრუნებული და მძიმე ბარათები", "Reversals and difficult cards", "Перевёрнутые и трудные карты"),
    sections: [
      { h: L("რას ნიშნავს შებრუნება", "What a reversal means", "Что значит переворот"), p: [
        L("შებრუნება პირადი არჩევანია (დინი). თუ იყენებ, შებრუნებული ბარათი ჩვეულებრივ ბარათის ენერგიის დაბლოკვა, დაყოვნება ან სიჭარბეა. რიდი ამატებს მიმართულებას: სწორი ბარათი სულისკენ, ზევით მიდის, შებრუნებული — გამოვლინებისკენ, ქვევით, სფეროს ჩრდილისკენ.", "Using reversals is a personal choice (Dean). If you use them, a reversed card usually means the card's energy is blocked, delayed or in excess. Reed adds direction: an upright card moves up, toward spirit; a reversed one moves down, toward manifestation, the sphere's shadow.", "Использовать перевёрнутые — личный выбор (Дин). Если используешь, перевёрнутая карта обычно означает блокировку, задержку или избыток её энергии. Рид добавляет направление: прямая карта идёт вверх, к духу; перевёрнутая — вниз, к проявлению, тени сферы."),
        L("გამონაკლისები: დინის თქმით, თასების ხუთიანი და ეშმაკი შებრუნებით უფრო იმედიანი ხდება. თოთის დასტით შებრუნება საერთოდ არ გამოიყენება — მის ნაცვლად ელემენტური ღირსებებია.", "Exceptions: according to Dean, the Five of Cups and the Devil become more hopeful reversed. With the Thoth deck reversals are not used at all — elemental dignities take their place.", "Исключения: по Дину, Пятёрка Кубков и Дьявол в перевёрнутом виде становятся надежнее. С колодой Тота перевёрнутые не используются вовсе — их заменяют элементальные достоинства."),
      ] },
      { h: L("მძიმე ბარათები", "Difficult cards", "Трудные карты"), p: [
        L("სიკვდილი, კოშკი, მახვილების სამიანი ან ათიანი გამოსვლისას მთავარი წესი: არაფერია ქვაზე ამოკვეთილი. სიკვდილი ტრანსფორმაციაა, ერთი თავის დასრულება; კოშკი — ცრუ სტრუქტურის ნგრევა. მძიმე ბარათს არ ალამაზებ, მაგრამ ყოველთვის ეძებ გამოსავალს და რჩევას (ლევი).", "When Death, the Tower, the Three or Ten of Swords appear, the main rule is: nothing is carved in stone. Death is transformation, the end of a chapter; the Tower is the collapse of a false structure. Do not sweeten a hard card, but always look for the way out and the advice (Lévi).", "Когда выходят Смерть, Башня, Тройка или Десятка Мечей, главное правило: ничто не высечено в камне. Смерть — трансформация, конец главы; Башня — крушение ложной структуры. Не приукрашивай трудную карту, но всегда ищи выход и совет (Леви)."),
      ] },
    ],
    keys: [
      L("შებრუნება = დაბლოკვა, დაყოვნება ან სიჭარბე.", "Reversal = blocked, delayed or excessive.", "Переворот = блок, задержка или избыток."),
      L("თოთში შებრუნების ნაცვლად მეზობლებს კითხულობ.", "In Thoth you read neighbours instead of reversals.", "В Тоте вместо переворотов читаешь соседей."),
      L("მძიმე ბარათი გაკვეთილია, არა განაჩენი.", "A difficult card is a lesson, not a verdict.", "Трудная карта — урок, а не приговор."),
    ],
    exercise: L("აიღე კოშკი. დაწერე, როგორ წაიკითხავდი მას სამ კითხვაში: სამსახური, ურთიერთობა, პირადი ზრდა. ყოველში იპოვე „რა ინგრევა“ და „რა თავისუფლდება“.", "Take the Tower. Write how you would read it in three questions: work, relationship, personal growth. In each, find “what collapses” and “what is freed”.", "Возьми Башню. Напиши, как прочитал(а) бы её в трёх вопросах: работа, отношения, личный рост. В каждом найди «что рушится» и «что освобождается»."),
    quiz: [
      { q: L("რომელი ბარათი ხდება უფრო იმედიანი შებრუნებით (დინი)?", "Which card becomes more hopeful reversed (Dean)?", "Какая карта становится надежнее в перевёрнутом виде (Дин)?"),
        options: [L("ეშმაკი", "The Devil", "Дьявол"), L("მზე", "The Sun", "Солнце"), L("თასების ტუზი", "Ace of Cups", "Туз Кубков")], answer: 0,
        why: L("შებრუნებული ეშმაკი: ჯაჭვები უფრო თავისუფალია, ვიდრე ჩანს.", "The reversed Devil: the chains are looser than they seem.", "Перевёрнутый Дьявол: цепи свободнее, чем кажется.") },
      { q: L("რას აკეთებ შებრუნების ნაცვლად თოთის დასტით?", "What do you use instead of reversals with Thoth?", "Что используешь вместо переворотов с Тотом?"),
        options: [L("არაფერს", "Nothing", "Ничего"), L("ელემენტურ ღირსებებს", "Elemental dignities", "Элементальные достоинства"), L("ბარათს ორჯერ ვშლი", "Lay the card twice", "Раскладываю карту дважды")], answer: 1,
        why: L("კროულის სისტემაში ბარათის სიძლიერე მეზობლებიდან მოდის.", "In Crowley's system a card's strength comes from its neighbours.", "В системе Кроули сила карты идёт от соседей.") },
    ],
  },
  {
    id: "combinations", level: 4, minutes: 8, sources: "Dean; Etteilla; Papus; Buckland",
    title: L("კომბინაციები, გამეორებები და კვინტესენცია", "Combinations, repetitions and the quintessence", "Комбинации, повторы и квинтэссенция"),
    sections: [
      { h: L("ბარათები ერთმანეთზე ლაპარაკობენ", "Cards speak to each other", "Карты говорят друг с другом"), p: [
        L("ეტეიას წესი: ბარათი მეზობლებით იცვლება. ზოგი ბარათი „ადასტურებს“ (თასების ტუზი, პენტაკლების ცხრიანი), ზოგი „არბილებს“ (ბედის ბორბალი, პენტაკლების ტუზი). დინი ამატებს კომბინაციებს: რამდენიმე ტუზი — ახალი დასაწყისების ძალა; ორი მსახური — მეგობრობა (სწორები) ან მეტოქეობა (შებრუნებული).", "Etteilla's rule: a card changes with its neighbours. Some cards “confirm” (Ace of Cups, Nine of Pentacles), some “soften” (Wheel of Fortune, Ace of Pentacles). Dean adds combinations: several Aces — the force of new beginnings; two Pages — friendship (upright) or rivalry (reversed).", "Правило Эттейлы: карта меняется с соседями. Одни карты «подтверждают» (Туз Кубков, Девятка Пентаклей), другие «смягчают» (Колесо Фортуны, Туз Пентаклей). Дин добавляет комбинации: несколько Тузов — сила новых начал; два Пажа — дружба (прямые) или соперничество (перевёрнутые)."),
        L("ბარათი, რომელიც რამდენიმე გაშლაში მეორდება, ძლიერი ნიშანია. ამიტომ ღირს ჟურნალის წარმოება.", "A card that repeats across several spreads is a strong sign. That is why a journal is worth keeping.", "Карта, повторяющаяся в нескольких раскладах, — сильный знак. Поэтому стоит вести журнал."),
      ] },
      { h: L("კვინტესენცია", "The quintessence", "Квинтэссенция"), p: [
        L("გაშლის შემდეგ შეკრიბე ყველა დიდი არკანის ნომერი (დასტის ნომრებით) და დაიყვანე 21-მდე ან ერთნიშნამდე. მიღებული დიდი არკანა გაშლის „არსია“. დინის მაგალითი: II + XXI + XIV = 37 → 3 + 7 = 10 → ბედის ბორბალი, ცვლილება უკეთესობისკენ.", "After a spread, add up all the Major numbers (by your deck's numbering) and reduce to 21 or below, or to one digit. The resulting Major is the spread's “essence”. Dean's example: II + XXI + XIV = 37 → 3 + 7 = 10 → the Wheel of Fortune, change for the better.", "После расклада сложи номера всех старших арканов (по нумерации колоды) и сведи до 21 и ниже или до одной цифры. Полученный старший аркан — «суть» расклада. Пример Дина: II + XXI + XIV = 37 → 3 + 7 = 10 → Колесо Фортуны, перемена к лучшему."),
      ] },
    ],
    keys: [
      L("მეზობლები ადასტურებენ ან არბილებენ.", "Neighbours confirm or soften.", "Соседи подтверждают или смягчают."),
      L("გამეორება გაშლებს შორის = ხაზგასმა.", "Repetition across spreads = emphasis.", "Повтор между раскладами = акцент."),
      L("კვინტესენცია = დიდი არკანის ჯამი → ერთი ბარათი.", "Quintessence = sum of Majors → one card.", "Квинтэссенция = сумма старших → одна карта."),
    ],
    exercise: L("გამოთვალე კვინტესენცია: გაშლაში მოვიდა მაგი (I), ვარსკვლავი (XVII) და სამყარო (XXI). რომელი დიდი არკანაა არსი?", "Compute the quintessence: the spread has the Magician (I), the Star (XVII) and the World (XXI). Which Major is the essence?", "Вычисли квинтэссенцию: в раскладе Маг (I), Звезда (XVII) и Мир (XXI). Какой старший аркан — суть?"),
    quiz: [
      { q: L("I + XVII + XXI = 39. რა არის კვინტესენცია?", "I + XVII + XXI = 39. What is the quintessence?", "I + XVII + XXI = 39. Какова квинтэссенция?"),
        options: [L("XII — ჩამოკიდებული (3 + 9)", "XII — the Hanged Man (3 + 9)", "XII — Повешенный (3 + 9)"), L("III — იმპერატრიცა", "III — the Empress", "III — Императрица"), L("XXI — სამყარო", "XXI — the World", "XXI — Мир")], answer: 0,
        why: L("39 > 21, ამიტომ ციფრებს ვკრებთ: 3 + 9 = 12 → ჩამოკიდებული.", "39 > 21, so add the digits: 3 + 9 = 12 → the Hanged Man.", "39 > 21, поэтому складываем цифры: 3 + 9 = 12 → Повешенный.") },
      { q: L("ერთი ბარათი სამ სხვადასხვა გაშლაში ამოვიდა ერთ კვირაში. რას ნიშნავს?", "One card came up in three spreads in one week. What does it mean?", "Одна карта вышла в трёх раскладах за неделю. Что это значит?"),
        options: [L("შემთხვევითობაა, ყურადღება არ ღირს", "Chance, ignore it", "Случайность, не обращай внимания"), L("ძლიერი ნიშანია: მისი თემა ახლა მთავარია", "A strong sign: its theme is central now", "Сильный знак: её тема сейчас главная")], answer: 1,
        why: L("გამეორება ხაზგასმაა (ბაკლენდი, პრაქტიკა).", "Repetition is emphasis (Buckland, practice).", "Повтор — это акцент (Бакленд, практика).") },
    ],
  },
  {
    id: "wirth-cross", level: 4, minutes: 8, sources: "Wirth, Le Tarot des imagiers du Moyen Âge (1927), pp. 266–274",
    title: L("ვირტის ჯვარი: მომხრე, მოწინააღმდეგე, მსაჯული", "Wirth's cross: for, against, judge", "Крест Вирта: за, против, судья"),
    sections: [
      { h: L("მეთოდი", "The method", "Метод"), p: [
        L("ოსვალდ ვირტმა ეს მეთოდი სტანისლას დე გუაიტასგან მიიღო, გუაიტამ კი — ჟოზეფენ პელადანისგან. მხოლოდ 22 დიდი არკანა გამოიყენება. ოთხი ბარათი სათითაოდ ამოდის, ყოველ ჯერზე დასტის ხელახლა არევით: 1) მომხრე — რა არის საქმის სასარგებლოდ; 2) მოწინააღმდეგე — რა არის წინააღმდეგ; 3) მსაჯული — რა განიხილავს დავას; 4) განაჩენი — როგორ წყდება.", "Oswald Wirth received this method from Stanislas de Guaita, who had it from Joséphin Péladan. Only the 22 Majors are used. Four cards come out one by one, the deck reshuffled each time: 1) For — what favours the matter; 2) Against — what opposes it; 3) Judge — what weighs the dispute; 4) Sentence — how it is resolved.", "Освальд Вирт получил этот метод от Станисласа де Гуайты, а тот — от Жозефена Пеладана. Используются только 22 старших аркана. Четыре карты выходят по одной, колода каждый раз перемешивается: 1) За — что в пользу дела; 2) Против — что против; 3) Судья — что разбирает спор; 4) Приговор — как он решается."),
        L("მეხუთე ბარათი — სინთეზი — არ ამოდის: ის გამოითვლება. შეკრიბე ოთხი ბარათის ნომრები (შეშლილი = 22). თუ ჯამი 22-ზე მეტია, მისი ციფრები შეკრიბე. ეს არის „ის, რაზეც ყველაფერი დამოკიდებულია“. განლაგება ჯვარია: მომხრე მარცხნივ, მოწინააღმდეგე მარჯვნივ, მსაჯული ზემოთ, განაჩენი ქვემოთ, სინთეზი ცენტრში.", "The fifth card — the Synthesis — is not drawn: it is computed. Add the four cards' numbers (Fool = 22). If the total exceeds 22, add its digits. This is “what everything depends on”. The layout is a cross: For on the left, Against on the right, Judge above, Sentence below, Synthesis in the centre.", "Пятая карта — Синтез — не вытягивается, а вычисляется. Сложи номера четырёх карт (Шут = 22). Если сумма больше 22, сложи её цифры. Это «то, от чего зависит всё». Расклад — крест: За слева, Против справа, Судья сверху, Приговор снизу, Синтез в центре."),
      ] },
      { h: L("როგორ იკითხება", "How to read it", "Как читать"), p: [
        L("ვირტი ამას „განტოლებას“ უწოდებს: ჯერ გაიგე, რით ეწინააღმდეგება მოწინააღმდეგე მომხრეს; შემდეგ — როგორ ხსნის მსაჯული ამ დავას; ბოლოს — როგორ ირეკლება სინთეზი დანარჩენ ოთხში. „მოწინააღმდეგე“ პოზიციაზე ბარათის ნაკლოვანი მხარე ჩანს.", "Wirth calls it an “equation”: first see how Against opposes For; then how the Judge settles the dispute; finally how the Synthesis echoes in the other four. In the Against position a card shows its faulty side.", "Вирт называет это «уравнением»: сначала пойми, чем Против противостоит За; затем — как Судья разрешает спор; наконец — как Синтез отражается в остальных четырёх. В позиции «Против» карта показывает свою слабую сторону."),
        L("ვირტის მაგალითი: კითხვა „რა ვურჩიოთ დამწყებ მკითხავს?“ ამოვიდა იმპერატორი (4, მომხრე), მთვარე (18, მოწინააღმდეგე), ქურუმი ქალი (2, მსაჯული), ზომიერება (14, განაჩენი). 4 + 18 + 2 + 14 = 38 → 3 + 8 = 11 → ძალა. წაკითხვა: წარმოსახვა (მთვარე) საფრთხეა, თუ ნებამ და ლოგიკამ (იმპერატორი) არ დაიმორჩილა; ინტუიცია (ქურუმი ქალი) ორივეს არიგებს; შედეგი — სიმშვიდე (ზომიერება); ყველაფერი მორალურ ძალაზეა დამოკიდებული (ძალა).", "Wirth's example: the question “What should we advise a beginner reader?” The Emperor (4, For), the Moon (18, Against), the High Priestess (2, Judge), Temperance (14, Sentence). 4 + 18 + 2 + 14 = 38 → 3 + 8 = 11 → Strength. Reading: imagination (Moon) is a danger unless tamed by will and logic (Emperor); intuition (Priestess) reconciles them; the outcome is calm (Temperance); everything depends on moral strength (Strength).", "Пример Вирта: вопрос «Что посоветовать начинающему гадателю?» Император (4, За), Луна (18, Против), Папесса (2, Судья), Умеренность (14, Приговор). 4 + 18 + 2 + 14 = 38 → 3 + 8 = 11 → Сила. Прочтение: воображение (Луна) опасно, если его не укротили воля и логика (Император); интуиция (Папесса) примиряет их; итог — спокойствие (Умеренность); всё зависит от нравственной силы (Сила)."),
        L("ვირტის რჩევა: ბუნდოვან პასუხს ნუ ჩაეჭიდები — კითხვა უფრო ზუსტად ჩამოაყალიბე და ხელახლა იკითხე; მეორე პასუხი ხშირად პირველს ხსნის.", "Wirth's advice: do not cling to an unclear answer — phrase the question more precisely and ask again; the second answer often explains the first.", "Совет Вирта: не цепляйся за неясный ответ — сформулируй вопрос точнее и спроси снова; второй ответ часто объясняет первый."),
      ] },
    ],
    keys: [
      L("მხოლოდ 22 დიდი არკანა; არევა ყოველი ბარათის წინ.", "Only the 22 Majors; reshuffle before each card.", "Только 22 старших аркана; перемешивать перед каждой картой."),
      L("სინთეზი = ნომრების ჯამი (შეშლილი = 22), 22-ზე მეტის შემთხვევაში ციფრების ჯამი.", "Synthesis = sum of the numbers (Fool = 22), digit sum if over 22.", "Синтез = сумма номеров (Шут = 22), при сумме больше 22 — сумма цифр."),
      L("„მოწინააღმდეგე“ პოზიციაზე ბარათი თავის ნაკლს აჩვენებს.", "In the Against position a card shows its fault.", "В позиции «Против» карта показывает свой недостаток."),
    ],
    exercise: L("დასვი კითხვა აწმყოში (მაგ. „ღირს თუ არა ამ პროექტის გაგრძელება?“) და გაშალე ვირტის ჯვარი შენი დასტის 22 დიდი არკანით. გამოთვალე სინთეზი და დაწერე „განტოლება“ სამ წინადადებად.", "Ask a question in the present (e.g. “Is this project worth continuing?”) and lay Wirth's cross with your deck's 22 Majors. Compute the Synthesis and write the “equation” in three sentences.", "Задай вопрос в настоящем (например, «Стоит ли продолжать этот проект?») и разложи крест Вирта 22 старшими арканами своей колоды. Вычисли Синтез и запиши «уравнение» в трёх предложениях."),
    quiz: [
      { q: L("ამოვიდა: მაგი (1), შეშლილი, მზე (19), სამყარო (21). რა არის სინთეზი?", "Drawn: the Magician (1), the Fool, the Sun (19), the World (21). What is the Synthesis?", "Вышли: Маг (1), Шут, Солнце (19), Мир (21). Каков Синтез?"),
        options: [L("ჯამი 63 → 6 + 3 = 9 → განდეგილი", "Total 63 → 6 + 3 = 9 → the Hermit", "Сумма 63 → 6 + 3 = 9 → Отшельник"), L("ჯამი 41 → 5 → პაპი", "Total 41 → 5 → the Pope", "Сумма 41 → 5 → Папа"), L("შეშლილი = 0, ამიტომ ჯამი 41", "Fool = 0, so the total is 41", "Шут = 0, поэтому сумма 41")], answer: 0,
        why: L("ვირტის ჯვარში შეშლილი = 22: 1 + 22 + 19 + 21 = 63 → 9.", "In Wirth's cross the Fool = 22: 1 + 22 + 19 + 21 = 63 → 9.", "В кресте Вирта Шут = 22: 1 + 22 + 19 + 21 = 63 → 9.") },
      { q: L("რომელი პოზიცია განსაზღვრავს, რაზეა ყველაფერი დამოკიდებული?", "Which position shows what everything depends on?", "Какая позиция показывает, от чего зависит всё?"),
        options: [L("მსაჯული", "The Judge", "Судья"), L("სინთეზი", "The Synthesis", "Синтез"), L("მომხრე", "For", "За")], answer: 1,
        why: L("ვირტი: სინთეზი „იმას ეხება, რაზეც ყველაფერია დამოკიდებული“.", "Wirth: the Synthesis concerns “that on which everything depends”.", "Вирт: Синтез касается «того, от чего зависит всё».") },
    ],
    links: [{ href: "/tarot", label: L("ვირტის ჯვარი საიტზე", "Wirth's cross on the site", "Крест Вирта на сайте") }],
  },
  {
    id: "opening-key", level: 4, minutes: 6, sources: "Golden Dawn (Book T); Crowley, The Book of Thoth",
    title: L("გასაღების გახსნა: ყველაზე ღრმა მეთოდი", "The Opening of the Key: the deepest method", "Открытие Ключа: самый глубокий метод"),
    sections: [
      { h: L("რა არის ეს", "What it is", "Что это"), p: [
        L("ოქროს განთიადის „გასაღების გახსნა“, რომელსაც კროული „თოთის წიგნში“ აღწერს, ხუთი ოპერაციისგან შედგება. მთელი დასტა გამოიყენება და სიგნიფიკატორის (შენი ბარათის) ბედი ხუთი სხვადასხვა კუთხით იკვლევა: ოთხი ელემენტი, 12 ასტროლოგიური სახლი, 12 ნიშანი, 36 დეკანი და სიცოცხლის ხის 10 სფერო.", "The Golden Dawn's Opening of the Key, described by Crowley in The Book of Thoth, has five operations. The whole deck is used and the significator's (your card's) situation is explored from five angles: the four elements, the 12 astrological houses, the 12 signs, the 36 decans and the 10 spheres of the Tree of Life.", "«Открытие Ключа» Золотой Зари, описанное Кроули в «Книге Тота», состоит из пяти операций. Используется вся колода, и ситуация сигнификатора (твоей карты) исследуется с пяти сторон: четыре стихии, 12 астрологических домов, 12 знаков, 36 деканов и 10 сфер Древа жизни."),
        L("ეს მეთოდი მოითხოვს ყველაფერს, რაც წინა გაკვეთილებში ისწავლე: ელემენტებს, რიცხვებს, ასოებს, ღირსებებს და ამბად შეკვრას. საიტზე მისი ინტერაქტიული გვერდი გაქვს.", "This method requires everything you learned in the previous lessons: elements, numbers, letters, dignities and weaving into a story. The site has an interactive page for it.", "Этот метод требует всего, что ты изучил(а) в предыдущих уроках: стихий, чисел, букв, достоинств и сплетения в историю. На сайте для него есть интерактивная страница."),
      ] },
    ],
    keys: [
      L("ხუთი ოპერაცია, მთელი დასტა, ერთი სიგნიფიკატორი.", "Five operations, the whole deck, one significator.", "Пять операций, вся колода, один сигнификатор."),
      L("თოთის დასტით იდეალურია.", "Ideal with the Thoth deck.", "Идеален с колодой Тота."),
    ],
    exercise: L("შეარჩიე შენი სიგნიფიკატორი (კარის ბარათი ხასიათით) და გაიარე პირველი ოპერაცია ინტერაქტიულ გვერდზე.", "Choose your significator (a court card by character) and work through the first operation on the interactive page.", "Выбери свой сигнификатор (придворную карту по характеру) и пройди первую операцию на интерактивной странице."),
    quiz: [
      { q: L("რამდენი ოპერაციისგან შედგება გასაღების გახსნა?", "How many operations make up the Opening of the Key?", "Из скольких операций состоит Открытие Ключа?"),
        options: [L("3", "3", "3"), L("5", "5", "5"), L("10", "10", "10")], answer: 1,
        why: L("ელემენტები, სახლები, ნიშნები, დეკანები, სფეროები.", "Elements, houses, signs, decans, spheres.", "Стихии, дома, знаки, деканы, сферы.") },
    ],
    links: [{ href: "/tarot/opening-of-the-key", label: L("გასაღების გახსნა (ინტერაქტიული)", "The Opening of the Key (interactive)", "Открытие Ключа (интерактивно)") }],
  },
  // ---------------------------------------------------------------- Level V
  {
    id: "practice", level: 5, minutes: 15, sources: "All lessons",
    title: L("პრაქტიკა და საბოლოო ტესტი", "Practice and final test", "Практика и итоговый тест"),
    sections: [
      { h: L("როგორ ივარჯიშო", "How to practise", "Как практиковаться"), p: [
        L("1) ყოველ დილით ერთი ბარათი: დაწერე პროგნოზი დღისთვის ხუთი კითხვის ალგორითმით, საღამოს კი — რა მოხდა სინამდვილეში. 2) კვირაში ერთხელ სამბარათიანი გაშლა რეალურ კითხვაზე. 3) ჟურნალი: ჩაიწერე ბარათები, რომლებიც მეორდება.", "1) Every morning one card: write a forecast for the day with the five-question algorithm, and in the evening what actually happened. 2) Once a week a three-card spread on a real question. 3) A journal: note the cards that repeat.", "1) Каждое утро одна карта: запиши прогноз на день по алгоритму пяти вопросов, а вечером — что произошло на самом деле. 2) Раз в неделю расклад из трёх карт на реальный вопрос. 3) Журнал: отмечай повторяющиеся карты."),
        L("როცა მზად იქნები, გააკეთე გაშლა შენი დასტით საიტზე, ჯერ თავად დაწერე შენი წაკითხვა და შემდეგ შეადარე AI-ს წაკითხვას: რა დაინახე შენ, რაც მან ვერ დაინახა, და პირიქით?", "When you are ready, make a spread with your deck on the site, write your own reading first, then compare it with the AI reading: what did you see that it missed, and the reverse?", "Когда будешь готов(а), сделай расклад своей колодой на сайте, сначала запиши своё прочтение, затем сравни с прочтением ИИ: что увидел(а) ты, чего не увидел он, и наоборот?"),
      ] },
    ],
    keys: [
      L("ყოველდღიური ერთი ბარათი + ჟურნალი = ყველაზე სწრაფი პროგრესი.", "A daily card + a journal = the fastest progress.", "Ежедневная карта + журнал = самый быстрый прогресс."),
      L("ჯერ შენი წაკითხვა, მერე AI.", "Your reading first, then the AI.", "Сначала твоё прочтение, потом ИИ."),
    ],
    exercise: L("შვიდი დღე: ყოველ დილით ერთი ბარათი, ყოველ საღამოს შედარება. მერვე დღეს გადაიკითხე ჟურნალი — რომელი ბარათი მეორდებოდა და რას გეუბნებოდა?", "Seven days: one card each morning, a comparison each evening. On the eighth day reread the journal — which card repeated and what was it telling you?", "Семь дней: каждое утро одна карта, каждый вечер сравнение. На восьмой день перечитай журнал — какая карта повторялась и о чём она говорила?"),
    quiz: [
      { q: L("რაიდერის დასტაში მახვილების დედოფალი ორ პენტაკლს შორის დგას. ელემენტური ღირსებებით:", "In a Rider deck the Queen of Swords stands between two Pentacles. By elemental dignities:", "В колоде Райдер Королева Мечей стоит между двумя Пентаклями. По элементальным достоинствам:"),
        options: [L("გაძლიერებულია", "She is strengthened", "Усилена"), L("დასუსტებულია (ჰაერი ↔ მიწა)", "She is weakened (Air ↔ Earth)", "Ослаблена (Воздух ↔ Земля)"), L("ნეიტრალურია", "Neutral", "Нейтральна")], answer: 1,
        why: L("მახვილები = ჰაერი, პენტაკლები = მიწა — მტრული წყვილი.", "Swords = Air, Pentacles = Earth — a hostile pair.", "Мечи = Воздух, Пентакли = Земля — враждебная пара.") },
      { q: L("გაშლაში: კვერთხების 5, მახვილების 5, თასების 4, პენტაკლების 6. რომელ ფაზაშია საქმე?", "A spread: 5 of Wands, 5 of Swords, 4 of Cups, 6 of Pentacles. Which phase is the matter in?", "Расклад: 5 Жезлов, 5 Мечей, 4 Кубков, 6 Пентаклей. В какой фазе дело?"),
        options: [L("დასაწყისი", "Beginning", "Начало"), L("ბრძოლა და წინააღმდეგობა", "Struggle and resistance", "Борьба и сопротивление"), L("შედეგი", "Result", "Результат")], answer: 1,
        why: L("ყველა ბარათი 4–6 დიაპაზონშია — პაპიუსის „წინააღმდეგობის“ ფაზა.", "All cards are in the 4–6 range — Papus's phase of resistance.", "Все карты в диапазоне 4–6 — фаза «сопротивления» у Папюса.") },
      { q: L("თასების მეფე ელემენტებით არის:", "The King of Cups in elements is:", "Король Кубков в стихиях:"),
        options: [L("წყლის ცეცხლი", "Fire of Water", "Огонь Воды"), L("ცეცხლის წყალი", "Water of Fire", "Вода Огня"), L("წყლის წყალი", "Water of Water", "Вода Воды")], answer: 0,
        why: L("მეფე = ცეცხლი, თასები = წყალი.", "King = Fire, Cups = Water.", "Король = Огонь, Кубки = Вода.") },
      { q: L("II + XXI + XIV — რა არის კვინტესენცია?", "II + XXI + XIV — what is the quintessence?", "II + XXI + XIV — какова квинтэссенция?"),
        options: [L("ბედის ბორბალი (X)", "The Wheel of Fortune (X)", "Колесо Фортуны (X)"), L("სიკვდილი (XIII)", "Death (XIII)", "Смерть (XIII)"), L("მზე (XIX)", "The Sun (XIX)", "Солнце (XIX)")], answer: 0,
        why: L("37 → 3 + 7 = 10 → ბედის ბორბალი (დინის მაგალითი).", "37 → 3 + 7 = 10 → the Wheel of Fortune (Dean's example).", "37 → 3 + 7 = 10 → Колесо Фортуны (пример Дина).") },
      { q: L("მარსელის დასტაში რომელი ნომერი აქვს სამართლიანობას?", "In the Marseille deck, what number is Justice?", "Какой номер у Справедливости в Марсельской колоде?"),
        options: [L("8", "8", "8"), L("11", "11", "11")], answer: 0,
        why: L("მარსელში 8 = სამართლიანობა, 11 = ძალა; უეიტმა გაცვალა.", "In Marseille 8 = Justice, 11 = Strength; Waite swapped them.", "В Марселе 8 = Справедливость, 11 = Сила; Уэйт их поменял.") },
    ],
    links: [{ href: "/tarot", label: L("გაშლა შენი დასტით", "A spread with your deck", "Расклад своей колодой") }],
  },
];

export const lessonById = (id: string) => TAROT_LESSONS.find((l) => l.id === id) ?? null;
