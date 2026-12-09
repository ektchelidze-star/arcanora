"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ReadingPanel } from "@/components/ReadingPanel";
import { LoginPrompt } from "@/components/LoginPrompt";
import { Sheet } from "@/components/ui/Sheet";
import { SpreadBoard, SpreadPreview, positionLabel, type BoardEntry } from "@/components/diagrams/tarot/SpreadBoard";
import { CardPicker } from "@/components/diagrams/tarot/CardPicker";
import { SpreadGuide } from "@/components/diagrams/tarot/SpreadGuide";
import { PhotoRecognize } from "@/components/PhotoRecognize";
import { wirthSynthesis } from "@/lib/engines/tarot/wirth";
import { deanVerdict } from "@/lib/engines/tarot/dean-yesno";
import { TreeOfLifeFigure } from "@/components/diagrams/tree/TreeOfLife";
import { postJson } from "@/lib/client";
import { spreadSummary } from "@/lib/tarot/summary";
import { allowedFor, positionKeys } from "@/lib/tarot/manual";
import { SPREADS, SPREAD_IDS, type SpreadId } from "@/data/spreads";
import { SPREAD_TEXT } from "@/data/spread-texts";
import {
  COURT, NUMBER_TABLE, numberToSephira, pathOfTrump, SEPHIROT, SUIT_ELEMENT, TRUMP, TRUMP_ORDER, trumpElement, type SuitId, type TrumpId,
} from "@/data/correspondences";
import {
  BODY_NAME, cardLabel, ELEMENT_NAME, MONTH_NAME, PHASE_NAME, SEPHIRA_NAME, SIGN_NAME, SUIT_NAME, trumpName, VIRTUE_NAME, WORLD_NAME,
} from "@/data/names";
import type { DeckId } from "@/lib/engines/tarot/deck";

const SUITS: SuitId[] = ["wands", "cups", "swords", "pentacles"];

