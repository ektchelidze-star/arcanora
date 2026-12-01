"use client";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import { LoginPrompt } from "@/components/LoginPrompt";
import { ReadingPanel } from "@/components/ReadingPanel";
import { postForm } from "@/lib/client";
import type { Lang } from "@/lib/i18n";

/** Feng Shui layout consultation from photos (AI, Level I + optional direction/kua). */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const ROOMS: Record<string, T3> = {
  living: L("მისაღები ოთახი", "Living room", "Гостиная"), bedroom: L("საძინებელი", "Bedroom", "Спальня"), office: L("სამუშაო ოთახი / მაგიდა", "Office / desk", "Кабинет / стол"),
  kitchen: L("სამზარეულო", "Kitchen", "Кухня"), children: L("საბავშვო", "Children's room", "Детская"), entrance: L("შესასვლელი", "Entrance", "Вход"),
  commercial: L("მაღაზია, ოფისი, კაფე", "Shop, office, café", "Магазин, офис, кафе"), garden: L("ეზო, ბაღი", "Garden, yard", "Двор, сад"), other: L("სხვა", "Other", "Другое"),
};
const T = {
  title: L("სივრცის კონსულტაცია ფოტოებით", "Space consultation from photos", "Консультация по фото пространства"),
  lead: L("ატვირთე ოთახის 1–6 ფოტო სხვადასხვა კუთხიდან. ARCANORA ჯერ აღწერს, რას ხედავს, მერე გეტყვის, რა მუშაობს უკვე კარგად და რა შეიძლება შეიცვალოს — სად, როგორ და რატომ, რომელი სკოლის მიხედვით. ფოტოები არსად ინახება.",
    "Upload 1–6 photos of the room from different angles. ARCANORA first describes what it sees, then what already works and what could change — where, how and why, by which school. Photos are never stored.",
    "Загрузи 1–6 фото комнаты с разных ракурсов. ARCANORA сначала опишет, что видит, затем — что уже работает и что можно изменить: где, как и почему, по какой школе. Фото нигде не хранятся."),
  how: L("როგორ გადავიღო: ოთახის კუთხიდან, მთელი სივრცე ჩანდეს; ერთი ფოტო კარიდან; დღის შუქზე.", "How to shoot: from a corner, the whole room in frame; one photo from the door; in daylight.", "Как снимать: из угла, вся комната в кадре; одно фото от двери; при дневном свете."),
  room: L("რა სივრცეა?", "Which space?", "Какое пространство?"), goal: L("რა გინდა გააუმჯობესო? (არასავალდებულო)", "What would you like to improve? (optional)", "Что хочешь улучшить? (необязательно)"),
  dir: L("შესასვლელის მიმართულება კომპასით (არასავალდებულო)", "Entrance direction by compass (optional)", "Направление входа по компасу (необязательно)"),
  dirHint: L("მაგ. „ჩრდილოეთი“ ან „350°“. ფოტოდან მიმართულებას ვერ ვადგენთ.", "e.g. “North” or “350°”. Directions cannot be read from photos.", "например «север» или «350°». По фото направление не определить."),
  kua: L("შენი გუა (თუ ზემოთ გამოთვალე)", "Your kua (if calculated above)", "Твоё гуа (если рассчитано выше)"),
  photos: L("ფოტოები (1–6)", "Photos (1–6)", "Фото (1–6)"), send: L("მიიღე რეკომენდაციები", "Get recommendations", "Получить рекомендации"), working: L("სივრცეს ვაკვირდებით…", "Studying the space…", "Изучаем пространство…"),
};

export function Consult({ kua }: { kua: number | null }) {
  const { lang, user } = useLang();
  const [files, setFiles] = useState<File[]>([]), [room, setRoom] = useState("living"), [goal, setGoal] = useState(""), [dir, setDir] = useState("");
  const [busy, setBusy] = useState(false), [text, setText] = useState<string | null>(null), [err, setErr] = useState<unknown>(null);
  async function send() {
    setBusy(true); setErr(null);
    const f = new FormData();
    files.slice(0, 6).forEach((x) => f.append("photos", x));
    f.append("language", lang); f.append("room", room);
    if (goal) f.append("goal", goal); if (dir) f.append("direction", dir); if (kua) f.append("kua", String(kua));
    try { const r = await postForm<{ reading: { text: string } }>("/api/fengshui/consult", f); setText(r.reading.text); } catch (e) { setErr(e); } finally { setBusy(false); }
  }
  return (
    <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{T.title[lang]}</h2>
      <p style={{ margin: 0 }}>{T.lead[lang]}</p>
      <p className="caption" style={{ margin: 0 }}>{T.how[lang]}</p>
      {!user ? <LoginPrompt /> : <>
        <div className="cyc-form">
          <label className="field"><span className="label">{T.room[lang]}</span>
            <select className="select" value={room} onChange={(e) => setRoom(e.target.value)}>{Object.entries(ROOMS).map(([k, v]) => <option key={k} value={k}>{v[lang]}</option>)}</select></label>
          <label className="field"><span className="label">{T.dir[lang]}</span><input className="input" value={dir} maxLength={40} onChange={(e) => setDir(e.target.value)} /><span className="hint">{T.dirHint[lang]}</span></label>
        </div>
        <label className="field"><span className="label">{T.goal[lang]}</span><textarea className="input textarea" rows={2} maxLength={500} value={goal} onChange={(e) => setGoal(e.target.value)} /></label>
        {kua && <p className="caption" style={{ margin: 0 }}>{T.kua[lang]}: <strong>{kua}</strong></p>}
        <label className="field"><span className="label">{T.photos[lang]}</span>
          <input className="input" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []).slice(0, 6))} /></label>
        <div className="form-actions"><button className="btn btn--primary btn--lg" disabled={!files.length || busy} onClick={send}>{busy ? T.working[lang] : T.send[lang]}</button></div>
      </>}
      <ReadingPanel text={text} error={err} loading={busy} />
    </section>
  );
}
