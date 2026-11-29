# MYSTIC METHOD — Knowledge Base Change Log

Every change to knowledge, synthesis or protocol files is recorded here (charter §3.4, §16).
Original books in `/books` are never modified.

## 2026-11-29 — Jyotish stream, Iamblichus
- **New:** `knowledge/vedic-astrology/` with topic folders (owner's structure). Conventions: Lahiri, whole-sign, mean nodes.
- **Jyotish engine:** 16 vargas per Rao §6.2 (tested against his examples; slip in Ex. 23 noted); Yogini dasha per BPHS p. 157; Kemadruma per Rao §11.3.4 (stricter); Vesi/Vosi/Ubhayachari added.
- **Numerology:** Iamblichus, Theology of Arithmetic: epithets of 1–10 with pages; it has no 11/22, consistent with VII-ბ.

## 2026-11-29 — Autonomous run (ARCANORA)
- **Brand:** ARCANORA (arcanora.com); original logo + one-time entry animation. Information architecture: Astrology Lab · Esoteric Calculators · Grimoire & Occult Library · Tarot · Coffee.
- **Books:** 23 new books catalogued; per-domain, per-book research folders (`research/<domain>/<id>/`, `tools/ingest-books.mjs`); technique index `research/western-astrology/INDEX.md`. Flagged: 4 summary booklets, 1 machine translation (Davison, Bulgarian), scans needing OCR, 6 empty files.
- **Astrology Lab (new methodology layer, documented):** 8 house systems (verified vs Swiss Ephemeris), Kepler minor aspects as a separate "minor" layer (2°, not used for traditional verdicts), returns, transits, stations, progressions, profections, **zodiacal releasing from Valens IV.6–10** (loosing of the bond = modern reconstruction, labelled), synastry/composite.
- **Destiny Matrix:** calculation implemented strictly from А. Матрикс (2022) pp. 13–36; presented as a modern system.
- **Fix:** aspects now visible for everyone (aspect grid + per-planet list).
- **Library:** Grimoire & Occult Library organised into 8 collections with per-book pages (metadata, techniques, research status); book texts stay unpublished.
- **Thoth study:** Book of Thoth per-card layer (`research/tarot/crowley-book-of-thoth/meanings.json`): 78 cards, our paraphrase with page refs — trump divinatory characters (pp. 126–130), small-card titles + Sephira + decan (pp. 101–118), courts by element with well/ill-dignified character (pp. 83–93). Fed to the AI reader for Thoth readings only; no reversals; no Thoth images.
- **Numerology (Balliett 1908):** correspondence-synthesis VII-ბ.1 gains a source note: earliest documented form of the life-path method in our library (pp. 22–23); same 1–9 result as ours; her "free numbers" 11/22 and Latin letter table not adopted for Georgian names. No change to the engine.
- **Numerology (Sepharial, Kabala of Numbers II):** conflict row added to correspondence-synthesis VIII — planet↔number (Sepharial pp. 77, 93 vs Agrippa's magic squares); rule: numerology readings assign no planets; Moon-sign-to-number method not adopted (§9.2).
- **Destiny Matrix readings:** members now see a short reading for the higher-essence point (pp. 46–48) and each purpose (pp. 51–56), our trilingual paraphrase; the source has no purpose reading for 1–2 (shown as such); political, gender-prescriptive and harmful-habit advice omitted (§11). Centre point: one-line character per code from N. Ladini, The 22 Codes (code chapters pp. 17–185); healing/clairvoyance claims omitted.
- **Waite, Pictorial Key (1910), Part III studied in full:** all 78 divinatory meanings (upright, reversed, the separate "additional" layer) with page references, plus the recurrence tables → `research/tarot/waite-pictorial-key/meanings.json`; method notes (Waite's own caveats: meanings are a compilation, position modifies them, Major Arcana keywords "arbitrary", internal contradictions) in `notes.md`. The AI tarot reader now receives these meanings as the RWS baseline (RWS only; not applied to Marseille/Thoth).
- **Data:** accounts, profiles and readings stored in Neon Postgres (SQLite only as local fallback). Google/Facebook sign-in prepared (enabled once the owner adds app keys).

## 2026-11-28 (later) — Owner decisions: manual tarot entry, accounts, guest access, language standard

- **Tarot (charter §5.4 amended):** no automatic draw. The client lays out a physical deck and enters the cards; the server validates; the AI interprets the entered cards.
- **Accounts:** sign-up/sign-in; personal page with preferences, saved birth profiles and reading history; full deletion of account and data.
- **Guest access:** guests see the general layer; the detailed analysis and every AI reading require an account (enforced on the server).
- **Language standard:** `style/ka.md`, `style/ru.md`, `style/en.md` (grammar, syntax, punctuation, register) + a terminology glossary generated from the site's names are part of the AI reader's prompt. UI texts use the polite register (თქვენ / вы).
- **Design:** `design/theme.css` v1.1 — "Luxury Neutral" palette (owner request); token names unchanged, contrast re-checked.
- **Card art:** Rider–Waite–Smith 1909 images (public domain), `web/public/cards/rws/SOURCE.md`.
- **Knowledge base:** personal column removed from `correspondence-synthesis.md` (see below).

## 2026-11-28 — Methodology decisions by the project owner; design system adopted

**Decisions (made by the project owner)**
- Georgian numerology: **უ = 470** (historical digraph ო 70 + ჳ 400). Documented in the UI as a project convention; the modern value 400 remains selectable in the API and every result records the convention used.
- Prenatal syzygy at a full moon: **traditional rule** — the degree of the luminary that was above the horizon at the birthplace at the moment of the opposition.

**Added**
- `PROJECT-INSTRUCTIONS.md` (the file README-ARCHITECTURE §3 refers to) — now part of the AI reader's system prompt.
- `design/theme.css`, `design/DESIGN-SYSTEM.md`, `design/DIAGRAMS-SPEC.md`. The web app uses an exact copy of theme.css (enforced by a test).
- Spread definitions with layouts taken from the knowledge files: Celtic Cross (Buckland §3.3 and Reed §6.3), Reed Four Seasons (§6.4), Buckland Seven Star (§3.1), Papus rapid and elaborate (§B, §C), Dean year ahead, past-present-future (Buckland §3.4).

**New open issue (not changed)**
- ~~`knowledge/correspondence-synthesis.md` planet table, column „რუკაში“, contained personal chart notes.~~ **Resolved 2026-11-28:** column deleted on the owner's instruction (no other methodology text changed).
- Reed's Tree-of-Life path variant (DIAGRAMS-SPEC §5, optional `system: "reed"`) is not encoded yet: its table must first be extracted from `reed-witches-tarot-qabalistic-method.md` §7.
- Numbers 5 and 9 have no Macrobius description in our researched sources; the numerology page says so until Iamblichus/Nicomachus are researched.

## 2026-11-28 — Phase I audit

**Non-methodological (mechanical) changes**
- Repointed 32 internal cross-references from the stale `claude/…` prefix to `knowledge/…` in 13 files. No wording or methodology changed.
- Created `library/catalog.json` — metadata for all 41 files in `/books` (title, author, period, tradition, language, text layer, research status, related files).

**Open issues found (not changed)**
- `CLAUDE.md` v1 referenced `coffee-synthesis.md`; the file does not exist. Coffee methodology currently lives in `knowledge/coffee-cup-reading-protocol.md` + `knowledge/correspondence-synthesis.md` §V.
- `README-ARCHITECTURE.md` §3 names the system prompt `PROJECT-INSTRUCTIONS.md`; that file does not exist (the charter is now `CLAUDE.md`).
- `knowledge/tarot-reading-protocol.md` line 17 references `knowledge/reed-witches-tarot-method.md` ("created in another session, a parallel Reed record"); that file was not transferred. Either supply it or confirm it is superseded by `reed-witches-tarot-qabalistic-method.md`.

**Implementation choices that need a methodology decision (recorded in code, not decided silently)**
- Georgian numerology: value of „უ“ — modern 400 vs. historical digraph ო+ჳ = 470 (`web/src/lib/engines/numerology/georgian.ts`). Default currently modern-400; both selectable and recorded in every result.
- Prenatal syzygy at a full moon: the engine records the Moon's degree; the traditional rule uses the luminary above the horizon (`western.ts`).
- Firdaria, night chart: nodes placed after Mercury (synthesis §VIII lists this as disputed and immaterial up to age 39).
- Lunar node: mean node in both systems.
- Egyptian terms / Chaldean faces / Dorothean triplicities and BPHS exaltation/moolatrikona degrees: standard tables encoded; the synthesis names the systems but does not print the tables.
- 6 books are 0-byte files (failed downloads) — see `library/catalog.json`, `researchStatus: "missing"`.
- 9 books are image-only scans and need OCR before new research can use them; 1 (Aurora Consurgens) is a handwritten manuscript.
- 13 books are new and not yet researched (numerology group, Waite, de Laurence, Wirth, Lévi *Clef* and *Rituel*, Court de Gébelin, Etteilla original cahier, Aurora Consurgens, Nicomachus).