export default function TarotPage() {
  const { t, lang, user } = useLang();
  const [question, setQuestion] = useState("");
  const [spreadId, setSpreadId] = useState<SpreadId>("past-present-future");
  const [deck, setDeck] = useState<DeckId>(user?.defaultDeck ?? "rws");
  const [suit, setSuit] = useState<SuitId>("cups");
  const [significator, setSignificator] = useState("major-high-priestess");
  const [startMonth, setStartMonth] = useState(new Date().getMonth() + 1);
  const [entries, setEntries] = useState<(BoardEntry | null)[]>(() => positionKeys("past-present-future").map(() => null));
  const [slot, setSlot] = useState<number | null>(null);
  const [reading, setReading] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const def = SPREADS[spreadId];
  const keys = useMemo(() => positionKeys(spreadId), [spreadId]);
  const text = SPREAD_TEXT[spreadId];
  const complete = entries.every(Boolean);
  const filled = entries.filter(Boolean) as BoardEntry[];
  const used = useMemo(() => def.allowRepeats ? new Set<string>() : new Set([...filled.map((e) => e.cardId), ...(def.significator ? [significator] : [])]), [filled, def.significator, significator, def.allowRepeats]);

  function chooseSpread(id: SpreadId) {
    setSpreadId(id); setEntries(positionKeys(id).map(() => null)); setReading(null); setError(null);
  }
  function setEntry(pos: number, e: BoardEntry | null) {
    setEntries((cur) => cur.map((x, i) => (i === pos - 1 ? e : x)));
    setReading(null);
  }
  async function read() {
    setBusy(true); setError(null);
    try {
      const r = await postJson<{ reading: { text: string } }>("/api/tarot/reading", {
        spread: spreadId, deck, question, language: lang,
        suit: def.requiresSuit ? suit : undefined, significator: def.significator ? significator : undefined,
        startMonth: def.dynamicLabels ? startMonth : undefined,
        cards: filled.map((e, i) => ({ position: i + 1, cardId: e.cardId, reversed: e.reversed })),
      });
      setReading(r.reading.text);
    } catch (e) { setError(e); }
    finally { setBusy(false); }
  }

  const summary = useMemo(() => (complete ? spreadSummary(filled, deck) : null), [complete, filled, deck]);
  const system = deck === "thoth" ? "thoth" : "gd";
  const highlight = useMemo(() => ({
    sephirot: [...new Set(filled.filter((c) => !c.cardId.startsWith("major-")).map((c) => Number(c.cardId.split("-")[1])).filter((n) => n <= 10))],
    paths: [...new Set(filled.filter((c) => c.cardId.startsWith("major-")).map((c) => pathOfTrump(c.cardId.slice(6) as TrumpId, system).path))],
  }), [filled, system]);

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">{t("nav_tarot")}</p>
        <h1>{t("tarot_title")}</h1>
        <p className="lead">{t("tarot_lead")}</p>
      </header>

      <section aria-labelledby="choose">
        <h2 id="choose" style={{ fontSize: "var(--fs-h3)" }}>{t("choose_spread")}</h2>
        <Link href="/tarot/dictionary" className="card card--interactive ok-link">
          <strong style={{ fontFamily: "var(--font-display)" }}>{({ ka: "ტაროს ლექსიკონი — 78 ბარათი ძველი წიგნებით", en: "Tarot dictionary — 78 cards from the old books", ru: "Словарь таро — 78 карт по старым книгам" } as Record<string, string>)[lang]}</strong>
        </Link>
        <Link href="/tarot/opening-of-the-key" className="card card--interactive ok-link">
          <strong style={{ fontFamily: "var(--font-display)" }}>{({ ka: "გასაღების გახსნა — ოქროს განთიადი / თოთი", en: "The Opening of the Key — Golden Dawn / Thoth", ru: "Открытие Ключа — Золотая Заря / Тот" } as Record<string, string>)[lang]}</strong>
          <span className="caption">{({ ka: "ხუთი ოპერაცია და თვლის დამხმარე (კროული, „თოთის წიგნი“) →", en: "Five operations and a counting assistant (Crowley, The Book of Thoth) →", ru: "Пять операций и помощник счёта (Кроули, «Книга Тота») →" } as Record<string, string>)[lang]}</span>
        </Link>
        <div role="radiogroup" aria-labelledby="choose" style={{ display: "grid", gap: "var(--space-3)", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 13rem), 1fr))" }}>
          {SPREAD_IDS.map((id) => {
            const d = SPREADS[id], on = id === spreadId;
            const n = d.groups.reduce((s, g) => s + g.positions.length, 0);
            return (
              <button key={id} type="button" role="radio" aria-checked={on} onClick={() => { chooseSpread(id); requestAnimationFrame(() => document.getElementById("spread-guide")?.scrollIntoView({ behavior: "smooth", block: "start" })); }}
                className={`card card--interactive ${on ? "card--selected" : ""}`} style={{ textAlign: "start", font: "inherit", color: "inherit", display: "grid", gap: "var(--space-2)" }}>
                <div style={{ maxWidth: 140 }}><SpreadPreview def={d} /></div>
                <strong style={{ fontFamily: "var(--font-display)" }}>{SPREAD_TEXT[id].name[lang]}</strong>
                <span className="caption">{SPREAD_TEXT[id].tradition[lang]} · {n} {t("cards_n")} · ~{d.minutes} {t("minutes")}</span>
              </button>
            );
          })}
        </div>
      </section>

      <SpreadGuide key={spreadId} def={def} name={text.name[lang]} tradition={text.tradition[lang]} howTo={text.howTo[lang]}
        cards={def.groups.reduce((s, g) => s + g.positions.length, 0)} />

      <section className="card stack" aria-label={t("how_to")}>
        <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 12rem), 1fr))" }}>
          <div className="field" style={{ gridColumn: "1 / -1" }}>
            <label className="label" htmlFor="q">{t("question")}</label>
            <textarea id="q" className="textarea" maxLength={1000} value={question} onChange={(e) => setQuestion(e.target.value)} />
            <span className="hint">{t("question_hint")}</span>
          </div>
          <div className="field">
            <label className="label" htmlFor="dk">{t("deck")}</label>
            <select id="dk" className="select" value={deck} onChange={(e) => setDeck(e.target.value as DeckId)}>
              <option value="rws">Rider–Waite–Smith</option><option value="marseille">Tarot de Marseille</option><option value="thoth">Thoth</option>
            </select>
          </div>
          {def.requiresSuit && (
            <div className="field">
              <label className="label" htmlFor="su">{t("suit_q")}</label>
              <select id="su" className="select" value={suit} onChange={(e) => { setSuit(e.target.value as SuitId); setEntries(keys.map(() => null)); }}>
                {SUITS.map((s) => <option key={s} value={s}>{SUIT_NAME[s][lang]}</option>)}
              </select>
            </div>
          )}
          {def.significator && (
            <div className="field">
              <label className="label" htmlFor="sg">{t("significator_q")}</label>
              <select id="sg" className="select" value={significator} onChange={(e) => setSignificator(e.target.value)}>
                {def.significator.choices.map((c) => <option key={c} value={c}>{cardLabel(c, lang, deck).title}</option>)}
              </select>
            </div>
          )}
          {def.dynamicLabels && (
            <div className="field">
              <label className="label" htmlFor="sm">{t("start_month")}</label>
              <select id="sm" className="select" value={startMonth} onChange={(e) => setStartMonth(Number(e.target.value))}>
                {MONTH_NAME.map((m, i) => <option key={i} value={i + 1}>{m[lang]}</option>)}
              </select>
            </div>
          )}
        </div>
      </section>

      <section className="stack" aria-labelledby="enter">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--space-3)", alignItems: "end" }}>
          <div>
            <h2 id="enter" style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{t("enter_cards")}</h2>
            <p className="caption" style={{ margin: 0 }}>{t("enter_hint")} · {filled.length}/{keys.length} {t("filled")}</p>
          </div>
          {filled.length > 0 && <button className="btn btn--ghost btn--sm" onClick={() => setEntries(keys.map(() => null))}>{t("restart")}</button>}
        </div>
        <PhotoRecognize fields={{ kind: "tarot", spread: spreadId, deck }} onResult={(cards) =>
          setEntries(keys.map((_, i) => { const c = cards.find((x) => x.position === i + 1); return c?.cardId ? { cardId: c.cardId, reversed: Boolean(c.reversed) } : null; }))} />
        <div className="card" style={{ background: "var(--bg-sunken)" }}>
          <SpreadBoard def={def} keys={keys} entries={entries} deck={deck} selected={slot} onSlot={setSlot}
            significator={def.significator ? significator : null} startMonth={startMonth} />
        </div>
        {spreadId === "dean-three-times" && filled.length === 3 && (() => {
          const d = deanVerdict(filled.map((e) => ({ cardId: e.cardId, reversed: e.reversed })));
          const A: Record<string, Record<string, string>> = {
            yes: { ka: "დიახ", en: "yes", ru: "да" }, "yes-fight": { ka: "დიახ, ბრძოლით", en: "yes, with a fight", ru: "да, с борьбой" },
            no: { ka: "არა", en: "no", ru: "нет" }, neutral: { ka: "ნეიტრალური", en: "neutral", ru: "нейтрально" }, unknown: { ka: "ჯერ უცნობია", en: "not yet known", ru: "пока неизвестно" },
          };
          const V: Record<string, Record<string, string>> = {
            certainly: { ka: "დიახ — დანამდვილებით", en: "Yes — certainly", ru: "Да — наверняка" },
            probably: { ka: "სავარაუდოდ დიახ, მაგრამ დრო დასჭირდება", en: "Probably yes, but it will take time", ru: "Вероятно да, но потребуется время" },
            no: { ka: "არა", en: "No", ru: "Нет" },
          };
          return <p className="card" style={{ margin: 0 }}><strong>{({ ka: "დინის ვერდიქტი", en: "Dean's verdict", ru: "Вердикт Дин" } as Record<string, string>)[lang]}: {V[d.verdict][lang]}</strong>{" "}
            <span className="caption">({d.answers.map((a) => A[a][lang]).join(" · ")})</span></p>;
        })()}
        {spreadId === "wirth-cross" && filled.length === 4 && (() => {
          const w = wirthSynthesis(filled.map((e) => e.cardId));
          return <p className="card" style={{ margin: 0 }}><strong>{({ ka: "სინთეზი (ცენტრი)", en: "Synthesis (centre)", ru: "Синтез (центр)" } as Record<string, string>)[lang]}:</strong>{" "}
            {cardLabel(w.cardId, lang, deck).title} <span className="caption">({w.path.join(" → ")})</span></p>;
        })()}
      </section>

      {complete && summary && (
        <section className="card rise" aria-label={t("summary")}>
          <p className="overline">{t("summary")}</p>
          <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 9rem), 1fr))" }}>
            <div className="metric">
              <span className="metric__label">{t("majors_share")}</span>
              <span className="metric__value tabular">{summary.majors}/{summary.total}</span>
              {summary.strongForces && <span className="badge">{t("strong_forces")}</span>}
            </div>
            <div className="metric">
              <span className="metric__label">{t("dominant_suit")}</span>
              <span className="metric__value" style={{ fontSize: "var(--fs-h4)" }}>{summary.dominantSuits.length ? summary.dominantSuits.map((s) => SUIT_NAME[s][lang]).join(" · ") : t("none")}</span>
            </div>
            <div className="metric">
              <span className="metric__label">{t("repeated_number")}</span>
              <span className="metric__value" style={{ fontSize: "var(--fs-h4)" }}>
                {summary.repeatedNumbers.length ? summary.repeatedNumbers.map((r) => `${r.number}×${r.count} · ${SEPHIRA_NAME[r.sephira][lang]}`).join(", ") : t("none")}
              </span>
            </div>
            <div className="metric">
              <span className="metric__label">{t("quintessence")}</span>
              <span className="metric__value" style={{ fontSize: "var(--fs-h4)" }}>
                {summary.quintessence ? `${summary.quintessence.path.join(" → ")} · ${trumpName(TRUMP_ORDER[summary.quintessence.value], lang, deck)}` : t("none")}
              </span>
            </div>
          </div>
        </section>
      )}

      {complete && (user ? (
        <>
          <section className="card rise" aria-label={t("tree_title")}>
            <p className="overline">{t("tree_title")}</p>
            <p className="caption">{t("tree_hint")}</p>
            <TreeOfLifeFigure highlight={highlight} system={system} deck={deck} caption={def.source} />
          </section>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button className="btn btn--primary btn--lg" onClick={read} disabled={busy || !question.trim()}>{busy ? t("working") : t("get_reading")}</button>
          </div>
          {!question.trim() && <p className="caption" style={{ textAlign: "center", marginInline: "auto" }}>{t("question")}: {t("question_hint")}</p>}
        </>
      ) : <LoginPrompt />)}

      <ReadingPanel text={reading} error={error} loading={busy} />

      <Sheet open={slot !== null} onClose={() => setSlot(null)}
        title={slot ? `${slot}. ${positionLabel(def, keys[slot - 1], lang, startMonth)}` : ""}>
        {slot !== null && (
          <div className="stack">
            <CardPicker key={`${spreadId}-${slot}`} deck={deck} current={entries[slot - 1]} used={used}
              allowed={allowedFor(spreadId, slot, suit)}
              onPick={(cardId, reversed) => setEntry(slot, { cardId, reversed })}
              onClear={() => setEntry(slot, null)} />
            {entries[slot - 1] && (user
              ? <CardDetail cardId={entries[slot - 1]!.cardId} deck={deck} />
              : <p className="caption">{t("locked")}: {t("correspondences")}</p>)}
          </div>
        )}
      </Sheet>
    </div>
  );
}

