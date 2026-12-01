"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { PlaceField } from "@/components/PlaceField";
import { ReadingPanel } from "@/components/ReadingPanel";
import { NumberMeaning } from "@/components/NumberMeaning";
import { Sheet } from "@/components/ui/Sheet";
import { NatalWheel, type WheelChart } from "@/components/diagrams/natal/NatalWheel";
import { formatDegMin } from "@/components/diagrams/natal/geometry";
import { postJson, postStream } from "@/lib/client";
import { splitSaved } from "@/lib/stream";
import { ReadingActions } from "@/components/ReadingActions";
import { fmt } from "@/lib/i18n";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { PLACES, type Place } from "@/data/places";
import type { FullChart } from "@/lib/services/astrology";
import { LoginPrompt } from "@/components/LoginPrompt";
import { Aspectarian } from "@/components/diagrams/natal/Aspectarian";
import { LabPanel } from "@/components/lab/LabPanel";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

/** Members receive the full chart; guests receive the general layer (vedic/timing null, no dignities/houses). */
type DualChart = Omit<FullChart, "vedic" | "timing" | "features"> & {
  access: "member" | "guest"; vedic: FullChart["vedic"] | null; timing: FullChart["timing"] | null;
  features: Omit<FullChart["features"], "fixedStars"> & { fixedStars: FullChart["features"]["fixedStars"] | null };
};

const L3 = (ka: string, en: string, ru: string) => ({ ka, en, ru });
const FT = {
  title: L3("კონფიგურაციები და უძრავი ვარსკვლავები", "Chart patterns and fixed stars", "Конфигурации и неподвижные звёзды"),
  patterns: L3("ასპექტური ფიგურები", "Aspect patterns", "Аспектные фигуры"),
  noPatterns: L3("მთავარი ფიგურები არ იკვეთება.", "No major pattern is formed.", "Основных фигур нет."),
  modern: L3("თანამედროვე ფენა: ფიგურების სახელები XX საუკუნისაა; ტრადიციული წაკითხვა მათ არ იყენებს.", "Modern layer: these pattern names are 20th-century; traditional readings do not use them.", "Современный слой: названия фигур — XX века; традиционное толкование их не использует."),
  stars: L3("უძრავი ვარსკვლავები (შეერთება ≤ 1°)", "Fixed stars (conjunction ≤ 1°)", "Неподвижные звёзды (соединение ≤ 1°)"),
  noStars: L3("1°-ის ფარგლებში ვარსკვლავთან შეერთება არ არის.", "No planet or angle is within 1° of a listed star.", "Нет соединений с перечисленными звёздами в пределах 1°."),
  nature: L3("ბუნება პტოლემეოსის მიხედვით", "Nature after Ptolemy", "Природа по Птолемею"),
  starsSource: L3("წყარო: პტოლემეოსი, ტეტრაბიბლოსი I.9. ორბი 1° — თანამედროვე კონვენციაა.", "Source: Ptolemy, Tetrabiblos I.9. The 1° orb is a modern convention.", "Источник: Птолемей, Тетрабиблос I.9. Орб 1° — современная условность."),
  members: L3("ვარსკვლავებთან კონტაქტები ხელმისაწვდომია შესვლის შემდეგ.", "Fixed-star contacts are available after signing in.", "Контакты со звёздами доступны после входа."),
};
const PATTERN_NAME: Record<string, { ka: string; en: string; ru: string }> = {
  "grand-trine": L3("დიდი ტრიგონი", "Grand trine", "Большой трин"), "t-square": L3("T-კვადრატი", "T-square", "Тау-квадрат"),
  "grand-cross": L3("დიდი ჯვარი", "Grand cross", "Большой крест"), yod: L3("იოდი", "Yod", "Йод"),
  kite: L3("ფრანი", "Kite", "Воздушный змей"), stellium: L3("სტელიუმი", "Stellium", "Стеллиум"),
};

function FeaturesPanel({ chart }: { chart: DualChart }) {
  const { lang } = useLang();
  const f = chart.features;
  const nm = (n: string) => BODY_NAME[n === "Ascendant" ? "asc" : n === "Midheaven" ? "mc" : lowerId(n).replace(/ \(.*\)$/, "")]?.[lang] ?? n;
  return (
    <details className="card">
      <summary style={{ cursor: "pointer", fontWeight: 600 }}>{FT.title[lang]}</summary>
      <div className="stack" style={{ marginTop: "var(--space-4)" }}>
        <h4>{FT.patterns[lang]}</h4>
        {f.patterns.length === 0 ? <p>{FT.noPatterns[lang]}</p> : (
          <ul>{f.patterns.map((p, i) => <li key={i}><strong>{PATTERN_NAME[p.kind][lang]}</strong>: {p.bodies.map(nm).join(" · ")}{p.sign ? ` (${SIGN_NAME[p.sign.toLowerCase() as keyof typeof SIGN_NAME]?.[lang] ?? p.sign})` : ""}</li>)}</ul>
        )}
        <p className="caption">{FT.modern[lang]}</p>
        <h4>{FT.stars[lang]}</h4>
        {f.fixedStars === null ? <p className="caption">{FT.members[lang]}</p> : f.fixedStars.length === 0 ? <p>{FT.noStars[lang]}</p> : (
          <table className="data">
            <thead><tr><th></th><th></th><th>{FT.nature[lang]}</th><th>orb</th></tr></thead>
            <tbody>{f.fixedStars.map((s, i) => (
              <tr key={i}><td>{s.starName}</td><td>{nm(s.point)}</td><td>{s.nature.map(nm).join(", ")}</td><td className="tabular">{s.orb.toFixed(2)}°</td></tr>
            ))}</tbody>
          </table>
        )}
        <p className="caption">{FT.starsSource[lang]}</p>
      </div>
    </details>
  );
}
import {
  BODY_GLYPH, PLANET_FACULTY, PLANET_TRUMP, SIGN_IDS, SIGN_TRUMP, type BodyId, type TrumpId,
} from "@/data/correspondences";
import { ANGULARITY_NAME, ASPECT_NAME, BODY_NAME, DIGNITY_NAME, FACULTY_NAME, SIGN_NAME, trumpName } from "@/data/names";
import { DIGNITY_IMAGE, HOUSE_TOPIC, SOLAR_PHASE_TEXT } from "@/data/astro-texts";
import { ASC_IN, MOON_IN, SUN_IN, type PlacementText } from "@/data/big-three";
import { aspectText, housePhrase, PLANET_KA, placementText } from "@/data/placement-texts";

