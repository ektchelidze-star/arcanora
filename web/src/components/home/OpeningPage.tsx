"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { LANGS, type Lang } from "@/lib/i18n";
import { useLang } from "@/components/LangProvider";
import { LogoMark, Wordmark } from "@/components/brand/Logo";

/** Opening page (sky-atlas concept, owner 2026-11-30): shown on the first visit to "/" each day. */
const H: Record<Lang, string> = { ka: "ცოდნა დროის მიღმა.", en: "Knowledge Beyond Time.", ru: "Знание за пределами времени." };
const HOME: Record<Lang, string> = { ka: "მთავარ გვერდზე გადასვლა →", en: "Go to the Home page →", ru: "Перейти на главную →" };
const SAMPLE: Record<Lang, string> = { ka: "რუკის შედგენა", en: "Create the chart", ru: "Составить карту" };
const EXPLORE: Record<Lang, string> = { ka: "აღმოაჩინე", en: "Explore", ru: "Исследуйте" };
const ITEMS = [
  ["/astrology", "nav_astro_western"], ["/jyotish", "nav_jyotish"], ["/bazi", "nav_bazi"], ["/tarot", "nav_tarot"],
  ["/lenormand", "nav_lenormand"], ["/runes", "nav_runes"], ["/geomancy", "nav_geomancy"], ["/coffee", "nav_coffee"],
  ["/numerology", "nav_numerology"], ["/destiny-matrix", "nav_matrix"], ["/library", "nav_library"],
] as const;

export function OpeningPage({ onHome }: { onHome: () => void }) {
  const { t, lang, setLang } = useLang();
  const box = useRef<HTMLDivElement>(null);
  const homeBtn = useRef<HTMLButtonElement>(null);
  // Modal behaviour (audit 2026-11-30): focus starts on "Go to Home", Tab stays inside, Escape goes Home.
  useEffect(() => {
    homeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onHome(); return; }
      if (e.key !== "Tab" || !box.current) return;
      const f = Array.from(box.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (!box.current.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onHome]);
  return (
    <div ref={box} className="opening" role="dialog" aria-modal="true" aria-label="ARCANORA">
      <svg className="opening__sky" viewBox="0 0 1000 1000" aria-hidden>
        <g className="opening__orbit">
          {[470, 380, 290, 200, 110].map((r, i) => <circle key={r} cx="500" cy="500" r={r} fill="none" stroke="var(--accent)" strokeOpacity={i % 2 ? 0.12 : 0.22} strokeDasharray={i === 2 ? "2 7" : undefined} />)}
          {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <line key={i} x1={500 + 110 * Math.cos(a)} y1={500 + 110 * Math.sin(a)} x2={500 + 470 * Math.cos(a)} y2={500 + 470 * Math.sin(a)} stroke="var(--accent)" strokeOpacity="0.08" />; })}
          <ellipse cx="520" cy="520" rx="470" ry="190" transform="rotate(-24 500 500)" fill="none" stroke="var(--accent)" strokeOpacity="0.25" />
          {[[500, 30], [790, 210], [868, 560], [640, 905], [230, 790], [150, 330], [420, 160], [705, 700]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 4 : 7} fill="var(--accent)" fillOpacity={i % 3 ? 0.55 : 0.8} />)}
        </g>
        <circle cx="500" cy="500" r="22" fill="none" stroke="var(--accent)" strokeOpacity="0.5" />
      </svg>

      <header className="opening__top">
        <span className="opening__brand"><LogoMark size={34} spin title="ARCANORA" /><Wordmark /></span>
        <div className="opening__langs" role="group" aria-label={t("language")}>
          {LANGS.map((l, i) => (
            <span key={l.id}>{i > 0 && <span aria-hidden> / </span>}
              <button type="button" lang={l.id} aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>{l.id.toUpperCase()}</button></span>
          ))}
        </div>
      </header>

      <main className="opening__body">
        <section className="opening__hero">
          <h1 className="opening__title">{H[lang]}</h1>
          <div className="opening__actions">
            <button ref={homeBtn} type="button" className="btn btn--primary btn--lg" onClick={onHome}>{HOME[lang]}</button>
            <Link href="/astrology" className="opening__link">{SAMPLE[lang]} ↗</Link>
          </div>
        </section>
        <nav className="opening__explore" aria-label={EXPLORE[lang]}>
          <p className="opening__label">{EXPLORE[lang]}</p>
          <ul>{ITEMS.map(([href, key]) => <li key={href}><Link href={href}>{t(key)}<span aria-hidden>↗</span></Link></li>)}</ul>
        </nav>
      </main>
    </div>
  );
}
