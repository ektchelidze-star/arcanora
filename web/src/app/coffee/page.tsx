"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ReadingPanel } from "@/components/ReadingPanel";
import { Sheet } from "@/components/ui/Sheet";
import { CupMap, type CupObservation } from "@/components/diagrams/cup/CupMap";
import { postForm } from "@/lib/client";
import { checkPhoto, type Quality } from "@/lib/photoQuality";
import { SAMPLE_CUP } from "@/data/fixtures/sample-cup";
import { LoginPrompt } from "@/components/LoginPrompt";
import type { Key } from "@/lib/i18n";

const MAX = 6, MAX_BYTES = 5 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function CoffeePage() {
  const { t, lang, user } = useLang();
  const [files, setFiles] = useState<{ file: File; url: string; quality: Quality | null }[]>([]);
  const [question, setQuestion] = useState("");
  const [reading, setReading] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [handle, setHandle] = useState(3);
  const [sel, setSel] = useState<CupObservation | null>(null);

  // Revoke preview URLs only when the page unmounts (audit fix: revoking on every state change broke previews).
  const urlsRef = useRef<string[]>([]);
  useEffect(() => { urlsRef.current = files.map((f) => f.url); }, [files]);
  useEffect(() => () => urlsRef.current.forEach((u) => URL.revokeObjectURL(u)), []);
  const [rejected, setRejected] = useState<string[]>([]);

  async function add(list: FileList | null) {
    if (!list) return;
    const all = Array.from(list);
    const bad = all.filter((f) => !TYPES.includes(f.type) || f.size > MAX_BYTES);
    const good = all.filter((f) => !bad.includes(f));
    const picked = good.slice(0, MAX - files.length);
    const overLimit = good.slice(MAX - files.length);
    setRejected([...bad.map((f) => `${f.name} — ${!TYPES.includes(f.type) ? t("rej_type") : t("rej_size")}`), ...overLimit.map((f) => `${f.name} — ${t("rej_count")}`)]);
    const next = picked.map((file) => ({ file, url: URL.createObjectURL(file), quality: null as Quality | null }));
    setFiles((cur) => [...cur, ...next]);
    for (const n of next) {
      const q = await checkPhoto(n.file);
      setFiles((cur) => cur.map((x) => (x.url === n.url ? { ...x, quality: q } : x)));
    }
  }
  function remove(url: string) { URL.revokeObjectURL(url); setFiles((cur) => cur.filter((x) => x.url !== url)); }
  function deleteAll() { files.forEach((f) => URL.revokeObjectURL(f.url)); setFiles([]); setReading(null); }

  async function read() {
    setBusy(true); setError(null);
    const form = new FormData();
    files.forEach((f) => form.append("photos", f.file));
    form.append("language", lang);
    if (question) form.append("question", question);
    try { const r = await postForm<{ reading: { text: string } }>("/api/coffee/reading", form); setReading(r.reading.text); }
    catch (e) { setError(e); }
    finally { setBusy(false); }
  }

  const sample = useMemo(() => SAMPLE_CUP.map((o) => ({ ...o, shape: o.shape[lang] })), [lang]);
  const groups: { zone: string; key: Key }[] = [{ zone: "A", key: "zone_A" }, { zone: "B", key: "zone_B" }, { zone: "C", key: "zone_C" }, { zone: "D", key: "zone_D" }];

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-7)" }}>
      <header>
        <p className="overline">{t("nav_coffee")}</p>
        <h1>{t("cup_title")}</h1>
        <p className="lead">{t("cup_lead")}</p>
      </header>

      <section className="card" aria-labelledby="prep">
        <h2 id="prep" style={{ fontSize: "var(--fs-h3)" }}>{t("prep_title")}</h2>
        <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 11rem), 1fr))" }}>
          {(["prep_1", "prep_2", "prep_3", "prep_4"] as const).map((k, i) => (
            <div key={k} style={{ display: "grid", gap: "var(--space-2)", justifyItems: "start" }}>
              <PrepIcon n={i} />
              <p style={{ margin: 0 }}>{t(k)}</p>
            </div>
          ))}
        </div>
        <details style={{ marginTop: "var(--space-4)" }}>
          <summary className="small" style={{ cursor: "pointer", color: "var(--accent)" }}>?</summary>
          <p className="small" style={{ marginTop: "var(--space-2)" }}>{t("prep_why")}</p>
        </details>
      </section>

      <section className="card stack">
        <div className="field">
          <span className="label">{t("photos")} ({files.length}/{MAX})</span>
          {/* Native file inputs show browser-language text; a localised label acts as the button. */}
          <input id="ph" type="file" accept={TYPES.join(",")} multiple className="visually-hidden"
            onChange={(e) => { add(e.target.files); e.target.value = ""; }} disabled={files.length >= MAX} />
          <label htmlFor="ph" className="btn btn--secondary" aria-disabled={files.length >= MAX} style={{ justifySelf: "start", cursor: "pointer" }}>
            + {t("add_photos")}
          </label>
          <span className="hint" style={{ color: "var(--success)" }}>{t("photos_privacy")}</span>
          {rejected.length > 0 && <div role="alert" className="hint" style={{ color: "var(--danger)" }}>{t("rej_title")}<ul style={{ margin: "4px 0 0", paddingLeft: 18 }}>{rejected.map((r) => <li key={r}>{r}</li>)}</ul></div>}
        </div>
        {files.length > 0 && (
          <ul style={{ display: "flex", gap: "var(--space-3)", overflowX: "auto", listStyle: "none", padding: 0, margin: 0 }}>
            {files.map((f, i) => (
              <li key={f.url} style={{ flex: "0 0 auto", width: 104, display: "grid", gap: "var(--space-1)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview, never uploaded to an optimiser */}
                <img src={f.url} alt={`${t("photo_n")} ${i + 1}`} style={{ width: 104, height: 104, objectFit: "cover", borderRadius: "var(--radius-sm)", border: "var(--hairline) solid var(--border)" }} />
                <span className="caption" style={{ color: f.quality === "ok" ? "var(--success)" : f.quality ? "var(--danger)" : "var(--text-muted)" }}>
                  {f.quality === "dark" ? t("q_dark") : f.quality === "blurry" ? t("q_blurry") : f.quality === "ok" ? t("q_ok") : "…"}
                </span>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => remove(f.url)}>{t("remove")}</button>
              </li>
            ))}
          </ul>
        )}
        <div className="field">
          <label className="label" htmlFor="q">{t("question")}</label>
          <textarea id="q" className="textarea" maxLength={1000} value={question} onChange={(e) => setQuestion(e.target.value)} />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", justifyContent: "flex-end" }}>
          {files.length > 0 && <button type="button" className="btn btn--ghost" onClick={deleteAll}>{t("delete_photos")}</button>}
          {user && <button className="btn btn--primary btn--lg" disabled={files.length === 0 || busy} onClick={read}>{busy ? t("working") : t("read_cup")}</button>}
        </div>
        {!user && <LoginPrompt text={t("login_for_reading")} />}
      </section>

      <ReadingPanel text={reading} error={error} loading={busy} />

      <section className="card" aria-labelledby="sample">
        <p className="overline">{t("sample")}</p>
        <h2 id="sample" style={{ fontSize: "var(--fs-h3)" }}>{t("stage1")}</h2>
        <p className="caption">{t("sample_map")}</p>
        <div style={{ display: "grid", gap: "var(--space-6)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", alignItems: "start" }}>
          <CupMap observations={sample} selected={sel?.id} onSelect={setSel} handleClock={handle} onRotate={setHandle} />
          <div className="stack">
            {groups.map((g) => {
              const list = sample.filter((o) => o.zone.startsWith(g.zone));
              if (!list.length) return null;
              return (
                <div key={g.zone}>
                  <p className="caption" style={{ margin: 0 }}>{g.zone} · {t(g.key)}</p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {list.map((o) => (
                      <li key={o.id}>
                        <button type="button" className="btn btn--ghost btn--sm btn--text" onClick={() => setSel(o)}
                          style={{ minHeight: 36, paddingBlock: "var(--space-2)", color: sel?.id === o.id ? "var(--accent)" : "var(--text)" }}>
                          {o.shape} <span className="badge" style={{ marginInlineStart: "var(--space-2)" }}>{t(o.clarity)}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Sheet open={!!sel} onClose={() => setSel(null)} title={sel?.shape ?? ""}>
        {sel && (
          <div className="stack small">
            <p style={{ margin: 0 }}>{t("photo_n")} {sel.photoIndex + 1} · {sel.zone} · {sel.clock}:00 · <span className="badge">{t(sel.clarity)}</span></p>
            {sel.direction && <p style={{ margin: 0 }}>{sel.direction === "toward" ? t("toward_handle") : t("away_handle")}</p>}
            <p className="overline" style={{ marginTop: "var(--space-4)" }}>{t("stage2")}</p>
            <p className="caption">{t("ai_missing")}</p>
          </div>
        )}
      </Sheet>
    </div>
  );
}

/** Small illustrated guide icons (SVG, tokens only). */
function PrepIcon({ n }: { n: number }) {
  const common = { width: 56, height: 56, viewBox: "0 0 56 56", fill: "none", stroke: "var(--accent)", strokeWidth: 1.5, "aria-hidden": true } as const;
  if (n === 0) return <svg {...common}><circle cx="26" cy="30" r="16" /><circle cx="26" cy="30" r="9" strokeDasharray="2 3" /><path d="M42 26 C50 26 50 34 42 34" /><path d="M26 4 v8 M22 8 l4 4 4-4" /></svg>;
  if (n === 1) return <svg {...common}><rect x="6" y="14" width="18" height="14" rx="2" /><rect x="32" y="14" width="18" height="14" rx="2" /><rect x="6" y="32" width="18" height="14" rx="2" /><rect x="32" y="32" width="18" height="14" rx="2" /></svg>;
  if (n === 2) return <svg {...common}><circle cx="28" cy="28" r="9" /><path d="M28 6v6M28 44v6M6 28h6M44 28h6M12 12l4 4M40 40l4 4M12 44l4-4M40 16l4-4" /></svg>;
  return <svg {...common}><circle cx="28" cy="30" r="16" /><path d="M20 16 q8 -6 16 0" /><path d="M38 8 l6 6 M44 8 l-6 6" /></svg>;
}
