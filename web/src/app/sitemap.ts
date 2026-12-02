import type { MetadataRoute } from "next";

/** Public pages only (no account, admin, readings or API). */
const PATHS = ["", "/academy", "/astrology", "/astrology-lab", "/calculators", "/bazi", "/jyotish", "/numerology", "/personal-cycles",
  "/compatibility", "/destiny-matrix", "/elections", "/feng-shui", "/gematria", "/kabbalah", "/hermeticism", "/tarot",
  "/tarot/dictionary", "/tarot/opening-of-the-key", "/lenormand", "/runes", "/geomancy", "/coffee", "/palmistry", "/dreams",
  "/diagrams", "/library", "/magia", "/magia/atlas", "/magia/calendar", "/magia/grimoire", "/magia/archive", "/magia/pentacles",
  "/magia/talismans", "/magia/atelier", "/pricing", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({ url: `https://arcanora.online${p}`, changeFrequency: "weekly", priority: p === "" ? 1 : 0.7 }));
}
