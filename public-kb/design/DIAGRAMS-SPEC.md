# Diagrams spec: interactive SVG visuals for the Mystic Method site

Give this file to Claude Code in VS Code together with the `knowledge/` folder.
**Task:** build four reusable React and TypeScript components that render pure SVG from JSON data:
1. Natal wheel
2. Tarot spread board
3. Coffee cup zone map
4. Tree of Life

Use no chart libraries. The stack is Next.js (App Router), TypeScript and Tailwind (or CSS modules). The components must work on mobile.

---

## 0. Core principles (apply to every diagram)

1. **Data first, picture second.** A diagram never contains hard-coded positions or meanings.
   - It receives a typed JSON object and draws only from that object.
   - Calculations run on the server: the ephemeris, the card draw (crypto RNG) and numerology.
   - The AI only interprets. It never produces coordinates or decides which card was drawn.
2. **Correspondences are data.** Every mapping lives in `/data/correspondences.ts` (see §5), for example sign → trump, planet → trump and planet → soul faculty.
   - Components and the AI prompt both import from this one file, so the picture and the text always agree.
3. **Layered rings or layers.** Each diagram is built from concentric layers. Every layer is its own small component, for example `<SignRing/>`, `<HouseLines/>`, `<PlanetLayer/>` and `<AspectLines/>`.
4. **Click to explain.** Every meaningful element is clickable and keyboard-focusable: `tabIndex=0`, an `aria-label`, and activation with Enter or Space.
   - Clicking opens a side panel (a bottom sheet on mobile) with the "card within card" explanation.
   - Hover only highlights.
5. **Design language.** The look is a deep night background with gold line-work, thin strokes (1–1.5px) and generous whitespace.
   - All colours are CSS variables: `--bg`, `--ink`, `--gold`, `--muted`, `--fire`, `--earth`, `--air`, `--water`. Provide light and dark themes.
   - Use astrological and Hebrew glyphs as text, in a font that has them (e.g. "Noto Sans Symbols 2", "Noto Sans Hebrew"). Text uses "Noto Sans Georgian".
   - There must be no text overlaps and no clipped labels. The viewBox scales responsively.
6. **Trilingual UI.** All labels come from an i18n dictionary (ka / en / ru). Never hard-code Georgian strings inside components.
7. **No personal data in demos.** Use a fictional sample chart for stories and tests.

---

## 1. Natal wheel `<NatalWheel data={chart} onSelect={…}/>`

### Input
```ts
type Body = { id: "sun"|"moon"|"mercury"|"venus"|"mars"|"jupiter"|"saturn"|"node"|"asc"|"mc";
              lon: number;       // ecliptic longitude 0–360, tropical
              retro?: boolean;
              house?: number;    // whole-sign or Placidus house from the server
              dignity?: string;  // e.g. "domicile", "exaltation", "detriment", "fall", "peregrine"
              siderealLon?: number }; // optional second lens (Lahiri)
type Chart = { asc: number; mc: number; cusps: number[12]; bodies: Body[];
               aspects?: {a: string; b: string; type: "conj"|"sext"|"square"|"trine"|"opp"; orb: number}[];
               meta: { lifePath?: number; nameNumber?: number; hourLord?: string; chartRuler?: string } };
```

### Geometry (the key principle)
- Place the Ascendant at 9 o'clock, on the left. The zodiac runs counter-clockwise, as in traditional charts.
- Screen angle in degrees: `θ = 180 + (lon − asc)`. Convert to SVG with `x = cx + r·cos(θ·π/180)` and `y = cy − r·sin(θ·π/180)`. Remember that SVG y points down.
- Rings, from outside in:
  - **Sign ring:** 12 sectors × 30°, each with its glyph and its element colour. The trump for each sign shows on hover.
  - **House ring:** cusp lines. Asc–Desc and MC–IC are thicker. House numbers sit inside.
  - **Planet ring:** glyphs at their longitude.
    - **Collision avoidance:** sort by longitude and push glyphs apart until neighbours are at least 7° apart on screen.
    - Then draw a thin tick from each glyph to its true longitude on the inner edge of the sign ring.
    - Show the degree and minute small, next to the glyph (e.g. `25°57′`), and add ℞ if retrograde.
  - **Aspect web** in the centre: trine and sextile are calm (blue/green), square and opposition are tense (red), conjunctions are omitted. Stroke opacity scales with orb.

