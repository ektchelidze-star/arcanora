// OCR for scanned books (owner approved 2026-11-29). Originals in /books are never modified.
//   node tools/ocr-book.mjs <domain> <book-id> [fromPage] [toPage] [lang=eng]
// Renders each page with poppler's pdftoppm (300 dpi, grey) into a temp folder, runs Tesseract,
// and writes research/<domain>/<id>/text/pages-NNN-MMM.txt with [p. N] markers (same layout as ingest-books.mjs).
// Resumable: chunks that already exist are skipped.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const [domain, id, fromArg, toArg, lang = "eng"] = process.argv.slice(2);
const TESS = process.env.TESSERACT ?? "C:\\Program Files\\Tesseract-OCR\\tesseract.exe";
// Extra language packs (chi_tra, chi_tra_vert) live in tools/tessdata; vertical Chinese needs PSM 5.
const localData = path.join(root, "tools", "tessdata");
const TESSDATA = fs.existsSync(localData) ? ["--tessdata-dir", localData] : [];
const PSM = process.env.PSM ?? (lang.includes("vert") ? "5" : "3");
const cat = JSON.parse(fs.readFileSync(path.join(root, "public-kb", "library", "catalog.json"), "utf8"));
const book = cat.books.find((b) => b.id === id);
if (!book) throw new Error(`unknown book id ${id}`);
const file = path.join(root, "books", book.file);
const pages = Number(execFileSync("pdfinfo", [file], { encoding: "utf8" }).match(/^Pages:\s+(\d+)/m)[1]);
const from = Number(fromArg ?? 1), to = Math.min(pages, Number(toArg ?? pages));
const tdir = path.join(root, "research", domain, id, "text");
fs.mkdirSync(tdir, { recursive: true });
const failedPages = [];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ocr-"));
// Marker first, so ingest-books.mjs leaves this book alone even while OCR is still running.
fs.writeFileSync(path.join(root, "research", domain, id, "ocr.json"), JSON.stringify({ tool: "tesseract 5.4 + pdftoppm 300dpi", lang, status: "running" }, null, 2));

for (let a = from - ((from - 1) % 10); a <= to; a += 10) {
  const z = Math.min(pages, a + 9);
  const out = path.join(tdir, `pages-${String(a).padStart(3, "0")}-${String(z).padStart(3, "0")}.txt`);
  // Skip only chunks that completed cleanly; chunks with a failed page are redone (audit fix).
  if (fs.existsSync(out) && fs.statSync(out).size > 200 && !fs.readFileSync(out, "utf8").includes("[OCR FAILED]")) continue;
  let text = "";
  for (let p = a; p <= z; p++) {
    const img = path.join(tmp, `p${p}`);
    execFileSync("pdftoppm", ["-f", String(p), "-l", String(p), "-r", "300", "-gray", "-png", "-singlefile", file, img]);
    let t = "";
    let failed = false;
    try { t = execFileSync(TESS, [img + ".png", "-", ...TESSDATA, "-l", lang, "--psm", PSM], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 }); } catch { t = ""; failed = true; }
    if (failed || !t.trim()) failedPages.push(p);
    fs.rmSync(img + ".png", { force: true });
    text += `[p. ${p}]
${failed ? "[OCR FAILED]" : t.trim()}

`;
  }
  fs.writeFileSync(out, text, "utf8");
  console.log(`${id}: ${a}-${z} done`);
}
fs.rmSync(tmp, { recursive: true, force: true });
fs.writeFileSync(path.join(root, "research", domain, id, "ocr.json"), JSON.stringify({ tool: "tesseract 5.4 + pdftoppm 300dpi", lang, pages: [from, to], emptyOrFailedPages: failedPages, extraction: failedPages.length ? "incomplete" : "complete", review: "not reviewed", note: "Extraction status only — editorial review is tracked separately in the catalog. Verify quotations against the scan." }, null, 2));
