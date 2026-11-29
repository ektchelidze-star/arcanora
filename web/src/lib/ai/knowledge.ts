import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Knowledge retrieval (charter §12.1 layer 4). Reads the approved knowledge base from disk.
 * KB_DIR defaults to ../public-kb relative to the web app.
 */
const KB_DIR = process.env.KB_DIR ?? path.resolve(process.cwd(), "..", "public-kb");
const cache = new Map<string, string>();

export function readKnowledge(relPath: string): string {
  const hit = cache.get(relPath);
  if (hit) return hit;
  const full = path.resolve(KB_DIR, relPath);
  if (!full.startsWith(path.resolve(KB_DIR))) throw new Error("Invalid knowledge path");
  if (!fs.existsSync(full)) throw new Error(`Knowledge file missing: ${relPath}`);
  const text = fs.readFileSync(full, "utf8");
  cache.set(relPath, text);
  return text;
}
