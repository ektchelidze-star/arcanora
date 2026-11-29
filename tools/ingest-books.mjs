// Book ingestion: per-domain, per-book research folders (WORKPLAN "Book organisation rule").
//   node tools/ingest-books.mjs            → merge catalog additions, (re)build folders for books with a text layer
// Output per book: research/<domain>/<id>/{source.json, toc.md, text/pages-001-010.txt …} with [p. N] markers.
// Originals in /books are never modified. Requires poppler (pdftotext, pdfinfo) on PATH.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const catPath = path.join(root, "public-kb", "library", "catalog.json");
const add = JSON.parse(fs.readFileSync(path.join(root, "tools", "catalog-additions.json"), "utf8"));
const cat = JSON.parse(fs.readFileSync(catPath, "utf8"));

// 1) merge: domains for existing entries, append new entries (by id)
for (const b of cat.books) {
  if (!b.domain) b.domain = add.jyotishIds.includes(b.id) ? "jyotish" : (add.domainsForExisting[b.subject] ?? "other");
}
const ids = new Set(cat.books.map((b) => b.id));
for (const nb of add.books) if (!ids.has(nb.id)) cat.books.push(nb);

// 2) ingest
const pdfinfo = (f) => { try { return execFileSync("pdfinfo", [f], { encoding: "utf8" }); } catch { return ""; } };
const pdftext = (f, a, b) => { try { return execFileSync("pdftotext", ["-f", String(a), "-l", String(b), "-enc", "UTF-8", "-layout", f, "-"], { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 }); } catch { return ""; } };
const report = [];
for (const b of cat.books) {
  const file = path.join(root, "books", b.file);
  if (!fs.existsSync(file) || fs.statSync(file).size === 0 || ["duplicate"].includes(b.researchStatus)) continue;
  const pages = Number((pdfinfo(file).match(/^Pages:\s+(\d+)/m) ?? [])[1] ?? 0);
  if (!pages) continue;
  b.pages = pages;
  const dir = path.join(root, "research", b.domain, b.id);
  // OCR'd books (tools/ocr-book.mjs writes ocr.json): never overwrite their text with the empty text layer.
  if (fs.existsSync(path.join(dir, "ocr.json"))) { report.push(`${b.domain}/${b.id}: ${pages} pp, OCR text kept`); continue; }
  const tdir = path.join(dir, "text");
  fs.mkdirSync(tdir, { recursive: true });
  let chars = 0;
  const headings = [];
  for (let a = 1; a <= pages; a += 10) {
    const z = Math.min(pages, a + 9);
    const pagesText = pdftext(file, a, z).split("\f");
    let out = "";
    pagesText.forEach((pt, i) => {
      if (a + i > z) return;
      out += `\n[p. ${a + i}]\n${pt}`;
      chars += pt.replace(/\s/g, "").length;
      // heading candidates: short lines in caps or "CHAPTER"/"ГЛАВА"
      for (const line of pt.split("\n")) {
        const s = line.trim();
        if (s.length > 3 && s.length < 70 && (/^(chapter|book|part|глава|часть|раздел)\b/i.test(s) || (/^[A-ZА-Я0-9 ,.'’:\-–]+$/.test(s) && /[A-ZА-Я]{4}/.test(s)))) headings.push(`- p. ${a + i}: ${s}`);
      }
    });
    fs.writeFileSync(path.join(tdir, `pages-${String(a).padStart(3, "0")}-${String(z).padStart(3, "0")}.txt`), out);
  }
  b.textLayer = chars / pages > 400 ? "text" : chars / pages > 40 ? "partial" : "scan";
  b.researchFolder = `research/${b.domain}/${b.id}`;
  fs.writeFileSync(path.join(dir, "source.json"), JSON.stringify(b, null, 2));
  const tocPath = path.join(dir, "toc.md");
  if (!fs.existsSync(tocPath)) {
    const uniq = [...new Set(headings)].slice(0, 400);
    fs.writeFileSync(tocPath, `# ${b.title}\n\n_Auto-detected heading candidates (verify by hand). Replace with the real table of contents._\n\n${uniq.join("\n")}\n`);
  }
  if (!fs.existsSync(path.join(dir, "notes.md"))) fs.writeFileSync(path.join(dir, "notes.md"), `# ${b.title} — research notes\n\nStatus: ${b.researchStatus}. Rules in our own words, each with a page reference.\n`);
  report.push(`${b.domain}/${b.id}: ${pages} pp, ${b.textLayer}, ${Math.round(chars / pages)} chars/page`);
}
fs.writeFileSync(catPath, JSON.stringify(cat, null, 1));
console.log(report.join("\n"));
