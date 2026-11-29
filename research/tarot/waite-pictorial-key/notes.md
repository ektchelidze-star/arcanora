# The Pictorial Key to the Tarot — research notes

Status: **partial** (Part III studied in full, 2026-11-29; Parts I–II — history and card descriptions — not yet).
Rules in our own words, each with a page reference. Page numbers refer to the project's text extraction (`text/`).
Card-by-card data: [`meanings.json`](meanings.json) — Waite's own wording (public domain, 1910), all 78 cards, upright / reversed / "additional" meanings, page per card.

## 1. Structure of Part III
- §2 Lesser Arcana, pp. 54–109: for every card a short picture description, then "Divinatory Meanings", then "Reversed". Order: King → Ace, suits Wands, Cups, Swords, Pentacles.
- §3 Trumps Major, pp. 110–111: meanings only, very short.
- §4 Additional meanings of the Lesser Arcana, pp. 112–114: a second, older layer of fortune-telling readings.
- §5 Recurrence of cards (2, 3 or 4 of a rank in one spread), pp. 115–116, upright and reversed tables.
- §6–7 The Celtic method (ten cards + significator), pp. 117–120.

## 2. Waite's own position on his meanings (important for how we present them)
- The meanings are a "harmony from all sources", i.e. a compilation of earlier cartomancy, not Waite's invention (p. 52–53).
- He treats them as a memory aid for readers without intuition; a reader with insight should let personal appraisal override the recorded meanings (p. 53, p. 114).
- On the Trumps he is explicit: apart from obvious surface meanings, their fortune-telling meanings are "artificial and arbitrary in the highest degree"; their real value is symbolic, given in Part II (p. 111). → On the site, the Major Arcana must not be reduced to the p. 110–111 keywords; Part II (symbolism) is needed before the Majors are complete.
- §4 meanings often contradict §2 and have little connection with the pictures (p. 114). → We store them separately (`addUp`/`addRev`) and never mix them into the main meaning.
- Every meaning is modified, sometimes almost reversed, by its place in the sequence and by neighbouring cards (p. 114). Several cards state this directly: Ten of Wands with Nine of Swords; Page of Wands followed by Page of Cups; Knight of Swords means death only beside "cards of fatality"; Ten of Pentacles "derives its value from other cards".

## 3. Recurring patterns (useful for teaching, Tarot Academy Level II–III)
- Court cards in §2 are first of all *people*, described by complexion: Wands and Pentacles dark, Cups fair (pp. 54–99). In §7 the colouring is given per suit: Wands very fair, Cups light brown/dull fair, Swords dark brown/hazel, Pentacles very dark (p. 118) — this contradicts §2 for Wands. Waite also says to choose by temperament rather than colouring when they disagree (p. 118). → Flag as an internal inconsistency; teach "temperament first".
- Significator by age (p. 118): Knight for a man of 40+, King for a man under 40, Queen for a woman over 40, Page for a younger woman. This is Waite's rule, opposite to the common modern habit (King = mature man); keep it attributed.
- Several cards carry openly irreconcilable readings and Waite says so (Two of Wands, Ten of Wands, Eight of Cups, Seven of Swords, Seven and Five of Pentacles). → The AI reader must not invent a harmonisation; it should name the ambiguity and let position and neighbours decide.
- Reversed is not always "the opposite": Four of Wands reversed = meaning unaltered; Five of Swords reversed = "the same"; Sun reversed = the same in a lesser sense; Ace of Swords reversed = the same but disastrous. Reversal in Waite means "modification", not inversion.
- Two of Cups has no reversed meaning in the text (p. 80).
- Swords are "not symbolical of beneficent forces in human affairs", so even favourable Swords readings are qualified (p. 94).
- Pentacles replace coins; Waite says the suit does not deal especially with money (p. 96).

## 4. Recurrence of cards (p. 115–116)
Kept as tables in Waite's wording in `meanings.json` → `recurrence` (upright + reversed; Kings…Aces; 4/3/2 of a kind). Only the RWS/Waite school uses these exact values; do not apply them to Marseille or Thoth readings.

## 5. Celtic method (pp. 118–120) — matches our `celtic-cross` spread
Positions: 1 covers (general influence), 2 crosses (obstacles), 3 crowns (aim / best achievable, not yet actual), 4 beneath (foundation, already actual), 5 behind (passing influence), 6 before (coming influence), 7 himself (attitude), 8 his house (environment), 9 hopes or fears, 10 what will come. Rules: positions 5/6 depend on which way the significator faces — decide before laying out (p. 119); if card 10 is unclear, repeat with card 10 as significator (p. 119); a court card in 10 = the matter ends in that person's hands (p. 119).
→ Check `web/src/data/spreads.ts` celtic-cross against these definitions (done earlier from the same source — re-verify page refs).

## 6. Part II — symbolism of the trumps (pp. 27–49), studied 2026-11-29
Paraphrased per card in `meanings.json` → `symbolism`; structural points in `structure_notes`. Key findings:
- Waite repeatedly **rejects** earlier occult readings (Lévi, Papus, Court de Gébelin, Christian) by name: Hermit ≠ seeker of truth / occult isolation; Hanged Man ≠ martyrdom or prudence; Star ≠ simply "hope"; Wheel's occult readings "fatuous". Our synthesis must not attribute those readings to Waite.
- Paired cards are read against each other: High Priestess (esoteric) ↔ Hierophant (exoteric); Empress (entry into life) ↔ High Priestess (the way out); Lovers ↔ Devil (before/after the Fall); Moon (reflected light) ↔ Sun (direct light); Justice pillars ↔ High Priestess pillars; Judgement ↔ Temperance (eternal life). → Good teaching material for Tarot Academy Level II ("card relationships").
- Strength VIII / Justice XI swapped by Waite (p. 34); Fool unnumbered (p. 49).
- **No Hebrew letters** in Waite (p. 49: "nearly every attribution is wrong"). Conflict to record: our letter layer (tarot-synthesis §X) follows other authors.

## 7. Not yet studied
Part I (history, pp. 1–20), §1 of Part II (pp. 22–25, secret tradition), §8–9 of Part III (alternative and 35-card methods, pp. 121–134).
