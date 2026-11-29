# Mystic Method: design system rules

Give this file to Claude Code in VS Code together with `theme.css`. The tokens are the law, and these rules say how to use them.

## 1. Character
**Quiet, warm, serious.** Think of a candle-lit study, not a carnival. The site has to feel trustworthy enough that people upload photos and enter their birth data. Luxury here comes from restraint: generous space, few colours, precise alignment and slow motion.

## 2. Colour
- Components use semantic tokens only (`--bg`, `--text`, `--accent` …). There is never a raw hex in a component.
- **60 / 30 / 10.** Background and surfaces take 60%, text and line-work 30%, and the gold accent at most 10%.
- **Gold means action or selection.** It is used for the primary button, links, the selected planet or card, focus rings and the chart axes. It is never used for decoration alone.
- The element colours (fire, earth, air, water) appear only in astrology and tarot data visuals and badges, never as UI chrome.
- Text pairs are contrast-checked in `theme.css`. `--text-subtle` is for large text and icons only. Never put `--text-subtle` on `--surface-raised`.
- Dark is the primary theme and light is fully supported. Set the theme on the server through `data-theme`, so there is no flash.

## 3. Typography
- The display face is serif (Playfair Display for Latin and Cyrillic, Noto Serif Georgian for Georgian). Use it only for headings, numbers in metric tiles, and card names.
- The text face is FiraGO for all three scripts. Body text is 16–17px with line-height 1.65, and a line is at most 68 characters.
- **Georgian rules:**
  - Never use `text-transform: uppercase` on Georgian, because it switches to Mtavruli.
  - Use no negative letter-spacing.
  - Keep at least 1.6 line-height.
  - Test every screen in Georgian first: it runs about 20% longer than English.
- Weights: 400 for text, 600 for headings and labels. Do not use 300 or below for Georgian.
- Numbers in tables and degree readouts use `font-variant-numeric: tabular-nums`.

## 4. Space and layout
- The spacing scale has a 4px base. Use only `--space-*` values, never arbitrary numbers like 13px.
- Mobile comes first: design at 360px, then 768px, then 1280px.
- The app shell is at most 72rem wide. Reading pages are at most 40rem.
- On a reading screen the chart is on the left and the explanation panel on the right on desktop. On mobile, the chart is on top and the explanation is a bottom sheet.
- Corner radii: cards 16px, inputs 12px, buttons are pills, tarot cards 8px.

## 5. Components
- **Buttons:** one primary per screen. The secondary is an outline button and the ghost is for tertiary actions. The minimum touch target is 44px.
- **Cards:** a hairline border plus `--shadow-1`. Interactive cards lift by 2px and turn their border gold on hover. A selected card gets `--glow-accent`.
- **Panel / sheet:** opens in 320ms with `--ease-enter`, closes with Esc, traps focus and returns focus to the trigger.
- **Forms:**
  - Every label is visible; never use a placeholder as the label.
  - Give a hint for birth time: "If unknown, we'll show a chart without houses."
  - Errors appear inline, in `--danger`, and say how to fix the problem.
- **Empty and loading states:** use a calm skeleton shimmer in `--surface` at 1.6s, never spinners on full pages. AI readings stream in paragraph by paragraph.

## 6. Motion
- Durations: 120ms for hover, 200ms for small elements, 320ms for panels, 480ms for a card flip, 900ms for the one-time reveal of the wheel.
- Only `transform` and `opacity` are animated. Nothing bounces, blinks or loops.
- `prefers-reduced-motion` is respected everywhere (handled globally in `theme.css`).

## 7. Imagery
- Background photos are optional, always behind a gradient overlay (`--bg` from 70% to 95%), never behind body text.
- Tarot card art must be licensed or our own; Rider-Waite-Smith (1909) originals are public domain in most countries.
- Icons are a 1.5px stroke set (e.g. Lucide) at 20/24px, coloured `--text-muted`, or `--accent` when active.

## 8. Accessibility (required, not optional)
- WCAG 2.2 AA: text contrast ≥ 4.5:1, graphics ≥ 3:1, and a focus ring that is always visible.
- Everything works by keyboard. Chart elements have `tabIndex=0`, an `aria-label` (e.g. "Saturn, Pisces 20°39′, house 1"), and activate with Enter or Space.
- Every chart has a text alternative: a collapsible table under it listing the same data.
- `lang` is set per locale (`ka`, `en`, `ru`).

## 9. Key UX flows (build exactly like this)

**A. Coffee cup**, the core product, mobile-first:
1. **Prepare screen.** Show a short illustrated guide (SVG) before the camera opens:
   - Shoot from above, with the handle on the right.
   - Take 3–6 shots: the bottom, then the walls from 4 sides.
   - Use daylight and no flash.
   - Wipe drips off the rim.
   - Add a small "Why?" link explaining that reading quality depends on the photos.
2. **Capture / upload.** Show a thumbnail strip with a quality check on each photo (blurry, too dark, cup not centred → "retake" hint). The single primary button is "Read my cup".
3. **Stage 1, "What I see."** The cup zone map appears first:
   - Markers appear one by one in 120ms steps.
   - Next to the map is a list of observations grouped by zone (bottom, walls, rim, sides), each with a clarity tag: clear, probable or ambiguous.
   - Tapping a marker shows the photo crop.
   - Nothing is interpreted yet.
4. **Stage 2, "What it means."** A button reveals the interpretation, which streams in as a narrative linked to the markers (hovering a sentence highlights its marker).
5. **Close.** Offer "Save to journal" (needs an account) and "Delete photos now". This screen has no upsell.

**B. Tarot**
1. Write the question. There is a hint for good questions ("What do I need to understand about…").
2. Choose a spread. Cards show a mini layout preview and the time each takes.
3. **Shuffle ritual.** A slow 2-second deck animation with a "Cut the deck" tap. This is purely ceremonial, because the draw comes from server crypto RNG.
4. Cards flip one by one when tapped, and each position label is visible before its flip.
5. The reading appears, then the spread summary strip (majors share, dominant suit, quintessence).

**C. Natal chart**
1. The form has date, time ("I don't know" is allowed) and a place autocomplete. Show the calculated UTC time and coordinates back for confirmation.
2. The wheel reveal takes 900ms, once: signs, then houses, then planets, then aspects. Above it is the metric tiles row.
3. Tapping a planet shows "card within card" in the panel. A "Read whole chart" button gives the full narrative.

**Global**
- Home page: one hero with one primary call to action and three product cards (Cup, Tarot, Chart). No carousel.
- A background photo, if used, sits under a strong gradient (`--bg` at 70–95%) and is never behind body text.

## 10. Trust and ethics in the UI
- Each reading carries a short disclaimer in the footer and one line before results. Do not use modal nags.
- No dark patterns: no fake scarcity, no "only 2 readings left!" pressure, and no pre-checked consent boxes.
- **Photo upload:** say plainly that photos are deleted after the reading, and show a delete button for history.
- Show calculation provenance under every chart, e.g. "Positions: Swiss Ephemeris · Tropical / Lahiri".
