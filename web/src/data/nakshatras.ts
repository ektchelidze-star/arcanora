/**
 * The 27 nakshatras — symbol, deity, nature (gana), primary motivation and animal.
 * Source: Dennis M. Harness, The Nakshatras: The Lunar Mansions of Vedic Astrology (1999), the "at a Glance"
 * page of each chapter (PDF p. 33 + 4·(n−1)) and the chapter text where the OCR of that page was incomplete
 * (Krittika p. 39, Pushya p. 59, Swati p. 87, Mula p. 103, Shravana p. 115, Dhanishtha p. 119, Rohini p. 45).
 * Our translation and condensation; the ruling planet comes from the engine (Vimshottari order).
 */
import type { Lang } from "@/lib/i18n";

type T3 = Record<Lang, string>;
const t = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
export type Gana = "deva" | "manushya" | "rakshasa";
export type Motivation = "dharma" | "artha" | "kama" | "moksha";

export interface NakshatraInfo { symbol: T3; deity: T3; gana: Gana; motivation: Motivation; animal: T3; page: number }

export const GANA_NAME: Record<Gana, T3> = {
  deva: t("დევა (ღვთაებრივი)", "Deva (divine)", "Дэва (божественная)"),
  manushya: t("მანუშია (ადამიანური)", "Manushya (human)", "Манушья (человеческая)"),
  rakshasa: t("რაკშასა (დემონური)", "Rakshasa (demonic)", "Ракшаса (демоническая)"),
};
export const MOTIVATION_NAME: Record<Motivation, T3> = {
  dharma: t("დჰარმა — სწორი ქმედება", "Dharma — right action", "Дхарма — праведное действие"),
  artha: t("არტჰა — მატერიალური კეთილდღეობა", "Artha — prosperity", "Артха — благосостояние"),
  kama: t("კამა — სურვილი", "Kama — desire", "Кама — желание"),
  moksha: t("მოკშა — სულიერი განთავისუფლება", "Moksha — liberation", "Мокша — освобождение"),
};

const N = (symbol: T3, deity: T3, gana: Gana, motivation: Motivation, animal: T3, page = 0): NakshatraInfo => ({ symbol, deity, gana, motivation, animal, page });

