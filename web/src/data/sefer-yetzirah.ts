/**
 * The 22 letters in Sefer Yetzirah, Saadia's recension (books/Kabbalah&gematria/saadia.pdf, chapters VII–VIII):
 * three mothers, seven doubles, twelve simples, and what "was formed" with each letter.
 * Note: the planet order of the doubles differs between recensions (Saadia, Gra, Golden Dawn); we show Saadia's here
 * and the Golden Dawn path separately on the page — never merged.
 */
import type { Lang } from "@/lib/i18n";

type T3 = Record<Lang, string>;
const t = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
export type LetterGroup = "mother" | "double" | "simple";
export interface SYLetter { char: string; name: string; group: LetterGroup; formed: T3; body: T3; pair?: T3; day?: T3; month?: T3 }

export const SY_LETTERS: SYLetter[] = [
  { char: "א", name: "Alef", group: "mother", formed: t("სული-ქარი, ჰაერი, გარდამავალი სეზონი", "spirit-wind, air, the between-season", "дух-ветер, воздух, межсезонье"), body: t("მკერდი, ენა", "the chest, the tongue", "грудь, язык") },
  { char: "ב", name: "Bet", group: "double", formed: t("სატურნი", "Saturn", "Сатурн"), day: t("შაბათი (საბატი)", "the Sabbath", "суббота (шаббат)"), body: t("პირი", "the mouth", "рот"), pair: t("სიცოცხლე და სიკვდილი", "life and death", "жизнь и смерть") },
  { char: "ג", name: "Gimel", group: "double", formed: t("იუპიტერი", "Jupiter", "Юпитер"), day: t("კვირა", "Sunday", "воскресенье"), body: t("მარჯვენა თვალი", "the right eye", "правый глаз"), pair: t("მშვიდობა და ზიანი", "peace and harm", "мир и вред") },
  { char: "ד", name: "Dalet", group: "double", formed: t("მარსი", "Mars", "Марс"), day: t("ორშაბათი", "Monday", "понедельник"), body: t("მარცხენა თვალი", "the left eye", "левый глаз"), pair: t("სიბრძნე და სისულელე", "wisdom and foolishness", "мудрость и глупость") },
  { char: "ה", name: "He", group: "simple", formed: t("ვერძი", "Aries", "Овен"), month: t("ნისანი", "Nisan", "Нисан"), body: t("ღვიძლი", "the liver", "печень"), pair: t("მხედველობა და სიბრმავე", "vision and blindness", "зрение и слепота") },
  { char: "ו", name: "Vav", group: "simple", formed: t("კურო", "Taurus", "Телец"), month: t("იიარი", "Iyyar", "Ияр"), body: t("ელენთა", "the spleen", "селезёнка"), pair: t("სმენა და სიყრუე", "hearing and deafness", "слух и глухота") },
  { char: "ז", name: "Zayin", group: "simple", formed: t("ტყუპები", "Gemini", "Близнецы"), month: t("სივანი", "Sivan", "Сиван"), body: t("ნაღველი", "the gall", "жёлчь"), pair: t("ყნოსვა და მისი დაკარგვა", "smell and its loss", "обоняние и его утрата") },
  { char: "ח", name: "Het", group: "simple", formed: t("კირჩხიბი", "Cancer", "Рак"), month: t("თამუზი", "Tammuz", "Тамуз"), body: t("ნაწლავი", "the intestine", "кишка"), pair: t("სიტყვა და დუმილი", "speech and silence", "слово и молчание") },
  { char: "ט", name: "Tet", group: "simple", formed: t("ლომი", "Leo", "Лев"), month: t("აბი", "Av", "Ав"), body: t("მარჯვენა თირკმელი", "the right kidney", "правая почка"), pair: t("ჭამა და შიმშილი", "eating and hunger", "еда и голод") },
  { char: "י", name: "Yod", group: "simple", formed: t("ქალწული", "Virgo", "Дева"), month: t("ელული", "Elul", "Элул"), body: t("მარცხენა თირკმელი", "the left kidney", "левая почка"), pair: t("შეუღლება და მისი დაკარგვა", "union and its loss", "соитие и его утрата") },
  { char: "כ", name: "Kaf", group: "double", formed: t("მზე", "the Sun", "Солнце"), day: t("სამშაბათი", "Tuesday", "вторник"), body: t("მარჯვენა ნესტო", "the right nostril", "правая ноздря"), pair: t("სიმდიდრე და სიღარიბე", "wealth and poverty", "богатство и бедность") },
  { char: "ל", name: "Lamed", group: "simple", formed: t("სასწორი", "Libra", "Весы"), month: t("თიშრი", "Tishri", "Тишрей"), body: t("ნაწლავები", "the intestines", "кишечник"), pair: t("მოქმედება და უძლურება", "acting and impotence", "действие и бессилие") },
  { char: "מ", name: "Mem", group: "mother", formed: t("წყალი, მიწა, სიცივე", "water, earth, cold", "вода, земля, холод"), body: t("მუცელი", "the belly", "живот"), pair: t("ბრალის სასწორი", "the scale of guilt", "чаша вины") },
  { char: "נ", name: "Nun", group: "simple", formed: t("მორიელი", "Scorpio", "Скорпион"), month: t("მარხეშვანი", "Marheshvan", "Мархешван"), body: t("საყლაპავი", "the gullet", "пищевод"), pair: t("სიარული და კოჭლობა", "walking and limping", "ходьба и хромота") },
  { char: "ס", name: "Samekh", group: "simple", formed: t("მშვილდოსანი", "Sagittarius", "Стрелец"), month: t("ქისლევი", "Kislev", "Кислев"), body: t("მარჯვენა ხელი", "the right hand", "правая рука"), pair: t("რისხვა და რწმენის დაკარგვა", "rage and loss of faith", "гнев и утрата веры") },
  { char: "ע", name: "Ayin", group: "simple", formed: t("თხის რქა", "Capricorn", "Козерог"), month: t("ტევეთი", "Tevet", "Тевет"), body: t("მარცხენა ხელი", "the left hand", "левая рука"), pair: t("სიცილი და მისი დაკარგვა", "laughter and its loss", "смех и его утрата") },
  { char: "פ", name: "Pe", group: "double", formed: t("ვენერა", "Venus", "Венера"), day: t("ოთხშაბათი", "Wednesday", "среда"), body: t("მარცხენა ნესტო", "the left nostril", "левая ноздря"), pair: t("ნაყოფიერება და უნაყოფობა", "fertility and barrenness", "плодородие и бесплодие") },
  { char: "צ", name: "Tsadi", group: "simple", formed: t("მერწყული", "Aquarius", "Водолей"), month: t("შვატი", "Shvat", "Шват"), body: t("მარჯვენა ფეხი", "the right foot", "правая стопа"), pair: t("ფიქრი და გულის დაკარგვა", "thinking and loss of heart", "мысль и утрата сердца") },
  { char: "ק", name: "Qof", group: "simple", formed: t("თევზები", "Pisces", "Рыбы"), month: t("ადარი", "Adar", "Адар"), body: t("მარცხენა ფეხი", "the left foot", "левая стопа"), pair: t("ძილი და მოდუნება", "sleep and languor", "сон и томление") },
  { char: "ר", name: "Resh", group: "double", formed: t("მერკური", "Mercury", "Меркурий"), day: t("ხუთშაბათი", "Thursday", "четверг"), body: t("მარჯვენა ყური", "the right ear", "правое ухо"), pair: t("მადლი და სიმახინჯე", "grace and ugliness", "благодать и уродство") },
  { char: "ש", name: "Shin", group: "mother", formed: t("ცეცხლი, ცა, სიცხე", "fire, heaven, heat", "огонь, небо, жар"), body: t("თავი", "the head", "голова"), pair: t("უმანკოების სასწორი", "the scale of innocence", "чаша невинности") },
  { char: "ת", name: "Tav", group: "double", formed: t("მთვარე", "the Moon", "Луна"), day: t("პარასკევი", "Friday", "пятница"), body: t("მარცხენა ყური", "the left ear", "левое ухо"), pair: t("ბატონობა და მონობა", "dominion and slavery", "господство и рабство") },
];

export const GROUP_NAME: Record<LetterGroup, T3> = {
  mother: t("სამი დედა", "three mothers", "три матери"), double: t("შვიდი ორმაგი", "seven doubles", "семь двойных"), simple: t("თორმეტი მარტივი", "twelve simples", "двенадцать простых"),
};
