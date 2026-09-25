# Backlog

The design work still to do on `site/`, in order, and the decisions waiting on Ivan. Update this file at the end of each block of work and commit it with that block.

Last updated 2026-09-24, after commit `899e519`. Line numbers are as of that commit and will drift, so search by selector.

## Where this came from

The first design critique scored the page 23/36 ("Acceptable"). The full report is `.impeccable/critique/2026-09-25T01-50-26Z__site-index-html.md`, and `/impeccable polish` reads it.

What Ivan agreed after the critique:
- Fix the readable-chart issues first.
- Fix all five priority issues.
- **Stay within the current look.** Fix function, clarity and accessibility; don't restyle.
- Nothing is off-limits, and copy changes don't need sign-off.

## Done

- **Clarify (`899e519`).**
  - The chart's rings are labelled in words, drawn above the shapes with a halo.
  - The score line uses ladder words instead of ratios, and the 84% is marked "by our count".
  - Byline and evidence date added; the closing heading states the thesis.
  - Plain-language stats and first-viewport caption, a timeline key, slider value text, and a chart description for screen readers.
  - In `data.js`, technical terms are explained on first use.

## Next, in order

### 1. `/impeccable adapt`: phones
- **Chart labels render at about 7px on phones.** The phone rule `@media (max-width: 919px) { .axis text {…} .ringlbl {…} }` (index.html about line 56) comes before the base rules `.ringlbl` (about line 94) and `.axis text` (about line 99). They have the same specificity, so the base rules win. Move the media query below them, then check the sizes against the phone viewBox (`-45 20 650 490`, about 350px wide on screen).
- Axis labels are 9–19px tall as tap targets. Put a transparent hit area of at least 44px behind each `.axis` group.
- Citation links `sup.cite a` render at 9.5–10.2px inside the small sans text (stats, evidence rows, Methods), which makes them tiny tap targets.
- `var small = matchMedia(...)` (about line 436) is read once, so rotating the phone keeps the wrong viewBox. Listen for changes and rebuild.
- On phones the step text gets about 450px under a 394px pinned chart. The chart changes a beat before its card scrolls in, and there's about 500px of blank scroll between cards. Tune `.step` min-height and padding, and the IntersectionObserver `rootMargin`.

### 2. `/impeccable shape`: the dial (step 5)
- **The dial has no visual effect.** At every position the chart is identical; only the score line changes. The score-line wording was fixed in the clarify pass.
- **This decision is Ivan's (see below):**
  - **(a) Lighter:** at "Weakest link only", dim every spoke except the ones that set the score, and label them.
  - **(b) Circles:** draw each mind's average as a thin ring in its colour, and animate it as the dial moves.
- Claude recommends (b). It's the only version where "whole shape vs weakest point" is visible and not just written.

### 3. `/impeccable layout`: evidence table ("Every ability, without the radar")
- **Tick positions shift up to 12px from row to row.**
  - The cause: each `<summary>` is its own grid with an auto-width chip column, and the track SVG is capped at `max-height: 34px`, so it shrinks and centres in its cell.
  - The fix: use fixed columns (e.g. `11rem 1fr 6.5rem`) and let the track fill its cell (`preserveAspectRatio="none"` plus `vector-effect: non-scaling-stroke`).
- **The scale labels don't line up with the ticks.** `.track-scale` sits only below the table and uses `space-between`. Put it at the top and position it with the same `x()` function as `track()`.
- The evidence bullets and `.where` lines run about 146–149 characters per line. Cap them at about 70ch.
- Long subtitles wrap to three lines in the name column (e.g. "AGI test: On-the-spot reasoning").

### 4. `/impeccable harden`: accessibility and robustness
- **The table's tracks are `aria-hidden` with no text equivalent.** Add visually hidden text to each row, e.g. "Late 2022: well below a capable adult. Sept 2026: about the best humans." PLAN.md commits to this table as the non-radar version of the data.
- **Selecting an axis announces nothing.** `#axisnote` isn't a live region, and the axis buttons have no `aria-pressed`/`aria-expanded`.
- **`#scoreline` (`aria-live="polite"`, about line 208) is rewritten every animation frame during Play.** Announce only when the year snaps.
- The axis buttons sit inside an SVG with `role="img"`. Check how screen readers expose them.
- **Contrast failures:**
  - Pressed chip text (`--bg` on `--human`, about line 124) is 4.26:1; it needs 4.5:1.
  - Chip borders (`--rule` on `--bg`) are 1.39:1; they need 3:1.
- There's no `<noscript>`. The chart, timeline, pairs, table and sources are all script-rendered.
- The "Evidence ↓" link jumps about 7,700px to the table row, with no way back to the chart.

