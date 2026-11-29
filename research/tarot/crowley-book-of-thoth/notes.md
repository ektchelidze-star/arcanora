# The Book of Thoth — research notes

Status: synthesized (summary: `public-kb/knowledge/crowley-book-of-thoth.md`); per-card layer done 2026-11-29.

## Text
- The PDF's text layer is font-encoded (every character shifted by −29; encoded space = U+0003). Decoded copy: `text-decoded/` (same page markers). The original PDF is untouched.

## Per-card file: `meanings.json`
- 78 cards, our paraphrase, page each (modern copyright: no quotations, no images).
- Trumps: divinatory characters from "General characters of the Trumps as they appear in use", pp. 126–130.
- Small cards: Crowley's title + Sephira + decan (Golden Dawn), pp. 101–118; number-group overviews pp. 95–101.
- Courts: element of element, zodiac span (21° of one sign to 20° of the next; Princesses have none), well- and ill-dignified character, pp. 83–93.
- Fed to the AI reader for Thoth readings only (`web/src/lib/tarot/sources.ts`).

## Findings
- The small cards and courts are "blind forces" below Spirit; only the Atu belong to Spirit (p. 101).
- Aces are seeds of the elements, not the elements (p. 95).
- Two of Swords: Crowley drops "Peace Restored" for "Peace" (p. 95).
- Fifth/seventh/tenth positions on the Tree weaken the element; sixth and ninth rebalance (pp. 103–118).
- Crowley gives no separate ill-dignified reading for the Princess of Cups (p. 88).
- No divinatory section for the small cards exists beyond their descriptions; the trumps' section (pp. 126–130) is the only explicit list of divinatory meanings.

## Not yet studied in depth
- Part I essay on the Tarot's history and the Qabalah (pp. 1–40), trump descriptions (pp. 41–80): symbolism only, of limited use for readings.
