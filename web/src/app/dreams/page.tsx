"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { LoginPrompt } from "@/components/LoginPrompt";
import { ReadingPanel } from "@/components/ReadingPanel";
import { postJson } from "@/lib/client";
import type { Lang } from "@/lib/i18n";

/** Dreams — interpretation and a private journal (Phase II module 03). Entries are visible only to their owner. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
interface Dream { id: string; date: string; title: string; body: string; symbols: string[]; emotions: string[]; recurring: boolean; reading: string | null }
const EMO: T3[] = [L("შიში", "fear", "страх"), L("სიხარული", "joy", "радость"), L("სევდა", "sadness", "грусть"), L("სიმშვიდე", "calm", "покой"), L("შფოთვა", "anxiety", "тревога"),
  L("ბრაზი", "anger", "гнев"), L("სიყვარული", "love", "любовь"), L("გაოცება", "wonder", "изумление"), L("სირცხვილი", "shame", "стыд"), L("თავისუფლება", "freedom", "свобода")];
const T = {
  title: L("სიზმრები — ცნობიერების მიღმა არსებული სიმბოლოების ენა", "Dreams — the language of symbols beyond consciousness", "Сны — язык символов за пределами сознания"),
  lead: L("ძველი ეგვიპტის სიზმრების წიგნიდან თანამედროვე ფსიქოლოგიამდე სიზმარს ყოველთვის კითხულობდნენ — ოღონდ სხვადასხვაგვარად. ჩაწერე შენი სიზმარი, ნახე მისი შესაძლო მნიშვნელობები ცალ-ცალკე ტრადიციების მიხედვით და შენს დღიურში დააკვირდი განმეორებად სიმბოლოებსა და ემოციებს.",
    "From the dream book of ancient Egypt to modern psychology, dreams have always been read — each time differently. Write down your dream, see its possible meanings by each tradition separately, and watch recurring symbols and emotions in your journal.",
    "От египетского сонника до современной психологии сны всегда толковали — каждый раз по-своему. Запиши свой сон, посмотри его возможные значения по каждой традиции отдельно и следи в дневнике за повторяющимися символами и эмоциями."),
  frameworks: L("რას ვიყენებთ: ანტიკური სიზმრების წიგნები (არტემიდორე, მაკრობიუსი), მითოლოგიური სიმბოლიკა, იუნგის არქეტიპები, ფროიდის მიდგომა, თანამედროვე ფსიქოლოგია — და, პირველ რიგში, შენი საკუთარი ასოციაციები. თითოეულს თავისი სახელით ვასახელებთ და ერთმანეთში არ ვურევთ.",
    "What we use: ancient dream books (Artemidorus, Macrobius), mythological symbolism, Jung's archetypes, Freud's approach, contemporary psychology — and first of all your own associations. Each is named and none is mixed with another.",
    "Что мы используем: античные сонники (Артемидор, Макробий), мифологическую символику, архетипы Юнга, подход Фрейда, современную психологию — и прежде всего твои собственные ассоциации. Каждый подход назван и не смешивается с другими."),
  newT: L("ახალი სიზმარი", "New dream", "Новый сон"), date: L("თარიღი", "Date", "Дата"), name: L("სათაური", "Title", "Название"),
  body: L("სიზმარი — რაც გახსოვს: მოვლენები, ადამიანები, ადგილები, ფერები", "The dream — what you remember: events, people, places, colours", "Сон — что помнишь: события, люди, места, цвета"),
  symbols: L("მთავარი სიმბოლოები (მძიმით)", "Main symbols (comma-separated)", "Главные символы (через запятую)"), emotions: L("ემოციები", "Emotions", "Эмоции"),
  recurring: L("ეს სიზმარი მეორდება", "This dream recurs", "Этот сон повторяется"), save: L("შენახვა დღიურში", "Save to journal", "Сохранить в дневник"),
  journal: L("ჩემი სიზმრების დღიური", "My dream journal", "Мой дневник снов"), empty: L("აქ ჯერ არაფერია. პირველი სიზმარი წინაა.", "Nothing here yet. The first dream is ahead.", "Здесь пока пусто. Первый сон впереди."),
  search: L("ძებნა", "Search", "Поиск"), freq: L("ყველაზე ხშირი სიმბოლოები", "Most frequent symbols", "Самые частые символы"),
  assoc: L("შენი ასოციაციები (არასავალდებულო): რას გაგონებს ეს სახეები?", "Your associations (optional): what do these images remind you of?", "Твои ассоциации (необязательно): что тебе напоминают эти образы?"),
  interpret: L("განმარტე", "Interpret", "Толковать"), working: L("სიმბოლოებს ერთმანეთთან ვაკავშირებთ…", "Connecting the symbols…", "Связываем символы…"),
  del: L("წაშლა", "Delete", "Удалить"), sure: L("წავშალო ეს ჩანაწერი?", "Delete this entry?", "Удалить эту запись?"), rec: L("განმეორებადი", "recurring", "повторяющийся"),
  privacy: L("დღიური პირადია: მას მხოლოდ შენ ხედავ, საჯარო ცოდნის ბაზაში არასოდეს გადადის და ნებისმიერ ჩანაწერს ერთი დაჭერით წაშლი.", "The journal is private: only you see it, it never enters any public knowledge base, and you can delete any entry with one tap.", "Дневник личный: его видишь только ты, он никогда не попадает в публичную базу знаний, и любую запись можно удалить одним нажатием."),
  note: L("სიზმარი არ არის მომავლის მტკიცებულება, სხვისი განზრახვის საბუთი ან დიაგნოზი. თუ შემაწუხებელი სიზმრები ხშირად მეორდება, ფსიქოლოგთან საუბარი დაგეხმარება.", "A dream is not proof of the future, of another person's intentions, or a diagnosis. If distressing dreams keep recurring, talking to a psychologist can help.", "Сон — не доказательство будущего, чужих намерений и не диагноз. Если тревожные сны повторяются, поможет разговор с психологом."),
};
const EDIT = { edit: L("რედაქტირება", "Edit", "Изменить"), update: L("განახლება", "Update", "Обновить"), cancel: L("გაუქმება", "Cancel", "Отмена") };
const today = () => new Date().toISOString().slice(0, 10);

export default function DreamsPage() {
  const { lang, user } = useLang();
  const [list, setList] = useState<Dream[]>([]), [q, setQ] = useState("");
  const blank = () => ({ id: "", date: today(), title: "", body: "", symbols: "", emotions: [] as string[], recurring: false });
  const [f, setF] = useState(blank());
  const [busy, setBusy] = useState<string | null>(null), [err, setErr] = useState<unknown>(null), [open, setOpen] = useState<string | null>(null), [assoc, setAssoc] = useState("");
  const load = useCallback(async () => { if (!user) return; const r = await fetch("/api/dreams"); if (r.ok) setList((await r.json()).dreams); }, [user]);
  useEffect(() => { void load(); }, [load]);

  async function save() {
    setBusy("save"); setErr(null);
    try {
      await postJson("/api/dreams", { ...(f.id ? { id: f.id } : {}), date: f.date, title: f.title.trim(), body: f.body.trim(), symbols: f.symbols.split(/[,،]/).map((x) => x.trim()).filter(Boolean).slice(0, 20), emotions: f.emotions, recurring: f.recurring });
      setF(blank()); await load();
    } catch (e) { setErr(e); } finally { setBusy(null); }
  }
  async function interpretDream(id: string) {
    setBusy(id); setErr(null);
    try { await postJson("/api/dreams/interpret", { id, language: lang, associations: assoc || undefined }); setAssoc(""); await load(); }
    catch (e) { setErr(e); } finally { setBusy(null); }
  }
  async function remove(id: string) {
    if (!confirm(T.sure[lang])) return;
    await fetch("/api/dreams", { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ id }) }); await load();
  }
  const shown = list.filter((d) => !q.trim() || `${d.title} ${d.body} ${d.symbols.join(" ")}`.toLowerCase().includes(q.trim().toLowerCase()));
  const freq = useMemo(() => { const m = new Map<string, number>(); list.forEach((d) => d.symbols.forEach((s) => m.set(s.toLowerCase(), (m.get(s.toLowerCase()) ?? 0) + 1))); return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10); }, [list]);

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}><h1>{T.title[lang]}</h1><p className="lead">{T.lead[lang]}</p><p style={{ margin: 0 }}>{T.frameworks[lang]}</p></header>
      {!user ? <LoginPrompt /> : <>
        <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
          <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{T.newT[lang]}</h2>
          <div className="cyc-form">
            <label className="field"><span className="label">{T.date[lang]}</span><input className="input" type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
            <label className="field"><span className="label">{T.name[lang]}</span><input className="input" maxLength={120} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></label>
          </div>
          <label className="field"><span className="label">{T.body[lang]}</span><textarea className="input textarea" rows={6} maxLength={6000} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} /></label>
          <label className="field"><span className="label">{T.symbols[lang]}</span><input className="input" value={f.symbols} onChange={(e) => setF({ ...f, symbols: e.target.value })} /></label>
          <div className="field"><span className="label">{T.emotions[lang]}</span>
            <div className="el-acts">{EMO.map((e) => { const v = e[lang], on = f.emotions.includes(v); return (
              <button key={v} type="button" aria-pressed={on} onClick={() => setF({ ...f, emotions: on ? f.emotions.filter((x) => x !== v) : [...f.emotions, v] })}>{v}</button>); })}</div></div>
          <label className="check"><input type="checkbox" checked={f.recurring} onChange={(e) => setF({ ...f, recurring: e.target.checked })} /> {T.recurring[lang]}</label>
          <div className="form-actions"><button className="btn btn--primary btn--lg" disabled={!f.title.trim() || !f.body.trim() || busy !== null} onClick={save}>{f.id ? EDIT.update[lang] : T.save[lang]}</button>{f.id && <button type="button" className="btn btn--ghost btn--lg" onClick={() => setF(blank())}>{EDIT.cancel[lang]}</button>}</div>
          <p className="caption" style={{ margin: 0 }}>{T.privacy[lang]}</p>
        </section>
        {err != null && <ReadingPanel error={err} />}
        <section className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", alignItems: "center", justifyContent: "space-between" }}>
            <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{T.journal[lang]}</h2>
            <input className="input" style={{ maxWidth: 240 }} placeholder={T.search[lang]} value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          {freq.length > 0 && <p className="caption" style={{ margin: 0 }}>{T.freq[lang]}: {freq.map(([s, n]) => `${s} (${n})`).join(" · ")}</p>}
          {shown.length === 0 && <p>{T.empty[lang]}</p>}
          {shown.map((d) => (
            <article key={d.id} className="card stack dream-card" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
              <button type="button" className="dream-card__head" onClick={() => setOpen(open === d.id ? null : d.id)} aria-expanded={open === d.id}>
                <strong>{d.title}</strong><span className="caption">{d.date}{d.recurring ? ` · ${T.rec[lang]}` : ""}</span></button>
              {(d.symbols.length > 0 || d.emotions.length > 0) && <p className="caption" style={{ margin: 0 }}>{[...d.symbols, ...d.emotions].join(" · ")}</p>}
              {open === d.id && <>
                <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{d.body}</p>
                {!d.reading && <label className="field"><span className="label">{T.assoc[lang]}</span><textarea className="input textarea" rows={2} maxLength={1500} value={assoc} onChange={(e) => setAssoc(e.target.value)} /></label>}
                <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
                  <button className="btn btn--secondary btn--sm" disabled={busy !== null} onClick={() => interpretDream(d.id)}>{busy === d.id ? T.working[lang] : T.interpret[lang]}</button>
                  <button className="btn btn--ghost btn--sm" onClick={() => { setF({ id: d.id, date: d.date, title: d.title, body: d.body, symbols: d.symbols.join(", "), emotions: d.emotions, recurring: d.recurring }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{EDIT.edit[lang]}</button>
                  <button className="btn btn--ghost btn--sm" onClick={() => remove(d.id)}>{T.del[lang]}</button>
                </div>
                {d.reading && <ReadingPanel text={d.reading} />}
              </>}
            </article>
          ))}
        </section>
      </>}
      <p className="caption">{T.note[lang]}</p>
    </div>
  );
}
