import "server-only";
import fs from "node:fs";
import path from "node:path";
import { DOMAINS, type Domain } from "@/data/library";

export type ResearchStatus = "synthesized" | "partial" | "new" | "secondary-summary" | "unreliable";
const STATUSES: ResearchStatus[] = ["synthesized", "partial", "new", "secondary-summary", "unreliable"];

export interface Book {
  id: string; title: string; author: string; published?: string; subject?: string; period?: string;
  tradition?: string; language?: string; pages?: number; researchStatus: ResearchStatus;
  domain: Domain; techniques?: string[]; related?: string[];
}

/** Internal research markers ("TO VERIFY", truncated ISBNs) are not public text: drop the parenthetical or clause that holds them. */
export function clean(v: unknown): string | undefined {
  if (typeof v !== "string") return undefined;
  const s = v
    .replace(/\s*\([^)]*TO VERIFY[^)]*\)/gi, "")
    .replace(/\s*[—–-]?\s*TO VERIFY/gi, "")
    .replace(/;?\s*[^;]*ISBN[^;]*\.\.\.[^;]*/g, "")
    .trim();
  return s || undefined;
}

/** Public view of public-kb/library/catalog.json — internal fields (file names, notes, rights notes, folders) are dropped. */
export function loadBooks(): Book[] {
  const file = path.resolve(process.env.KB_DIR ?? path.resolve(process.cwd(), "..", "public-kb"), "library", "catalog.json");
  const raw = JSON.parse(fs.readFileSync(file, "utf8")) as { books: Record<string, unknown>[] };
  return raw.books
    // Missing files and duplicates are not shown; any other unknown status is treated as "new".
    .filter((b) => !["missing", "duplicate", "invalid-file"].includes(String(b.researchStatus)))
    .map((b) => ({
      id: String(b.id), title: clean(b.title) ?? String(b.id), author: clean(b.author) ?? "",
      published: clean(b.published), subject: b.subject as string | undefined, period: clean(b.period),
      tradition: clean(b.tradition), language: b.language as string | undefined, pages: b.pages as number | undefined,
      researchStatus: STATUSES.includes(b.researchStatus as ResearchStatus) ? (b.researchStatus as ResearchStatus) : "new",
      domain: (DOMAINS as readonly string[]).includes(String(b.domain)) ? (b.domain as Domain) : "other",
      techniques: b.techniques as string[] | undefined,
      related: (b.related as string[] | undefined)?.map((r) => path.basename(r, ".md")),
    }));
}

export const findBook = (id: string) => loadBooks().find((b) => b.id === id) ?? null;
