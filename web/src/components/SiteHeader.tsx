"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LANGS } from "@/lib/i18n";
import { useLang } from "./LangProvider";
import { LogoMark, Wordmark } from "./brand/Logo";

/**
 * Header (redesign 2026-11-29, owner: "make it beautiful, use the left/right side").
 * One slim row: logo · centred navigation with ✦ separators · compact controls.
 * ☰ opens a left-side panel ("the codex") with every page grouped by school; below 1180px it replaces the row nav.
 */
const LAB = [
  { href: "/astrology", key: "nav_astro_western", glyph: "☉" },
  { href: "/jyotish", key: "nav_jyotish", glyph: "ॐ" },
  { href: "/bazi", key: "nav_bazi", glyph: "八" },
  { href: "/elections", key: "nav_elections", glyph: "☾" },
  { href: "/feng-shui", key: "nav_fengshui", glyph: "☯" },
] as const;
const NAV = [
  { href: "/numerology", key: "nav_numerology" },
  { href: "/destiny-matrix", key: "nav_matrix" },
] as const;
// Divination tools grouped in one drop-down (2026-11-29: eight top items no longer fit one row).
const DIV = [
  { href: "/tarot", key: "nav_tarot", glyph: "☥" },
  { href: "/lenormand", key: "nav_lenormand", glyph: "♣" },
  { href: "/runes", key: "nav_runes", glyph: "ᚱ" },
  { href: "/geomancy", key: "nav_geomancy", glyph: "⁘" },
  { href: "/coffee", key: "nav_coffee", glyph: "◎" },
  { href: "/dreams", key: "nav_dreams", glyph: "☾" },
  { href: "/palmistry", key: "nav_palmistry", glyph: "☞" },
] as const;
const GROUPS = [
  { title: "nav_astrology", items: [{ href: "/astrology-lab", key: "nav_lab_overview", glyph: "✧" }, ...LAB] },
  { title: "nav_group_numbers", items: [{ href: "/numerology", key: "nav_numerology", glyph: "ა" }, { href: "/destiny-matrix", key: "nav_matrix", glyph: "✶" }, { href: "/personal-cycles", key: "nav_cycles", glyph: "◷" }, { href: "/compatibility", key: "nav_compat", glyph: "⚭" }] },
  { title: "nav_group_divination", items: [{ href: "/tarot", key: "nav_tarot", glyph: "☥" }, { href: "/geomancy", key: "nav_geomancy", glyph: "⁘" }, { href: "/runes", key: "nav_runes", glyph: "ᚱ" }, { href: "/lenormand", key: "nav_lenormand", glyph: "♣" }, { href: "/coffee", key: "nav_coffee", glyph: "◎" }, { href: "/palmistry", key: "nav_palmistry", glyph: "☞" }] },
  { title: "nav_group_philosophy", items: [{ href: "/kabbalah", key: "nav_kabbalah", glyph: "⟡" }, { href: "/gematria", key: "nav_gematria", glyph: "א" }, { href: "/hermeticism", key: "nav_hermeticism", glyph: "☿" } ] },
  { title: "nav_magia_short", items: [{ href: "/magia", key: "nav_magia", glyph: "☿" }, { href: "/magia/archive", key: "nav_magia_archive", glyph: "❧" }, { href: "/magia/pentacles", key: "nav_magia_pentacles", glyph: "✡" }, { href: "/magia/talismans", key: "nav_magia_talismans", glyph: "◈" }, { href: "/magia/atelier", key: "nav_magia_atelier", glyph: "⚒" }, { href: "/magia/atlas", key: "nav_magia_atlas", glyph: "✦" }, { href: "/magia/calendar", key: "nav_magia_calendar", glyph: "☽" }, { href: "/magia/grimoire", key: "nav_magia_grimoire", glyph: "✎" }] },
  { title: "nav_group_knowledge", items: [{ href: "/academy", key: "nav_academy", glyph: "✎" }, { href: "/library", key: "nav_library", glyph: "❦" }, { href: "/calculators", key: "nav_calculators", glyph: "∑" }, { href: "/privacy", key: "nav_privacy", glyph: "§" }] },
] as const;

/** Closes a <details> menu on navigation and on outside click. */
function useMenu() {
  const path = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if (ref.current) ref.current.open = false; }, [path]);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) ref.current.open = false; };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  return { ref, path };
}

