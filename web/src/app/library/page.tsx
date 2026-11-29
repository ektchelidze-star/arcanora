import { LibraryView } from "./LibraryView";
import { loadBooks } from "@/lib/library";

/** Grimoire & Occult Library — catalog metadata only, no book text. */
export default function LibraryPage() {
  return <LibraryView books={loadBooks()} />;
}
