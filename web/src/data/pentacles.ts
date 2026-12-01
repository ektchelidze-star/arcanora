/**
 * The 44 Holy Pentacles of the Key of Solomon (Mathers 1889, public domain).
 * Images: cropped from the 1889 plates (web/public/magia/pentacles/figNN.png).
 * Text: `virtue` and `note` are the original English, verbatim apart from OCR clean-up (two OCR column mix-ups repaired
 * from the scan: figs 11 and 25). `ka`/`ru` are translations (scripts/translate-pentacles.mjs), to be reviewed.
 */
import RAW from "./pentacles.json";
import type { MagicPlanet } from "@/lib/engines/magia/planetary-hours";

interface Txt { virtue: string; note: string }
export interface Pentacle { fig: number; ordinal: string; planet: MagicPlanet; virtue: string; note: string; ka: Txt; ru: Txt }

export const PENTACLES: Pentacle[] = Object.values(RAW as Record<string, Omit<Pentacle, "planet"> & { planet: string }>)
  .map((p) => ({ ...p, planet: p.planet as MagicPlanet }))
  .sort((a, b) => a.fig - b.fig);

/** Key of Solomon I.18 (p. 56): metal and colour of each planet's pentacles. */
export const PENTACLE_MATTER: Record<MagicPlanet, { metal: Record<"ka" | "en" | "ru", string>; colour: Record<"ka" | "en" | "ru", string>; css: string }> = {
  Saturn: { metal: { ka: "ტყვია", en: "lead", ru: "свинец" }, colour: { ka: "შავი", en: "black", ru: "чёрный" }, css: "var(--text)" },
  Jupiter: { metal: { ka: "კალა", en: "tin", ru: "олово" }, colour: { ka: "ციური ლურჯი", en: "celestial blue", ru: "небесно-голубой" }, css: "var(--water)" },
  Mars: { metal: { ka: "რკინა", en: "iron", ru: "железо" }, colour: { ka: "წითელი", en: "red", ru: "красный" }, css: "var(--fire)" },
  Sun: { metal: { ka: "ოქრო", en: "gold", ru: "золото" }, colour: { ka: "ოქროსფერი ან ყვითელი", en: "gold, yellow or citron", ru: "золотой или жёлтый" }, css: "var(--warning)" },
  Venus: { metal: { ka: "სპილენძი", en: "copper", ru: "медь" }, colour: { ka: "მწვანე", en: "green", ru: "зелёный" }, css: "var(--success)" },
  Mercury: { metal: { ka: "მეტალთა ნარევი", en: "a mixture of metals", ru: "смесь металлов" }, colour: { ka: "შერეული ფერები", en: "mixed colours", ru: "смешанные цвета" }, css: "var(--accent)" },
  Moon: { metal: { ka: "ვერცხლი", en: "silver", ru: "серебро" }, colour: { ka: "ვერცხლისფერი", en: "silver", ru: "серебристый" }, css: "var(--text-muted)" },
};
