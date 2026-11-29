# А. Матрикс, «Матрица судьбы от А до Я» (2022) — research notes

Status: calculation chapter (pp. 13–36) studied 2026-11-29 and implemented in `web/src/lib/engines/numerology/destiny-matrix.ts`
(test = the book's worked example 23.01.1987, all positions reproduced). Interpretations of the 22 energies (later chapters): pending.

## Method (our wording)
- Only 22 energies; any value > 22 is reduced by adding its digits (p. 13). 22 stays 22.
- Personal square (p. 13–17): left = day (reduced), top = month, right = digit sum of the year (reduced), bottom = sum of the three,
  centre = sum of all four ("character, comfort zone, assembly point").
- Ancestral (diagonal) square (p. 18–19): each corner = sum of the two neighbouring points of the personal square.
- Four lines (p. 20–24): Sky = top + bottom; Earth = left + right; personal purpose = Sky + Earth; father's line = upper-left + lower-right
  corner; mother's line = upper-right + lower-left; social purpose = father + mother; spiritual = personal + social; planetary = social + spiritual.
- Keys of three (p. 25–36): for a point X: inner = X + centre; middle = X + inner. Read outer–middle–inner.
  Karmic tail = bottom key (p. 25–27); talents / channel of intuition = top key (p. 28–31);
  material karma = right key (p. 34); parent–child channel = left key (p. 35); ancestral channels = corner keys (p. 36).
- Relationship & finance (p. 32–34): cross point = karmic-tail inner + material-karma inner; relations centre = karmic-tail inner + cross;
  finance centre = material-karma inner + cross. Keys: relations (inner, centre, cross), finance (inner, centre, cross).

## Status of the system
Modern (21st c.), popularised by Natalia Ladini; claims about past lives / karma are this system's own framework and are presented as such.

## Interpretation chapters (studied 2026-11-29)
- Ch. 4 Character (centre, p. 40), ch. 5 Portrait (day, p. 42): role descriptions only; the book refers to an appendix of all 22 arcana that is **not in this file** (p. 40).
- Ch. 6 Higher essence (month, pp. 44–48): top key = talents (month = inner potential, middle = "talent from God", inner = "skill of a past incarnation"). Readings 1–22 = what inspires or drains (pp. 46–48).
- Ch. 7 Purposes (pp. 49–56): four purposes by age (personal 20–40, social 40–60, spiritual after 60, planetary). Readings for energies 3–22 (pp. 51–56); **none for 1 and 2**; 3 and 4 split by gender.
- Implemented as our short trilingual paraphrase in `web/src/data/matrix-texts.ts` (members only).
- **Deliberately omitted** (charter §11): political advice (do not criticise country/government, 20), military/sport bans by gender (3), permission for smoking and similar habits (15), "must become a mother" style prescriptions (3), claims of clairvoyance as fact (20). Gender split of 3/4 rendered as gender-neutral.
