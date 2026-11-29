# P. V. R. Narasimha Rao — Vedic Astrology: An Integrated Approach (2000) — research notes

Status: partial (ch. 6 vargas, ch. 11 yogas studied). PDF page = printed page + 10. Paraphrase only (modern, copyrighted).

## Contents (PDF pp. 10–11)
Part 1 Chart analysis (p. 1) · Part 2 Dasa analysis (p. 179) · Part 3 Transits (p. 273) · Part 4 Tajaka (p. 323) · Part 5 Special topics (p. 367) · Part 6 Real-life examples (p. 423). Printed page numbers.

## §6.2 Divisional charts (PDF pp. 54–60), now in the engine
All 16 Shodasavarga rules are implemented in `web/src/lib/engines/astro/jyotish.ts`, and his worked examples (Ex. 11–26) are unit tests.
- D2 Sun/Moon hora (Rao notes this is "not quite complete" and does not use D2 himself).
- D3 1/5/9 · D4 1/4/7/10 · D7 odd: itself, even: 7th · D9 by element (Ar/Cp/Li/Cn) · D10 odd: itself, even: 9th · D12 itself.
- D16 and D45 by quality (movable Ar / fixed Le / dual Sg) · D20 by quality (Ar / Sg / Le) · D24 odd: Le, even: Cn.
- D27 by element (Ar/Cn/Li/Cp) · D30 unequal 5-7-8-5-5 table (odd: Ar, Aq, Sg, Ge, Li; even reversed: Ta, Vi, Pi, Cp, Sc) · D40 odd: Ar, even: Li · D60 itself.
- **Book slip, Ex. 23 (p. 58):** it prints "10th from Li is Le"; counting gives Cancer. The stated rule and the other half of the example give Cancer, so the engine follows the rule.
- Not implemented: D5, D6, D8, D11 (Rao gives them, but they are outside the 16 of BPHS).

## Table 11 significations (pp. 60–61), used for the varga labels on /jyotish
D2 wealth · D3 siblings · D4 home, property · D7 children · D9 spouse, dharma · D10 career · D12 parents · D16 comforts, vehicles · D20 spiritual life · D24 learning · D27 strengths and weaknesses · D30 evils, some diseases (shown to users as "difficulties") · D40 auspicious and inauspicious events · D45 and D60 all matters (D60: past karma).

## §11 Yogas (pp. 107–110)
- Sun yogas Vesi, Vosi and Ubhayachari: a planet other than the Moon in the 2nd, the 12th, or both from the Sun → added to the engine.
- Budha-Aditya: Sun and Mercury in one sign. Weakened when Mercury is combust; strongest in D10 (p. 107). The engine flags the conjunction only; combustion is not yet evaluated.
- Sunapha, Anapha and Durudhara: planets other than the Sun in the 2nd, the 12th, or both from the Moon. The engine also excludes the nodes, which is the usual practice.
- **Kemadruma (p. 109):** stricter than our first version. There must be no planet (other than the Sun) in the 1st, 2nd or 12th from the Moon, **and** no planet in a kendra from the Lagna. The engine now follows this.
- Chandra-Mangala: Moon and Mars in one sign. Adhi yoga (benefics in the 6th, 7th and 8th from the Moon) is not yet implemented.
- Pancha Mahapurusha (pp. 109–110): own or exaltation sign in a kendra **from the Lagna only, not from the Moon**, mainly in D1. This matches BPHS ch. 75 and the engine.
- Omitted from the site: Rao's gender-specific and "king" phrasing in the results. Results text will be paraphrased neutrally when written.