type Selected = { kind: "body"; id: BodyId } | { kind: "metric"; id: "lifePath" | "nameNumber" | "hourLord" | "chartRuler" } | null;

export default function AstrologyPage() {
  return <Suspense><AstrologyInner /></Suspense>;
}

function AstrologyInner() {
  const { t, lang, user } = useLang();
  const profileId = useSearchParams().get("profile");
  const [savedMsg, setSavedMsg] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [unknownTime, setUnknownTime] = useState(false);
  const [approx, setApprox] = useState(false);
  const [place, setPlace] = useState<Place | "other" | null>(null);
  const [lat, setLat] = useState(""); const [lon, setLon] = useState(""); const [tz, setTz] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [chart, setChart] = useState<DualChart | null>(null);
  const [busy, setBusy] = useState<"chart" | "reading" | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [reading, setReading] = useState<string | null>(null);
  const [readingError, setReadingError] = useState<unknown>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Selected>(null);

  const errors = {
    date: !/^\d{4}-\d{2}-\d{2}$/.test(date),
    time: !unknownTime && !/^\d{2}:\d{2}$/.test(time),
    place: !place || (place === "other" && (lat === "" || lon === "" || tz === "" || isNaN(+lat) || isNaN(+lon))),
  };
  const valid = !errors.date && !errors.time && !errors.place;

  const birth = useMemo(() => ({
    date, time: unknownTime ? undefined : time, timeAccuracy: unknownTime ? "unknown" : approx ? "approximate" : "exact",
    latitude: place && place !== "other" ? place.lat : Number(lat), longitude: place && place !== "other" ? place.lon : Number(lon),
    timeZone: place && place !== "other" ? place.tz : tz.trim(),
  }), [date, time, unknownTime, approx, place, lat, lon, tz]);

  async function calc(e: React.FormEvent) {
    e.preventDefault(); setSubmitted(true);
    if (!valid) return;
    setBusy("chart"); setError(null); setReading(null); setReadingError(null); setSelected(null);
    try { setChart(await postJson<DualChart>("/api/astrology/chart", { birth, name: name || undefined })); }
    catch (err) { setError(err); setChart(null); }
    finally { setBusy(null); }
  }
  // Personalisation: open a saved birth profile (?profile=id), or the primary one, from "My page".
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    fetch("/api/profiles").then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (cancelled || !d?.profiles?.length) return;
      const p = d.profiles.find((x: { id: string }) => x.id === profileId) ?? (profileId ? null : d.profiles.find((x: { is_primary: number }) => x.is_primary));
      if (!p) return;
      setDate(p.date); setTime(p.time ?? ""); setUnknownTime(p.time_accuracy === "unknown"); setApprox(p.time_accuracy === "approximate");
      const known = PLACES.find((pl) => Math.abs(pl.lat - p.latitude) < 1e-4 && Math.abs(pl.lon - p.longitude) < 1e-4 && pl.tz === p.time_zone);
      if (known) setPlace(known); else { setPlace("other"); setLat(String(p.latitude)); setLon(String(p.longitude)); setTz(p.time_zone); }
      setName(p.name ?? "");
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [user, profileId]);

  async function saveProfile() {
    const label = window.prompt(t("profile_label"), name || t("your_sky"));
    if (!label) return;
    const placeLabel = place && place !== "other" ? place[lang] : undefined;
    await postJson("/api/profiles", { label, birth, placeLabel, name: name || undefined });
    setSavedMsg(true);
  }

  async function readAll() {
    setBusy("reading"); setReadingError(null);
    try {
      setReading(null); setSavedId(null);
      let first = true;
      await postStream("/api/astrology/reading", { birth, name: name || undefined, language: lang }, (full) => {
        const { text, savedId: sid } = splitSaved(full);
        if (!text) return;
        setReading(text); setBusy(null);
        if (sid) setSavedId(sid);
        if (first) { first = false; setTimeout(() => document.getElementById("full-reading")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60); }
      });
    } catch (err) { setReadingError(err); }
    finally { setBusy(null); }
  }

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">{t("nav_astrology")}</p>
        <h1>{t("astro_title")}</h1>
        <p className="lead">{t("astro_lead")}</p>
      </header>

      <form className="card" onSubmit={calc} noValidate style={{ display: "grid", gap: "var(--space-5)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))" }}>
        <div className={`field ${submitted && errors.date ? "field--error" : ""}`}>
          <label className="label" htmlFor="bd">{t("birth_date")}</label>
          <input id="bd" type="date" className="input" min="1800-01-01" max="2100-12-31" value={date} onChange={(e) => setDate(e.target.value)} aria-invalid={submitted && errors.date} />
          {submitted && errors.date && <span className="hint">{t("err_date")}</span>}
        </div>
        <div className={`field ${submitted && errors.time ? "field--error" : ""}`}>
          <label className="label" htmlFor="bt">{t("birth_time")}</label>
          <input id="bt" type="time" className="input" value={time} disabled={unknownTime} onChange={(e) => setTime(e.target.value)} aria-invalid={submitted && errors.time} />
          <span className="hint">{submitted && errors.time ? t("err_time") : t("time_hint")}</span>
          <label className="check"><input type="checkbox" checked={unknownTime} onChange={(e) => setUnknownTime(e.target.checked)} /> {t("time_unknown")}</label>
          {!unknownTime && (
            <label className="check"><input type="checkbox" checked={approx} onChange={(e) => setApprox(e.target.checked)} /> {t("time_approx")}</label>
          )}
        </div>
        <div className={submitted && errors.place ? "field--error" : ""}>
          <PlaceField value={place} onChange={setPlace} />
          {submitted && errors.place && <span className="hint">{t("err_place")}</span>}
        </div>
        {place === "other" && (
          <>
            <div className="field"><label className="label" htmlFor="la">{t("latitude")}</label><input id="la" className="input tabular" inputMode="decimal" value={lat} onChange={(e) => setLat(e.target.value)} /></div>
            <div className="field"><label className="label" htmlFor="lo">{t("longitude")}</label><input id="lo" className="input tabular" inputMode="decimal" value={lon} onChange={(e) => setLon(e.target.value)} /></div>
            <div className="field"><label className="label" htmlFor="tz">{t("timezone")}</label><input id="tz" className="input" value={tz} onChange={(e) => setTz(e.target.value)} /></div>
          </>
        )}
        <div className="field">
          <label className="label" htmlFor="nm">{t("name_short")}</label>
          <input id="nm" className="input" lang="ka" value={name} onChange={(e) => setName(e.target.value)} />
          <span className="hint">{t("name_hint_astro")}</span>
        </div>
        <div className="form-actions">
          <button className="btn btn--primary btn--lg" type="submit" disabled={busy !== null}>{busy === "chart" ? t("working") : t("calculate")}</button>
        </div>
      </form>

      {error != null && <ReadingPanel error={error} />}
      {chart && user && (
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-3)", alignItems: "center" }}>
          {savedMsg && <span className="caption" style={{ color: "var(--success)" }}>{t("saved")}</span>}
          <button className="btn btn--ghost" onClick={saveProfile}>{t("save_profile")}</button>
        </div>
      )}
      {chart && <p className="caption" style={{ margin: 0 }}>{t("result_note")}</p>}
      {chart && chart.access === "guest" && <LoginPrompt />}
      {chart && <ChartView chart={chart} selected={selected} setSelected={setSelected} onReadAll={readAll} busy={busy === "reading"} />}
      {chart && <LabPanel birth={birth} />}
      <div id="full-reading" style={{ scrollMarginTop: "80px" }} className="stack">
        <ReadingPanel text={reading} error={readingError} loading={busy === "reading"} />
        <ReadingActions savedId={savedId} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------

