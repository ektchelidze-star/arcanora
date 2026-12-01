/**
 * Chart texts before AI, part 2 (owner 2026-12-01, 05:00 task): planets in signs and houses, and the major aspects.
 * Assembled from short blocks written in our own words from public-kb/knowledge/astrology-synthesis.md
 * (§II planets, §III dignities, §IV houses — whole-sign houses for topics). Georgian first; EN/RU after review.
 * Sun/Moon/Ascendant by sign have their own long texts in big-three.ts.
 */
import type { SignId } from "./correspondences";
import type { Lang } from "@/lib/i18n";

export const SIGN_LOC: Record<SignId, string> = {
  aries: "ვერძში", taurus: "კუროში", gemini: "ტყუპებში", cancer: "კირჩხიბში", leo: "ლომში", virgo: "ქალწულში",
  libra: "სასწორში", scorpio: "მორიელში", sagittarius: "მშვილდოსანში", capricorn: "თხის რქაში", aquarius: "მერწყულში", pisces: "თევზებში",
};
export const PLANET_KA: Record<string, string> = {
  sun: "მზე", moon: "მთვარე", mercury: "მერკური", venus: "ვენერა", mars: "მარსი", jupiter: "იუპიტერი", saturn: "სატურნი",
  uranus: "ურანი", neptune: "ნეპტუნი", pluto: "პლუტონი",
};
/** What the planet stands for (synthesis §II, "in human language"; soul faculties after Ibn Ezra). */
export const PLANET_CORE: Record<string, string> = {
  sun: "მზე შენი ბირთვი და სიცოცხლის ძალაა: რითაც ანათებ და რისთვისაც გინდა, რომ გცნობდნენ.",
  moon: "მთვარე შენი გრძნობები, სხეული და ყოველდღიური რიტმია: რა გამშვიდებს და როგორ ეხმიანები გარემოს.",
  mercury: "მერკური გაგების პლანეტაა: როგორ ფიქრობ, სწავლობ, ლაპარაკობ, წერ და მოლაპარაკებას აწარმოებ.",
  venus: "ვენერა სურვილისა და შეთანხმების პლანეტაა: რა გიყვარს, რა გეჩვენება ლამაზად, როგორ უახლოვდები ადამიანებს და როგორ ქმნი ჰარმონიას.",
  mars: "მარსი მოქმედებისა და სიმამაცის პლანეტაა: როგორ იბრძვი, როგორ იცავ თავს და საზღვრებს, როგორ რისკავ და როგორ ჭრი ზედმეტს.",
  jupiter: "იუპიტერი ზრდისა და სამართლის პლანეტაა: სად გეძლევა მხარდაჭერა, როგორ ეძებ აზრს და რჩევას და რა გაფართოებს.",
  saturn: "სატურნი დროისა და სტრუქტურის პლანეტაა: სად იღებ პასუხისმგებლობას, სად გიწევს ნელა და მყარად შენება და სად გრძნობ სიმძიმეს.",
};
/** How a sign colours whatever planet stands in it (element, modality). */
export const SIGN_STYLE: Record<SignId, string> = {
  aries: "ვერძი ცეცხლოვანი და კარდინალური ნიშანია: აქ პლანეტა სწრაფად, პირდაპირ და პირველი მოქმედებს.",
  taurus: "კურო მიწიერი და ფიქსირებული ნიშანია: პლანეტა ნელა, მყარად და შეგრძნებებზე დაყრდნობით მუშაობს და მიღწეულის შენარჩუნება უნდა.",
  gemini: "ტყუპები ჰაეროვანი და ცვალებადი ნიშანია: პლანეტა ცნობისმოყვარე, მრავალმხრივი და სიტყვიერია და სწრაფად გადადის ერთი თემიდან მეორეზე.",
  cancer: "კირჩხიბი წყლის კარდინალური ნიშანია: პლანეტა გრძნობით, მზრუნველად და თავდაცვით მოქმედებს, უსაფრთხოებასა და ახლობლებზე ფიქრით.",
  leo: "ლომი ცეცხლოვანი და ფიქსირებული ნიშანია: პლანეტა გულუხვად, თავდაჯერებულად და თვალსაჩინოდ ვლინდება და ღირსებასა და აღიარებას ეძებს.",
  virgo: "ქალწული მიწიერი და ცვალებადი ნიშანია: პლანეტა დეტალებზე, ანალიზზე, სარგებელსა და სიზუსტეზე მუშაობს.",
  libra: "სასწორი ჰაეროვანი და კარდინალური ნიშანია: პლანეტა ბალანსს, სამართლიანობასა და პარტნიორობას ეძებს და გადაწყვეტილებას აწონ-დაწონის შემდეგ იღებს.",
  scorpio: "მორიელი წყლის ფიქსირებული ნიშანია: პლანეტა ღრმად, ინტენსიურად და ფარულად მოქმედებს, საქმეს ბოლომდე მიჰყავს და ადვილად არ ივიწყებს.",
  sagittarius: "მშვილდოსანი ცეცხლოვანი და ცვალებადი ნიშანია: პლანეტა აზრს, თავისუფლებასა და ჰორიზონტის გაფართოებას ეძებს, ხშირად გულწრფელად და პირდაპირ.",
  capricorn: "თხის რქა მიწიერი და კარდინალური ნიშანია: პლანეტა პრაქტიკულად, დისციპლინით და გრძელვადიანი მიზნისკენ მოქმედებს.",
  aquarius: "მერწყული ჰაეროვანი და ფიქსირებული ნიშანია: პლანეტა დამოუკიდებლად და პრინციპულად მუშაობს, ხშირად ჯგუფის ან იდეის სამსახურში.",
  pisces: "თევზები წყლის ცვალებადი ნიშანია: პლანეტა მგრძნობიარე, ინტუიციური და თანამგრძნობია, მაგრამ საზღვრები ბუნდოვანი აქვს.",
};
/** Essential dignity (synthesis §III). */
export const DIGNITY_TEXT = {
  domicile: "აქ პლანეტა საკუთარ სახლშია: თავის ბუნებას თავისუფლად და სრულად ავლენს.",
  exaltation: "აქ პლანეტა ამაღლებულია: პატივცემული სტუმარივითაა, მისი საუკეთესო თვისებები გამოკვეთილია, ზოგჯერ ცოტა გადაჭარბებითაც.",
  detriment: "აქ პლანეტა ზიანშია, საკუთარი სახლის საპირისპირო ნიშანში: უცხო გარემოში მუშაობს, ამიტომ მეტი ძალისხმევა და შეგნებული მიდგომა სჭირდება.",
  fall: "აქ პლანეტა დაცემაშია, ამაღლების საპირისპირო ნიშანში: მისი თვისებები ადვილად არ ვლინდება და მოგვიანებით, გამოცდილებით მწიფდება.",
  minor: "აქ პლანეტას მცირე ღირსება აქვს (ტრიპლიციტეტი, ტერმინი ან დეკანი): საშუალო ძალით მოქმედებს.",
  peregrine: "აქ პლანეტას არსებითი ღირსება არ აქვს, „მოხეტიალეა“: ბევრი რამ იმაზეა დამოკიდებული, ვისთან აქვს კავშირი რუკაში.",
} as const;
export const RETRO_TEXT = "პლანეტა რეტროგრადულია: მისი თემები უფრო შიგნით მიმდინარეობს, ხშირად გადახედვითა და საქმეებთან დაბრუნებით.";
/** Whole-sign house topics (synthesis §IV, gentle wording — no fear-inducing phrasing). */
export const HOUSE_TEXT: Record<number, string> = {
  1: "პირველ სახლში დგას, ანუ სხეულის, ხასიათისა და ცხოვრების დასაწყისის სფეროში: ეს პლანეტა შენს პიროვნებაში აშკარად ჩანს. ეს მერკურის „სიხარულის“ სახლია.",
  2: "მეორე სახლში დგას, ანუ ფულის, საკვებისა და რესურსების სფეროში: აქ ჩანს, როგორ შოულობ და იყენებ საშუალებებს.",
  3: "მესამე სახლში დგას, ანუ და-ძმების, მეზობლების, მოკლე გზების, წერილისა და სწავლის სფეროში. ეს მთვარის „სიხარულის“ სახლია.",
  4: "მეოთხე სახლში დგას, ანუ სახლის, ოჯახის, მამის, მიწისა და ფესვების სფეროში. ტრადიციით, აქ ჩანს „ყოველი საქმის დასასრულიც“.",
  5: "მეხუთე სახლში დგას, ანუ შვილების, სიამოვნების, შემოქმედებისა და თამაშის სფეროში. ეს ვენერას „სიხარულის“ სახლია.",
  6: "მეექვსე სახლში დგას, ანუ ყოველდღიური შრომის, ჯანმრთელობის რუტინისა და თანაშემწეების სფეროში. ეს მარსის „სიხარულის“ სახლია.",
  7: "მეშვიდე სახლში დგას, ანუ პარტნიორობის, ქორწინების, ხელშეკრულებებისა და ღია დაპირისპირების სფეროში.",
  8: "მერვე სახლში დგას, ანუ სხვისი ფულის, მემკვიდრეობისა და კრიზისების სფეროში: აქ პლანეტა ღრმა გარდაქმნებთან მუშაობს.",
  9: "მეცხრე სახლში დგას, ანუ შორი გზის, რწმენის, ფილოსოფიის, სამართლისა და უმაღლესი ცოდნის სფეროში. ეს მზის „სიხარულის“ სახლია.",
  10: "მეათე სახლში დგას, ანუ კარიერის, რეპუტაციის, ხელობისა და საზოგადოებრივი როლის სფეროში: ეს რუკის ყველაზე თვალსაჩინო ადგილია.",
  11: "მეთერთმეტე სახლში დგას, ანუ მეგობრების, მხარდამჭერების, იმედებისა და ჯგუფების სფეროში. ეს იუპიტერის „სიხარულის“ სახლია.",
  12: "მეთორმეტე სახლში დგას, ანუ განმარტოების, ფარული საქმეებისა და შინაგანი სამყაროს სფეროში: აქ პლანეტა ჩუმად, კულისებს მიღმა მუშაობს. ეს სატურნის „სიხარულის“ სახლია.",
};
/** Short themes used to phrase aspects. */
export const PLANET_THEME: Record<string, string> = {
  sun: "შენი ნება და ბირთვი", moon: "გრძნობები და მოთხოვნილებები", mercury: "აზროვნება და სიტყვა", venus: "სიყვარული და გემოვნება",
  mars: "მოქმედება და სიმამაცე", jupiter: "ზრდა და რწმენა", saturn: "პასუხისმგებლობა და დისციპლინა",
  uranus: "ცვლილება და დამოუკიდებლობა", neptune: "ოცნება და ინტუიცია", pluto: "ძალა და გარდაქმნა",
};
export const ASPECT_KA: Record<string, { name: string; text: string }> = {
  conjunction: { name: "შეერთება", text: "ორი პლანეტა ერთად მოქმედებს: მათი თემები ერთმანეთში ირევა და ერთ ძალად იქცევა." },
  sextile: { name: "სექსტილი", text: "მეგობრული კავშირია: შესაძლებლობა, რომელიც მცირე ძალისხმევით ადვილად ხორციელდება." },
  square: { name: "კვადრატი", text: "დაძაბული კავშირია: შინაგანი წინააღმდეგობა, რომელიც მოქმედებისკენ გიბიძგებს და ზრდის წყაროა." },
  trine: { name: "ტრიგონი", text: "ჰარმონიული კავშირია: ეს ორი ძალა ბუნებრივად ეხმარება ერთმანეთს, ზოგჯერ იმდენად ადვილად, რომ მას ვერც კი ამჩნევ." },
  opposition: { name: "ოპოზიცია", text: "საპირისპირო მხარეებია: ორ ძალას შორის ბალანსი უნდა იპოვო, ხშირად სხვა ადამიანებთან ურთიერთობის გზით." },
};
export const APPLYING_TEXT = { yes: "ასპექტი ჯერ ფორმირდება (მიახლოებადია), ამიტომ მისი თემა ცხოვრებაში უფრო აქტიურად იკვეთება.", no: "ასპექტი უკვე იშლება (დაშორებადია): მისი თემა უფრო ნაცნობი და გამოცდილია." };

