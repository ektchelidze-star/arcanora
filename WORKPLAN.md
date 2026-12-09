# ARCANORA (formerly MYSTIC METHOD) — work plan
Recorded 2026-11-28 22:40 from the owner's instructions. Resume automatically after the credit reset (00:30).
The owner is NOT present during the autonomous run: work in priority order, verify everything
(tests, build, screenshots), report in plain, short **English** at the end (owner's request, saves credits). Do not make paid decisions; list them instead.

## Owner decisions in this message
- **Brand: ARCANORA**, domain **arcanora.online** (owner bought it on Namecheap; arcanora.com is NOT ours). Contact email arcanora.online@gmail.com. Rename the site everywhere (UI, metadata, emails, design docs). Keep the knowledge base content.
- **Logo** needed, and it must **rotate/animate on entry** (intro animation when the site opens; respect `prefers-reduced-motion`; one-time per visit, not looping forever — design-system rule "nothing loops").
- **Positioning:** not a catalogue of esoteric topics but ONE platform of **computable esoteric systems, historical grimoires and deep astrological analysis**. Three pillars:
  1. **Astrology Lab** — maximally developed astrological calculations (see spec below).
  2. **Esoteric Calculators** — systems based on birth date, name, time etc. (Georgian numerology, **Destiny Matrix**, life path, planetary hours, …).
  3. **Grimoire & Occult Library** — historical grimoires, magical texts, symbols, an esoteric encyclopedia.
- **Very professional website** overall (information architecture around the 3 pillars + Tarot + Coffee).
- **Books must be studied fundamentally** (not skimmed): full reference files per book with page references, methodology rules, disagreements (KB §3.4 workflow).
- **Owner says the online database will be ready before 00:30** → switch persistence from local SQLite to **PostgreSQL** (connection string will be in `web/.env.local` as `DATABASE_URL`; if absent, keep SQLite and report).
- **Sign-in with Google and Facebook** (in addition to email/password). Needs OAuth apps — owner must create them (Google Cloud Console, Meta for Developers) and put `GOOGLE_CLIENT_ID/SECRET`, `FACEBOOK_CLIENT_ID/SECRET` in `.env.local`. Implement the flows (OIDC/OAuth2 with state + PKCE, account linking by verified email) so they work as soon as keys exist; write step-by-step Georgian instructions for creating the apps.
- **Guests must also get general information** everywhere (already partly done; extend: general descriptions for every module).
- **Bug from owner's screenshot:** the natal chart **aspects** section appears **empty** — investigate (probably the aspects table in the guest view / or aspect list filtering / wheel). Fix and add a test.
- **Thoth:** owner bought the Book of Thoth and a Thoth deck and says we can use them. ⚠ Buying a book/deck gives personal use, NOT the right to publish its card images online (Thoth art © Ordo Templi Orientis / AGM). Do NOT publish Thoth images; tell the owner a licence from the rights holder is needed. Using the book's content as research (our own words) is fine.
- **Destiny Matrix** (Матрица судьбы): owner added Russian-language books. Build a dedicated page with its calculation diagram/table (22-arcana octagram from the birth date), from the books only — study them first. Mark it clearly as a modern (21st-century) system, not a historical tradition.

## Western Astrology — Advanced Modules (owner spec, pasted 2026-11-28)
Each module: own calculation method + algorithms + knowledge base + interpretation engine + interactive chart/report/timeline. Keep schools separate (Hellenistic / medieval / modern psychological). AI only on verified calculations.
1. **Natal (advanced):** minor aspects; orbs; applying/separating; house systems Placidus, Whole Sign, Equal, Koch, Regiomontanus, Campanus, Porphyry, Alcabitius; house rulers; dispositor chains + final dispositor; essential + accidental dignities; planetary joys; mutual reception; sect; retrograde + stationary; interceptions; configurations (stellium, Grand Trine, T-Square, Grand Cross, Yod, Kite, Mystic Rectangle); fixed stars (conjunctions with a curated list, precessed); asteroids/Chiron (if computable reliably — astronomy-engine has no asteroids: needs orbital elements or ephemeris files; document limitation).
2. **Transits:** current + any date/range; transit-to-natal aspects with exact dates/times (root-finding); transits through natal houses; retrograde cycles/stations; Saturn/Jupiter returns, Uranus opposition, Pluto transits; eclipses (astronomy-engine has eclipse search) on natal points; transit calendar & timeline.
3. **Secondary progressions:** day-for-a-year; progressed planets/ASC (MC by solar-arc or Naibod — document choice); progressed aspects; progressed lunar phase; Moon sign/house changes with dates; progressed New/Full Moon; stations.
4. **Solar Return:** exact moment (root-find Sun longitude); chart for birth place or chosen location; comparison natal vs SR; location comparison.
5. **Synastry & Composite:** inter-aspects, house overlays, ASC/DSC contacts, Venus/Mars, Moon, Saturn, Nodes; composite by midpoints (shorter-arc), composite houses (midpoint of MCs / derived ASC — document method).
6. **Lunar Return:** exact moments, calendar, past and future.
7. **Annual profections:** already basic; add exact birthday boundaries, profected planets, Time Lord natal condition, transits to Time Lord, timeline.
8. **Zodiacal Releasing (Valens):** Lots of Fortune & Spirit; sign periods (Aries 15, Taurus 8, Gemini 20, Cancer 25, Leo 19, Virgo 20, Libra 8, Scorpio 15, Sagittarius 12, Capricorn 27, Aquarius 30, Pisces 12 — verify against sources in the KB before coding), L1–L4, Loosing of the Bond, peaks (angular from Fortune), interactive timeline; Fortune/Spirit switch.
General: reproducible settings stored per chart; validation against Swiss Ephemeris reference (fixture test already exists); downloadable reports (print-friendly page / PDF); saved profiles; historical/future dates; methodology + literature references per module.
Note: spec mentions Swiss Ephemeris — we use astronomy-engine (MIT) because Swiss Ephemeris is AGPL (README-ARCHITECTURE §3); accuracy verified ≤5″. Keep this decision, explain it.
Owner will add more astrology books before 00:30 → audit `books/` again (new files), add to `public-kb/library/catalog.json`.

## Book organisation rule (owner, 2026-11-29)
Never dump books into one big text file. Build a **separate catalogue per domain and per book**:
```
research/
  western-astrology/   jyotish/   tarot/   numerology/   destiny-matrix/   grimoires/   kabbalah-hermetic/
    <book-id>/
      source.json      # title, author, year, original language, edition/translator, tradition, file, pages, text layer, status
      toc.md           # table of contents with page numbers
      text/            # one file per chapter (e.g. 03-houses.txt), page markers [p. 57] kept for citations
      notes.md         # extracted methodological rules with page references (our own words)
```
- `public-kb/library/catalog.json` gets a `domain` field and a pointer to the book's folder.
- Per-domain index file (e.g. `research/western-astrology/INDEX.md`): which book covers which technique (houses, aspects, dignities, transits, progressions, solar/lunar returns, synastry, profections, zodiacal releasing, fixed stars …), so each Astrology Lab module cites its own sources.
- Synthesis files in `public-kb/knowledge/` stay the single "voice"; new per-book reference files go in `public-kb/knowledge/<domain>/`. Existing knowledge files may be moved into domain folders only together with updating every cross-reference (grep) and the AI roles.
- Move the already extracted `research/text/*.txt` into this structure.
- The owner added **many Western astrology books for the specific techniques** → audit all new files in `books/` first and map each to the techniques it covers.

## Execution order for the autonomous run
1. Re-audit `books/` (new Destiny Matrix RU books, astrology books, Thoth) → catalog; extract text (pdftotext; OCR with Tesseract `rus`/`eng` if scans — check installed languages).
2. Fix the empty-aspects bug (+ test).
3. Rebrand to ARCANORA + logo (SVG, original design, rotating entry animation) + new information architecture (Astrology Lab / Esoteric Calculators / Grimoire Library / Tarot / Coffee), professional home page.
4. Astrology Lab modules in order: house systems → minor aspects/configurations/receptions/joys → transits (+ exact dates) → solar return → progressions → profections (full) → zodiacal releasing → lunar return → synastry/composite → fixed stars. Each with tests.
5. Destiny Matrix page (after studying the books) under Esoteric Calculators.
6. PostgreSQL on **Neon** (owner created it; follow Neon's own setup steps, run in `web/`):
   - `npm i -g neon@latest` (fallback `npx neon@latest`).
   - `neon init -y --org-id org-blue-salad-22878687 --project-id odd-block-68423942 --branch production --services postgres`
   - `neon deploy` → pulls env vars into `web/.env.local`.
   - If a browser sign-in is required and the owner is absent: stop this step, keep SQLite, and ask the owner to run `neon login` (one-time).
   - Then port `src/lib/db/*` from node:sqlite to Postgres (Neon serverless driver for Vercel; check installed Neon agent skills for the recommended driver), keep SQLite as local fallback when no DATABASE_URL, run migrations, re-run auth/profile/readings tests against Neon, build, start, prove register→save profile→reading history→delete end to end.
   + Google/Facebook OAuth (code ready, keys from owner).
7. Grimoire & Occult Library structure (encyclopedia skeleton from catalog; texts as our own summaries; public-domain grimoires only for quotations).
8. Fundamental study of books (one full reference file per book, page refs), starting with: Waite (card meanings), Book of Thoth (owner bought it), Balliett, Sepharial, remaining Iamblichus chapters, Valens/ZR sources.
Always: tests + build + 360px/1440px screenshots; update CHANGELOG + catalog; never invent sources.

## Credit discipline (owner, 2026-11-29)
Credit usage cannot be read from inside the session, so: work in small, complete, verified steps; after EVERY step append to the Progress log below (so an interruption loses nothing); read big files in parts; few screenshots; no re-reading of files already known. If the run stops, the 05:37 fallback resumes from the Progress log.

## Progress log
**Morning report 2026-11-29 (short, for the owner):**
- Done overnight: books sorted into per-domain catalogues; empty-aspects bug fixed; ARCANORA brand + rotating logo; Astrology Lab (8 house systems, returns, transits, progressions, profections, zodiacal releasing, synastry); Destiny Matrix page; Neon online database (tested end to end); Google/Facebook sign-in code; Grimoire & Occult Library (56 book pages).
- Books studied: Waite (all 78 cards → AI uses it for Rider–Waite readings), Book of Thoth (all 78 cards → AI uses it for Thoth readings; no images), Balliett and Sepharial (numerology sources and conflicts recorded), Destiny Matrix books (members now see readings for centre, higher essence and purposes).
- Checks: 121 tests pass, build OK, site running at http://localhost:3100.
- Needs you: Google/Facebook keys (steps in web/.env.example); Anthropic API key (to test AI readings live); Thoth image licence (or keep text-only); privacy policy; the 6 empty book files; OK to install an OCR tool for scanned books (Lilly, Bonatti, Biruni, BPHS, Reed, Orsini).
- Next: rest of Iamblichus; OCR after your OK; Lab extras (fixed stars, Chiron, chart patterns, downloadable reports).
- 2026-11-29 00:34 — Neon CLI installed and signed in (profile DEFAULT, verified with `neon me`). Autonomous run starts 00:42; fallback resume 05:37. Next: step 1 (books audit → per-domain catalogues).
- 00:55 — Step 1 done. 23 new books catalogued (`tools/catalog-additions.json` → catalog.json, `domain` field added to all 64). `tools/ingest-books.mjs` built per-domain folders for 55 books (source.json, toc.md stub, notes.md, text in 10-page files with [p. N]). `research/western-astrology/INDEX.md` maps 31 techniques → books. Flags: 4 summary booklets (Brennan, Brady, Greer, George dup), Davison = Bulgarian machine translation, Lilly/Bonatti/Biruni/BPHS/Reed/Orsini = scans (OCR pending), 6 zero-byte files still empty. Next: step 2 (empty aspects bug).
- 01:05 — Step 2 done. Cause: aspects were computed, but the wheel omits conjunctions (spec) and the only list sat inside a collapsed section; a conjunction-heavy chart looked empty. Fix: visible aspect grid (aspectarian, guests included) + per-planet aspect list in the panel + Kepler minor aspects as a separate "minor" layer (2° orb, never used for traditional verdicts). Test added; 85 tests pass, tsc/eslint clean. Next: step 3 (ARCANORA rebrand, logo, IA).
- 01:25 — Step 3 done. ARCANORA everywhere in the UI/metadata (arcanora.com, OG, icon.svg). Original logo (orbit ring + 8-ray star + "A" with horizon crossbar) in `components/brand/Logo.tsx`; one-time spin in the header + a session-once intro splash (`IntroSplash.tsx`, skipped with reduced motion). New IA: Astrology Lab / Calculators hub (`/calculators`) / Grimoire & Occult Library / Tarot / Coffee; home = hero + 3 pillars + services. Verified: tsc, eslint, 85 tests, build, screenshots (home 1440, splash). Next: step 4 (Astrology Lab: house systems first).
- 02:05 — Step 4 (core) done. `engines/astro/lab/houses.ts`: Placidus, Whole Sign, Equal, Porphyry, Regiomontanus, Campanus, Koch, Alcabitius + interceptions — Koch/Regio/Campanus/Porphyry verified vs Swiss Ephemeris (≤2′, fixture `swisseph-houses-1990-05-10.json`). `lab/timing.ts`: solar & lunar returns (exact, bisection to 1 min), transits to natal with exact times + Saturn/Jupiter returns & oppositions, stations, secondary progressions (solar-arc MC, progressed lunar phase, Moon ingresses, lunations, progressed aspects), profection timeline, zodiacal releasing from Valens IV.6–10 (test reproduces Valens' own worked example to the day; loosing of the bond = modern reconstruction, labelled), synastry + composite midpoints. `/api/lab` + `LabPanel` tabs on the astrology page; guests: houses, 30-day transits, profections; members: everything. 103 tests, tsc/eslint, build, API end-to-end verified. NOT yet: fixed stars (needs a verified star catalogue — pending), asteroids/Chiron (no ephemeris in astronomy-engine), downloadable reports, configurations (stellium/grand trine/T-square/yod), accidental dignities & joys detail, mutual reception list. Next: step 5 (Destiny Matrix: study books first).
- 02:35 — Step 5 done. Studied А. Матрикс pp. 13–36 (calculation); `engines/numerology/destiny-matrix.ts` reproduces the book's example 23.01.1987 in every position (7 tests). `/destiny-matrix` page: octagram diagram, position meanings (our wording, labelled as the system's own framework), arcana names; guests = personal square + centre, members = all keys, channels, lines, purposes; `?date=` shareable. Notes in research folder; catalog updated (Matrix book + Valens = partial). 110 tests, build, screenshot verified. Interpretation chapters (Ladini/Matrix) still to study. Next: step 6 (Neon Postgres).
- 03:10 — Step 6 done. `neon init` linked project odd-block-68423942 / branch production; env pulled to `web/.env.local` (gitignored). `lib/db` is now async with two backends: Neon (`@neondatabase/serverless`, HTTP) when DATABASE_URL is set, SQLite fallback otherwise (tests). Proven on Neon end to end: register → profile → sky → prefs → readings → logout/login → delete account (user row gone, cascades to profiles/sessions) — `scripts/db-check.mjs`. Google/Facebook OAuth: authorization code + state + PKCE, account linking by provider subject or verified email; login buttons appear only when keys are set; `.env.example` documents the keys and redirect URIs. Verified: tsc, eslint, 110 tests, build; `/api/auth/providers` = [] and `/oauth/google/start` redirects to the login error while no keys. Next: step 7 (Grimoire & Occult Library).
- 03:35 — Step 7 (structure) done. `/library` = Grimoire & Occult Library: 8 collections from the catalog `domain` field with trilingual descriptions (`data/library.ts`) and links to the matching site section, domain filter with counts, title/author search, statuses incl. "secondary summary" / "unreliable translation"; duplicates and missing files hidden. `/library/[id]` (56 static pages): metadata, techniques, related synthesis. Public view (`lib/library.ts`) drops file names, notes, rights notes, research folders, and strips internal "TO VERIFY"/truncated-ISBN markers. No book text published. Verified: tsc, eslint, 110 tests, build, no leaks in HTML, 1440 + 360 screenshots. Next: step 8 (fundamental book study).
- 04:05 — Step 8a: Waite Part III studied in full (pp. 54–120). `research/tarot/waite-pictorial-key/meanings.json` = 78 cards (upright/reversed/additional, page each) + recurrence tables; `notes.md` = method findings (meanings are a compilation; position modifies; Major keywords "arbitrary" → symbolism first; internal contradictions, e.g. court colouring p. 54–99 vs p. 118; significator by age p. 118; reversal = modification, not inversion; Two of Cups has no reversed). Wired: `lib/tarot/sources.ts` adds `sourceMeanings` to RWS readings only; tarot role told how to use them. 4 new tests (114 total), tsc/eslint clean. Catalog: Waite = partial. Next: Waite Part II (Trump symbolism) → Book of Thoth (content only).
- 04:25 — Step 8b: Waite Part II §2 (pp. 27–49) studied: per-trump symbolism paraphrased (`meanings.json` → `symbolism`, 22 cards) + structure notes (Strength/Justice swap p. 34; Fool unnumbered p. 49; Waite rejects Hebrew-letter attributions p. 49 → our letter layer must not be credited to him; paired-card readings for teaching). AI reader gets symbolism first for trumps. 115 tests. Next: Book of Thoth (content only, no images), then Balliett/Sepharial/Iamblichus, Destiny Matrix interpretation chapters, OCR of scans.
- 05:42 — Step 8c: Book of Thoth per-card layer. PDF text was font-shifted (−29); decoded copy in `research/tarot/crowley-book-of-thoth/text-decoded/` (original untouched). `meanings.json` = 78 cards in our words with pages: trumps pp. 126–130, small cards (title, Sephira, decan) pp. 101–118, courts (element of element, zodiac span, well/ill-dignified) pp. 83–93; notes.md findings. `lib/tarot/sources.ts` now serves Waite for RWS and Crowley for Thoth (no reversals; dignity from neighbours); tarot role updated. 4 new tests (119 total), tsc/eslint clean, build OK, server restarted on 3100. Next: Balliett/Sepharial (numerology), then Iamblichus rest, Destiny Matrix interpretation chapters.
- 05:44 — Step 8d: Balliett, The Philosophy of Numbers — method chapters studied (letter table p. 21, name & birth numbers pp. 22–23, free numbers 8/9/11/22 pp. 23–24, other languages p. 85). Result: source note in correspondence-synthesis VII-ბ.1 (life-path method is 20th-c.; same 1–9 result as our engine, which is unchanged); notes.md; catalog = partial. Next: Sepharial, Kabala of Numbers II.
- 05:45 — Step 8e: Sepharial, Kabala of Numbers II — ch. V–VI studied (planet numbers p. 77/93, Moon-sign method pp. 76–79, number pairing pp. 91–94). Conflict row in correspondence-synthesis VIII; notes.md; catalog = partial. Tests 119 pass. Next: Destiny Matrix interpretation chapters (Ladini / Matrix).
- 05:49 — Step 8f: Destiny Matrix interpretation chapters (А. Матрикс ch. 4–7). `data/matrix-texts.ts`: 22 higher-essence + 20 purpose readings, ka/en/ru, our paraphrase; shown to members on /destiny-matrix with source caption; 1–2 purposes marked 'not in source'; problematic advice omitted (notes.md). 2 new tests (121), tsc/eslint, build OK, server restarted (3100). Not seen: the book's 22-arcana appendix (not in file). Next: Ladini EN book (codes), then Iamblichus rest, OCR of scans.
- 05:53 — Step 8g: Ladini, The 22 Codes — core character of all 22 code chapters → `CODE` readings (ka/en/ru) for the centre point on /destiny-matrix (members). notes.md; catalog = partial. 121 tests, tsc/eslint, build OK, server restarted (3100). Next: remaining Iamblichus chapters, then OCR of scans (needs a tool — ask owner before installing).
- 09:15 — Owner requests: top bar = individual tools (no Calculators group, no Library), "All pages" ☰ drop-down, Library + Privacy in footer; logo keeps rotating; `/privacy` standard policy (ka/en/ru). OCR approved (Tesseract was already installed → `tools/ocr-book.mjs`).
- 09:20 — Step 9a: Vedic Astrology — Jyotish stream. `/jyotish` page + `/api/jyotish/chart`, `jyotish.ts` (vargas, Yogini dasha, Panchanga, yogas), South Indian chart. 8 Vedic books catalogued (domain jyotish); KB topic folders `public-kb/knowledge/vedic-astrology/` per owner's structure. OCR running: harness-nakshatras, raman-hindu-predictive.
- 09:25 — Google + Facebook OAuth keys set in `web/.env.local` (owner); start redirects verified for both. Owner to add localhost redirect URIs and test.
- 09:38 — Step 9b: Iamblichus, Theology of Arithmetic, studied (epithets 1–10, pages; no 11/22 → supports VII-ბ). Step 9c: Rao §6.2 → all 16 Shodasavarga in the engine with his worked examples as tests (one book slip found, Ex. 23); Rao §11 → Kemadruma tightened, Vesi/Vosi/Ubhayachari added; BPHS p. 157 confirms the Yogini rule, ch. 75 the Mahapurusha rule. 154 tests.
- 10:05 — Step 9d: Lab extras. `lab/features.ts`: chart patterns (grand trine, T-square, grand cross, yod, kite, stellium; modern layer) + fixed-star contacts (14 stars, natures from Ptolemy Tetrabiblos I.9 pp. 38–41, J2000 positions precessed, 1° orb as stated convention). Shown on /astrology (patterns for all, stars for members). 165 tests, build OK, server restarted. Chiron NOT added: astronomy-engine has no minor bodies → needs an ephemeris file (owner decision). OCR still running (Harness p. 140/220).
- 10:40 — Step 10: Owner: one "Astrology Lab" menu (Western · Vedic · BaZi) + hub `/astrology-lab`. BaZi stream: 5 books catalogued (domain bazi; Yap full text, Yap summary, Walters, "Power of X" file to verify, 淵海子平/子平真詮 Chinese scan). `engines/bazi/bazi.ts` (Li Chun year, jie months, Five Tigers/Rats, sexagenary day, hidden stems, Ten Gods, Na Yin, interactions, 4 symbolic stars, luck pillars, annual pillar), `/api/bazi/chart`, `/bazi` page (guest: pillars + elements; members: full). Checked against Yap: Li Chun p. 46, Late Rat hour p. 75 (now default), luck start pp. 102–103. KB `public-kb/knowledge/chinese-astrology/bazi/` per owner's tree + bibliography JSONs. 173 tests, build OK, server restarted.
- 11:20 — OCR incident: re-running ingest overwrote Harness OCR text → ingest now skips books with `ocr.json`; ocr-book.mjs writes the marker first; Harness re-OCR running. Raman HPA OCR complete (300 pp).
- 11:30 — Owner: BaZi keeps mean solar time; Chinese OCR packs downloaded (`tools/tessdata`: chi_tra, chi_tra_vert) → 淵海子平/子平真詮 OCR running (vertical model). "Power of X" file = spam/scrambled → catalog `invalid-file`, owner will re-download.
- 11:45 — Step 11: Geomancy. 4 books catalogued (domain geomancy; Skinner text, 2 Greer + bibliography scans → OCR queued). `engines/geomancy/geomancy.ts` (16 figures, shield chart, house chart, repeating figures; planets per Skinner fig. 14; Bartholomew favourable/unfavourable via Skinner), `/api/geomancy/chart`, `/geomancy` page (dot counts or Mothers; no random casting). KB `public-kb/knowledge/geomancy/` per owner's tree + `figures/sixteen-figures.json`. 178 tests.
- 12:30 — Header redesign (one row, ✦ nav, compact language switch, left 'codex' panel), geomancy page redesign (4-step guide, tap 'sand tablet', shield layout). Harness OCR redone; nakshatra attributes for all 27 → data/nakshatras.ts, cards on /jyotish. 181 tests.
- 13:20 — UI/UX pass (screenshot audit of all pages): fields no longer stretch (aligned inputs, equal heights), segmented pill controls instead of radio lists (BaZi), options strip + actions row, shorter labels with hints; home rebuilt as a map of the platform (Astrology Lab with 3 schools, Numbers, Divination incl. Geomancy, Library band); login redesigned (one card, logo, sign-in/register switch, Google/Facebook first, "or with email"); library gains BaZi and Geomancy collections, invalid files hidden. 181 tests, build OK.
- 13:40 — OCR complete: 淵海子平/子平真詮 (123k chars, rough vertical OCR), Greer 1999 (321k), Greer 2009 (411k), bibliography 1995 (75k). Greer 2009: house order verified (p. 102), figure signs added (pp. 40–64), traditional cautions shown (pp. 102–103). 183 tests.
- 14:40 — Owner: palette → "dark luxury neutral blue" (theme.css v1.2: midnight navy ink, cool slate, porcelain text, gold accent kept; public-kb/design copy synced). Side panel portal fix (was clipped by header backdrop-filter); footer legal line removed; home wheel rotates with the "A" mark in the centre. Two Power of X books found in books/GEOMANCY → catalogued as BaZi, OCR running.
- 15:10 — Step 12: Runic Divination phase 1. 5 rune books catalogued (domain runes): Thorsson Futhark 1984 (full), Blum New Book of Runes (full), Runecaster's Handbook (scan → OCR), Runelore + Taking Up the Runes = third-party SUMMARIES. Engine: alphabets (Elder 24 / Younger 16 / Futhorc 29, Unicode), casting (digital crypto without replacement or physical entry; reversals optional, never on the 9 symmetric runes; blank rune off by default), Blum spreads (1/3/5, pp. 31–33), transliteration (labelled not translation). data/runes.ts: Thorsson key words + Blum keynote per rune, both with pages. /runes page (cast · alphabets · transliteration), /api/runes/cast, library collection, KB `public-kb/knowledge/runic-divination/` per owner's tree. 191 tests, build OK.
- 15:30 — Owner: runes follow the tarot rule — NO automatic draw. Digital cast removed (engine, API, page); page teaches the layout (steps + Blum's placement) and explains entered runes. Owner away ~4 h (moving city).
  **NEXT (when owner is back):** (1) improve Runes — Thorsson Runecaster's Handbook spreads (OCR done), rune-poem layer, academy basics; (2) **Lenormand** per `public-kb/specs/lenormand.md` (manual entry only, teach + interpret; books collected in books/). Weekly credit at 64% — work economically.
- 19:30 — Runes: Thorsson's Nornic Runecast added (Runecaster's Handbook OCR, PDF pp. 104–105; Urdhr/Verdhandi/Skuld). Step 13: Lenormand phase 1 — 5 books catalogued (Steinbach partial, Sutton PT translation, George = summary, Lenormand's Souvenirs 1814 + Josephine memoirs scan); data/lenormand.ts (36 cards, insets, keywords + house themes with pages); engines/lenormand/geometry.ts (lines 3/5/7, 3×3, GT 9×4 and 8×4+4; neighbours, rows, columns, diagonals, knighting, mirrors, houses, cycle-safe house chains, exchanges); /lenormand (teach steps, manual entry by number, clickable table, encyclopedia); header now groups Divination ▾ (Tarot, Lenormand, Runes, Geomancy, Coffee). KB public-kb/knowledge/lenormand/ per owner's tree. 200 tests, build OK.
- 20:30 — Lenormand images: 36 card fronts of a 19th-c. French Petit Lenormand (BnF btv1b10529584r via Wikimedia Commons, PD artwork) in web/public/lenormand/, shown in table, detail and encyclopedia; insets of 1/27/29/32 confirmed from the deck. Menu "მკითხაობა" → "ტარო და სხვა".
- 21:00 — Full audit: tsc, eslint, 200 tests clean; 18 routes load with 0 console errors; APIs OK (400s only for invalid input; /api/sky needs login). Fixed: /privacy overflowed 88px on phones (long Georgian heading) → global heading wrap. New books: Ray, Old Style Lenormand (2019; history section unreliable — 1722 birth date, origin legends; card meanings by context usable), Vodden, Lenormand Companion (extended 52-card deck; low relevance).
- 22:00 — Owner design: palette v1.3 "Lavender & Iris" (theme.css + public-kb/design copy): night #0B1220/#172235/#F0F2FA/#AAB6CC/accent #C4B5FD; day #F5F6FC/#FFFFFF/#182337/#526075/accent #5838A8; all accent glows/soft/hover/focus via tokens; Air element → steel blue (#93B4D8/#3D5C86) to stay distinct from the accent; gold kept only for warning; favicon recoloured. Georgian headings: BPG Glaho GPL Regular (Debian fonts-bpg-georgian, GPL-2; web/src/fonts + licence) in --font-display after Playfair (per-glyph fallback); body stays Noto Sans Georgian. Bold cut not used (licence unclear) — ask author besarioni@gmail.com. Verified via CDP: ka h1 = BPG Glaho, buttons = Noto Sans Georgian, en h1 = Playfair, symbols = Noto Sans Symbols; focus ring accent; screenshots both themes desktop/phone; 200 tests, build OK.
- 23:00 — Admin console /admin (ADMIN_EMAILS in .env.local; no DB schema change): overview (users, readings, profiles, sessions, 30-day signups, readings by type, sign-in providers), users (search, detail, sign out everywhere, delete with confirm; birth data and reading texts not shown), readings (recent, delete), library (raw catalogue statuses by domain), system (keys set/missing, names only; redirect URIs). /api/admin/[action] refuses non-admins (403 verified). Fixed SQLite double-placeholder bug found by test. 203 tests. Google redirect_uri_mismatch: code sends http://localhost:3100/api/auth/oauth/google/callback — must be added in Google Cloud console.
- 23:40 — Review fixes (external audit verified in code): coffee previews no longer revoked on every update + rejected files listed with reason; saved birthplace text now shown (PlaceField syncs); per-user AI limit before the provider call (AI_DAILY_LIMIT, default 20, 429 + message); history save can no longer lose a generated reading (safeSave, `saved` flag); coffee rejects early when AI unavailable; privacy text states readings are saved automatically; next.config traces only curated KB files (books/OCR excluded — verified in .nft); OCR tool marks failed pages and separates extraction from review; README rewritten. Admin: Settings (announcement banner ka/en/ru, module on/off switches), Activity log; tables site_settings + admin_log (additive). 204 tests, build OK.
  Not done: atomic primary-profile update, versioned DB migrations, homepage/chart redesign proposals (owner is designing), "save to history" opt-in button.
- 00:30 — Home page: owner's corrected Georgian text (hero "შეადგინე შენი პირადი ასტროლოგიური რუკა", CTA "რუკის შედგენა" / "ყველა ხელსაწყო", section intros + buttons, result note on chart pages; en/ru written to match); "ბა-ძი" spelling. Git: repo initialised at project root (branch main, first commit; books/OCR/secrets excluded). Cloud Run prep: Dockerfile + .dockerignore at root, next.config output standalone, node:sqlite loaded lazily, DEPLOY.md. Standalone build verified locally (library, settings, Lenormand 200). Next: owner creates GitHub repo + Google Cloud billing/CLI, then deploy.
  Pending Lenormand: combination grammar rules, significator tools, Portrait semantics, academy, AI reader, Grand Jeu (no source). Pending Runes: academy, bindrunes, AI reader, rune poems from a primary edition.

## Items that need the owner (collect and report, do not block)
- ~~Google/Facebook OAuth credentials~~ (set 2026-11-29; rotate both secrets before launch — they were pasted in chat). Anthropic API key still needed.
- Thoth image licence (rights holder), or keep typographic Thoth faces.
- ~~Privacy policy~~ (`/privacy`, standard; add a contact email).
- Real copy of Joey Yap, "The Power of X: Enter the 10 Gods" (current file is spam).

## Next session (after credit renewal) — owner's order
1. Google Cloud Run deployment, step by step with the owner.
2. Pre-AI chart texts (must-have): per section 150–300 words for main parts (Sun/Moon/ASC), 60–120 for details; bullet list (strengths, challenges, advice); "გაიგე მეტი — სრულიად უფასოდ" link to the library at the bottom. Built from blocks (planet/sign/house/aspect) written from the KB. Order: Western Big Three → planets in signs/houses → aspects → Jyotish/BaZi/numerology.
3. Fixes from the external audit (all 5 confirmed true):
   - AI quota counts `readings` rows: deleting history resets it, and parallel requests race. Fix: separate `ai_usage` table with an atomic reserve before the provider call.
   - The admin module switch is client-side only (SiteState). Fix: check `getSettings()` in each module API route (tarot, coffee, …) and return 503 when off.
   - Opening page: no focus trap or Escape; sky still rotates under reduced motion (600s). Fix: reuse the focus logic from `ui/Sheet.tsx`; Escape = go Home; stop rotation under reduced motion.
   - `saveSettings`: DELETE then INSERT. Fix: `INSERT … ON CONFLICT (key) DO UPDATE` (works in Postgres and SQLite).
   - Privacy page: add a direct mailto contact (needs the owner's contact email).
4. Images (owner 2026-11-30):
   - Lenormand: the owner says the photos are still missing. All 36 files exist in `web/public/lenormand/`. Find where they are not shown (spread/tableau cells, card list?) and fix it. Remember the BnF scans need a paid licence for commercial use; replace them with another public-domain or self-made deck before launch.
   - Runes: there are no images yet; Unicode glyphs only. Option: draw our own SVG rune staves/stones (free, no licence issue). Ask the owner which style they want.
   - Runes, an illustrated book was added on 2026-11-30 in `books/runes/`; the newest file is probably `runes-0714180297…` (ISBN 9780714180298, British Museum "Runes", M. Findell). It is copyrighted, so do not copy its images. Use it only as a visual reference for our own SVG rune staves and stones and for the forms on real inscriptions.
   - Decision (owner, a Georgian lawyer with LL.M. degrees in EU and international law, 2026-11-30): use the book photos, but crop each one tightly to the single rune itself (a factual image of the monument, not the photographer's full composition). No caption or credit is needed for these crops. Never use a full book photo.

### Done 2026-11-30 (night)
- All 5 audit fixes: `ai_usage` atomic quota with refund on error, `moduleClosed()` in module APIs, settings upsert, opening-page focus/Escape/reduced motion, privacy mailto (`NEXT_PUBLIC_CONTACT_EMAIL`, fallback privacy@arcanora.com, which must be created or replaced).
- Lenormand picker shows card photos (160px thumbnails in `public/lenormand/thumb/`).
- Runes: our own carved SVG drawings (`components/runes/RuneGlyph.tsx`). Owner chose drawings over book crops to save credits.
- Schedule: Google Cloud next session with the owner. Chart texts start 2026-12-01 13:00; the owner approved the "Sun in Aries" sample style (≈170 words + 3 bullets + "გაიგე მეტი — სრულიად უფასოდ"). Write in Georgian first, then EN/RU after the owner checks.

### 2026-11-30 (day)
- Live on Render: https://arcanora.onrender.com (service srv-dc6j5615efls7391pf4g; auto-deploys from GitHub main). Env vars set via API; Google and Facebook sign-in redirects verified. The owner should delete the Render API key (it was pasted in chat; also stored in web/.env.local).
- Fonts are self-hosted (`scripts/vendor-fonts.mjs` → `public/fonts`, `src/app/fonts.css`). next/font/google is no longer used.
- Lenormand: the owner said "add it", which I read as keep the current card photos. Confirm with the owner.
- Chart texts: Sun and Moon in 12 signs (Georgian) under the chart (`data/big-three.ts`, `ChartTexts`). The real length is 43–67 Georgian words of body text (~70–95 with the bullets). I told the owner "≈170" by mistake. Ask whether to expand them to 150+. Next: Ascendant in 12 signs (needs a birth time), then planets in signs and houses, then EN/RU after the owner's review.

## PHASE II — 8 new modules (owner directive, 2026-11-30)
Kabbalah & Gematria · Palmistry · Dreams · Hermeticism · Chaldean numerology · Personal year/month/day · Numerological compatibility · Academy. The full directive is in the chat of 2026-11-30. Key rules:
- Keep traditions apart. No invented sources, quotes or page numbers.
- Calculations are deterministic and tested.
- Georgian texts follow VOICE.md.
- Not-yet-built modules show „ეს კარი მალე გაიღება".

Order (deterministic first; the AI parts wait for the Anthropic key):
1. ✅ Personal year/month/day: engine and page live on 2026-11-30 (/personal-cycles; no master numbers; stage names marked as a modern convention).
2. ✅ Chaldean (Cheiro 1926, tested on his own examples) and Pythagorean (Latin + Cyrillic): engine and tabs on /numerology, live 2026-12-01. EN/RU default to Pythagorean. Georgian→Latin is editable.
3. ✅ Compatibility /compatibility, live 2026-12-01: Cheiro birth-number affinities, equality and parity; no percentages.
4. ✅ Gematria /gematria, live 2026-12-01: 4 methods, Hebrew keyboard, compare up to 6 expressions; non-Hebrew text rejected. ✅ Tree of Life /kabbalah (Scholem 1974 pp. 106–109; Golden Dawn layer separate). Next for Kabbalah: paths and letters (Sefer Yetzirah, Kaplan), four worlds, Ein Sof, Tzimtzum, Tikkun (Scholem).
5. Knowledge syntheses from the books.
6. Dreams form and private journal.
7. Palmistry atlas and photo upload (AI later).
8. Hermeticism study paths.
9. Academy skeleton (departments, lesson schema, progress).

Book inventory 2026-11-30:
- Notes:
  - "Emerald Tablets of Thoth" = Doreal (20th c., channelled), NOT the Tabula Smaragdina.
  - Hanegraaff is only a 46-page preview.
  - The Goodman file is "Sun Signs", not "Star Signs".
  - Jung "Archetypes" sits in the GEOMANCY folder.
- Missing:
  - Kabbalah: Sefer HaBahir, Zohar, Idel *Kabbalah: New Perspectives*, Fortune *Mystical Qabalah*, Regardie *Garden of Pomegranates*.
  - Palmistry: Aristotle (attributed), Hartlieb, Benham, Gettings, Fincham.
  - Dreams: Jung *Dreams*, von Franz *The Way of the Dream*.
  - Hermeticism: real Emerald Tablet translation, Splendor Solis, Copenhaver *Hermetica*, Fowden *Egyptian Hermes*, Hanegraaff full, Mead vol. 1.
  - Chaldean: Goodman *Star Signs*.

## PHASE III — Feng Shui Laboratory (owner directive, 2026-11-30)
The full directive is in the chat of 2026-11-30.
- Four products: Feng Shui Vision (photo AI) · Classical Feng Shui · Space Studio (plans) · Academy.
- Levels: I form (photos), II direction (plan + compass), III full (dates + Flying Stars + optional BaZi).
- Rules:
  - keep schools apart (classical vs. BTB);
  - no promises of wealth or health;
  - no compass from photos;
  - no pressure to buy remedies.

Order (deterministic first, AI after the key):
1. Personal Gua: Li Chun boundary from the BaZi engine's solar longitude; documented gender convention; Gua 5 substitution; tests from book examples.
2. Annual and monthly flying stars: solar-term boundaries from the BaZi engine.
3. Natal Flying Star chart: period, facing/sitting, 24 mountains; validate against Skinner's worked examples.
4. Form School and room protocols (KB).
5. Floor plan with compass, Bagua and Nine Palaces overlays.
6. Photo analysis (AI).
7. Academy school.

Books in `books/ფენ შუის ლაბორატორია/`:
- **Present:**
  - Bruun, *Fengshui in China* (full) and *An Introduction to Feng Shui* (preview only, 22 pp);
  - Feuchtwang, *Chinese Geomancy* (Vithagna);
  - Eitel, *Feng-Shui*;
  - Skinner, *Flying Star Feng Shui*;
  - Lillian Too, *Feng Shui* (192 pp);
  - Erlewine, *The Art of Feng Shui*;
  - Jampa Ludrup;
  - Xi Lu, Xuan Kong intro;
  - "Real Feng Shui" (Xuan Kong history);
  - I Ching (Legge?);
  - an LLS article.
- **Wrong files:**
  - "English_version_ebook" = *Huangdi Neijing Suwen* (medicine), NOT *Huangdi Zhaijing* (dwellings);
  - "Qing Jing Jing" = Daoist *Scripture of Clarity and Tranquility*, NOT *Qing Nang Jing*;
  - Jayme Barrett is a 29-page summary.
- **Missing (priority first):**
  - Paton, *Five Classics of Fengshui* (contains *Zang Shu*, *Qing Nang Jing* etc.);
  - Eva Wong, *A Master Course in Feng-Shui*;
  - Skinner, *Guide to the Feng Shui Compass*;
  - Shen Zhu-Reng, *Shen Shi Xuan Kong Xue* (or Joseph Yu's materials);
  - Eva Wong, *Feng-Shui*;
  - Skinner, *Living Earth Manual*;
  - Walters, *The Feng Shui Handbook*;
  - Field, *Ancient Chinese Divination*;
  - Too, *Complete Illustrated Guide*;
  - Joey Yap;
  - *Ba Zhai Ming Jing*;
  - *Yang Zhai San Yao*;
  - *Di Li Bian Zheng*.
- ✅ 2026-12-01: "Best days for your big and small decisions" (/elections, in the Astrology Lab menu). 15 activities; Moon phase, void of course, Via Combusta, applying aspects, Mercury/Venus/Mars retrograde, melothesia for surgery and treatment.
  - The classical rules are general principles; the Dorotheus V, Bonatti and Lilly scans are NOT OCR'd yet (their research text files are empty). OCR them and page-cite.
  - Hair rules are folk (marked as such).
  - Medical disclaimer shown.
  - Next: Vedic muhurta variant; caching of the 60-day API.
- ✅ 2026-12-01: Best days + optional personal chart:
  - factors: chandrashtama (8th sign from natal Moon), 6th/12th from the Moon, 6th/8th/12th from the Ascendant (needs time and place), Moon to natal Sun/Moon (soft/hard), Moon over natal Mars/Saturn;
  - verified on the live API;
  - historical time zones come from the IANA database (Tbilisi 1990 = UTC+5 in summer).
- ✅ 2026-12-01: Kabbalah: 22 letters (Sefer Yetzirah, Saadia recension, ch. VII–VIII) with the Golden Dawn path shown separately.
- ✅ 2026-12-01:
  - Header underline centred (✦ separators moved outside the items).
  - Mobile audit at 390px: 21 pages, no overflow in the initial state. Result states (after calculating) are not checked yet; ask the owner for a screenshot of the page that looks off.
- ✅ Tarot: Waite's 42-card (§8) and 35-card (§9) methods added (Pictorial Key 1910, pp. 121–124).
- ⏳ Next, in the owner's order:
  1. Crowley/Golden Dawn "Opening of the Key" (Book of Thoth pp. 123–125): build a counting-and-pairing assistant.
     - Count values: Knight/Queen/Prince 4, Princess 7, Ace 11, small cards = number, elemental trumps 3, planetary 9, zodiacal 12.
     - The user enters the stack in its laid-out order plus the significator and the direction it faces.
  2. Card dictionary for Tarot (78) and Lenormand (36) from the old books, with a note that old and modern meanings differ.
  3. Feng Shui: Gua calculator → annual and monthly flying stars → layout consultation (AI photos).
- ✅ 2026-12-01: Opening of the Key (/tarot/opening-of-the-key):
  - five operations explained, plus a counting and pairing assistant;
  - linked at the top of the spread chooser.
- ⏳ Owner requests (2026-12-01):
  - (a) Clicking a spread enlarges its diagram, and a detailed side panel opens: how to shuffle and cut, how to choose the significator, what to hold in mind, how to lay out.
  - (b) More spread styles and standards from the old books (Mathers 1888, Papus, Etteilla, de Laurence, Golden Dawn). "Thoth not visible" → make it prominent; the deck selector already has Thoth.
- ✅ 2026-12-01 (Tarot):
  - Focused spread guide: diagram enlarged and step-by-step preparation (Waite pp. 111–123; Crowley p. 123).
  - Wirth's cross (1927, pp. 266–268), with the automatic synthesis arcanum; repeats allowed via `SpreadDef.allowRepeats`.
- Still to mine for spreads:
  - Etteilla (Cahier, old French OCR with long s);
  - Van Rensselaer;
  - Mathers 1888 (not in the library).
- ✅ 2026-12-01 Feng Shui lab (/feng-shui, in the Astrology Lab menu):
  - Personal kua (Skinner ch. 12 formulas, Li Chun boundary via astronomy-engine, kua 5 rule) and the eight directions.
  - Flying Star calendar: annual and monthly Lo Shu, Period 9, the nine stars.
  - "Door opens soon" for: photo AI, layout consultation, floor plan, building chart, academy.
- ✅ 2026-12-01 Illustrated step cards (owner's sample from the Claude app):
  - `StepGuide.tsx` (MiniBoard + StepCards) auto-generates steps for every spread: question, cut, significator, batches by row/pile, reading order.
  - `OpeningKeySteps.tsx` illustrates the five operations.
  - Use the same component for Lenormand, runes and geomancy instructions next.
- ✅ 2026-12-01: Tarot dictionary (/tarot/dictionary):
  - 78 cards with Waite (1910) upright, reversed and symbolism, and Crowley (1944) summaries, all with page numbers;
  - shown in English for now with a Georgian note; links to the Lenormand cards tab.
  - ⏳ Georgian (and RU) translation of the meanings: credit-heavy, do in batches.
- ⏳ Next (low credits):
  1. Feng Shui layout consultation (AI photos; reuse the coffee upload pattern).
  2. StepCards for Lenormand, runes and geomancy.
  3. Dreams journal.
- ✅ 2026-12-01:
  - Feng Shui photo consultation (`role fengshui` + `knowledge/feng-shui-protocol.md`, /api/fengshui/consult).
  - Card picker: tap, then "Choose".
  - Lenormand illustrated steps.
  - Photo recognition of spreads (/api/recognize; tarot + Lenormand). Tested: 3 Lenormand cards read correctly with high confidence.
  - Known gap: Lenormand recognition leaves "?" for unclear cards, and the number parser skips them, so positions shift. The person must check.
- ⏳ Next:
  1. StepCards and photo recognition for runes and geomancy.
  2. Dreams journal.
  3. Georgian translation of the dictionary.
  4. Voice pass ("შენ").
- ✅ 2026-12-01:
  - Destiny matrix redesign: explanations for every point and key, keys under the diagram, personal summary with recurring energies; matrix texts moved to "შენ".
  - Feng Shui overview: what it covers, sub-option cards with anchors, five-phases table, fuller explanations.
  - Best-days chip wraps; mansion rows aligned.
- Owner preference: when interrupted mid-task, do the new request, then resume the unfinished one (tracked here).
- ✅ 2026-12-01: astrology texts on the chart page (ka): Mercury–Saturn in signs + houses + dignity + retrograde, Sun/Moon in houses, 6 tightest major aspects (data/placement-texts.ts, block-built from the synthesis). Guests: signs only (houses/dignities need an account). EN/RU after owner review.
- ⏳ Pending, in order:
  1. StepCards and photo recognition for runes and geomancy.
  2. Dreams journal.
  3. Georgian translation of the tarot dictionary.
  4. Voice pass ("შენ") across the site.
  5. Home page texts from site-texts.md.
  6. Domain arcanora.online: done 2026-12-02 (Namecheap A @ 216.24.57.1, CNAME www → arcanora.onrender.com; Render verified). APP_URL switched to https://arcanora.online; owner added Google+Facebook callbacks; both providers accept the new redirect URI.
- ✅ 2026-12-01 late:
  - Astrology explanations: life path, name number with how to read each layer, hour lord, and the 8 lab modules.
  - Runes: illustrated steps and photo recognition.
  - Geomancy: illustrated steps with the shield diagram.
- ⏳ Next:
  1. 05:00 — astrology texts.
  2. Dreams journal.
  3. Dictionary translation.
  4. Voice pass.
  5. Home page texts.
  6. Domain.
- ✅ 2026-12-01: Dreams (/dreams, in the "Tarot & more" menu):
  - Private journal in the additive `dreams` table, scoped to its owner. CRUD tested on SQLite.
  - AI reading by separate frameworks (`knowledge/dream-protocol.md`). Live page 200; API 401 for guests.
  - Not done: editing an entry, tagged statistics over time.

## MAGIA — The Art of Ritual (started 2026-12-01)
- [x] Source registry: research/magia/SOURCES.md (A–E classes, what is available as text)
- [x] Engines: planetary hours, 7 kameas (verified by tests), 28 Arabic mansions (separate from nakshatras)
- [x] /magia Sanctuary: hours for today, the Moon's mansion, kameas, list of environments ("ეს კარი მალე გაიღება")
- [x] Ritual Archive /magia/archive: 18 entries (Key of Solomon II.4–6, 9–12; PGM ×3; Sepher ha-Razim ×3; Sword of Moses ×3; Arbatel 21; Heptameron), harmful ones archival only
- [ ] Archive: Sworn Book of Honorius, Book of Oberon, Grimoire du Pape Honorius; reproduce figures (Key fig. 55–58, 81–84) from the facsimile
- [x] Correspondence Atlas /magia/atlas (Agrippa I.23–29)
- [x] Sacred Calendar /magia/calendar (Key of Solomon I.2; harmful uses omitted)
- [x] Personal Grimoire /magia/grimoire (private, additive table grimoire_entries)
- [x] "Magia" in the top menu + its own group in the ☰ codex
- [x] /magia/pentacles: 44 pentacles of the Key of Solomon (plates cropped, Mathers 1889 PD), original text + ka/ru translation, step-by-step "how a pentacle is made" (I.8, I.18)
- [x] Archive: success/favour and love categories
- [x] /magia/talismans: 22 Black Pullet talismans and rings by purpose (engravings, magic words verbatim, steps paraphrased; harmful ones archival)
- [ ] More ritual catalogues by purpose (love, success, protection, divination, healing…) with step cards: Abramelin (Mathers 1898), Grimoire du Pape Honorius, Grand Grimoire, Black Pullet, Sixth & Seventh Books of Moses, Agrippa III, Key of Solomon Book I experiments
- [x] Talisman Atelier /magia/atelier (purpose → planet → matter, kamea, pentacles, next proper hours)
- [ ] Sigil Studio (needs Agrippa Book II)
- [ ] Missing from the owner: Agrippa Book II, Picatrix (Greer/Warnock or Attrell/Porreca), Abramelin as text

- ✅ 2026-12-01 (night): AI readings deepened (explain every factor, „შენ“), saved readings on own page + banner, Destiny Matrix AI, streamed numerology; site-wide „შენ“ voice pass (77 strings); /hermeticism study path (8 stations, Mead 1906 + Newton). Found: books/DeOccultaPhilosophiaLoc1533_1.pdf is EMPTY (0 bytes); PALMISTRY folder has Cheiro, Heron-Allen, Saunders 1664.
- ✅ 2026-12-01 (night): /palmistry atlas (Cheiro 1894; types, mounts, lines; character only) and /academy skeleton (5 departments, levels, lessons → study pages, browser progress).
- ✅ 2026-12-01 (night): Feng Shui natal Flying Star chart (Skinner ch. 9 Full Method; 24 mountains; tests incl. Period 8 N2 double facing) on /feng-shui#building. Note: the figures in our Skinner ebook are blank, so the appendix tables could not be used for cross-checking.
- ✅ 2026-12-01 (night): Feng Shui floor plan with the Lo Shu/bagua overlay (image stays in the browser; plan top direction selectable); Abramelin six-Moon operation in the archive; tarot dictionary in Russian; dream entries editable.
- ✅ 2026-12-01: Tarot, six spreads from the books: Gypsy Seven, Astrological Circle, Council, Lucky Thirteen, Fan (Buckland), Etteilla line of seven (Papus).
- ✅ 2026-12-02 (night, auto-continuation): BaZi x Feng Shui on /feng-shui (Day Master strength by season + Favourable Element, Yap Destiny Code; Later Heaven directions crossed with the kua); Abramelin II.XIII, XIV-XVIII, XX + Book III harmful chapters (archival); /palmistry photo AI reading (character only, palmistry-protocol.md; not yet tested signed-in - needs the owner); Use of the Psalms (Selig/Moses 1880: Ps 4, 5, 8+47, 17, 57); Honorius protection prayer + divining rod, sacrifice/pact archival.
- [ ] Grand Grimoire (French) - we do not have it: grandgrimore00clym is Clymer 1910; "Grand Grimoire Content.pdf" is Grimoirium Verum (Legard 1999 PDF). A PD French Grand Grimoire or Waite 1898 (Book of Black Magic) would help.

- ✅ 2026-12-02 morning — Billing foundation (owner decisions: 3 free AI per account, Flitt one-time 1/3/6 months, 20/day for subscribers, per-device sign-up limit):
  - New tables (additive): ai_trial, signup_log, payments, subscriptions. Device id cookie + fingerprint header; only keyed hashes stored.
  - Sign-up: max 2 accounts per device, 5 per IP per day (email and Google/Facebook). Free generations belong to the first account on a device (cookie, or fingerprint + network).
  - /pricing page (draft texts), /api/billing/* (Flitt checkout, signed callback with amount check, idempotent grant), admin: prices + manual grant.
  - Photo recognition uses only the daily cap, not the free generations.
  - Verified: 295 tests; local QA on SQLite with Flitt TEST merchant (checkout page opens in test mode; forged/wrong-amount callbacks refused; real one grants once).
  - ⏳ Owner: Flitt contract → FLITT_MERCHANT_ID / FLITT_SECRET_KEY on Render; prices in /admin; texts (pricing, terms, privacy: device id + hashed IP); then FREE_TRIAL_ENFORCED=1.

- ✅ 2026-12-08: Site audit (41 pages 200, no console errors, no sideways scroll at 375 px, 308 tests, tsc clean). Payments: code ready; waiting for Flitt keys, prices and terms/refund text. Magia archive +12 entries from the Key of Solomon (I.13, I.15, II.2, II.7, II.8, II.14, II.17-21; animal chapters archival).
- ✅ 2026-12-09: Tarot Academy: 16 lessons in 5 levels (/academy/tarot), each with text from the syntheses, key points, exercise and self-test; progress shared with /academy; sitemap + content test.
- ✅ 2026-12-09: Wirth, Le Tarot des imagiers (1927) studied: knowledge/wirth-tarot-imagiers.md (eleven pairs, three-level reading, cross method + ethics), tarot-synthesis §XI, catalog → synthesized; academy: Wirth pairs in the Majors lesson + new lesson 'Wirth's cross'.
- ✅ 2026-12-09: Lévi Rituel ch. XXII (22 keys) added to levi-dogme-rituel.md §4, catalog → synthesized; de Laurence = reprint of Waite (76% identical phrases), catalog → duplicate.
- ✅ 2026-12-09: 7 new tarot spreads from the books: Dean (ask three times with automatic yes/no verdict, Tree of Life, chakras, week, month), Buckland (Sevens, Romani Star). Papus/Etteilla 26/17/11 (54 cards) skipped: too many cards for manual entry.
