"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ReadingPanel } from "@/components/ReadingPanel";
import { ReadingActions } from "@/components/ReadingActions";
import { LoginPrompt } from "@/components/LoginPrompt";
import { postForm } from "@/lib/client";
import type { Lang } from "@/lib/i18n";

/** Palm photo → AI reading (character only). Photos go to the reader for this request only and are not stored. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
type Side = "left" | "right";
const TYPES = ["image/jpeg", "image/png", "image/webp"], MAX_BYTES = 5 * 1024 * 1024;
const T = {
  title: L("შენი ხელისგულის წაკითხვა ფოტოთი", "Your palm read from a photo", "Чтение твоей ладони по фото"),
  lead: L("გადაუღე ხელისგულს კარგ, თანაბარ შუქზე, ზემოდან, თითები ოდნავ გაშლილი, რომ მთელი ხელისგული და თითები ჩანდეს. შეგიძლია ორივე ხელი ატვირთო: ტრადიციით, არადომინანტი ხელი მიდრეკილებებს აჩვენებს, დომინანტი — რა გააკეთე მათგან.", "Photograph your palm in good, even light, from above, fingers slightly apart, so the whole palm and the fingers are visible. You can upload both hands: by tradition the non-dominant hand shows inclinations, the dominant one what you have made of them.", "Сфотографируй ладонь при хорошем ровном свете, сверху, пальцы слегка разведены, чтобы была видна вся ладонь и пальцы. Можно загрузить обе руки: по традиции недоминантная рука показывает склонности, доминантная — что ты из них сделал."),
  left: L("მარცხენა ხელი", "Left hand", "Левая рука"), right: L("მარჯვენა ხელი", "Right hand", "Правая рука"),
  pick: L("ფოტოს არჩევა", "Choose photo", "Выбрать фото"), remove: L("წაშლა", "Remove", "Убрать"),
  dominant: L("რომელი ხელით წერ?", "Which hand do you write with?", "Какой рукой ты пишешь?"), unknown: L("არ ვიცი / ორივე", "Not sure / both", "Не знаю / обеими"),
  question: L("კითხვა (არასავალდებულო)", "Question (optional)", "Вопрос (необязательно)"),
  qHint: L("მაგ.: რა არის ჩემი ძლიერი მხარე სამსახურში?", "E.g.: what is my strength at work?", "Напр.: в чём моя сила в работе?"),
  read: L("წაკითხვა", "Read my palm", "Прочитать ладонь"),
  privacy: L("ფოტო მხოლოდ ამ წაკითხვისთვის იგზავნება და არ ინახება; შენს ანგარიშში მხოლოდ ტექსტი შეინახება.", "The photo is sent for this reading only and is not stored; only the text is kept in your account.", "Фото отправляется только для этого чтения и не хранится; в твоём аккаунте сохраняется лишь текст."),
  scope: L("მხოლოდ ხასიათი და მიდრეკილებები: ჯანმრთელობაზე, სიცოცხლის ხანგრძლივობაზე ან სიკვდილზე არაფერს ვამბობთ, ძველი წიგნები რაც არ უნდა წერდნენ.", "Character and inclinations only: we say nothing about health, lifespan or death, whatever old books may claim.", "Только характер и склонности: о здоровье, продолжительности жизни или смерти мы ничего не говорим, что бы ни писали старые книги."),
  bad: L("ფაილი უნდა იყოს JPG, PNG ან WEBP, 5 მბ-მდე.", "The file must be JPG, PNG or WEBP, up to 5 MB.", "Файл должен быть JPG, PNG или WEBP, до 5 МБ."),
  login: L("ფოტოთი წაკითხვისთვის შედი ანგარიშში.", "Sign in to get a reading from a photo.", "Войди в аккаунт, чтобы получить чтение по фото."),
};

export function PalmPhoto() {
  const { lang, user } = useLang();
  const [photos, setPhotos] = useState<Partial<Record<Side, { file: File; url: string }>>>({});
  const [dominant, setDominant] = useState<"left" | "right" | "unknown">("right");
  const [question, setQuestion] = useState("");
  const [reading, setReading] = useState<string | null>(null), [savedId, setSavedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false), [error, setError] = useState<unknown>(null), [bad, setBad] = useState(false);
  const urls = useRef<string[]>([]);
  useEffect(() => { urls.current = Object.values(photos).map((p) => p!.url); }, [photos]);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  function pick(side: Side, f: File | undefined) {
    if (!f) return;
    if (!TYPES.includes(f.type) || f.size > MAX_BYTES) { setBad(true); return; }
    setBad(false);
    setPhotos((cur) => { if (cur[side]) URL.revokeObjectURL(cur[side]!.url); return { ...cur, [side]: { file: f, url: URL.createObjectURL(f) } }; });
  }
  function drop(side: Side) { setPhotos((cur) => { if (cur[side]) URL.revokeObjectURL(cur[side]!.url); const n = { ...cur }; delete n[side]; return n; }); }

  async function read() {
    setBusy(true); setError(null); setReading(null); setSavedId(null);
    const form = new FormData();
    (["left", "right"] as Side[]).forEach((s) => { const p = photos[s]; if (p) { form.append("photos", p.file); form.append("hands", s); } });
    form.append("language", lang); form.append("dominant", dominant);
    if (question) form.append("question", question);
    try { const r = await postForm<{ reading: { text: string }; savedId: string | null }>("/api/palmistry/reading", form); setReading(r.reading.text); setSavedId(r.savedId); }
    catch (e) { setError(e); }
    finally { setBusy(false); }
  }
  const count = Object.keys(photos).length;

  return (
    <section className="card stack" id="photo" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
      <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{T.title[lang]}</h2>
      <p style={{ margin: 0 }}>{T.lead[lang]}</p>
      <div className="palm-photos">
        {(["left", "right"] as Side[]).map((s) => (
          <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "start", gap: "var(--space-2)" }}>
            <span className="label">{T[s][lang]}</span>
            {photos[s] ? <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photos[s]!.url} alt={T[s][lang]} className="palm-photos__img" />
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => drop(s)}>{T.remove[lang]}</button>
            </> : <label className="btn btn--secondary btn--sm" style={{ alignSelf: "start" }}>{T.pick[lang]}
              <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { pick(s, e.target.files?.[0]); e.target.value = ""; }} /></label>}
          </div>))}
      </div>
      {bad && <p className="caption" style={{ margin: 0, color: "var(--danger)" }}>{T.bad[lang]}</p>}
      <div className="field"><span className="label">{T.dominant[lang]}</span>
        <div className="seg" role="radiogroup">{(["right", "left", "unknown"] as const).map((d) => (
          <label key={d}><input type="radio" name="dom" checked={dominant === d} onChange={() => setDominant(d)} />{d === "unknown" ? T.unknown[lang] : T[d][lang]}</label>))}</div></div>
      <label className="field"><span className="label">{T.question[lang]}</span>
        <input className="input" maxLength={300} value={question} placeholder={T.qHint[lang]} onChange={(e) => setQuestion(e.target.value)} /></label>
      <p className="caption" style={{ margin: 0, color: "var(--success)" }}>{T.privacy[lang]}</p>
      <p className="caption" style={{ margin: 0 }}>{T.scope[lang]}</p>
      {user ? <div className="form-actions"><button className="btn btn--primary btn--lg" disabled={!count || busy} onClick={read}>{T.read[lang]}</button></div>
        : <LoginPrompt text={T.login[lang]} />}
      <ReadingPanel text={reading} error={error} loading={busy} />
      {reading && <ReadingActions savedId={savedId} />}
    </section>
  );
}