type Pack = {
  loc: Record<SignId, string>; planet: Record<string, string>; core: Record<string, string>; style: Record<SignId, string>;
  dignity: Record<keyof typeof DIGNITY_TEXT, string>; retro: string; house: Record<number, string>; theme: Record<string, string>;
  aspect: Record<string, { name: string; text: string }>; applying: { yes: string; no: string };
  houseTitle: (n: number) => string; meet: (a: string, b: string) => string;
};
const KA: Pack = {
  loc: SIGN_LOC, planet: PLANET_KA, core: PLANET_CORE, style: SIGN_STYLE, dignity: DIGNITY_TEXT, retro: RETRO_TEXT, house: HOUSE_TEXT,
  theme: PLANET_THEME, aspect: ASPECT_KA, applying: APPLYING_TEXT,
  houseTitle: (n) => `${n === 1 ? "1-ლი" : `მე-${n}`} სახლი`, meet: (a, b) => `ერთმანეთს ხვდება ორი თემა: „${a}“ და „${b}“.`,
};
const ORD_EN = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];
const EN: Pack = {
  loc: { aries: "in Aries", taurus: "in Taurus", gemini: "in Gemini", cancer: "in Cancer", leo: "in Leo", virgo: "in Virgo", libra: "in Libra", scorpio: "in Scorpio", sagittarius: "in Sagittarius", capricorn: "in Capricorn", aquarius: "in Aquarius", pisces: "in Pisces" },
  planet: { sun: "The Sun", moon: "The Moon", mercury: "Mercury", venus: "Venus", mars: "Mars", jupiter: "Jupiter", saturn: "Saturn", uranus: "Uranus", neptune: "Neptune", pluto: "Pluto" },
  core: {
    sun: "The Sun is your core and life force: what you shine with and what you want to be known for.",
    moon: "The Moon is your feelings, body and daily rhythm: what calms you and how you respond to your surroundings.",
    mercury: "Mercury is the planet of understanding: how you think, learn, speak, write and negotiate.",
    venus: "Venus is the planet of desire and accord: what you love, what seems beautiful to you, how you draw close to people and create harmony.",
    mars: "Mars is the planet of action and courage: how you fight, how you defend yourself and your boundaries, how you take risks and cut away what is superfluous.",
    jupiter: "Jupiter is the planet of growth and justice: where you find support, how you seek meaning and counsel, and what expands you.",
    saturn: "Saturn is the planet of time and structure: where you take on responsibility, where you must build slowly and solidly, and where you feel weight.",
  },
  style: {
    aries: "Aries is a fiery, cardinal sign: here a planet acts quickly, directly and first.",
    taurus: "Taurus is an earthy, fixed sign: a planet works slowly and steadily, relying on the senses, and wants to keep what it has gained.",
    gemini: "Gemini is an airy, mutable sign: a planet is curious, versatile and verbal, and moves quickly from one topic to the next.",
    cancer: "Cancer is a cardinal water sign: a planet acts through feeling, with care and self-protection, thinking of safety and of those close to it.",
    leo: "Leo is a fiery, fixed sign: a planet shows itself generously, confidently and visibly, seeking dignity and recognition.",
    virgo: "Virgo is an earthy, mutable sign: a planet works on details, analysis, usefulness and precision.",
    libra: "Libra is an airy, cardinal sign: a planet seeks balance, fairness and partnership, and decides only after weighing things up.",
    scorpio: "Scorpio is a fixed water sign: a planet acts deeply, intensely and privately, sees things through and does not easily forget.",
    sagittarius: "Sagittarius is a fiery, mutable sign: a planet seeks meaning, freedom and wider horizons, often frankly and directly.",
    capricorn: "Capricorn is an earthy, cardinal sign: a planet acts practically, with discipline, towards long-term goals.",
    aquarius: "Aquarius is an airy, fixed sign: a planet works independently and on principle, often in the service of a group or an idea.",
    pisces: "Pisces is a mutable water sign: a planet is sensitive, intuitive and compassionate, but its boundaries are blurred.",
  },
  dignity: {
    domicile: "Here the planet is in its own house: it expresses its nature freely and fully.",
    exaltation: "Here the planet is exalted: like an honoured guest, its best qualities stand out, sometimes a little exaggerated.",
    detriment: "Here the planet is in detriment, in the sign opposite its own house: it works in unfamiliar surroundings and needs more effort and a conscious approach.",
    fall: "Here the planet is in its fall, opposite its exaltation: its qualities do not show easily and mature later, with experience.",
    minor: "Here the planet has a minor dignity (triplicity, term or face): it acts with moderate strength.",
    peregrine: "Here the planet has no essential dignity; it is “peregrine”: much depends on the planets it is connected with in the chart.",
  },
  retro: "The planet is retrograde: its themes unfold more inwardly, often through review and returning to matters.",
  house: {
    1: "stands in the 1st house, the field of the body, character and the beginning of life: this planet shows clearly in your personality. It is Mercury's house of joy.",
    2: "stands in the 2nd house, the field of money, food and resources: it shows how you earn and use your means.",
    3: "stands in the 3rd house, the field of siblings, neighbours, short journeys, letters and learning. It is the Moon's house of joy.",
    4: "stands in the 4th house, the field of home, family, the father, land and roots. By tradition it also shows “the end of every matter”.",
    5: "stands in the 5th house, the field of children, pleasure, creativity and play. It is Venus's house of joy.",
    6: "stands in the 6th house, the field of daily work, health routines and helpers. It is Mars's house of joy.",
    7: "stands in the 7th house, the field of partnership, marriage, contracts and open opposition.",
    8: "stands in the 8th house, the field of other people's money, inheritance and crises: here the planet works with deep transformations.",
    9: "stands in the 9th house, the field of long journeys, faith, philosophy, law and higher learning. It is the Sun's house of joy.",
    10: "stands in the 10th house, the field of career, reputation, craft and public role: the most visible place in the chart.",
    11: "stands in the 11th house, the field of friends, supporters, hopes and groups. It is Jupiter's house of joy.",
    12: "stands in the 12th house, the field of solitude, hidden matters and the inner world: here the planet works quietly, behind the scenes. It is Saturn's house of joy.",
  },
  theme: { sun: "your will and core", moon: "feelings and needs", mercury: "thought and speech", venus: "love and taste", mars: "action and courage", jupiter: "growth and faith", saturn: "responsibility and discipline", uranus: "change and independence", neptune: "dreams and intuition", pluto: "power and transformation" },
  aspect: {
    conjunction: { name: "conjunction", text: "The two planets act together: their themes blend into one force." },
    sextile: { name: "sextile", text: "A friendly link: an opportunity that is realised easily with a little effort." },
    square: { name: "square", text: "A tense link: an inner contradiction that pushes you to act and becomes a source of growth." },
    trine: { name: "trine", text: "A harmonious link: these two forces naturally help each other, sometimes so easily that you hardly notice it." },
    opposition: { name: "opposition", text: "Opposite sides: you need to find a balance between two forces, often through your relationships with other people." },
  },
  applying: { yes: "The aspect is still forming (applying), so its theme stands out more actively in life.", no: "The aspect is already separating: its theme is more familiar and already lived through." },
  houseTitle: (n) => `${ORD_EN[n]} house`, meet: (a, b) => `Two themes meet here: “${a}” and “${b}”.`,
};
const ORD_RU = ["", "1-й", "2-й", "3-й", "4-й", "5-й", "6-й", "7-й", "8-й", "9-й", "10-й", "11-й", "12-й"];
const RU: Pack = {
  loc: { aries: "в Овне", taurus: "в Тельце", gemini: "в Близнецах", cancer: "в Раке", leo: "во Льве", virgo: "в Деве", libra: "в Весах", scorpio: "в Скорпионе", sagittarius: "в Стрельце", capricorn: "в Козероге", aquarius: "в Водолее", pisces: "в Рыбах" },
  planet: { sun: "Солнце", moon: "Луна", mercury: "Меркурий", venus: "Венера", mars: "Марс", jupiter: "Юпитер", saturn: "Сатурн", uranus: "Уран", neptune: "Нептун", pluto: "Плутон" },
  core: {
    sun: "Солнце — твоё ядро и жизненная сила: то, чем ты светишь и за что хочешь, чтобы тебя знали.",
    moon: "Луна — твои чувства, тело и повседневный ритм: что тебя успокаивает и как ты откликаешься на окружение.",
    mercury: "Меркурий — планета понимания: как ты думаешь, учишься, говоришь, пишешь и ведёшь переговоры.",
    venus: "Венера — планета желания и согласия: что ты любишь, что кажется тебе красивым, как ты сближаешься с людьми и создаёшь гармонию.",
    mars: "Марс — планета действия и смелости: как ты борешься, защищаешь себя и свои границы, рискуешь и отсекаешь лишнее.",
    jupiter: "Юпитер — планета роста и справедливости: где ты находишь поддержку, как ищешь смысл и совет и что тебя расширяет.",
    saturn: "Сатурн — планета времени и структуры: где ты берёшь ответственность, где приходится строить медленно и прочно и где ты чувствуешь тяжесть.",
  },
  style: {
    aries: "Овен — огненный кардинальный знак: здесь планета действует быстро, прямо и первой.",
    taurus: "Телец — земной фиксированный знак: планета работает медленно и устойчиво, опираясь на ощущения, и хочет сохранить достигнутое.",
    gemini: "Близнецы — воздушный мутабельный знак: планета любознательна, разностороння и словоохотлива и быстро переходит от темы к теме.",
    cancer: "Рак — кардинальный водный знак: планета действует через чувство, заботливо и с самозащитой, думая о безопасности и близких.",
    leo: "Лев — огненный фиксированный знак: планета проявляется щедро, уверенно и заметно, ища достоинства и признания.",
    virgo: "Дева — земной мутабельный знак: планета работает с деталями, анализом, пользой и точностью.",
    libra: "Весы — воздушный кардинальный знак: планета ищет равновесия, справедливости и партнёрства и решает, только всё взвесив.",
    scorpio: "Скорпион — фиксированный водный знак: планета действует глубоко, интенсивно и скрыто, доводит дело до конца и нелегко забывает.",
    sagittarius: "Стрелец — огненный мутабельный знак: планета ищет смысла, свободы и широких горизонтов, часто откровенно и прямо.",
    capricorn: "Козерог — земной кардинальный знак: планета действует практично, дисциплинированно, ради долгосрочной цели.",
    aquarius: "Водолей — воздушный фиксированный знак: планета работает независимо и принципиально, часто на службе группе или идее.",
    pisces: "Рыбы — мутабельный водный знак: планета чувствительна, интуитивна и сострадательна, но её границы размыты.",
  },
  dignity: {
    domicile: "Здесь планета в своей обители: она проявляет свою природу свободно и полностью.",
    exaltation: "Здесь планета в экзальтации: как почётный гость, её лучшие качества выделяются, иногда с некоторым преувеличением.",
    detriment: "Здесь планета в изгнании, в знаке, противоположном своей обители: она работает в чужой обстановке, и ей нужно больше усилий и осознанности.",
    fall: "Здесь планета в падении, напротив своей экзальтации: её качества проявляются нелегко и созревают позже, с опытом.",
    minor: "Здесь у планеты малое достоинство (триплицитет, термы или фас): она действует со средней силой.",
    peregrine: "Здесь у планеты нет эссенциального достоинства, она «перегрин»: многое зависит от того, с кем она связана в карте.",
  },
  retro: "Планета ретроградна: её темы разворачиваются больше внутри, часто через пересмотр и возвращение к делам.",
  house: {
    1: "стоит в 1-м доме — в сфере тела, характера и начала жизни: эта планета ясно видна в твоей личности. Это дом радости Меркурия.",
    2: "стоит во 2-м доме — в сфере денег, пищи и ресурсов: здесь видно, как ты добываешь и используешь средства.",
    3: "стоит в 3-м доме — в сфере братьев и сестёр, соседей, коротких поездок, писем и учёбы. Это дом радости Луны.",
    4: "стоит в 4-м доме — в сфере дома, семьи, отца, земли и корней. По традиции здесь виден и «конец всякого дела».",
    5: "стоит в 5-м доме — в сфере детей, удовольствий, творчества и игры. Это дом радости Венеры.",
    6: "стоит в 6-м доме — в сфере повседневного труда, режима здоровья и помощников. Это дом радости Марса.",
    7: "стоит в 7-м доме — в сфере партнёрства, брака, договоров и открытого противостояния.",
    8: "стоит в 8-м доме — в сфере чужих денег, наследства и кризисов: здесь планета работает с глубокими преобразованиями.",
    9: "стоит в 9-м доме — в сфере дальних путешествий, веры, философии, права и высшего знания. Это дом радости Солнца.",
    10: "стоит в 10-м доме — в сфере карьеры, репутации, ремесла и общественной роли: это самое заметное место карты.",
    11: "стоит в 11-м доме — в сфере друзей, сторонников, надежд и групп. Это дом радости Юпитера.",
    12: "стоит в 12-м доме — в сфере уединения, скрытых дел и внутреннего мира: здесь планета работает тихо, за кулисами. Это дом радости Сатурна.",
  },
  theme: { sun: "твоя воля и ядро", moon: "чувства и потребности", mercury: "мышление и слово", venus: "любовь и вкус", mars: "действие и смелость", jupiter: "рост и вера", saturn: "ответственность и дисциплина", uranus: "перемены и независимость", neptune: "мечта и интуиция", pluto: "сила и преображение" },
  aspect: {
    conjunction: { name: "соединение", text: "Две планеты действуют вместе: их темы сливаются в одну силу." },
    sextile: { name: "секстиль", text: "Дружеская связь: возможность, которая легко реализуется при небольшом усилии." },
    square: { name: "квадрат", text: "Напряжённая связь: внутреннее противоречие, которое толкает к действию и становится источником роста." },
    trine: { name: "трин", text: "Гармоничная связь: эти две силы естественно помогают друг другу, иногда так легко, что ты этого почти не замечаешь." },
    opposition: { name: "оппозиция", text: "Противоположные стороны: нужно найти равновесие между двумя силами, часто через отношения с другими людьми." },
  },
  applying: { yes: "Аспект ещё формируется (сходящийся), поэтому его тема активнее проявляется в жизни.", no: "Аспект уже расходится: его тема более знакома и прожита." },
  houseTitle: (n) => `${ORD_RU[n]} дом`, meet: (a, b) => `Здесь встречаются две темы: «${a}» и «${b}».`,
};
const PACKS: Record<Lang, Pack> = { ka: KA, en: EN, ru: RU };
/** "<Planet> stands in the Nth house, …" in the given language. */
export const housePhrase = (id: string, house: number, lang: Lang = "ka") => `${PACKS[lang].planet[id]} ${PACKS[lang].house[house]}`;

