"use client";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";

/** Home-only extras (owner 2026-11-30): slim service icon rail and a few faint soap bubbles. */
type T3 = Record<Lang, string>;
const G = { astro: { ka: "ასტროლოგია", en: "Astrology", ru: "Астрология" }, num: { ka: "რიცხვები", en: "Numbers", ru: "Числа" }, div: { ka: "ტარო და სხვა", en: "Tarot & more", ru: "Таро и другое" }, lib: { ka: "ცოდნა", en: "Knowledge", ru: "Знание" } } satisfies Record<string, T3>;
const RAIL = [
  ["/astrology", "☉", "nav_astro_western", G.astro], ["/jyotish", "ॐ", "nav_jyotish", G.astro], ["/bazi", "八", "nav_bazi", G.astro], null,
  ["/numerology", "ა", "nav_numerology", G.num], ["/destiny-matrix", "✶", "nav_matrix", G.num], null,
  ["/tarot", "☥", "nav_tarot", G.div], ["/lenormand", "♣", "nav_lenormand", G.div], ["/runes", "ᚱ", "nav_runes", G.div], ["/geomancy", "⁘", "nav_geomancy", G.div], ["/coffee", "◎", "nav_coffee", G.div], null,
  ["/library", "❦", "nav_library", G.lib],
] as const;

export function IconRail() {
  const { t, lang } = useLang();
  return (
    <nav className="icon-rail" aria-label="Services">
      {RAIL.map((r, i) => r === null ? <span key={i} className="icon-rail__sep" aria-hidden /> : (
        <Link key={r[0]} href={r[0]} className="icon-rail__item" aria-label={`${t(r[2])} — ${r[3][lang]}`}>
          <span aria-hidden className="icon-rail__glyph">{r[1]}</span>
          <span className="icon-rail__tip" aria-hidden><b>{t(r[2])}</b><i>{r[3][lang]}</i></span>
        </Link>
      ))}
    </nav>
  );
}

// Deterministic positions (no randomness needed for decoration).
const BUBBLES = Array.from({ length: 9 }, (_, i) => ({ left: (i * 37 + 11) % 96, size: 3 + (i % 4), dur: 16 + (i * 7) % 9, delay: (i * 2.3) % 9 }));
export function Bubbles() {
  return (
    <div className="bubbles" aria-hidden>
      {BUBBLES.map((b, i) => <span key={i} style={{ left: `${b.left}%`, width: b.size, height: b.size, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }} />)}
    </div>
  );
}
