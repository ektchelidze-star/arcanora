# LENORMAND — owner specification (received 2026-11-29)

Owner rules that override the spec text:
- **No automatic spreads** (same as tarot and runes): the client lays out their own Lenormand deck and enters the
  cards; the site teaches how to lay the spread and explains what it means. Spec items about "digital selection"
  and "cryptographic randomization" are therefore NOT implemented.
- Books are in the `books/` folder (collected by the owner) — find them, catalogue as domain `lenormand`.
- Credit budget: weekly usage was 64% when this was received — work economically.

Knowledge-base folder tree requested (create under `public-kb/knowledge/lenormand/`):
historical-sources/{game-of-hope, historical-decks, lenormand-publications}, modern-literature, academic-research,
petit-lenormand/{cards, combinations, card-grammar, houses, correspondences}, grand-jeu/{cards, mythology, astrology, symbolism},
schools, spread-engine, grand-tableau/{layouts, mirroring, knighting, proximity, house-chains}, directional-analysis,
significators, image-recognition, interpretation-engine, academy, synthesis, protocols, validation, bibliography.

## Specification summary (full requirements as given by the owner)
1. Independent system; not a Tarot reader with Lenormand images; own grammar and rules.
2. Study all Lenormand books: origins of the Petit Lenormand, Das Spiel der Hoffnung, European/Brazilian schools,
   grammar, Grand Tableau methods, playing-card insets, Grand Jeu. Page references; never fabricate.
3. Decks: Petit Lenormand (36), Grand Jeu (54), historical variants; separate schemas; no cross-application.
4. Card records: id, number, names (ka/en), symbol, playing-card inset, core/secondary meanings, grammar function,
   direction, house meaning, source-specific notes, references. No unsupported correspondences.
5. Combination engine: rules-based (subject/modifier/action, reinforcement, contrast) over pairs and triples;
   source-specific exceptions stored separately; no thousands of static texts.
6. Spreads: single, two-card, 3/5/7-card lines, 9-card Portrait, Grand Tableau 9×4 and 8×4+4, custom, manual entry.
   Store exact order, deck, layout, methodology version. AI never changes cards.
7. Grand Tableau geometry: rows, columns, diagonals, adjacency, near/far, mirroring (horizontal/vertical/diagonal),
   knighting, corners, centre, significator surroundings, distance, houses, house chains, exchanges — explicit
   coordinates, computed and tested independently of the AI.
8. 36 houses; card-in-house, house chains (cycle-safe), mutual exchanges.
9. Significators chosen by the user, no gender assumptions.
10. Directional metadata per deck artwork (Clouds light/dark side, Scythe blade, figures' gaze) — only where sourced.
11. Seven interpretation layers, each traceable to cards and computed relations; traditional vs school vs modern.
12. Grand Jeu as separate subsystem; research module until sources suffice.
13. Optional image recognition with confirmation.
14. Academy: beginner → research levels, exercises, flashcards, progress.
15. AI reader: retrieve records first; no medical/legal/financial/pregnancy/mortality predictions; no dependency.
16. UI: card table, encyclopedia, combination explorer, Grand Tableau view with house/mirror/knighting overlays,
    original or public-domain artwork only.
17. Tests: 36 ids, counts, pairs/triples, GT geometry, mirroring, knighting, houses, chain termination, ka/en.
18. Do not mark complete until all parts are implemented and tested.