export interface PlacementInput { id: string; sign: SignId; house: number | null; retrograde: boolean; dignity?: { domicile: boolean; exaltation: boolean; detriment: boolean; fall: boolean; triplicity: boolean; term: boolean; face: boolean } }

/** One paragraph pair for a planet in its sign (and house when the birth time is known). */
export function placementText(p: PlacementInput, lang: Lang = "ka"): { title: string; body: string[] } | null {
  const P = PACKS[lang], name = P.planet[p.id], core = P.core[p.id];
  if (!name || !core) return null;
  const d = p.dignity;
  const dig = !d ? null : d.domicile ? P.dignity.domicile : d.exaltation ? P.dignity.exaltation : d.detriment ? P.dignity.detriment
    : d.fall ? P.dignity.fall : d.triplicity || d.term || d.face ? P.dignity.minor : P.dignity.peregrine;
  const body = [[core, P.style[p.sign], dig, p.retrograde ? P.retro : null].filter(Boolean).join(" ")];
  if (p.house) body.push(`${name} ${P.house[p.house]}`);
  return { title: `${name} ${P.loc[p.sign]}${p.house ? ` · ${P.houseTitle(p.house)}` : ""}`, body };
}

/** One short paragraph for a major aspect. */
export function aspectText(a: { a: string; b: string; type: string; orb: number; applying: boolean }, lang: Lang = "ka"): { title: string; body: string } | null {
  const P = PACKS[lang], A = P.planet[a.a], B = P.planet[a.b], asp = P.aspect[a.type];
  if (!A || !B || !asp) return null;
  return {
    title: `${A} — ${asp.name} — ${B} (${a.orb.toFixed(1)}°)`,
    body: `${P.meet(P.theme[a.a], P.theme[a.b])} ${asp.text} ${a.applying ? P.applying.yes : P.applying.no}`,
  };
}
