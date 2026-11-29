/**
 * Terminology glossary for the AI reader, generated from the site's own trilingual names (src/data/names.ts),
 * so the reader's wording always matches the interface (charter §9.4 "accurate and culturally appropriate").
 */
import type { Lang } from "@/lib/i18n";
import {
  ANGULARITY_NAME, ASPECT_NAME, BODY_NAME, DIGNITY_NAME, ELEMENT_NAME, FACULTY_NAME, SEPHIRA_NAME, SIGN_NAME, SUIT_NAME, trumpName,
} from "@/data/names";
import { TRUMP_ORDER } from "@/data/correspondences";

export function glossary(lang: Lang): string {
  const rows: [string, string][] = [];
  const add = (group: Record<string, Record<Lang, string>>) => { for (const v of Object.values(group)) rows.push([v.en, v[lang]]); };
  add(SIGN_NAME); add(BODY_NAME); add(DIGNITY_NAME); add(ASPECT_NAME); add(ANGULARITY_NAME); add(ELEMENT_NAME);
  add(SUIT_NAME); add(SEPHIRA_NAME); add(FACULTY_NAME);
  for (const t of TRUMP_ORDER) rows.push([trumpName(t, "en"), trumpName(t, lang)]);
  const extra: Record<Lang, [string, string][]> = {
    ka: [["house", "სახლი"], ["sign", "ნიშანი"], ["chart ruler", "რუკის მმართველი"], ["double witness", "ორმაგი მოწმე"], ["combust", "დამწვარი"], ["under the beams", "სხივქვეშ"], ["retrograde", "რეტროგრადი"], ["sect", "სექტა"], ["Lot of Fortune", "ბედის ლოტი"], ["profection", "პროფექცია"], ["firdaria", "ფირდარია"], ["nakshatra", "ნაქშატრა"], ["navamsa", "ნავამშა"], ["dasha", "დაშა"], ["significator", "სიგნიფიკატორი"], ["spread", "გაშლა"], ["reversed", "შებრუნებული"], ["upright", "სწორი"], ["court card", "კარის ბარათი"], ["major arcana", "დიდი არკანა"], ["minor arcana", "მცირე არკანა"]],
    ru: [["house", "дом"], ["sign", "знак"], ["chart ruler", "управитель карты"], ["double witness", "двойной свидетель"], ["combust", "сожжённая"], ["under the beams", "под лучами"], ["retrograde", "ретроградная"], ["sect", "секта"], ["Lot of Fortune", "Жребий Фортуны"], ["profection", "профекция"], ["firdaria", "фирдария"], ["nakshatra", "накшатра"], ["navamsa", "навамша"], ["dasha", "даша"], ["significator", "сигнификатор"], ["spread", "расклад"], ["reversed", "перевёрнутая"], ["upright", "прямая"], ["court card", "придворная карта"], ["major arcana", "Старшие арканы"], ["minor arcana", "Младшие арканы"]],
    en: [],
  };
  rows.push(...extra[lang]);
  if (lang === "en") return rows.map(([en]) => `- ${en}`).join("\n");
  return ["| English | " + lang + " |", "|---|---|", ...rows.map(([en, x]) => `| ${en} | ${x} |`)].join("\n");
}
