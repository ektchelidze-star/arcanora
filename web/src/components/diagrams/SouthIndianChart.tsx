"use client";
import type { Lang } from "@/lib/i18n";

/** South Indian chart: signs fixed in a 4×4 frame (Pisces top-left, clockwise), Lagna marked. */
const CELL: [number, number][] = [ // sign index → [row, col]
  [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [3, 0], [2, 0], [1, 0], [0, 0],
];
const SIGN_SHORT: Record<Lang, string[]> = {
  en: ["Ari", "Tau", "Gem", "Can", "Leo", "Vir", "Lib", "Sco", "Sag", "Cap", "Aqu", "Pis"],
  ka: ["ვერ", "კურ", "ტყუ", "კირ", "ლომ", "ქალ", "სას", "მორ", "მშვ", "თხი", "მერ", "თევ"],
  ru: ["Ов", "Тел", "Бл", "Рак", "Лев", "Дев", "Вес", "Ск", "Стр", "Коз", "Вод", "Рыб"],
};
export const GRAHA_SHORT: Record<Lang, Record<string, string>> = {
  en: { Sun: "Su", Moon: "Mo", Mars: "Ma", Mercury: "Me", Jupiter: "Ju", Venus: "Ve", Saturn: "Sa", Rahu: "Ra", Ketu: "Ke" },
  ka: { Sun: "მზ", Moon: "მთ", Mars: "მრ", Mercury: "მე", Jupiter: "იუ", Venus: "ვე", Saturn: "სა", Rahu: "რა", Ketu: "კე" },
  ru: { Sun: "Су", Moon: "Лу", Mars: "Ма", Mercury: "Ме", Jupiter: "Юп", Venus: "Ве", Saturn: "Са", Rahu: "Ра", Ketu: "Ке" },
};
const ASC: Record<Lang, string> = { en: "Asc", ka: "ასც", ru: "Асц" };

export function SouthIndianChart({ lagna, grahas, title, lang }: {
  lagna: number | null; grahas: { name: string; sign: number; retrograde?: boolean }[]; title: string; lang: Lang;
}) {
  return (
    <div role="img" aria-label={title} style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "repeat(4, minmax(4.2rem, auto))",
      border: "1px solid var(--accent)", maxWidth: "26rem", width: "100%", fontSize: "var(--fs-small)" }}>
      {CELL.map(([r, c], sign) => {
        const here = grahas.filter((g) => g.sign === sign);
        const isLagna = lagna === sign;
        return (
          <div key={sign} style={{ gridRow: r + 1, gridColumn: c + 1, border: "0.5px solid var(--border)", padding: "4px 5px", position: "relative",
            background: isLagna ? "color-mix(in srgb, var(--accent) 10%, transparent)" : undefined }}>
            <span className="caption" style={{ position: "absolute", right: 4, bottom: 2, opacity: 0.6 }}>{SIGN_SHORT[lang][sign]}</span>
            {isLagna && <div style={{ color: "var(--accent)", fontWeight: 600 }}>{ASC[lang]}</div>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0 6px" }}>
              {here.map((g) => <span key={g.name}>{GRAHA_SHORT[lang][g.name] ?? g.name}{g.retrograde && g.name !== "Rahu" && g.name !== "Ketu" ? "ᴿ" : ""}</span>)}
            </div>
          </div>
        );
      })}
      <div style={{ gridRow: "2 / 4", gridColumn: "2 / 4", display: "grid", placeItems: "center", textAlign: "center", fontFamily: "var(--font-display)", color: "var(--accent)", padding: 8 }}>
        {title}
      </div>
    </div>
  );
}
