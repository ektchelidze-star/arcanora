"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { LoginPrompt } from "@/components/LoginPrompt";
import type { Lang } from "@/lib/i18n";
import { RITUALS } from "@/data/magia-rituals";
import { calendar } from "@/lib/engines/magia/calendar";
import { MANSIONS } from "@/lib/engines/magia/mansions";

/** MAGIA — Personal Grimoire: private study and practice notes; each entry keeps the sky of its day. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
type Kind = "study" | "practice" | "observation" | "reflection";
interface Entry { id: string; date: string; kind: Kind; title: string; body: string; sourceRef: string; ritualId: string | null; sky: Record<string, string | number> }
const KIND: Record<Kind, T3> = {
  study: L("შესწავლა", "Study", "Изучение"), practice: L("პრაქტიკის ჩანაწერი", "Practice log", "Журнал практики"),
  observation: L("დაკვირვება", "Observation", "Наблюдение"), reflection: L("ფიქრი", "Reflection", "Размышление"),
};
const PLANET: Record<string, T3> = {
  Saturn: L("სატურნი", "Saturn", "Сатурн"), Jupiter: L("იუპიტერი", "Jupiter", "Юпитер"), Mars: L("მარსი", "Mars", "Марс"), Sun: L("მზე", "Sun", "Солнце"),
  Venus: L("ვენერა", "Venus", "Венера"), Mercury: L("მერკური", "Mercury", "Меркурий"), Moon: L("მთვარე", "Moon", "Луна"),
};
const PHASE: Record<string, T3> = { conjunction: L("შეერთება", "conjunct", "соединение"), waxing: L("მზარდი", "waxing", "растущая"), full: L("სავსე", "full", "полная"), waning: L("კლებადი", "waning", "убывающая") };
const T = {
  title: L("პირადი გრიმუარი", "Personal Grimoire", "Личный гримуар"), back: L("← საკურთხეველი", "← Sanctuary", "← Святилище"),
  lead: L("შენი სამუშაო წიგნი: რას სწავლობ, რას აკვირდები და რა ფიქრები გიჩნდება. ყოველ ჩანაწერს ავტომატურად ერთვის იმ დღის ცა — პლანეტარული დღე, მთვარის ფაზა და სადგომი — ასე რომ, მოგვიანებით დაინახავ კანონზომიერებებს.",
    "Your working book: what you study, observe and think. Each entry automatically keeps the sky of its day — the planetary day, the Moon's phase and mansion — so that later you can see patterns.",
    "Твоя рабочая книга: что изучаешь, наблюдаешь и о чём думаешь. К каждой записи автоматически прикрепляется небо её дня — планетарный день, фаза Луны и стоянка, — чтобы позже увидеть закономерности."),
  privacy: L("გრიმუარი პირადია: მას მხოლოდ შენ ხედავ, ის არ გამოიყენება AI-სთვის და არ გადადის არც ერთ საჯარო ბაზაში. ნებისმიერ ჩანაწერს ერთი დაჭერით წაშლი.",
    "The grimoire is private: only you see it, it is not used for AI and never enters any public database. You can delete any entry with one tap.",
    "Гримуар личный: его видишь только ты, он не используется для ИИ и не попадает ни в одну публичную базу. Любую запись можно удалить одним нажатием."),
  date: L("თარიღი", "Date", "Дата"), kind: L("ტიპი", "Kind", "Тип"), name: L("სათაური", "Title", "Заголовок"), body: L("ჩანაწერი", "Entry", "Запись"),
  src: L("წყარო (მაგ., „სოლომონის გასაღები“ II.5)", "Source (e.g. Key of Solomon II.5)", "Источник (напр., «Ключ Соломона» II.5)"),
  ritual: L("არქივის ჩანაწერი (სურვილისამებრ)", "Archive entry (optional)", "Запись архива (необязательно)"), none: L("— არცერთი —", "— none —", "— нет —"),
  save: L("შენახვა", "Save", "Сохранить"), update: L("განახლება", "Update", "Обновить"), cancel: L("გაუქმება", "Cancel", "Отмена"),
  edit: L("რედაქტირება", "Edit", "Изменить"), del: L("წაშლა", "Delete", "Удалить"), sure: L("წავშალო ეს ჩანაწერი?", "Delete this entry?", "Удалить эту запись?"),
  search: L("ძებნა ჩანაწერებში", "Search entries", "Поиск по записям"), empty: L("ჯერ ჩანაწერი არ არის.", "No entries yet.", "Пока нет записей."),
  sky: L("იმ დღის ცა", "Sky of the day", "Небо того дня"), mansion: L("სადგომი", "mansion", "стоянка"),
  stats: L("კანონზომიერებები", "Patterns", "Закономерности"), byDay: L("ჩანაწერები პლანეტარული დღის მიხედვით", "Entries by planetary day", "Записи по планетарному дню"),
  byPhase: L("ჩანაწერები მთვარის ფაზის მიხედვით", "Entries by Moon phase", "Записи по фазе Луны"),
  fail: L("ვერ შევინახე — სცადე თავიდან.", "Could not save — please try again.", "Не удалось сохранить — попробуй ещё раз."),
};
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
function skyOf(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const c = calendar(new Date(y, m - 1, d), 1)[0];
  return { ruler: c.ruler, phase: c.moon, sign: c.moonSign, mansion: c.mansion };
}
const blank = { id: "", date: today(), kind: "study" as Kind, title: "", body: "", sourceRef: "", ritualId: "" };

export default function GrimoirePage() {
  const { lang, user } = useLang();
  const [list, setList] = useState<Entry[]>([]), [q, setQ] = useState(""), [f, setF] = useState(blank), [err, setErr] = useState(false), [busy, setBusy] = useState(false);
  const load = useCallback(async () => { if (!user) return; const r = await fetch("/api/grimoire"); if (r.ok) setList((await r.json()).entries); }, [user]);
  useEffect(() => { void load(); }, [load]);

  async function save() {
    setBusy(true); setErr(false);
    const body = { ...(f.id ? { id: f.id } : {}), date: f.date, kind: f.kind, title: f.title, body: f.body, sourceRef: f.sourceRef, ritualId: f.ritualId || null, sky: skyOf(f.date) };
    const r = await fetch("/api/grimoire", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    setBusy(false);
    if (!r.ok) { setErr(true); return; }
    setF({ ...blank, date: today() }); await load();
  }
  async function del(id: string) {
    if (!confirm(T.sure[lang])) return;
    await fetch("/api/grimoire", { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ id }) }); await load();
  }
  const shown = useMemo(() => { const s = q.trim().toLowerCase(); return s ? list.filter((e) => `${e.title} ${e.body} ${e.sourceRef}`.toLowerCase().includes(s)) : list; }, [list, q]);
  const count = (key: string) => list.reduce<Record<string, number>>((a, e) => { const k = String(e.sky[key] ?? ""); if (k) a[k] = (a[k] ?? 0) + 1; return a; }, {});

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <p><Link href="/magia">{T.back[lang]}</Link></p>
      <h1>{T.title[lang]}</h1>
      <p className="lead">{T.lead[lang]}</p>
      <p className="caption">{T.privacy[lang]}</p>
      {!user ? <LoginPrompt /> : <>
        <section className="card" style={{ display: "grid", gap: ".75rem", marginTop: "1rem" }}>
          <div style={{ display: "grid", gap: ".75rem", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
            <label>{T.date[lang]}<input className="input" type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
            <label>{T.kind[lang]}<select className="input" value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value as Kind })}>
              {(Object.keys(KIND) as Kind[]).map((k) => <option key={k} value={k}>{KIND[k][lang]}</option>)}</select></label>
          </div>
          <label>{T.name[lang]}<input className="input" maxLength={120} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></label>
          <label>{T.body[lang]}<textarea className="input" rows={6} maxLength={8000} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} /></label>
          <label>{T.src[lang]}<input className="input" maxLength={200} value={f.sourceRef} onChange={(e) => setF({ ...f, sourceRef: e.target.value })} /></label>
          <label>{T.ritual[lang]}<select className="input" value={f.ritualId} onChange={(e) => setF({ ...f, ritualId: e.target.value })}>
            <option value="">{T.none[lang]}</option>
            {RITUALS.filter((r) => !r.archival).map((r) => <option key={r.id} value={r.id}>{r.title[lang]} — {r.source.ref}</option>)}</select></label>
          {err && <p role="alert" style={{ color: "var(--danger, #e66)" }}>{T.fail[lang]}</p>}
          <div style={{ display: "flex", gap: ".5rem" }}>
            <button className="btn btn--primary" type="button" disabled={busy || !f.title.trim() || !f.body.trim()} onClick={save}>{f.id ? T.update[lang] : T.save[lang]}</button>
            {f.id && <button className="btn btn--secondary btn--sm" type="button" onClick={() => setF({ ...blank, date: today() })}>{T.cancel[lang]}</button>}
          </div>
        </section>

        {list.length > 1 && <section className="card" style={{ marginTop: "1rem" }}>
          <h2 style={{ marginTop: 0 }}>{T.stats[lang]}</h2>
          <p className="caption"><strong>{T.byDay[lang]}:</strong> {Object.entries(count("ruler")).map(([k, n]) => `${PLANET[k]?.[lang] ?? k} ${n}`).join(" · ")}</p>
          <p className="caption"><strong>{T.byPhase[lang]}:</strong> {Object.entries(count("phase")).map(([k, n]) => `${PHASE[k]?.[lang] ?? k} ${n}`).join(" · ")}</p>
        </section>}

        <input className="input" style={{ marginTop: "1rem" }} placeholder={T.search[lang]} value={q} onChange={(e) => setQ(e.target.value)} />
        {shown.length === 0 ? <p className="caption">{T.empty[lang]}</p> : (
          <div style={{ display: "grid", gap: ".75rem", marginTop: ".75rem" }}>
            {shown.map((e) => { const r = RITUALS.find((x) => x.id === e.ritualId); return (
              <article key={e.id} className="card">
                <p className="caption">{e.date} · {KIND[e.kind]?.[lang] ?? e.kind}</p>
                <h3 style={{ marginTop: 0 }}>{e.title}</h3>
                <p style={{ whiteSpace: "pre-wrap" }}>{e.body}</p>
                {e.sourceRef && <p className="caption">{e.sourceRef}</p>}
                {r && <p className="caption"><Link href={`/magia/archive#${r.id}`}>{r.title[lang]}</Link></p>}
                <p className="caption">{T.sky[lang]}: {PLANET[String(e.sky.ruler)]?.[lang]} · {PHASE[String(e.sky.phase)]?.[lang]} · {T.mansion[lang]} {Number(e.sky.mansion) + 1}. {MANSIONS[Number(e.sky.mansion)]}</p>
                <div style={{ display: "flex", gap: ".5rem" }}>
                  <button className="btn btn--secondary btn--sm" type="button" onClick={() => { setF({ id: e.id, date: e.date, kind: e.kind, title: e.title, body: e.body, sourceRef: e.sourceRef, ritualId: e.ritualId ?? "" }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{T.edit[lang]}</button>
                  <button className="btn btn--secondary btn--sm" type="button" onClick={() => del(e.id)}>{T.del[lang]}</button>
                </div>
              </article>
            ); })}
          </div>
        )}
      </>}
    </div>
  );
}