### Interaction
- Clicking a planet opens the panel with:
  - **Card within card:** `planet trump` inside `sign trump`. For example, Saturn in Pisces → "The World within The Moon". Both mappings come from §5.
  - The soul faculty (Macrobius): for example Saturn → reason and understanding.
  - House, dignity, retrograde, and the sidereal sign if it is given. Mark a "double witness" badge when both zodiacs agree on the planet's sign.
- A metric cards row above the wheel shows: Life path number, Name number, Birth-hour lord, Chart ruler. Each card is clickable and opens its own explanation.

---

## 2. Tarot spread board `<SpreadBoard spread={def} draw={cards}/>`
- A spread definition is data: `{ id, name, positions: [{ n, x, y, rotate?: 0|90, label }] }`, with coordinates on a 0–100 grid. Include these spreads:
  - Celtic Cross (positions 1–10; position 2 rotated 90°);
  - Past–Present–Future;
  - Buckland Seven Star (7 piles of 3, clockwise from top-right);
  - Reed's Four Seasons (8 positions in a circle, read in the order 1→8, 3→2, 5→4, 7→6);
  - Papus elaborate (12 minors in a circle, 4 majors inside, 3 majors in a central triangle);
  - Year Ahead (12 positions like a clock face).
- The draw comes from the server: `{ cardId, reversed }[]`. Cards render face-down, then flip one by one with a CSS 3D flip (400ms; respect `prefers-reduced-motion`).
- Clicking a card opens the panel with its position meaning, the unified card reading, its letter and path (§5) and its element.
- The **spread summary** strip shows:
  - Major Arcana share. If half or more, label it "strong forces".
  - The dominant suit.
  - The repeated number, and its sephira.
  - The quintessence, which is the sum of the trump numbers reduced to ≤ 22.

---

## 3. Coffee cup zone map `<CupMap observations={obs}/>`
- This is a top-down view of the cup made of concentric zones:
  - **A. Bottom:** r < 0.3.
  - **B. Middle walls:** 0.3–0.7.
  - **C. Upper walls and rim:** 0.7–1.0. This zone holds the "upcoming events".
- Draw a **handle at 3 o'clock** (right) by default; the user can rotate it. Left and right halves are lightly tinted as zone D.
- The observations come from the AI's first step, before any interpretation:
  `{ id, zone: "A"|"B"|"C"|"D-left"|"D-right", clock: 1–12, radius: 0–1, shape: string, clarity: "clear"|"probable"|"ambiguous", photoIndex: number }`.
- Draw each observation as a small marker at its clock and radius:
  - solid for clear;
  - outlined for probable;
  - dashed for ambiguous.
- Clicking a marker shows: the crop from that photo (if a bounding box is given), the shape description, and then the interpretation. The visual layout itself enforces observation before interpretation.
- A direction arrow on a marker shows whether the figure is moving toward the handle (the querent) or away from it.

---

## 4. Tree of Life `<TreeOfLife highlight={…}/>`
- The 10 sephirot sit on a 3-column grid. Binah is on the viewer's left, Chokmah on the right:
  - Kether (0,0)
  - Binah (−1,1), Chokmah (1,1)
  - Geburah (−1,3), Chesed (1,3)
  - Tiphareth (0,4)
  - Hod (−1,5.5), Netzach (1,5.5)
  - Yesod (0,6.5)
  - Malkuth (0,8)
  - Daath is optional, as a dashed circle at (0,2).
