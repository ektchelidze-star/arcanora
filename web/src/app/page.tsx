"use client";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { fmt, type Key } from "@/lib/i18n";
import { useCallback, useEffect, useState } from "react";
import { SIGN_IDS } from "@/data/correspondences";
import { BODY_NAME, SIGN_NAME } from "@/data/names";
import { OpeningPage } from "@/components/home/OpeningPage";
import { IconRail, Bubbles } from "@/components/home/HomeExtras";

/**
 * Home (UI polish 2026-11-29): hero → the Astrology Lab with its three schools → Numbers → Divination → Library.
 * Mirrors the navigation groups, so the page doubles as a map of the platform. No carousel.
 */
type T3 = { ka: string; en: string; ru: string };
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const SCHOOLS = [
  { href: "/astrology", glyph: "☉", title: "nav_astro_western" as Key,
    text: L("ტროპიკული რუკა, სახლები, ღირსებები, ასპექტები, ტრანზიტები და დაბრუნებები.", "Tropical chart, houses, dignities, aspects, transits and returns.", "Тропическая карта, дома, достоинства, аспекты, транзиты и возвращения.") },
  { href: "/jyotish", glyph: "ॐ", title: "nav_jyotish" as Key,
    text: L("ლაჰირის სიდერალური რუკა, ნაქშატრები, 16 ვარგა, დაშები და იოგები.", "Lahiri sidereal chart, nakshatras, 16 vargas, dashas and yogas.", "Сидерическая карта Лахири, накшатры, 16 варг, даши и йоги.") },
  { href: "/bazi", glyph: "八字", title: "nav_bazi" as Key,
    text: L("ოთხი სვეტი, დღის ოსტატი, ათი ღმერთი და ბედის ათწლიანი სვეტები.", "Four pillars, Day Master, Ten Gods and ten-year luck pillars.", "Четыре столпа, хозяин дня, десять богов и десятилетние столпы.") },
];
const GROUPS: { title: T3; heading: T3; intro: T3; cta: T3; href: string; items: { href: string; glyph: string; title: Key; text: T3 }[] }[] = [
  { title: L("რიცხვები", "Numbers", "Числа"), heading: L("ნუმეროლოგია და ბედის მატრიცა", "Numerology and the Destiny Matrix", "Нумерология и Матрица судьбы"),
    intro: L("გამოთვალე შენი სახელის რიცხვითი მნიშვნელობა ქართული ანბანის მიხედვით ან შეადგინე ბედის მატრიცა დაბადების თარიღით. შედეგთან ერთად გაეცანი გამოთვლის წესსაც.",
      "Work out the numerical value of your name by the Georgian alphabet, or build the Destiny Matrix from your birth date. Each result comes with the rule used to calculate it.",
      "Вычислите числовое значение своего имени по грузинскому алфавиту или составьте Матрицу судьбы по дате рождения. Вместе с результатом вы увидите и правило расчёта."),
    cta: L("ნუმეროლოგია და მატრიცა", "Numerology and the Matrix", "Нумерология и Матрица"), href: "/numerology", items: [
    { href: "/numerology", glyph: "ა", title: "nav_numerology", text: L("ქართული ანბანის რიცხვითი მნიშვნელობები, ცხოვრების გზა და სახელის რიცხვი.", "Georgian letter values, life path and name number.", "Числовые значения грузинского алфавита, путь жизни и число имени.") },
    { href: "/destiny-matrix", glyph: "✶", title: "nav_matrix", text: L("22 ენერგიის რუკა დაბადების თარიღიდან.", "A map of 22 energies from the birth date.", "Карта 22 энергий по дате рождения.") },
  ] },
  { title: L("ტარო და სხვა", "Tarot & more", "Таро и другое"), heading: L("ტარო, ლენორმანი და სხვა მეთოდები", "Tarot, Lenormand and other methods", "Таро, Ленорман и другие методы"),
    intro: L("გაეცანი ტაროსა და ლენორმანის გაშლებს და შეიყვანე შენ მიერ ამოღებული კარტები. ასევე შეგიძლია გაეცნო რუნების გაშლას, გეომანტიური ფიგურების შედგენას ან ნახო ყავის ნალექის კითხვის მაგალითი.",
      "Explore tarot and Lenormand spreads and enter the cards you drew. You can also learn to cast runes, build geomantic figures, or see an example of a coffee-cup reading.",
      "Познакомьтесь с раскладами таро и Ленорман и введите вытянутые вами карты. Также можно узнать, как раскладывать руны, строить геомантические фигуры, или посмотреть пример гадания на кофейной гуще."),
    cta: L("მეთოდების ნახვა", "See the methods", "Посмотреть методы"), href: "/tarot", items: [
    { href: "/tarot", glyph: "☥", title: "nav_tarot", text: L("გაშალეთ საკუთარი დასტით — მკითხველი ზუსტად თქვენს ბარათებს განმარტავს.", "Lay out your own deck; the reader interprets exactly your cards.", "Разложите свою колоду — толкование строго по вашим картам.") },
    { href: "/geomancy", glyph: "⁘", title: "nav_geomancy", text: L("თექვსმეტი ფიგურა და ფარის რუკა — ქვიშის დაფაზე.", "Sixteen figures and the shield chart, on a sand tablet.", "Шестнадцать фигур и щит — на песочной доске.") },
    { href: "/runes", glyph: "ᚱ", title: "nav_runes", text: L("უფროსი ფუტარკის 24 რუნა, ორი სკოლა გვერდიგვერდ და ტრანსლიტერაცია.", "The 24 runes of the Elder Futhark, two schools side by side, and transliteration.", "24 руны Старшего Футарка, две школы рядом и транслитерация.") },
    { href: "/lenormand", glyph: "♣", title: "nav_lenormand", text: L("36 ბარათი, ხაზები და დიდი ტაბლო — მეზობლები, სარკეები, სახლები.", "36 cards, lines and the Grand Tableau: neighbours, mirrors, houses.", "36 карт, линии и Большой расклад: соседи, зеркала, дома.") },
    { href: "/coffee", glyph: "◎", title: "nav_coffee", text: L("ფინჯნის ფოტოები: ჯერ დაკვირვება ზონებით, მერე წაკითხვა.", "Cup photos: observation by zones first, then the reading.", "Фото чашки: сначала наблюдение по зонам, затем толкование.") },
  ] },
];