const LIST: NakshatraInfo[] = [
  N(t("ცხენის თავი", "Horse's head", "Голова коня"), t("აშვინები — ღვთაებრივი მკურნალი ტყუპები", "the Ashwini Kumars, divine twin healers", "Ашвины — божественные близнецы-целители"), "deva", "dharma", t("ულაყი", "male horse", "конь")),
  N(t("იონი", "Yoni", "Йони"), t("იამა — სიკვდილის ღმერთი", "Yama, god of death", "Яма — бог смерти"), "manushya", "artha", t("მამალი სპილო", "male elephant", "слон")),
  N(t("ალი ან სამართებელი", "Flame or razor", "Пламя или бритва"), t("აგნი — ცეცხლის ღმერთი", "Agni, god of fire", "Агни — бог огня"), "rakshasa", "kama", t("დედალი ცხვარი", "female sheep", "овца"), 39),
  N(t("ურემი, ეტლი, ტაძარი", "Ox-cart, chariot, temple", "Повозка, колесница, храм"), t("პრაჯაპატი (ბრაჰმა) — შემოქმედი", "Prajapati (Brahma), the Creator", "Праджапати (Брахма) — Творец"), "manushya", "moksha", t("მამალი გველი", "male serpent", "змей")),
  N(t("ანტილოპის თავი", "Antelope's head", "Голова антилопы"), t("სომა — მთვარის ღმერთი", "Soma, the Moon god", "Сома — бог Луны"), "deva", "moksha", t("დედალი გველი", "female serpent", "змея")),
  N(t("ადამიანის თავი, ცრემლი", "Human head, teardrop", "Голова человека, слеза"), t("რუდრა — ქარიშხლების ღმერთი", "Rudra, lord of storms", "Рудра — владыка бурь"), "manushya", "kama", t("ძუ ძაღლი", "female dog", "собака")),
  N(t("მშვილდი და კაპარჭი", "Bow and quiver", "Лук и колчан"), t("ადიტი — ღმერთების დედა", "Aditi, mother of the gods", "Адити — мать богов"), "deva", "artha", t("კატა", "female cat", "кошка")),
  N(t("ძროხის ცური", "Cow's udder", "Вымя коровы"), t("ბრიჰასპატი — წმინდა სიტყვის მბრძანებელი", "Brihaspati, lord of sacred speech", "Брихаспати — владыка священной речи"), "deva", "dharma", t("ვერძი", "ram", "баран"), 59),
  N(t("დახვეული გველი", "Coiled serpent", "Свернувшийся змей"), t("ნაგები — გველების მეფე", "the Nagas, the serpent king", "Наги — царь змей"), "rakshasa", "dharma", t("მამალი კატა", "male cat", "кот")),
  N(t("პალანკინი", "Palanquin", "Паланкин"), t("პიტრები — წინაპრები", "the Pitris, the ancestors", "Питри — предки"), "rakshasa", "artha", t("მამალი ვირთხა", "male rat", "крыса (самец)")),
  N(t("ჰამაკი, საწოლის წინა ფეხები", "Hammock, front legs of a bed", "Гамак, передние ножки ложа"), t("ბჰაგა — კეთილი ბედის ღმერთი", "Bhaga, god of good fortune", "Бхага — бог удачи"), "manushya", "kama", t("დედალი ვირთხა", "female rat", "крыса (самка)")),
  N(t("საწოლი, საწოლის ფეხები", "Bed or legs of a cot", "Ложе или ножки кровати"), t("არიამანი — მფარველობის ღმერთი", "Aryaman, god of patronage", "Арьяман — бог покровительства"), "manushya", "moksha", t("ხარი", "bull", "бык")),
  N(t("ხელისგული", "Palm of the hand", "Ладонь"), t("სავიტარი — მზის ღმერთი", "Savitar, the Sun god", "Савитар — бог Солнца"), "deva", "moksha", t("ფური კამეჩი", "female buffalo", "буйволица")),
  N(t("მარგალიტი, ბრწყინვალე ძვირფასი ქვა", "Pearl or bright jewel", "Жемчужина или яркий камень"), t("ტვაშტარი — ზეციური ხუროთმოძღვარი", "Tvashtar, the celestial architect", "Тваштар — небесный зодчий"), "rakshasa", "kama", t("ვეფხვი (ძუ)", "female tiger", "тигрица")),
  N(t("მარჯანი", "Coral", "Коралл"), t("ვაიუ — ქარის ღმერთი", "Vayu, god of the wind", "Ваю — бог ветра"), "deva", "artha", t("მამალი კამეჩი", "male buffalo", "буйвол"), 87),
  N(t("თაღი, მეთუნის ბორბალი", "Archway, potter's wheel", "Арка, гончарный круг"), t("ინდრა და აგნი", "Indra and Agni", "Индра и Агни"), "rakshasa", "dharma", t("ვეფხვი", "male tiger", "тигр")),
  N(t("ლოტოსი, თაღი", "Lotus, archway", "Лотос, арка"), t("მიტრა — მეგობრობის ღმერთი", "Mitra, god of friendship", "Митра — бог дружбы"), "deva", "dharma", t("ირემი (ძუ)", "female deer", "олениха")),
  N(t("საყურე, ქოლგა", "Earring, umbrella", "Серьга, зонт"), t("ინდრა — ღმერთების მეფე", "Indra, king of the gods", "Индра — царь богов"), "rakshasa", "artha", t("ირემი", "male deer", "олень")),
  N(t("შეკრული ფესვები", "Tied bunch of roots", "Связка корней"), t("ნირრიტი — დაშლის ქალღმერთი", "Nirriti, goddess of dissolution", "Ниррити — богиня распада"), "rakshasa", "kama", t("ძაღლი", "male dog", "пёс"), 103),
  N(t("მარაო, საცერი", "Fan, winnowing basket", "Веер, веялка"), t("აპასი — წყლის ღვთაება", "Apas, the waters", "Апас — воды"), "manushya", "moksha", t("მამალი მაიმუნი", "male monkey", "обезьяна (самец)")),
  N(t("სპილოს ეშვი", "Elephant's tusk", "Бивень слона"), t("ათი ვიშვადევა — საყოველთაო ღმერთები", "the ten Vishvadevas, universal gods", "Десять Вишвадев — всеобщие боги"), "manushya", "moksha", t("მანგუსტი", "male mongoose", "мангуст")),
  N(t("ყური, სამი ნაკვალევი", "An ear, three footprints", "Ухо, три следа"), t("ვიშნუ — შემნახველი", "Vishnu, the preserver", "Вишну — хранитель"), "deva", "artha", t("დედალი მაიმუნი", "female monkey", "обезьяна (самка)"), 115),
  N(t("მუსიკალური დოლი", "Musical drum", "Барабан"), t("რვა ვასუ — სიუხვის ღმერთები", "the eight Vasus, gods of abundance", "Восемь Васу — боги изобилия"), "rakshasa", "dharma", t("ლომი (ძუ)", "female lion", "львица"), 119),
  N(t("ცარიელი წრე", "Empty circle", "Пустой круг"), t("ვარუნა — წყლების ღმერთი", "Varuna, god of the waters", "Варуна — бог вод"), "rakshasa", "dharma", t("ფაშატი", "female horse", "кобыла")),
  N(t("მახვილი, ორსახიანი კაცი", "Sword, two-faced man", "Меч, двуликий человек"), t("აჯა ეკაპადა — ცალფეხა თხა", "Aja Ekapada, the one-footed goat", "Аджа Экапада — одноногий козёл"), "manushya", "artha", t("ლომი", "male lion", "лев")),
  N(t("საწოლის უკანა ფეხები, ტყუპები", "Back legs of a bed, twins", "Задние ножки ложа, близнецы"), t("აჰირბუდჰნია — სიღრმის გველი", "Ahirbudhnya, serpent of the deep", "Ахирбудхнья — змей глубин"), "manushya", "kama", t("ფური", "female cow", "корова")),
  N(t("დოლი, თევზი", "Drum, fish", "Барабан, рыба"), t("პუშანი — მკვებავი", "Pushan, the nourisher", "Пушан — питатель"), "deva", "moksha", t("სპილო (ძუ)", "female elephant", "слониха")),
];

export const NAKSHATRA_INFO: NakshatraInfo[] = LIST.map((x, i) => ({ ...x, page: x.page || 33 + 4 * i }));
