import { notFound } from "next/navigation";
import { TAROT_LESSONS, lessonById } from "@/data/tarot-academy";
import { LessonView } from "./LessonView";

export function generateStaticParams() {
  return TAROT_LESSONS.map((l) => ({ lesson: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ lesson: string }> }) {
  const l = lessonById((await params).lesson);
  return l ? { title: `${l.title.ka} — ტაროს აკადემია` } : {};
}

export default async function LessonPage({ params }: { params: Promise<{ lesson: string }> }) {
  const id = (await params).lesson;
  if (!lessonById(id)) notFound();
  return <LessonView id={id} />;
}
