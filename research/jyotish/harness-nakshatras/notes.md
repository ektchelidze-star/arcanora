# Dennis M. Harness — The Nakshatras: The Lunar Mansions of Vedic Astrology (1999) — research notes

Status: partial. OCR text (Tesseract, 2026-11-29; quotations must be checked against the scan). Page numbers are PDF pages.

## Structure
Each nakshatra has an "at a Glance" page (PDF p. 33 + 4·(n−1): Ashwini p. 33 … Revati p. 137). It gives the range, symbol, ruling planet, nature (gana), primary motivation, animal symbol, direction, sounds, the three qualities and the deity, followed by short notes on the Ascendant, Moon and Sun placed in that nakshatra, with example charts of famous people. Appendices give planets, houses and ascendants at a glance.

## Used on the site
`web/src/data/nakshatras.ts`: symbol, deity, gana, motivation and animal for all 27, in our own translation, with page numbers, shown on /jyotish for the Moon's and the Lagna's nakshatra.
- Where the OCR split the glance-page columns, values were taken from the chapter text: Krittika (Agni, p. 39), Rohini (Prajapati/Brahma, p. 45), Pushya (udder of a cow, Brihaspati, p. 59), Swati (coral, Vayu, p. 87), Mula (tied roots, Nirriti, p. 103), Shravana (ear, Vishnu, p. 115), Dhanishtha (eight Vasus, p. 119).
- Check: 9 deva, 9 manushya and 9 rakshasa (unit test), the traditional division.
- Not used: the "famous people" lists (anecdotal) and the sounds (needed only for name selection).
