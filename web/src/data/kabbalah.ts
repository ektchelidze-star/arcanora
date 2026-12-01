/**
 * The ten Sefirot (Phase II module 01, 2026-12-01).
 * Jewish Kabbalah layer: Gershom Scholem, *Kabbalah* (1974), pp. 106–109 (books/Kabbalah&gematria):
 *   names and their meanings (from 1 Chronicles 29:11), the body image of the Zohar (Shi'ur Komah), the three
 *   columns, Azriel's triads (intellectual / psychic / natural) and the divine names.
 * Hermetic Qabalah layer (kept separate): the Golden Dawn planetary attributions (Crowley, 777; Regardie,
 *   The Tree of Life) — a 19th–20th-century Western esoteric system, not Jewish tradition.
 */
import type { Lang } from "@/lib/i18n";

type T3 = Record<Lang, string>;
const t = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

export interface Sefirah {
  id: string; n: number; hebrew: string; translit: string; meaning: T3;
  alt?: { hebrew: string; translit: string; meaning: T3 };
  divineName: string; body: T3; column: "right" | "left" | "middle"; triad: "intellectual" | "psychic" | "natural" | null;
  planet: string; // Golden Dawn
}

export const SEFIROT: Sefirah[] = [
  { id: "kether", n: 1, hebrew: "כתר", translit: "Keter (Keter Elyon)", meaning: t("უზენაესი გვირგვინი", "the supreme crown", "высший венец"),
    divineName: "Ehyeh", body: t("თავი", "the head", "голова"), column: "middle", triad: "intellectual", planet: "primum mobile" },
  { id: "chokmah", n: 2, hebrew: "חכמה", translit: "Ḥokhmah", meaning: t("სიბრძნე", "wisdom", "мудрость"),
    divineName: "Yah", body: t("თავი (ტვინის სამი ღრუდან ერთი)", "the head (one of the three cavities of the brain)", "голова (одна из трёх полостей мозга)"), column: "right", triad: "intellectual", planet: "zodiac" },
  { id: "binah", n: 3, hebrew: "בינה", translit: "Binah", meaning: t("გონიერება", "intelligence", "разумение"),
    divineName: "YHWH (vocalised as Elohim)", body: t("თავი (ტვინის სამი ღრუდან ერთი)", "the head (one of the three cavities of the brain)", "голова (одна из трёх полостей мозга)"), column: "left", triad: "intellectual", planet: "saturn" },
  { id: "chesed", n: 4, hebrew: "חסד", translit: "Ḥesed", meaning: t("სიყვარული, წყალობა", "love", "любовь, милость"),
    alt: { hebrew: "גדולה", translit: "Gedullah", meaning: t("სიდიადე", "greatness", "величие") },
    divineName: "El", body: t("მარჯვენა მკლავი", "the right arm", "правая рука"), column: "right", triad: "psychic", planet: "jupiter" },
  { id: "geburah", n: 5, hebrew: "גבורה", translit: "Gevurah", meaning: t("ძალა", "power", "сила"),
    alt: { hebrew: "דין", translit: "Din", meaning: t("სამართალი, სიმკაცრე", "judgment, rigour", "суд, строгость") },
    divineName: "Elohim", body: t("მარცხენა მკლავი", "the left arm", "левая рука"), column: "left", triad: "psychic", planet: "mars" },
  { id: "tiphareth", n: 6, hebrew: "תפארת", translit: "Tiferet", meaning: t("მშვენიერება", "beauty", "красота"),
    alt: { hebrew: "רחמים", translit: "Raḥamim", meaning: t("თანაგრძნობა", "compassion", "сострадание") },
    divineName: "YHWH", body: t("ტანი", "the torso", "туловище"), column: "middle", triad: "psychic", planet: "sun" },
  { id: "netzach", n: 7, hebrew: "נצח", translit: "Neẓaḥ", meaning: t("მარადიული გამძლეობა", "lasting endurance", "вечная стойкость"),
    divineName: "YHWH Ẓeva'ot", body: t("მარჯვენა ფეხი", "the right leg", "правая нога"), column: "right", triad: "natural", planet: "venus" },
  { id: "hod", n: 8, hebrew: "הוד", translit: "Hod", meaning: t("დიდებულება", "majesty", "величественность"),
    divineName: "Elohim Ẓeva'ot", body: t("მარცხენა ფეხი", "the left leg", "левая нога"), column: "left", triad: "natural", planet: "mercury" },
  { id: "yesod", n: 9, hebrew: "יסוד", translit: "Yesod (Yesod Olam)", meaning: t("სამყაროს საფუძველი", "foundation of the world", "основание мира"),
    alt: { hebrew: "צדיק", translit: "Zaddik", meaning: t("მართალი", "the righteous one", "праведник") },
    divineName: "El Ḥai / Shaddai", body: t("ნაყოფიერების ორგანო", "the procreative organ", "детородный орган"), column: "middle", triad: "natural", planet: "moon" },
  { id: "malkuth", n: 10, hebrew: "מלכות", translit: "Malkhut", meaning: t("სამეფო", "kingdom", "царство"),
    alt: { hebrew: "עטרה", translit: "Atarah", meaning: t("დიადემა", "diadem", "диадема") },
    divineName: "Adonai", body: t("მთელი სახის სისრულე, ან (ბაჰირში) ქალი — მამაკაცის თანამგზავრი", "the totality of the image, or (in the Bahir) the female as companion to the male", "полнота всего образа или (в Бахире) женское начало как спутница мужского"),
    column: "middle", triad: null, planet: "earth" },
];

export const DAAT = { hebrew: "דעת", translit: "Da'at", meaning: t("ცოდნა", "knowledge", "знание") };

export const COLUMN_NAME: Record<Sefirah["column"], T3> = {
  right: t("მარჯვენა სვეტი", "right column", "правый столп"), left: t("მარცხენა სვეტი", "left column", "левый столп"), middle: t("შუა სვეტი", "middle column", "средний столп"),
};
export const TRIAD_NAME: Record<NonNullable<Sefirah["triad"]>, T3> = {
  intellectual: t("„გონითი“ (ჰა-მუსქალ)", "“intellectual” (ha-muskal)", "«интеллектуальная» (ха-мускаль)"),
  psychic: t("„სულიერ-გრძნობითი“ (ჰა-მურგაშ)", "“psychic” (ha-murgash)", "«душевная» (ха-мургаш)"),
  natural: t("„ბუნებითი“ (ჰა-მუტბა)", "“natural” (ha-mutba)", "«природная» (ха-мутба)"),
};
