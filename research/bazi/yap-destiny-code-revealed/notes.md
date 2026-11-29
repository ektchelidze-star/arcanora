# Joey Yap — BaZi: The Destiny Code Revealed — research notes

Status: partial (calculation chapters checked against the engine). Page numbers are PDF pages. Paraphrase only (modern, copyrighted).

## Calculation rules checked
- **Year start (PDF p. 46):** the BaZi year begins at Li Chun, the first month of the solar calendar (around 4 February), not at the lunar new year. Yap rejects the "blind year" belief, since every solar year has a Li Chun. Engine: year boundary at Sun 315°.
- **Rat hour (PDF p. 75):** the day changes at midnight. 23:00–23:59 is the *Late Rat* (夜子), 00:00–00:59 the *Early Rat*. In his worked example, someone born at 23:58 on a 辛 (Xin) day keeps the Xin day pillar, and the hour pillar is 庚子, which is the Rat stem of the following day. Engine default `dayBoundary: "late-rat"` follows this exactly (unit test reproduces 辛 day → 庚子). The Zi-zheng (23:00) and plain-midnight conventions remain selectable.
- **Hour stems table (PDF pp. 59, 63):** the Five Rats table matches the engine.
- **Luck pillars (PDF pp. 102–103):** yang-year male gives a forward cycle. Count the days from birth to the nearest monthly transition in the cycle's direction and divide by 3. His example: 22 days → 7.3 → first pillar at age 7, then every 10 years. Yap rounds to whole years; the engine shows one decimal. He counts calendar days, while the engine uses the exact solar-term instant, so results can differ by up to about 4 months.
- **Clock vs. solar time:** the book does not address it (searched for daylight / summer time / longitude). ARCANORA defaults to local mean solar time and offers clock time; recorded in `bibliography/methodologies.json`.

## Still to study
Hidden-stem table page; Day Master strength; Useful God method (examples around p. 518); his symbolic stars; interpretation chapters.
