import { notFound } from "next/navigation";
import { findBook, loadBooks } from "@/lib/library";
import { BookView } from "./BookView";

export function generateStaticParams() {
  return loadBooks().map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const b = findBook((await params).id);
  return b ? { title: `${b.title} — ${b.author}` } : {};
}

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const book = findBook((await params).id);
  if (!book) notFound();
  return <BookView book={book} />;
}