function CardDetail({ cardId, deck }: { cardId: string; deck: DeckId }) {
  const { t, lang } = useLang();
  const rows: [string, React.ReactNode][] = [];
  if (cardId.startsWith("major-")) {
    const tr = cardId.slice(6) as TrumpId;
    const p = pathOfTrump(tr, deck === "thoth" ? "thoth" : "gd");
    const a = TRUMP[tr].attribution;
    rows.push([t("letter"), <><span className="glyph">{TRUMP[tr].letter}</span> {TRUMP[tr].letterName}</>]);
    rows.push([t("path"), `${p.path} · ${SEPHIRA_NAME[SEPHIROT[p.from - 1].id][lang]} – ${SEPHIRA_NAME[SEPHIROT[p.to - 1].id][lang]}`]);
    rows.push([t("attribution"), a.sign ? SIGN_NAME[a.sign][lang] : a.planet ? BODY_NAME[a.planet][lang] : a.element ? ELEMENT_NAME[a.element][lang] : "—"]);
    const el = trumpElement(tr);
    if (el) rows.push([t("element"), ELEMENT_NAME[el][lang]]);
  } else {
    const [suit, r] = cardId.split("-") as [SuitId, string];
    const rank = Number(r);
    rows.push([t("element"), ELEMENT_NAME[SUIT_ELEMENT[suit]][lang]]);
    if (rank <= 10) {
      const row = NUMBER_TABLE[rank];
      rows.push([t("sephira"), `${rank} · ${SEPHIRA_NAME[numberToSephira(rank).id][lang]}`]);
      rows.push([t("m_phase"), PHASE_NAME[row.phase][lang]]);
      rows.push([t("m_virtue"), `${VIRTUE_NAME[row.virtue][lang]}${row.vice ? ` / ${VIRTUE_NAME[row.vice][lang]}` : ""}`]);
    } else {
      rows.push([t("world"), `${WORLD_NAME[COURT[rank].world][lang]} · ${ELEMENT_NAME[COURT[rank].element][lang]}`]);
    }
  }
  return (
    <section style={{ borderTop: "var(--hairline) solid var(--divider)", paddingTop: "var(--space-4)" }}>
      <p className="overline">{t("correspondences")}</p>
      <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "var(--space-2) var(--space-4)", margin: 0 }} className="small">
        {rows.map(([k, v], i) => <div key={i} style={{ display: "contents" }}><dt className="caption">{k}</dt><dd style={{ margin: 0 }}>{v}</dd></div>)}
      </dl>
    </section>
  );
}