const lowerId = (n: string) => n.toLowerCase() as BodyId;
const ASPECT_MAP = { conjunction: "conj", sextile: "sext", square: "square", trine: "trine", opposition: "opp" } as const;

function toWheel(chart: DualChart): WheelChart {
  const w = chart.western;
  const sid: Record<string, number> = Object.fromEntries((chart.vedic?.grahas ?? []).map((g) => [lowerId(g.name), g.sidLon]));
  return {
    asc: w.angles?.ascendant ?? null,
    mc: w.angles?.midheaven ?? null,
    cusps: w.placidusCusps,
    bodies: [
      ...w.planets.map((p) => ({
        id: lowerId(p.name), lon: p.lon, retro: p.retrograde, house: p.wholeSignHouse, siderealLon: sid[lowerId(p.name)],
        dignity: p.dignity ? (p.dignity.domicile ? "domicile" : p.dignity.exaltation ? "exaltation" : p.dignity.detriment ? "detriment" : p.dignity.fall ? "fall" : p.dignity.peregrine ? "peregrine" : undefined) : undefined,
        modern: p.layer === "modern",
      })),
      { id: "node" as BodyId, lon: w.nodes.northNode, retro: true, siderealLon: sid.rahu, house: w.angles ? (Math.floor(w.nodes.northNode / 30) - Math.floor(w.angles.ascendant / 30) + 12) % 12 + 1 : null },
    ],
    // The wheel's web shows the Ptolemaic aspects only; minor aspects live in the aspect grid.
    aspects: w.aspects.flatMap((a) => (a.layer === "traditional" && a.type in ASPECT_MAP)
      ? [{ a: lowerId(a.a), b: lowerId(a.b), type: ASPECT_MAP[a.type as keyof typeof ASPECT_MAP], orb: a.orb, allowed: a.allowedOrb }] : []),
  };
}

