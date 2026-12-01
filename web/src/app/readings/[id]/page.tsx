import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { cookies } from "next/headers";
import { currentUser } from "@/lib/auth/session";
import { getReading } from "@/lib/db/readings";
import { Reading } from "@/components/Reading";
import { PrintButton } from "./PrintButton";

export const dynamic = "force-dynamic";

const KIND = {
  astrology: { ka: "ასტროლოგია", en: "Astrology", ru: "Астрология" }, tarot: { ka: "ტარო", en: "Tarot", ru: "Таро" },
  numerology: { ka: "ნუმეროლოგია", en: "Numerology", ru: "Нумерология" }, coffee: { ka: "ყავის ნალექი", en: "Coffee cup", ru: "Кофейная гуща" },
  fengshui: { ka: "ფენ შუი", en: "Feng Shui", ru: "Фэн-шуй" }, matrix: { ka: "ბედის მატრიცა", en: "Destiny Matrix", ru: "Матрица судьбы" },
  palm: { ka: "ქირომანტია", en: "Palmistry", ru: "Хиромантия" },
} as Record<string, Record<"ka" | "en" | "ru", string>>;

/** A saved AI reading on its own page — readable and printable; visible only to its owner. */
export default async function ReadingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await currentUser();
  if (!user) redirect(`/login?next=/readings/${id}`);
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const r = await getReading(user.id, id);
  if (!r) notFound();
  const c = (await cookies()).get("mm-lang")?.value;
  const lang = (c === "en" || c === "ru" || c === "ka" ? c : user.lang ?? "ka") as "ka" | "en" | "ru";
  const back = { ka: "← ჩემი წაკითხვები", en: "← My readings", ru: "← Мои прочтения" }[lang];
  const date = new Date(r.created_at).toLocaleDateString(lang === "ka" ? "ka-GE" : lang === "ru" ? "ru-RU" : "en-GB");
  return (
    <article className="stack reading-page" style={{ ["--stack-gap" as string]: "var(--space-4)", maxWidth: "46rem", marginInline: "auto" }}>
      <p className="no-print"><Link href="/account#rd">{back}</Link></p>
      <p className="overline">{KIND[r.kind]?.[lang] ?? r.kind} · {date}</p>
      <h1 style={{ fontSize: "var(--fs-h2)" }}>{r.title}</h1>
      <div className="no-print"><PrintButton lang={lang} /></div>
      <Reading text={r.result_text} />
    </article>
  );
}
