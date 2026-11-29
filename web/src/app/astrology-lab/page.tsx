"use client";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";

/** Astrology Lab hub: one entry, three independent schools (charter §4.3–4.4: each computed on its own terms). */
const L = (ka: string, en: string, ru: string): Record<Lang, string> => ({ ka, en, ru });
const ITEMS = [
  { href: "/astrology", glyph: "☉", title: "nav_astro_western" as const,
    text: L("ტროპიკული ზოდიაქო, სახლები, ღირსებები, ასპექტები, ტრანზიტები, პროგრესიები, დაბრუნებები, სინასტრია.",
      "Tropical zodiac, houses, dignities, aspects, transits, progressions, returns, synastry.",
      "Тропический зодиак, дома, достоинства, аспекты, транзиты, прогрессии, возвращения, синастрия.") },
  { href: "/jyotish", glyph: "ॐ", title: "nav_jyotish" as const,
    text: L("სიდერალური ზოდიაქო, ნაქშატრები, 16 ვარგა, ვიმშოტარი და იოგინი დაშები, იოგები, პანჩანგა.",
      "Sidereal zodiac, nakshatras, 16 vargas, Vimshottari and Yogini dashas, yogas, Panchanga.",
      "Сидерический зодиак, накшатры, 16 варг, даши Вимшоттари и Йогини, йоги, панчанга.") },
  { href: "/bazi", glyph: "八字", title: "nav_bazi" as const,
    text: L("ჩინური ოთხი სვეტი: ზეციური ღეროები და მიწიერი ტოტები, დღის ოსტატი, ათი ღმერთი, ბედის სვეტები.",
      "Chinese Four Pillars: heavenly stems and earthly branches, Day Master, Ten Gods, luck pillars.",
      "Китайские четыре столпа: небесные стволы и земные ветви, хозяин дня, десять богов, столпы удачи.") },
];

export default function AstrologyLabPage() {
  const { t, lang } = useLang();
  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <h1>{t("nav_astrology")}</h1>
        <p className="lead">{L("სამი დამოუკიდებელი ტრადიცია — თითოეული საკუთარი წესებით გამოითვლება.", "Three independent traditions, each calculated by its own rules.", "Три независимые традиции, каждая рассчитывается по своим правилам.")[lang]}</p>
      </header>
      <div style={{ display: "grid", gap: "var(--space-5)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))" }}>
        {ITEMS.map((it) => (
          <Link key={it.href} href={it.href} className="card card--interactive" style={{ textDecoration: "none", color: "inherit", display: "grid", gap: "var(--space-2)" }}>
            <span className="glyph" aria-hidden style={{ fontSize: "1.8rem", color: "var(--accent)" }}>{it.glyph}</span>
            <h2 style={{ fontSize: "1.2rem", margin: 0 }}>{t(it.title)}</h2>
            <p style={{ margin: 0, color: "var(--text-muted)" }}>{it.text[lang]}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