function ChartView({ chart, selected, setSelected, onReadAll, busy }: {
  chart: DualChart; selected: Selected; setSelected: (s: Selected) => void; onReadAll: () => void; busy: boolean;
}) {
  const { t, lang } = useLang();
  const wide = useMediaQuery("(min-width: 1024px)");
  const wheel = useMemo(() => toWheel(chart), [chart]);
  const w = chart.western, v = chart.vedic, m = chart.metrics;
  const sensitive = [...new Set([...w.timeSensitive, ...(v?.timeSensitive ?? [])])];
  const selBody = selected?.kind === "body" ? selected.id : null;

  const panel = selected ? (selected.kind === "body" ? <BodyDetail chart={chart} id={selected.id} /> : <MetricDetail chart={chart} id={selected.id} />) : null;
  const panelTitle = selected?.kind === "body" ? (BODY_NAME[selected.id]?.[lang] ?? selected.id)
    : selected ? t(({ lifePath: "metric_life_path", nameNumber: "metric_name_number", hourLord: "metric_hour_lord", chartRuler: "metric_chart_ruler" } as const)[selected.id]) : "";

  return (
    <section className="stack reveal" style={{ ["--stack-gap" as string]: "var(--space-5)" }} aria-label={t("astro_title")}>
      <p className="caption tabular">
        {fmt(t("confirm_line"), { utc: chart.birth.utc.replace("T", " ").slice(0, 16), lat: chart.birth.latitude.toFixed(4), lon: chart.birth.longitude.toFixed(4), tz: chart.birth.timeZone })}
      </p>
      {sensitive.length > 0 && (
        <div className="card" role="note" style={{ borderColor: "var(--warning)" }}>
          <p style={{ margin: 0 }}><strong style={{ color: "var(--warning)" }}>{t("time_warning")}</strong> <span style={{ color: "var(--text-muted)" }}>{sensitive.join(" · ")}</span></p>
        </div>
      )}

      {/* Metric tiles */}
      <div style={{ display: "grid", gap: "var(--space-3)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 10rem), 1fr))" }}>
        <Metric label={t("metric_life_path")} value={String(m.lifePath.lifePath)} note={m.lifePath.reductionPath.join(" → ")} onClick={() => setSelected({ kind: "metric", id: "lifePath" })} active={selected?.kind === "metric" && selected.id === "lifePath"} />
        <Metric label={t("metric_name_number")} value={m.nameNumber ? String(m.nameNumber.reduced) : t("metric_none")} note={m.nameNumber ? m.nameNumber.reductionPath.join(" → ") : undefined}
          onClick={m.nameNumber ? () => setSelected({ kind: "metric", id: "nameNumber" }) : undefined} active={selected?.kind === "metric" && selected.id === "nameNumber"} />
        <Metric label={t("metric_hour_lord")} value={m.hourLord ? BODY_GLYPH[lowerId(m.hourLord.lord)] : t("metric_none")} glyph note={m.hourLord ? BODY_NAME[lowerId(m.hourLord.lord)][lang] : undefined}
          onClick={m.hourLord ? () => setSelected({ kind: "metric", id: "hourLord" }) : undefined} active={selected?.kind === "metric" && selected.id === "hourLord"} />
        <Metric label={t("metric_chart_ruler")} value={m.chartRuler ? BODY_GLYPH[lowerId(m.chartRuler)] : t("metric_none")} glyph note={m.chartRuler ? BODY_NAME[lowerId(m.chartRuler)][lang] : undefined}
          onClick={m.chartRuler ? () => setSelected({ kind: "metric", id: "chartRuler" }) : undefined} active={selected?.kind === "metric" && selected.id === "chartRuler"} />
      </div>

      <div style={{ display: "grid", gap: "var(--space-6)", gridTemplateColumns: wide ? "minmax(0, 1.25fr) minmax(0, 1fr)" : "1fr", alignItems: "start" }}>
        <div className="card" style={{ background: "var(--bg-sunken)" }}>
          <NatalWheel data={wheel} selected={selBody} onSelect={(id) => setSelected({ kind: "body", id })} />
          <p className="caption" style={{ textAlign: "center", marginTop: "var(--space-3)", marginInline: "auto" }}>{t("tap_planet")}</p>
          <p className="caption" style={{ textAlign: "center", marginInline: "auto" }}>{t("provenance")}</p>
        </div>
        {wide && (
          <aside className="card" style={{ position: "sticky", top: "calc(var(--header-h) + var(--space-4))", minHeight: 240 }} aria-live="polite">
            {panel ? <><h3 style={{ fontSize: "var(--fs-h4)" }}>{panelTitle}</h3>{panel}</> : <p className="caption">{t("tap_planet")}</p>}
          </aside>
        )}
      </div>
      {!wide && <Sheet open={!!selected} onClose={() => setSelected(null)} title={panelTitle}>{panel}</Sheet>}

      <ChartTexts chart={chart} />

      <section className="card" aria-labelledby="asp-h">
        <h2 id="asp-h" style={{ fontSize: "var(--fs-h3)" }}>{t("aspects")}</h2>
        <Aspectarian aspects={w.aspects} />
      </section>

      {chart.access === "member" ? (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button className="btn btn--secondary btn--lg" onClick={onReadAll} disabled={busy}>{busy ? t("working") : t("read_whole_chart")}</button>
        </div>
      ) : <LoginPrompt text={t("login_for_reading")} />}

      <details className="card">
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>{t("chart_table")}</summary>
        <div style={{ overflowX: "auto", marginTop: "var(--space-4)" }}>
          <table className="data">
            <thead><tr><th>{t("planet")}</th><th>{t("position")}</th><th>{t("house")}</th><th>{t("dignity")}</th><th>{t("sidereal_sign")}</th></tr></thead>
            <tbody>
              {w.planets.map((p) => {
                const g = v?.grahas.find((x) => x.name === p.name);
                return (
                  <tr key={p.name} style={{ color: p.layer === "modern" ? "var(--text-muted)" : undefined }}>
                    <td><span className="glyph">{BODY_GLYPH[lowerId(p.name)]}</span> {BODY_NAME[lowerId(p.name)][lang]}{p.retrograde ? " ℞" : ""}</td>
                    <td>{formatDegMin(p.lon)} {SIGN_NAME[SIGN_IDS[Math.floor(p.lon / 30)]][lang]}</td>
                    <td>{p.wholeSignHouse ?? "—"}{p.quadrantHouse && p.quadrantHouse !== p.wholeSignHouse ? ` / ${p.quadrantHouse}` : ""}</td>
                    <td>{p.dignity ? `${dignityList(p.dignity, lang)} (${p.dignity.score > 0 ? "+" : ""}${p.dignity.score})` : "—"}</td>
                    <td>{g ? `${g.degree.toFixed(1)}° ${SIGN_NAME[SIGN_IDS[Math.floor(g.sidLon / 30)]][lang]}` : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <h4 style={{ marginTop: "var(--space-5)" }}>{t("aspects")}</h4>
          <table className="data">
            <tbody>
              {w.aspects.filter((a) => a.layer === "traditional").map((a, i) => (
                <tr key={i}><td>{BODY_NAME[lowerId(a.a)][lang]} — {BODY_NAME[lowerId(a.b)][lang]}</td><td>{ASPECT_NAME[a.type][lang]}</td><td>{a.orb.toFixed(2)}°</td><td>{ASPECT_NAME[a.applying ? "applying" : "separating"][lang]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <FeaturesPanel chart={chart} />

      {v && chart.timing && (
      <details className="card">
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>{t("vedic_section")}</summary>
        <div style={{ overflowX: "auto", marginTop: "var(--space-4)" }}>
          {v.lagna && <p>Lagna: {SIGN_NAME[SIGN_IDS[Math.floor(v.lagna.sidLon / 30)]][lang]} · {v.lagna.nakshatra.name} · D9 {v.lagna.navamsa}</p>}
          <table className="data">
            <thead><tr><th>{t("planet")}</th><th>{t("position")}</th><th>{t("nakshatra")}</th><th>D9</th><th>{t("dignity")}</th></tr></thead>
            <tbody>
              {v.grahas.map((g) => (
                <tr key={g.name}>
                  <td>{BODY_NAME[lowerId(g.name)][lang]}</td>
                  <td>{g.degree.toFixed(2)}° {SIGN_NAME[SIGN_IDS[Math.floor(g.sidLon / 30)]][lang]}{g.houseFromLagna ? ` · ${g.houseFromLagna}` : ""}</td>
                  <td>{g.nakshatra.name} {g.nakshatra.pada}</td>
                  <td>{g.navamsa}{g.vargottama ? " ★" : ""}</td>
                  <td>{g.dignity ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h4 style={{ marginTop: "var(--space-5)" }}>{t("timing")}</h4>
          <ul className="small">
            {chart.timing.profection && <li>{t("profection")}: {chart.timing.ageYears} → {t("house")} {chart.timing.profection.house}, {BODY_NAME[lowerId(chart.timing.profection.lordOfYear)][lang]}</li>}
            {chart.timing.currentDasha && <li>{t("dasha_now")}: {BODY_NAME[lowerId(chart.timing.currentDasha.mahadasha)][lang]} / {chart.timing.currentDasha.antardasha ? BODY_NAME[lowerId(chart.timing.currentDasha.antardasha)][lang] : "—"} ({t("until")} {chart.timing.currentDasha.antarEnd?.slice(0, 10)})</li>}
          </ul>
        </div>
      </details>
      )}

      <details className="card caption">
        <summary style={{ cursor: "pointer" }}>{t("settings")}</summary>
        <pre style={{ whiteSpace: "pre-wrap", marginTop: "var(--space-3)" }}>{JSON.stringify({ birth: chart.birth, western: w.settings, vedic: v?.settings ?? null }, null, 2)}</pre>
      </details>
    </section>
  );
}

function Metric({ label, value, note, onClick, active, glyph }: { label: string; value: string; note?: string; onClick?: () => void; active?: boolean; glyph?: boolean }) {
  const content = (
    <span className="metric">
      <span className="metric__label">{label}</span>
      <span className={`metric__value ${glyph ? "glyph" : ""}`} style={{ color: active ? "var(--accent)" : undefined }}>{value}</span>
      {note && <span className="metric__note" style={{ color: "var(--text-muted)" }}>{note}</span>}
    </span>
  );
  if (!onClick) return <div className="card">{content}</div>;
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`card card--interactive ${active ? "card--selected" : ""}`} style={{ textAlign: "start", font: "inherit", color: "inherit", minHeight: 44 }}>
      {content}
    </button>
  );
}

function dignityList(d: NonNullable<DualChart["western"]["planets"][number]["dignity"]>, lang: "ka" | "en" | "ru") {
  const keys = (["domicile", "exaltation", "triplicity", "term", "face", "detriment", "fall"] as const).filter((k) => d[k]);
  return (keys.length ? keys : ["peregrine" as const]).map((k) => DIGNITY_NAME[k][lang]).join(", ");
}

function BodyDetail({ chart, id }: { chart: DualChart; id: BodyId }) {
  const { t, lang } = useLang();
  const w = chart.western;
  const isNode = id === "node";
  const p = w.planets.find((x) => lowerId(x.name) === id);
  const lon = isNode ? w.nodes.northNode : p!.lon;
  const signIdx = Math.floor(lon / 30);
  const sign = SIGN_IDS[signIdx];
  const graha = chart.vedic?.grahas.find((g) => lowerId(g.name) === (isNode ? ("rahu" as BodyId) : id));
  const sidSign = graha ? SIGN_IDS[Math.floor(graha.sidLon / 30)] : null;
  const doubleWitness = sidSign === sign;
  const planetTrump: TrumpId | undefined = (PLANET_TRUMP as Partial<Record<string, TrumpId>>)[id];
  const signTrump = SIGN_TRUMP[sign];
  const faculty = (PLANET_FACULTY as Record<string, { macrobius: string; ibnEzra: string }>)[id];
  const house = isNode ? (w.angles ? (signIdx - Math.floor(w.angles.ascendant / 30) + 12) % 12 + 1 : null) : p!.wholeSignHouse;
  const dignity = p?.dignity;
  const dKeys = dignity ? (["domicile", "exaltation", "triplicity", "term", "face", "detriment", "fall"] as const).filter((k) => dignity[k]) : [];

  return (
    <div className="stack small" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <p style={{ margin: 0, fontSize: "var(--fs-body)" }}>
        <span className="glyph" style={{ color: "var(--accent)", fontSize: "1.6em", marginInlineEnd: "var(--space-2)" }}>{BODY_GLYPH[id]}</span>
        <span className="tabular">{formatDegMin(lon)}</span> {SIGN_NAME[sign][lang]}{house ? ` · ${t("house")} ${house}` : ""}{p?.retrograde ? ` · ℞ ${t("retrograde")}` : ""}
      </p>
      <div className="badges" style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
        {sidSign && (doubleWitness
          ? <span className="badge" title={t("double_witness_hint")}>{t("double_witness")}</span>
          : <span className="badge" style={{ background: "var(--surface)", color: "var(--text-muted)" }} title={t("zodiacs_differ")}>{t("sidereal_sign")}: {SIGN_NAME[sidSign][lang]}</span>)}
      </div>
      {sidSign && <p className="caption" style={{ margin: 0 }}>{doubleWitness ? t("double_witness_hint") : t("zodiacs_differ")}</p>}

      <section>
        <p className="overline" style={{ marginBottom: "var(--space-1)" }}>{t("card_in_card")}</p>
        <p style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "var(--fs-lead)" }}>
          {planetTrump ? <>{trumpName(planetTrump, lang)} <span style={{ color: "var(--text-muted)" }}>{t("within")}</span> {trumpName(signTrump, lang)}</> : trumpName(signTrump, lang)}
        </p>
      </section>

      {faculty && (
        <section>
          <p className="caption" style={{ margin: 0 }}>{t("soul_faculty")}</p>
          <p style={{ margin: 0 }}>{FACULTY_NAME[faculty.macrobius][lang]}{faculty.ibnEzra !== faculty.macrobius && <span style={{ color: "var(--text-muted)" }}> · {t("second_layer")}: {FACULTY_NAME[faculty.ibnEzra][lang]}</span>}</p>
        </section>
      )}

      {house && (
        <section>
          <p className="caption" style={{ margin: 0 }}>{t("house_topic")} {house}</p>
          <p style={{ margin: 0 }}>{HOUSE_TOPIC[house][lang]}{p?.quadrantHouse && p.quadrantHouse !== house ? ` · Placidus ${p.quadrantHouse}` : ""}{p?.angularity ? ` · ${ANGULARITY_NAME[p.angularity][lang]}` : ""}</p>
        </section>
      )}

      {dignity && (
        <section>
          <p className="caption" style={{ margin: 0 }}>{t("dignity")} ({dignity.score > 0 ? "+" : ""}{dignity.score})</p>
          <ul style={{ margin: 0, paddingInlineStart: "var(--space-5)" }}>
            {(dKeys.length ? dKeys : (["peregrine"] as const)).map((k) => <li key={k}>{DIGNITY_NAME[k][lang]}: {DIGNITY_IMAGE[k][lang]}</li>)}
          </ul>
        </section>
      )}

      {p?.solarPhase && p.name !== "Sun" && (
        <section>
          <p className="caption" style={{ margin: 0 }}>{t("solar_phase")}</p>
          <p style={{ margin: 0 }}>{SOLAR_PHASE_TEXT[p.solarPhase][lang]}</p>
        </section>
      )}

      {p && (() => {
        const mine = w.aspects.filter((a) => a.a === p.name || a.b === p.name);
        return mine.length > 0 && (
          <section>
            <p className="caption" style={{ margin: 0 }}>{t("aspects")}</p>
            <ul style={{ margin: 0, paddingInlineStart: "var(--space-5)" }}>
              {mine.map((a, i) => {
                const other = a.a === p.name ? a.b : a.a;
                return <li key={i}>{ASPECT_NAME[a.type][lang]} <span className="glyph">{BODY_GLYPH[lowerId(other)]}</span> {BODY_NAME[lowerId(other)][lang]} <span className="tabular" style={{ color: "var(--text-muted)" }}>{a.orb.toFixed(1)}°</span></li>;
              })}
            </ul>
          </section>
        );
      })()}

      {p?.sect && <p className="caption" style={{ margin: 0 }}>{p.sect.inSect ? t("in_sect") : t("out_of_sect")}{p.sect.hayz ? " · hayz" : p.sect.halb ? " · halb" : ""}</p>}
      {graha && <p className="caption" style={{ margin: 0 }}>{t("nakshatra")}: {graha.nakshatra.name} {graha.nakshatra.pada} · D9 {graha.navamsa}</p>}
      {chart.access === "guest" && (
        <p className="caption" style={{ margin: 0, borderTop: "var(--hairline) solid var(--divider)", paddingTop: "var(--space-3)" }}>
          <span className="glyph" aria-hidden style={{ color: "var(--accent)" }}>✦</span> {t("locked")}: {t("house_topic")}, {t("dignity")}, {t("double_witness")}, {t("nakshatra")}.
        </p>
      )}
    </div>
  );
}

/** Explanations above each metric (owner 2026-12-01: "more explanation", design unchanged). */
const METRIC_HELP: Record<"lifePath" | "nameNumber" | "hourLord" | "layers", Record<"ka" | "en" | "ru", string>> = {
  lifePath: { ka: "ცხოვრების გზის რიცხვი დაბადების თარიღის ყველა ციფრის ჯამია, ერთნიშნა რიცხვამდე შემცირებული. ეს თანამედროვე ნუმეროლოგიური მეთოდია: ის ხასიათის ძირითად ტონს აღწერს და არა მოვლენებს.", en: "The life path is the sum of all digits of the birth date, reduced to one digit. A modern numerological method: it describes the basic tone of character, not events.", ru: "Число жизненного пути — сумма всех цифр даты рождения, сведённая к одной цифре. Это современный нумерологический метод: он описывает основной тон характера, а не события." },
  nameNumber: { ka: "სახელის რიცხვი შენი სახელის ქართული ასოების ისტორიული რიცხვითი მნიშვნელობების ჯამია (ა = 1, ბ = 2 … ჰ = 5000), რომელიც ერთნიშნა რიცხვამდე მცირდება. ჯამი და შემცირების გზა ორივე ჩანს — ზოგჯერ შუალედური რიცხვიც მნიშვნელოვანია.", en: "The name number is the sum of the historical numerical values of the Georgian letters of your name (ა = 1, ბ = 2 … ჰ = 5000), reduced to one digit. Both the total and the reduction path are shown — intermediate numbers can matter too.", ru: "Число имени — сумма исторических числовых значений грузинских букв имени (ა = 1, ბ = 2 … ჰ = 5000), сведённая к одной цифре. Показаны и сумма, и путь сведения — промежуточные числа тоже важны." },
  hourLord: { ka: "საათის მმართველი პლანეტაა, რომელიც დაბადების მომენტში „პლანეტარულ საათს“ მართავდა. დღე და ღამე თორმეტ-თორმეტ საათად იყოფა, პლანეტები კი ქალდეური რიგით ენაცვლებიან ერთმანეთს (სატურნი, იუპიტერი, მარსი, მზე, ვენერა, მერკური, მთვარე). ტრადიციაში ეს რუკის დამატებითი მოწმეა.", en: "The hour lord is the planet ruling the “planetary hour” at birth. Day and night are each split into twelve hours, and the planets follow one another in Chaldean order (Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon). In the tradition it is an extra witness of the chart.", ru: "Управитель часа — планета, правившая «планетарным часом» в момент рождения. День и ночь делятся на двенадцать часов, планеты сменяются в халдейском порядке (Сатурн, Юпитер, Марс, Солнце, Венера, Меркурий, Луна). В традиции это дополнительный свидетель карты." },
  layers: { ka: "როგორ წავიკითხოთ ქვემოთ: მაკრობიუსი — ანტიკური არითმოლოგია, რიცხვის ფილოსოფიური ხატი; ლუწობა — კენტი „მამრობითი“, ლუწი „მდედრობითი“ (კლასიკური წყვილი); სეფირა — სიცოცხლის ხის იმავე ნომრის წერტილი; ციკლის ფაზა — პაპიუსის მიხედვით, სად დგას რიცხვი ზრდის წრეში; სათნოება და მანკი — ამ რიცხვის ძლიერი და სუსტი მხარე; დიდი არკანა — იმავე ნომრის ტაროს ბარათი. ესენი სხვადასხვა ტრადიციის ფენებია და ერთად ერთი რიცხვის სხვადასხვა მხარეს აჩვენებს.", en: "How to read below: Macrobius — ancient arithmology, the number's philosophical image; parity — odd “masculine”, even “feminine” (the classical pair); sephira — the point of the Tree of Life with the same number; cycle phase — where the number stands in Papus's circle of growth; virtue and vice — its strong and weak side; major arcanum — the tarot card with the same number. These are layers from different traditions, each showing another side of one number.", ru: "Как читать ниже: Макробий — античная арифмология, философский образ числа; чётность — нечётное «мужское», чётное «женское» (классическая пара); сфира — точка Древа жизни с тем же номером; фаза цикла — место числа в круге роста по Папюсу; добродетель и порок — сильная и слабая сторона числа; старший аркан — карта таро с тем же номером. Это слои разных традиций, показывающие разные стороны одного числа." },
};

function MetricDetail({ chart, id }: { chart: DualChart; id: "lifePath" | "nameNumber" | "hourLord" | "chartRuler" }) {
  const { t, lang } = useLang();
  const m = chart.metrics;
  if (id === "lifePath") return <div className="stack small"><p>{METRIC_HELP.lifePath[lang]}</p><p className="caption">{METRIC_HELP.layers[lang]}</p><p className="tabular">{m.lifePath.date} → {m.lifePath.reductionPath.join(" → ")}</p><NumberMeaning n={m.lifePath.lifePath} /></div>;
  if (id === "nameNumber" && m.nameNumber) return <div className="stack small"><p>{METRIC_HELP.nameNumber[lang]}</p><p className="caption">{METRIC_HELP.layers[lang]}</p><p className="tabular">{m.nameNumber.reductionPath.join(" → ")}</p><NumberMeaning n={m.nameNumber.reduced} /></div>;
  if (id === "hourLord" && m.hourLord) {
    return <div className="stack small"><p>{BODY_NAME[lowerId(m.hourLord.lord)][lang]} · {m.hourLord.isDayHour ? "☉" : "☽"} #{m.hourLord.hourNumber}</p><p className="caption">{t("hour_lord_hint")}</p><p>{METRIC_HELP.hourLord[lang]}</p></div>;
  }
  if (id === "chartRuler" && m.chartRuler) return <div className="stack small"><p>{BODY_NAME[lowerId(m.chartRuler)][lang]}</p><p className="caption">{t("chart_ruler_hint")}</p></div>;
  return null;
}

/** Chart texts before AI (owner 2026-11-30): ~150 words + strengths / challenge / advice, then a free "learn more". */
function ChartTexts({ chart }: { chart: DualChart }) {
  const { lang } = useLang();
  const sun = chart.western.planets.find((x) => lowerId(x.name) === "sun");
  const items: PlacementText[] = [];
  if (sun) { const tx = SUN_IN[SIGN_IDS[Math.floor(sun.lon / 30)]]?.[lang]; if (tx) items.push(tx); }
  const moon = chart.western.planets.find((x) => lowerId(x.name) === "moon");
  if (moon) { const tx = MOON_IN[SIGN_IDS[Math.floor(moon.lon / 30)]]?.[lang]; if (tx) items.push(tx); }
  const asc = chart.western.angles?.ascendant;
  if (asc != null) { const tx = ASC_IN[SIGN_IDS[Math.floor(asc / 30)]]?.[lang]; if (tx) items.push(tx); }
  if (!items.length) return null;
  const L = { plus: { ka: "ძლიერი მხარე", en: "Strengths", ru: "Сильные стороны" }, minus: { ka: "გამოწვევა", en: "Challenge", ru: "Вызов" },
    advice: { ka: "რჩევა", en: "Advice", ru: "Совет" }, more: { ka: "გაიგე მეტი — სრულიად უფასოდ →", en: "Learn more — completely free →", ru: "Узнать больше — бесплатно →" },
    head: { ka: "შენი რუკის მთავარი ხაზები", en: "The main lines of your chart", ru: "Главные линии вашей карты" } };
  return (
    <section className="card stack chart-texts" aria-labelledby="ct-h">
      <h2 id="ct-h" style={{ fontSize: "var(--fs-h3)" }}>{L.head[lang]}</h2>
      {items.map((x) => (
        <article key={x.title} className="chart-text">
          <h3>{x.title}</h3>
          {x.body.map((b, i) => <p key={i}>{b}</p>)}
          <ul>
            <li><strong>{L.plus[lang]}:</strong> {x.plus}</li>
            <li><strong>{L.minus[lang]}:</strong> {x.minus}</li>
            <li><strong>{L.advice[lang]}:</strong> {x.advice}</li>
          </ul>
        </article>
      ))}
      <PlanetTexts chart={chart} />
      <Link href="/library" className="chart-texts__more">{L.more[lang]}</Link>
    </section>
  );
}

/** Planets in signs and houses + the tightest major aspects (Georgian first; owner 2026-12-01). */
function PlanetTexts({ chart }: { chart: DualChart }) {
  const { lang } = useLang();
  const H = {
    planets: { ka: "პლანეტები ნიშნებში", en: "Planets in signs", ru: "Планеты в знаках" },
    planetsH: { ka: "პლანეტები ნიშნებსა და სახლებში", en: "Planets in signs and houses", ru: "Планеты в знаках и домах" },
    lights: { ka: "მნათობები სახლებში", en: "The lights in the houses", ru: "Светила в домах" },
    noTime: { ka: "დაბადების დრო უცნობია, ამიტომ სახლები არ ჩანს.", en: "The birth time is unknown, so houses are not shown.", ru: "Время рождения неизвестно, поэтому дома не показаны." },
    guest: { ka: "სახლები და პლანეტების ღირსებები (სახლში, ამაღლებაში, ზიანში თუ დაცემაში დგას) ანგარიშით შესვლის შემდეგ გამოჩნდება — უფასოდ.", en: "Houses and the planets' dignities (domicile, exaltation, detriment or fall) appear once you sign in — free of charge.", ru: "Дома и достоинства планет (обитель, экзальтация, изгнание или падение) появятся после входа в аккаунт — бесплатно." },
    aspects: { ka: "მთავარი ასპექტები", en: "Main aspects", ru: "Главные аспекты" },
    aspHelp: { ka: "ყველაზე ზუსტი ექვსი ძირითადი ასპექტი. რაც უფრო მცირეა ორბი (გრადუსი ზუსტი კუთხიდან), მით უფრო ძლიერად მოქმედებს.", en: "The six most exact major aspects. The smaller the orb (degrees from the exact angle), the stronger the effect.", ru: "Шесть самых точных мажорных аспектов. Чем меньше орбис (градусы от точного угла), тем сильнее действие." },
  };
  const w = chart.western;
  const timed = w.angles != null;
  const placements = ["mercury", "venus", "mars", "jupiter", "saturn"].map((id) => {
    const p = w.planets.find((x) => lowerId(x.name) === id);
    return p ? placementText({ id, sign: SIGN_IDS[Math.floor(p.lon / 30)], house: timed ? p.wholeSignHouse : null, retrograde: p.retrograde, dignity: p.dignity }, lang) : null;
  }).filter((x): x is NonNullable<typeof x> => !!x);
  const lights = timed ? (["sun", "moon"] as const).map((id) => {
    const p = w.planets.find((x) => lowerId(x.name) === id);
    return p?.wholeSignHouse ? housePhrase(id, p.wholeSignHouse, lang) : null;
  }).filter((x): x is string => !!x) : [];
  const aspects = w.aspects.filter((a) => (a as { layer?: string }).layer !== "minor")
    .map((a) => ({ ...a, a: lowerId(a.a), b: lowerId(a.b) }))
    .filter((a) => PLANET_KA[a.a] && PLANET_KA[a.b])
    .sort((x, y) => x.orb - y.orb).slice(0, 6)
    .map((a) => aspectText(a, lang)).filter((x): x is NonNullable<typeof x> => !!x);
  return (
    <>
      <details className="chart-text">
        <summary style={{ cursor: "pointer" }}><h3 style={{ display: "inline" }}>{(timed && chart.access !== "guest" ? H.planetsH : H.planets)[lang]}</h3></summary>
        {lights.length > 0 && <article><h4>{H.lights[lang]}</h4>{lights.map((t, i) => <p key={i}>{t}</p>)}</article>}
        {placements.map((x) => <article key={x.title}><h4>{x.title}</h4>{x.body.map((b, i) => <p key={i}>{b}</p>)}</article>)}
        {!timed && <p className="caption">{H.noTime[lang]}</p>}
        {timed && chart.access === "guest" && <p className="caption">{H.guest[lang]}</p>}
      </details>
      {aspects.length > 0 && <details className="chart-text">
        <summary style={{ cursor: "pointer" }}><h3 style={{ display: "inline" }}>{H.aspects[lang]}</h3></summary>
        <p className="caption">{H.aspHelp[lang]}</p>
        {aspects.map((x) => <article key={x.title}><h4>{x.title}</h4><p>{x.body}</p></article>)}
      </details>}
    </>
  );
}