- The 22 paths use the Golden Dawn numbering (§5). Each path shows its trump and Hebrew letter on hover.
- The `highlight` prop takes sephira numbers (from the numbered minor cards in a spread) and path numbers (from the majors). The tree then lights up exactly where the spread "lives".

---

## 5. `/data/correspondences.ts` (single source of truth)

**Sign → trump (Golden Dawn):**

| Sign | Trump | Sign | Trump |
|---|---|---|---|
| Aries | IV Emperor | Libra | XI Justice |
| Taurus | V Hierophant | Scorpio | XIII Death |
| Gemini | VI Lovers | Sagittarius | XIV Temperance |
| Cancer | VII Chariot | Capricorn | XV Devil |
| Leo | VIII Strength | Aquarius | XVII Star |
| Virgo | IX Hermit | Pisces | XVIII Moon |

**Planet → trump · soul faculty (Macrobius):**

| Planet | Trump | Faculty |
|---|---|---|
| Saturn | XXI World | reason and understanding |
| Jupiter | X Wheel | power to act |
| Mars | XVI Tower | boldness |
| Sun | XIX Sun | perception and imagination |
| Venus | III Empress | desire |
| Mercury | I Magician | speech and interpretation |
| Moon | II High Priestess | growth and the body |

**Elements:** Fool = Air, Hanged Man = Water, Judgement = Fire.

**Paths (Golden Dawn):**

| Path | Trump | Connects |
|---|---|---|
| 11 | Fool | 1–2 |
| 12 | Magician | 1–3 |
| 13 | Priestess | 1–6 |
| 14 | Empress | 2–3 |
| 15 | Emperor | 2–6 |
| 16 | Hierophant | 2–4 |
| 17 | Lovers | 3–6 |
| 18 | Chariot | 3–5 |
| 19 | Strength | 4–5 |
| 20 | Hermit | 4–6 |
| 21 | Wheel | 4–7 |
| 22 | Justice | 5–6 |
| 23 | Hanged Man | 5–8 |
| 24 | Death | 6–7 |
| 25 | Temperance | 6–9 |
| 26 | Devil | 6–8 |
| 27 | Tower | 7–8 |
| 28 | Star | 7–9 |
| 29 | Moon | 7–10 |
| 30 | Sun | 8–9 |
| 31 | Judgement | 8–10 |
| 32 | World | 9–10 |

(Reed's system differs for a few paths. Keep it as an optional `system: "reed"` table.)

**Numbered minors → sephira:** Ace = 1 Kether … 10 = 10 Malkuth.

**Court cards (Golden Dawn and Thoth):**

| Court card | Element | World |
|---|---|---|
| King/Knight | Fire | Atziluth |
| Queen | Water | Briah |
| Prince/Knight | Air | Yetzirah |
| Page/Princess | Earth | Assiah |

**Georgian letter values for numerology:**

| Letters | Values |
|---|---|
| ა ბ გ დ ე ვ ზ ჱ თ | 1–9 |
| ი კ ლ მ ნ ჲ ო პ ჟ | 10–90 |
| რ ს ტ ჳ ფ ქ ღ ყ შ | 100–900 |
| ჩ ც ძ წ ჭ ხ ჴ ჯ ჰ ჵ | 1000–10000 |

The modern letter უ has no value of its own: historically it was written ოჳ. Pick one convention, either 400 (as ჳ) or 470 (ო + ჳ), and document it in the UI. Test: ეკატერინე must sum to 496.

---

## 6. Acceptance checklist
- [ ] Each diagram renders from a fixture JSON only. Changing the JSON changes the picture.
- [ ] There are no overlapping glyphs or labels at 360px and at 1440px width.
- [ ] Keyboard navigation and aria-labels work, and the side panel closes with Esc.
- [ ] The light and dark themes both pass contrast checks (WCAG AA for text).
- [ ] i18n covers ka, en and ru, and there are no hard-coded strings.
- [ ] Unit tests cover the angle formula, collision avoidance, the quintessence reduction and Georgian numerology sums.
- [ ] No personal data appears in fixtures.