function LabMenu({ items = LAB, label = "nav_astrology", extra = "/astrology-lab" }: { items?: readonly { href: string; key: string; glyph: string }[]; label?: string; extra?: string }) {
  const { t } = useLang();
  const { ref, path } = useMenu();
  const active = items.some((l) => path?.startsWith(l.href)) || (!!extra && path?.startsWith(extra));
  return (
    <details ref={ref} className="hdr-pop">
      <summary className="hdr-link" aria-current={active ? "page" : undefined}>{t(label as never)}<span aria-hidden className="hdr-caret">⌄</span></summary>
      <ul className="hdr-pop__list card">
        {items.map((n) => (
          <li key={n.href}><Link href={n.href} aria-current={path?.startsWith(n.href) ? "page" : undefined}>
            <span className="hdr-glyph" aria-hidden>{n.glyph}</span>{t(n.key as never)}</Link></li>
        ))}
      </ul>
    </details>
  );
}

function LangMenu() {
  const { lang, setLang, t } = useLang();
  const { ref } = useMenu();
  const cur = LANGS.find((l) => l.id === lang)!;
  return (
    <details ref={ref} className="hdr-pop">
      <summary className="hdr-chip" aria-label={t("language")} title={t("language")}>{cur.label}<span aria-hidden className="hdr-caret">⌄</span></summary>
      <ul className="hdr-pop__list hdr-pop__list--right card">
        {LANGS.map((l) => (
          <li key={l.id}><button type="button" lang={l.id} aria-pressed={lang === l.id}
            onClick={() => { setLang(l.id); if (ref.current) ref.current.open = false; }}>
            <span className="hdr-glyph" aria-hidden>{l.label}</span>{l.name}</button></li>
        ))}
      </ul>
    </details>
  );
}

function Codex({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLang();
  const path = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => { onClose(); }, [path]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", esc);
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => document.removeEventListener("keydown", esc);
  }, [open, onClose]);
  // Rendered into <body>: the header's backdrop-filter would otherwise become the containing block of
  // this fixed panel and clip it to the header's height.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <div className={`codex ${open ? "codex--open" : ""}`} aria-hidden={!open}>
      <div className="codex__veil" onClick={onClose} />
      <div ref={panel} className="codex__panel" role="dialog" aria-modal="true" aria-label={t("nav_all_pages")}>
        <div className="codex__head">
          <LogoMark size={56} spin title="ARCANORA" />
          <button type="button" className="hdr-icon" onClick={onClose} aria-label={t("nav_close")} title={t("nav_close")}>✕</button>
        </div>
        <Link href="/" className="codex__home"><Wordmark size="1.15rem" /></Link>
        {GROUPS.map((g) => (
          <section key={g.title} className="codex__group">
            <h2 className="codex__title">{t(g.title)}</h2>
            <ul>
              {g.items.map((n) => (
                <li key={n.href}><Link href={n.href} aria-current={path === n.href ? "page" : undefined} tabIndex={open ? 0 : -1}>
                  <span className="codex__glyph" aria-hidden>{n.glyph}</span>{t(n.key)}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>,
    document.body,
  );
}

export function SiteHeader() {
  const { t, theme, setTheme, user } = useLang();
  const path = usePathname();
  const [codex, setCodex] = useState(false);
  return (
    <header className="hdr">
      <div className="hdr__row">
        <div className="hdr__left">
          <button type="button" className="hdr-icon" onClick={() => setCodex(true)} aria-label={t("nav_all_pages")} title={t("nav_all_pages")} aria-expanded={codex}>
            <span aria-hidden className="hdr-burger"><i /><i /><i /></span>
          </button>
          <Link href="/" className="hdr__brand"><LogoMark size={30} spin title="ARCANORA" /><Wordmark /></Link>
        </div>
        <nav aria-label="Main" className="hdr__nav">
          <LabMenu />
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hdr-link" aria-current={path?.startsWith(n.href) ? "page" : undefined}>{t(n.key)}</Link>
          ))}
          <LabMenu items={DIV} label="nav_group_divination" extra="" />
          <Link href="/magia" className="hdr-link" aria-current={path?.startsWith("/magia") ? "page" : undefined}>{t("nav_magia_short")}</Link>
        </nav>
        <div className="hdr__right">
          <LangMenu />
          <button type="button" className="hdr-icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? t("theme_light") : t("theme_dark")} title={theme === "dark" ? t("theme_light") : t("theme_dark")}>
            <span className="glyph" aria-hidden>{theme === "dark" ? "☼" : "☾"}</span>
          </button>
          <Link href={user ? "/account" : "/login"} className="hdr-account">
            <span aria-hidden className="hdr-account__dot">{user ? "◉" : "○"}</span>{user ? t("my_account") : t("sign_in")}
          </Link>
        </div>
      </div>
      <Codex open={codex} onClose={() => setCodex(false)} />
    </header>
  );
}