/** First visit to "/" each local day shows the Opening Page; later visits go straight to Home. */
const OPEN_KEY = "arc-opening";
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
export default function Home() {
  const [state, setState] = useState<"check" | "opening" | "home">("check");
  useEffect(() => {
    let seen = false;
    try { seen = localStorage.getItem(OPEN_KEY) === today(); localStorage.setItem(OPEN_KEY, today()); } catch { seen = true; }
    setState(seen ? "home" : "opening");
  }, []);
  const goHome = useCallback(() => { setState("home"); window.scrollTo(0, 0); }, []);
  if (state === "opening") return <OpeningPage onHome={goHome} />;
  return <div style={{ visibility: state === "check" ? "hidden" : undefined }}><HomeContent /></div>;
}

function HomeContent() {
  const { t, lang, user } = useLang();
  return (
    <div className="stack home" style={{ ["--stack-gap" as string]: "var(--section)" }}>
      <IconRail />
      <Bubbles />
      {user && <PersonalSky name={user.displayName} />}
      <section className="home-hero">
        <div>
          <p className="overline">{t("hero_overline")}</p>
          <h1 className="display">{t("hero_title")}</h1>
          <p className="lead">{t("hero_lead")}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", alignItems: "center" }}>
            <Link href="/astrology" className="btn btn--primary btn--lg" style={{ textDecoration: "none" }}>{t("hero_cta")}</Link>
            <a href="#tools" className="btn btn--ghost btn--lg" style={{ textDecoration: "none" }}>{t("hero_all")}</a>
          </div>
        </div>
        <HeroWheel />
      </section>

      <section id="tools" aria-labelledby="lab" className="home-lab">
        <div className="home-lab__head">
          <p id="lab" className="overline">{t("pillar_astro")}</p>
          <h2 className="home-h2">{L("ასტროლოგია", "Astrology", "Астрология")[lang]}</h2>
          <p className="home-sec-intro">
            {L("დასავლურ ნატალურ რუკაზე ნახე პლანეტები, ასცენდენტი, ასტროლოგიური სახლები და ასპექტები. ჯიოტიშისა და ბა-ძის რუკები კი თითოეული ტრადიციის წესებით შეადგინე.",
              "On the Western birth chart see the planets, the Ascendant, the astrological houses and the aspects. Jyotish and BaZi charts are built by the rules of each tradition.",
              "На западной натальной карте вы увидите планеты, асцендент, астрологические дома и аспекты. Карты джйотиш и ба-цзы строятся по правилам каждой традиции.")[lang]}
          </p>
          <Link href="/astrology-lab" className="btn btn--secondary" style={{ textDecoration: "none", justifySelf: "start" }}>{L("ასტროლოგიის ხელსაწყოები", "Astrology tools", "Инструменты астрологии")[lang]} →</Link>
        </div>
        <div className="home-schools">
          {SCHOOLS.map((s) => (
            <Link key={s.href} href={s.href} className="home-school">
              <span className="home-school__glyph" aria-hidden lang={s.glyph === "八字" ? "zh" : undefined}>{s.glyph}</span>
              <strong>{t(s.title)}</strong>
              <span className="small" style={{ color: "var(--text-muted)" }}>{s.text[lang]}</span>
              <span className="caption" style={{ color: "var(--accent)" }}>{t("open")} →</span>
            </Link>
          ))}
        </div>
      </section>

      {GROUPS.map((g) => (
        <section key={g.title.en} aria-label={g.title[lang]}>
          <div className="home-sec-head">
            <div><p className="overline">{g.title[lang]}</p><h2 className="home-h2">{g.heading[lang]}</h2><p className="home-sec-intro">{g.intro[lang]}</p></div>
            <Link href={g.href} className="btn btn--secondary" style={{ textDecoration: "none" }}>{g.cta[lang]} →</Link>
          </div>
          <div className="home-grid">
            {g.items.map((p) => (
              <Link key={p.href} href={p.href} className="card card--interactive home-tile">
                <span className="home-tile__glyph" aria-hidden>{p.glyph}</span>
                <span style={{ display: "grid", gap: "var(--space-1)" }}>
                  <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--fs-lead)" }}>{t(p.title)}</strong>
                  <span style={{ color: "var(--text-muted)" }} className="small">{p.text[lang]}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <Link href="/library" className="home-library">
        <span className="home-tile__glyph" aria-hidden>❦</span>
        <span style={{ display: "grid", gap: "var(--space-1)" }}>
          <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--fs-h4)" }}>{L("ბიბლიოთეკა", "Library", "Библиотека")[lang]}</strong>
          <span style={{ color: "var(--text-muted)" }}>{L("მოძებნე წიგნი სათაურით ან ავტორით, ან დაათვალიერე ბიბლიოთეკა თემების მიხედვით. თითოეული წიგნის გვერდზე გაეცნობი, რომელ ტრადიციას ეკუთვნის ნაშრომი და რა საკითხებს ეხება.",
            "Search for a book by title or author, or browse the library by subject. Each book page tells you which tradition the work belongs to and what it covers.",
            "Ищите книгу по названию или автору или просматривайте библиотеку по темам. На странице каждой книги вы узнаете, к какой традиции относится труд и о чём он.")[lang]}</span>
          <span className="btn btn--secondary btn--sm" style={{ justifySelf: "start", marginTop: "var(--space-2)" }}>{L("ბიბლიოთეკის გახსნა", "Open the library", "Открыть библиотеку")[lang]} →</span>
        </span>
        <span className="home-library__go" aria-hidden>→</span>
      </Link>
    </div>
  );
}

interface Sky {
  profileId: string; label: string; sun: string; moon: string; ascendant: number | null; lifePath: number; chartRuler: string | null;
  dasha: { maha: string; antar: string | null; until?: string } | null; profection: { house: number; lordOfYear: string } | null;
}

/** Personalised block for signed-in users: the key points of their primary chart. */
function PersonalSky({ name }: { name: string }) {
  const { t, lang } = useLang();
  const [sky, setSky] = useState<Sky | null | undefined>(undefined);
  useEffect(() => { fetch("/api/sky").then((r) => r.json()).then((d) => setSky(d.sky ?? null)).catch(() => setSky(null)); }, []);
  const sn = (en: string) => SIGN_NAME[SIGN_IDS.find((s) => SIGN_NAME[s].en === en)!][lang];
  const bn = (en: string) => BODY_NAME[en.toLowerCase()]?.[lang] ?? en;
  return (
    <section className="card" aria-label={t("your_sky")} style={{ display: "grid", gap: "var(--space-4)" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--space-3)", alignItems: "baseline" }}>
        <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{fmt(t("welcome"), { name })}</h2>
        <Link href="/account" className="small">{t("my_account")} →</Link>
      </div>
      {sky === undefined && <div className="skeleton" style={{ height: 72 }} />}
      {sky === null && <p className="caption" style={{ margin: 0 }}>{t("add_profile_hint")} <Link href="/astrology">{t("nav_astrology")} →</Link></p>}
      {sky && (
        <>
          <p className="overline" style={{ margin: 0 }}>{t("your_sky")} · {sky.label}</p>
          <div style={{ display: "grid", gap: "var(--space-3)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr))" }}>
            <Tile label={bn("Sun")} value={sn(sky.sun)} glyph="☉" />
            <Tile label={bn("Moon")} value={sn(sky.moon)} glyph="☽" />
            {sky.ascendant !== null && <Tile label={bn("asc")} value={SIGN_NAME[SIGN_IDS[sky.ascendant]][lang]} glyph="AC" />}
            <Tile label={t("life_path")} value={String(sky.lifePath)} />
            {sky.chartRuler && <Tile label={t("metric_chart_ruler")} value={bn(sky.chartRuler)} />}
            {sky.dasha && <Tile label={t("dasha_now")} value={`${bn(sky.dasha.maha)} / ${sky.dasha.antar ? bn(sky.dasha.antar) : "—"}`} />}
          </div>
          <Link href={`/astrology?profile=${sky.profileId}`} className="btn btn--secondary" style={{ textDecoration: "none", justifySelf: "start" }}>{t("open_chart")}</Link>
        </>
      )}
    </section>
  );
}

function Tile({ label, value, glyph }: { label: string; value: string; glyph?: string }) {
  return (
    <div className="metric" style={{ padding: "var(--space-3)", border: "var(--hairline) solid var(--border)", borderRadius: "var(--radius-md)" }}>
      <span className="metric__label">{glyph && <span className="glyph" style={{ color: "var(--accent)", marginInlineEnd: 6 }}>{glyph}</span>}{label}</span>
      <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--fs-h4)" }}>{value}</span>
    </div>
  );
}

/** Decorative wheel made only from tokens (no data, aria-hidden). */
function HeroWheel() {
  const c = 200, signs = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  const el = ["fire", "earth", "air", "water"];
  return (
    <svg viewBox="0 0 400 400" aria-hidden style={{ width: "100%", maxWidth: 460, justifySelf: "center" }} className="reveal hero-wheel">
      <defs>
        <radialGradient id="hw-glow"><stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" /><stop offset="100%" stopColor="var(--accent)" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx={c} cy={c} r={196} fill="var(--chart-bg)" stroke="var(--chart-line-bold)" />
      {/* Slowly turning zodiac (one turn in 4 minutes); stops under prefers-reduced-motion via theme.css */}
      <g className="hero-wheel__zodiac">
      <circle cx={c} cy={c} r={162} fill="none" stroke="var(--chart-line-bold)" />
      <circle cx={c} cy={c} r={96} fill="none" stroke="var(--chart-line)" />
      {signs.map((s, i) => {
        const a = ((180 + i * 30) * Math.PI) / 180, m = ((195 + i * 30) * Math.PI) / 180;
        return (
          <g key={i}>
            <line x1={c + 196 * Math.cos(a)} y1={c - 196 * Math.sin(a)} x2={c + 96 * Math.cos(a)} y2={c - 96 * Math.sin(a)}
              stroke={i % 3 === 0 ? "var(--chart-axis)" : "var(--chart-line)"} strokeWidth={i % 3 === 0 ? 1.5 : 1} />
            <text x={c + 179 * Math.cos(m)} y={c - 179 * Math.sin(m)} textAnchor="middle" dominantBaseline="central" fontSize={17}
              className="glyph" fill={`var(--${el[i % 4]})`}>{s + "︎"}</text>
          </g>
        );
      })}
      </g>
      {/* Counter-turning dotted ring */}
      <circle className="hero-wheel__ring" cx={c} cy={c} r={84} fill="none" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="1.5 6" />
      <circle cx={c} cy={c} r={80} fill="url(#hw-glow)" />
      {/* The ARCANORA "A": crossbar as horizon arc, crowned by a star (same paths as the logo, scaled) */}
      <g transform={`translate(${c - 32 * 2.4} ${c - 30 * 2.4}) scale(2.4)`} stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" fill="none" className="hero-wheel__a">
        <path d="M20 46 L32 15 L44 46" strokeWidth="1.6" />
        <path d="M23.5 37.5 Q32 33 40.5 37.5" strokeWidth="1.2" />
        <path d="M32 9.5 l1.1 2.4 2.4 1.1 -2.4 1.1 -1.1 2.4 -1.1 -2.4 -2.4 -1.1 2.4 -1.1 Z" fill="var(--accent)" stroke="none" />
      </g>
    </svg>
  );
}
