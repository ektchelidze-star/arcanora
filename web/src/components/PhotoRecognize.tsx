"use client";
import { useRef, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { postForm } from "@/lib/client";
import type { Lang } from "@/lib/i18n";

/** "Upload a photo of your spread": the AI reads the cards; the person checks and corrects before any reading. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const T = {
  btn: L("📷 ატვირთე გაშლის ფოტო", "📷 Upload a photo of your spread", "📷 Загрузить фото расклада"),
  busy: L("ბარათებს ვცნობთ…", "Reading the cards…", "Распознаём карты…"),
  hint: L("გადაიღე ზემოდან, კარგ შუქზე, ისე, რომ ყველა ბარათი ჩანდეს. AI ბარათებს ადგილებზე ჩასვამს — აუცილებლად შეამოწმე და, საჭიროებისას, შეასწორე.",
    "Shoot from above, in good light, with every card visible. The AI fills in the places — always check and correct before reading.",
    "Снимай сверху, при хорошем свете, чтобы были видны все карты. ИИ расставит карты по местам — обязательно проверь и исправь."),
  done: L("ამოცნობილია: {n} · შეამოწმე მონიშნული ადგილები", "Recognised: {n} · check the marked places", "Распознано: {n} · проверь отмеченные места"),
  login: L("ფოტოს ამოცნობისთვის შედი ანგარიშზე.", "Sign in to use photo recognition.", "Войди, чтобы распознать фото."),
};
export interface RecognizedCard { position: number; cardId: string | null; reversed?: boolean; confidence?: "high" | "low" }

export function PhotoRecognize({ fields, onResult }: { fields: Record<string, string>; onResult: (cards: RecognizedCard[]) => void }) {
  const { lang, user } = useLang();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false), [msg, setMsg] = useState<string | null>(null);
  async function upload(f: File) {
    setBusy(true); setMsg(null);
    const form = new FormData(); form.append("photo", f);
    Object.entries(fields).forEach(([k, v]) => form.append(k, v));
    try {
      const r = await postForm<{ cards: RecognizedCard[] }>("/api/recognize", form);
      onResult(r.cards);
      setMsg(T.done[lang].replace("{n}", String(r.cards.filter((c) => c.cardId).length)));
    } catch { setMsg("⚠"); } finally { setBusy(false); if (input.current) input.current.value = ""; }
  }
  return (
    <div className="photo-rec">
      <button type="button" className="btn btn--secondary btn--sm" disabled={busy || !user} onClick={() => input.current?.click()}>{busy ? T.busy[lang] : T.btn[lang]}</button>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" capture="environment" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f); }} />
      <span className="caption">{user ? (msg ?? T.hint[lang]) : T.login[lang]}</span>
    </div>
  );
}