### 5. `/impeccable polish`, then re-run `/impeccable critique site/index.html`
- **The six section labels above headings** ("THE STRONGEST OBJECTION" and the rest) are a flat ban on the design skill's quality floor. Folding them into the headings changes the look, so Ivan needs to agree (see below).
- **`blockquote.pull` has a 3px coloured left border** (about line 134). The quality floor bans coloured left borders over 1px. Replace it within the current look.
- Where the amber and blue fills overlap in the capped view they turn a muddy mauve.
- On desktop the sticky chart pins to the top, leaving about 300px of dead space below it.
- The Methods table's tabular numerals render with wide gaps ("10 . 0").
- The score line reads "the best human at everything averages about the best humans", which is circular.
- `favicon.ico` returns a 404.

## Decisions waiting on Ivan

1. **Dial treatment:** lighter or circles (see step 2).
2. **Nine factual flags from the `data.js` pass.** They need a fact-check, not a rewrite:
   1. **ICPC 12/12** (Coding row, the 2025 caption, the timeline) is cited only to `icpc`, DeepMind's blog about Gemini. The 12/12 is OpenAI's own claim, so it needs its own source in `SRC`.
   2. **Humanity's Last Exam "2.7% in January 2025"** is GPT-4o's score. The research notes have o1 at 8.0% (Dec 2024), so the line reads as a best-AI figure when it isn't one.
   3. **FrontierMath "teams of expert mathematicians averaged 19%"**:
      - The notes say "strong undergrads and domain experts", on a 23-problem subset of the first version.
      - It sits next to a 97.6% score on Tier 4, a later version.
   4. **Knowledge row:** "points lost on some everyday common-sense items" isn't in any research note.
   5. **Vision row:** "can generate images no person could draw" has no evidence bullet or source.
   6. **Speed row:** "roughly 40–70 times faster". 50–90 tokens a second against a 52 wpm typist is about 44–78×.
   7. **Reading & writing row:** "The edge disappeared" says more than the source. The notes say only the gap over coached elite debaters fell to zero at human speed and length.
   8. **Math row:** "AlphaProof scores 28/42" was AlphaProof and AlphaGeometry 2 together.
   9. **Coding row:** "about 61% on SWE-bench Pro" matches the cited leaderboard. Note 06 has a partly verified 69.2% for Opus 4.8. Not wrong; decide which to show.
3. **Corrections channel.** The Sources fine print says "Corrections welcome" but gives no channel, and it points to "the project's research folder", which readers can't reach. Both need a real link (email, GitHub issues, or the published repo).
4. **Hosting and a remote repo.** GitHub Pages or similar. There's no git remote yet.
5. **Section labels above headings:** fold them into the headings during polish?
6. **Navier–Stokes in the first-viewport caption.** It now lives only in the Math evidence. The plain version, if wanted back: "…OpenAI posts a computer-checked proof that a fluid pushed by an outside force can speed up without limit; experts are still reviewing it."
7. **PLAN.md's thesis paragraph** still says the page "gives the reader a dial between them instead of picking for them". Ivan's confirmed stance is to argue the thesis, fairly (PRODUCT.md). Update PLAN.md to match.
8. **Still open from PLAN.md:** the name, and the person presets (and whether "place yourself" is worth building).

## Open questions from the critique

These are worth deciding before or during polish. None of them is scheduled yet.
- Should the first viewport teach the ladder (capable adult → professional → best human → beyond) before any AI shape appears?
- "Frontier AI" is a best-of-labs composite compared against single people. Should the default comparison be "the best human at everything", the only like-for-like human (AI reaches 56% of it)?
- Should the page open with Hendrycks' published AGI-test score (57% for GPT-5) and then show where our scoring differs, instead of opening with our own 84%?
- The objection pairs a Dec 2025 figure (70.9%, single tasks) with a Sept 2026 one (20.8%, whole projects). Is there a newer single-task figure?
- If a reader screenshots one thing to share, today it's the "Easy for you / Easy for AI" lists. What would make it the chart?

## How to resume

- **Serve the page:** `python3 -m http.server -d site`. When checking with Playwright, disable the browser cache first (CDP `Network.setCacheDisabled`), or it serves stale `index.html` and `data.js`.
- **Product context:** `PRODUCT.md` is the product record. There's no `DESIGN.md`, so the current CSS is the visual authority.
- **Detector check:** after a block, run `/Users/ivanlay/.claude/skills/impeccable/scripts/impeccable detect --json site/index.html`. Seven findings are known false positives: 6 `cramped-padding` on `.step-card`, and 1 `repeating-stripes-gradient` on the "Beyond any human" legend swatch.
- **Finishing a block:** commit it, move it to **Done** above, and update this file.
