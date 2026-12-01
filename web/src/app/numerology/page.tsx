"use client";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ReadingPanel } from "@/components/ReadingPanel";
import { AiReadingSection } from "@/components/AiReadingSection";
import { NumberMeaning } from "@/components/NumberMeaning";
import { postJson } from "@/lib/client";
import type { LifePathResult, NameResult } from "@/lib/engines/numerology/georgian";
import { ClassicalNumber } from "@/components/NumberMeaning";
import { WesternMethods } from "@/components/numerology/WesternMethods";

type Result = { name: NameResult; lifePath: LifePathResult | null };

export default function NumerologyPage() {
  const { t, lang } = useLang();
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [reading, setReading] = useState<string | null>(null);
  const [busy, setBusy] = useState<"calc" | "read" | null>(null);
  const [error, setError] = useState<unknown>(null);
  // Method (2026-12-01): Georgian alphabet is the default in Georgian; Pythagorean in English and Russian.
  const [method, setMethod] = useState<"georgian" | "pythagorean" | "chaldean">(lang === "ka" ? "georgian" : "pythagorean");
  const M = { georgian: { ka: "ქართული ანბანი", en: "Georgian alphabet", ru: "Грузинский алфавит" },
    pythagorean: { ka: "პითაგორასეული", en: "Pythagorean", ru: "Пифагорейская" }, chaldean: { ka: "ქალდეური", en: "Chaldean", ru: "Халдейская" } };

  async function run(withReading: boolean) {
    setBusy(withReading ? "read" : "calc"); setError(null); if (!withReading) setReading(null);
    try {
      const r = await postJson<{ result: Result; reading?: { text: string } }>("/api/numerology", { name, birthDate: birthDate || undefined, language: lang, withReading });
      setResult(r.result); if (r.reading) setReading(r.reading.text);
    } catch (e) { setError(e); }
    finally { setBusy(null); }
  }

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">{t("nav_numerology")}</p>
        <h1>{t("num_title")}</h1>
        <p className="lead">{t("num_lead")}</p>
      </header>

      <div className="seg" role="radiogroup" aria-label="Method" style={{ justifySelf: "start" }}>
        {(["georgian", "pythagorean", "chaldean"] as const).map((m) => (
          <label key={m}><input type="radio" name="num-method" checked={method === m} onChange={() => setMethod(m)} />{M[m][lang]}</label>))}
      </div>

      {method !== "georgian" ? <WesternMethods key={method} method={method} /> : <>
      <form className="card" onSubmit={(e) => { e.preventDefault(); if (name.trim()) run(false); }}
        style={{ display: "grid", gap: "var(--space-5)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))" }}>
        <div className="field">
          <label className="label" htmlFor="n">{t("name_ka")}</label>
          <input id="n" className="input" lang="ka" value={name} onChange={(e) => setName(e.target.value)} />
          <span className="hint">{t("name_hint")}</span>
        </div>
        <div className="field">
          <label className="label" htmlFor="bd">{t("birth_date")}</label>
          <input id="bd" type="date" className="input" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
          <span className="hint">{t("optional")}</span>
        </div>
        <p className="caption" style={{ gridColumn: "1 / -1", margin: 0, paddingTop: "var(--space-3)", borderTop: "1px dashed var(--divider)" }}>{t("u_note")}</p>
        <div className="form-actions">
          <button className="btn btn--primary btn--lg" type="submit" disabled={!name.trim() || busy !== null}>{busy === "calc" ? t("working") : t("compute")}</button>
        </div>
      </form>

      {error != null && !reading && busy === null && <ReadingPanel error={error} />}

      {result && (
        <section className="stack rise" style={{ ["--stack-gap" as string]: "var(--space-5)" }}>
          <div className="card">
            <p className="overline">{t("letters")}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
              {result.name.letters.map((l, i) => (
                <div key={i} style={{ border: "var(--hairline) solid var(--border)", borderRadius: "var(--radius-md)", padding: "var(--space-2) var(--space-3)", textAlign: "center", minWidth: "3.5rem" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--fs-h4)", color: "var(--accent)" }} lang="ka">{l.char}</div>
                  <div className="caption tabular">{l.value}</div>
                </div>
              ))}
            </div>
            {result.name.ignored.length > 0 && <p className="caption" style={{ color: "var(--danger)", marginTop: "var(--space-3)" }}>{t("ignored")}: {result.name.ignored.join(" ")}</p>}
          </div>

          <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", alignItems: "start" }}>
            <NumberCard title={t("name_total")} big={String(result.name.total)} path={result.name.reductionPath} n={result.name.reduced}
              note={result.name.totalIsPerfect ? t("perfect") : undefined} />
            {result.lifePath && <NumberCard title={t("life_path")} big={String(result.lifePath.lifePath)} path={result.lifePath.reductionPath} n={result.lifePath.lifePath} />}
          </div>
          <p className="caption">{t("num_sources")}</p>
          <AiReadingSection endpoint="/api/numerology" body={{ name, birthDate: birthDate || undefined, language: lang, withReading: true }}
            title={{ ka: "შენი რიცხვების ერთიანი განმარტება", en: "Your numbers explained as a whole", ru: "Твои числа — единое толкование" }}
            lead={{ ka: "სახელისა და ცხოვრების გზის რიცხვები ერთ ინდივიდუალურ ანალიზად: რას ნიშნავს თითოეული შენთვის, როგორ ვლინდება ხასიათში და როგორ ერწყმის ერთმანეთს. ანალიზი შენს ანგარიშში შეინახება.", en: "Your name and life-path numbers as one individual analysis: what each means for you, how it shows in character and how they combine. The analysis is saved to your account.", ru: "Числа имени и жизненного пути — в одном индивидуальном анализе: что каждое значит для тебя, как проявляется в характере и как они сочетаются. Анализ сохранится в твоём аккаунте." }} />
        </section>
      )}
      </>}
    </div>
  );
}

function NumberCard({ title, big, path, n, note }: { title: string; big: string; path: number[]; n: number; note?: string }) {
  const { t, user } = useLang();
  return (
    <article className="card stack">
      <div className="metric">
        <span className="metric__label">{title}</span>
        <span className="metric__value tabular">{big}</span>
        <span className="metric__note tabular" style={{ color: "var(--text-muted)" }}>{t("reduced")}: {path.join(" → ")}</span>
        {note && <span className="badge" style={{ justifySelf: "start" }}>{note}</span>}
      </div>
      <p className="overline" style={{ marginTop: "var(--space-4)" }}>{t("meaning_of")} {n}</p>
      {user ? <NumberMeaning n={n} /> : (
        // Guests: the general description (Macrobius) only; the full layer needs an account.
        <>
          <p style={{ margin: 0 }}><ClassicalNumber n={n} /></p>
          <p className="caption" style={{ margin: 0 }}>{t("locked")}: {t("m_sephira")}, {t("m_phase")}, {t("m_virtue")}, {t("m_trump")}</p>
        </>
      )}
    </article>
  );
}
