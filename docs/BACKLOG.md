# Backlog

The design work still to do on `site/`, in order, and the decisions waiting on Ivan. Update this file at the end of each block of work and commit it with that block.

Last updated 2026-09-25, after shaping the closing picture. Line numbers are approximate and drift, so search by selector.

## Where this came from

The first design critique scored the page 23/36 ("Acceptable"). The full report is `.impeccable/critique/2026-09-25T01-50-26Z__site-index-html.md`, Its priority issues have all been worked through, and the snapshot is marked closed.

What Ivan agreed after the critique:
- Fix the readable-chart issues first.
- Fix all five priority issues.
- **Stay within the current look.** Fix function, clarity and accessibility; don't restyle.
- Nothing is off-limits, and copy changes don't need sign-off.

The second critique scored 28/40 ("Good"; heuristic 9 now counts, so the scale differs from the first). The report is `.impeccable/critique/2026-09-25T03-54-11Z__site-index-html.md`. It found no P0 issues and three P1s:
1. The first number, "84%", was our generous re-scoring, and its unit changed at step 1. **Done in clarify (second pass).**
2. The aha is never shown as a picture. **Shaped 2026-09-25; the build is Next #1.**
3. Holes a skeptic would find: Math drawn beyond any human against text saying "at the level of the best humans", two smaller mismatches between numbers and words, presets not labelled as sketches on the chart, and no Methods line on averaging a ranked ladder. **Done in clarify (second pass).**

The snapshot stays open until P1 #2 and the P2s are done.

## Done

- **Clarify (`899e519`).**
  - The chart's rings are labelled in words, drawn above the shapes with a halo.
  - The score line uses ladder words instead of ratios, and the 84% is marked "by our count".
  - Byline and evidence date added; the closing heading states the thesis.
  - Plain-language stats and first-viewport caption, a timeline key, slider value text, and a chart description for screen readers.
  - In `data.js`, technical terms are explained on first use.
- **Adapt (phones and rotation).**
  - **Chart sizing (`fitChart()`):**
    - Chart text and lines now have a fixed on-screen size, and the viewBox is fitted around the labels.
    - Axis labels are 12.5–13.5px at every size; on phones they were about 7px. Ring labels are 11–12px.
    - The CSS variable `--u` holds chart units per screen pixel, so new chart ink should be sized as `calc(var(--u) * Npx)`.
  - **Label collisions:**
    - Neighbouring axis labels are pushed apart when they would collide.
    - Ring labels move clear of axis labels. On phones, the flipped view's pair uses the short form "1 rung above" / "1 rung below".
  - **Tap targets:**
    - Each axis label has a 44px transparent tap target.
    - Citation links' tap areas are 36px tall, without moving the text.
    - On touch screens, Play, the chips and both sliders are 44px.
  - **Layout by screen shape:**
    - Phones held sideways get the side-by-side layout, and the chart is re-fitted on rotation or resize.
    - On phones held upright, each card leads its step, and the step takes over when the card is a quarter of the way into view. Before, the chart changed before its card appeared, with about 500px of blank scroll.
  - **Browser edges:** safe-area gutters for the notch when sideways, and `text-size-adjust` so iOS doesn't enlarge text in landscape.
  - **Side effect on desktop:** the chart is about 14% larger (plot 338 → 387px at 1440×900), because the old viewBox had unused margin.
  - **Checked** in Chromium emulation at 390×664, 360×640, 844×390, 768×1024, 1000×700 and 1440×900. Not yet tested on a real iPhone or Android phone.

- **Dial circles, step 5 (`1045e3c`).** Planned in `/impeccable shape`.
  - **The ring:**
    - A thin blue ring shows AI's score, at radius `R * rmap(genMean(values, p))`.
    - It has a halo in the background colour, so it breaks the lines it crosses.
    - It sits under the dots, so at "Weakest link only" the two lowest points rest on it.
  - **Motion:**
    - The ring fades in once step 5 takes over and fades out when you leave.
    - When the dial moves, the ring grows or shrinks with the same 750ms ease as the shapes. With reduced motion, it jumps.
  - **At "Weakest link only":** "Learning on the job" and "Physical skill" turn blue, in semibold.
  - **Explaining the ring:**
    - A legend entry "AI's score", in step 5 only.
    - One new sentence in step 5: "The thin blue ring is AI's score."
  - **AI's ring only.** The capable adult scores 1 on every ability, so the amber shape is already their score at every setting.
  - **Ring size on screen** (1440×900 / 390×664):
    - Everything counts: 104 / 51px.
    - Balanced: 83 / 41px, about 4px outside the amber shape on a phone. It reads as a separate blue line.
    - Weakest link only: 15 / 8px.
  - **Checked** at 1440×900 light and dark, 390×664, and rotation to 844×390 and back. Also checked scrolling back to step 4 and reduced motion.

- **Evidence table layout ("Every ability, without the radar").**
  - **Shared columns:** the rows and a new header use the same fixed columns: name 14.5rem, track, confidence 5.75rem, and a chevron.
  - **Tracks:** `track()` draws in percentages of its cell, with no viewBox, so the dots stay round. Ticks now line up exactly from row to row (0px spread, down from 12px) and with the scale labels (0px off, down from as much as 361px off).
  - **Pinned header:**
    - The ladder scale moved from below the table into a header row that stays pinned while the rows scroll: None, Capable adult, Professional, Best human.
    - The header also names the "Ability" and "Confidence" columns.
    - On phones only the scale stays pinned, and the column names scroll away above it.
  - **Legend:** the orange-tick key became a hatched "Beyond any human" key, because the header now labels the capable-adult tick.
  - **Open rows:**
    - A drawn chevron shows that a row opens, and points up when it's open.
    - The evidence hangs under the track column on desktop, capped at 68ch. It was 145–165 characters per line.
    - More space between the lines of the lead sentence, and wider gaps between bullets.
  - **Name column:** no row wraps now. Three subtitles used to wrap on desktop.
  - **Checked** at 1440×900, 768×1024, 390×664, and 360×640 in dark mode. No overflow, and "Evidence ↓" lands the row just below the pinned header. The narrowest scale-label gap is 6px, at 768 and 360.

- **Harden (accessibility and robustness).**
  - **Screen readers:**
    - The chart SVG is now a labelled group rather than an image, so its ability buttons are exposed. Its decorative layers are `aria-hidden`.
    - The ability buttons report `aria-pressed`. `#axisnote` is a polite live region that's written only when its text changes, and it now gives the snapped year's placement, so it changes once per year during Play.
    - `#scoreline` is no longer live. A hidden copy (`#announce`) speaks it when it changes. In step 0 that's once per year, with the year, so Play gives five announcements instead of one every frame.
    - Each table row reads its track in words, e.g. "Late 2022: well below a capable adult. September 2026: beyond any human.", then "Confidence: High".
  - **Contrast:**
    - Pressed chip text uses `--on-human` (white in light mode): 5.0:1, up from 4.26:1.
    - Chip edges use `--control-edge`: 3.2:1 on the page, up from 1.39:1.
    - In forced colours (Windows high contrast), the pressed chip keeps a Highlight fill.
  - **Keyboard:** the chart's ability labels show a focus ring around their tap target.
  - **Getting back from evidence:**
    - "Evidence ↓" now moves focus to the opened row.
    - That row shows "Back to the chart ↑", which returns to the same scroll position and focuses the ability again.
  - **Citations:** adjacent links like [5][4] now have 2px between them, and each tap area is about 26×38px.
  - **Without JavaScript:**
    - `<html class="no-js">` is cleared by an inline script in `<head>`.
    - Without it, a note stands in for the chart, and the controls, empty legends and table are hidden.
    - The pinned figure stops pinning, and the steps show at full opacity.
    - If `data.js` fails to load, the same note appears with a "Reload the page" message.
  - **Fixed along the way:** the first Play frame could land a hair before late 2022 and draw `NaN` (console errors). The time step and `aiAt()` now clamp.
  - **Checked:**
    - 1440×900 and 390×664, plus a 720×450 window to stand in for 200% zoom (no overflow).
    - JavaScript off, `data.js` returning 404, and forced colours.
    - Two Play runs.
    - Not yet tested with a real screen reader (VoiceOver or NVDA).

- **Polish.**
  - **Section labels removed (decision 5).**
    - The seven small uppercase labels above section headings and the six in the step cards are gone.
    - Two carried meaning, so they moved into the text. "The strongest objection: maybe the weakest link is what matters" is now one heading, and the closing's first line starts "So, is it AGI?".
    - Step 0's label became its heading, "How we usually see it".
  - **Finer score-line words (decision 9).** `words()` now uses the same bands on every rung.
    - Within 0.15 of a rung reads "about" it. Beyond that, up to 0.4 past the lower rung reads "a little above", 0.4–0.6 "between", and past 0.6 "a little below" the upper rung.
    - AI's 1.66–1.68 now reads "a little below professional level", and the ER doctor's 1.36 "a little above a capable adult". "Balanced" (1.15) reads "about a capable adult".
    - The axis notes and the table's screen-reader text use the same words.
  - **No more circular line:** with "the best human at everything", the score line now says "…The best human at everything would be on the top human rung throughout."
  - **No mauve:** the person's amber fill is masked out wherever AI's shape covers it. The overlap is plain blue, and amber shows only where the person reaches past AI.
  - **Desktop:** the pinned figure is centred on the screen (174px above, 173px below at 1440×900), level with the step being read. `centreFigure()` measures it only when the layout changes, so it never shifts while being read. A figure taller than the screen still pins to the top, as on a phone held sideways.
  - **Pull quote:** the 3px blue left border is gone. The opening quote mark hangs into the margin, so the words line up with the text above, and the lines are balanced.
  - **Methods table:** the number columns align right without tabular figures, which in this font had spaced out the punctuation ("10 . 0", "Theirs : GPT‑4").
  - **Small things:**
    - A favicon (`site/favicon.svg`): an amber and a blue jagged shape, with dark-mode colours.
    - Hover states for Play and the person chips.
    - Text selection uses the blue tint.
    - `.milestone` no longer needs `!important`.
  - **Phone step cards:** now 4 of 6 fit whole under the chart at 390×664, up from 2. Steps 0 and 4 are still about 75px too tall; see Next.
  - **Checked:**
    - 1440×900 in light and dark, 1000×700, 844×390, 390×664 and 360×640.
    - A full Play run: no NaN and no console errors.
    - No sideways scroll at 360.
    - The detector shows only the 7 known false positives.

- **Clarify, second pass.** It took on critique P1s #1 and #3. Ivan made the three factual calls.
  - **Step 0's score line** gives ladder words, like every later step: "Scored like an AGI test, AI is below a capable adult." Our 84% and its "by our count" link are gone.
    - During Play the line reads "well below" for late 2022 and 2023, then "below".
    - The unit no longer changes at step 1, so the jump shows: from "below a capable adult" with the cap to "a little below professional level" without it.
    - Methods says the two scorings agree on these words: well below a capable adult in 2023 (27% theirs, 39% ours) and below one in 2025 (57%, 69%).
  - **Data (`data.js`):**
    - Math in Sept 2026 is 3.2 → 3.0. It now reads "about the best humans", matching its text and the table's screen-reader words, and ties the best-mathematician sketch.
    - Long projects is 0.5 → 0.45, which reads "well below", as its text says.
    - Hearing's text is now "Below a capable adult, and closing in."
    - No score line changed its words. The "Weak spots count more" average moved from 1.15 to 1.135, which still reads "about a capable adult".
  - **The presets are sketches** in three places: "(sketch)" in the chart legend for every person except the capable adult, "Pick a sketch:" in step 3, and Methods, as before.
  - **Methods:**
    - A new item, "The rungs are ranked, not measured": averaging treats the steps as equal, which is why the page gives averages in words.
    - The dial item names which mean each setting uses.
  - **Terms explained where they're first used:**
    - Step 0 defines AGI tests: they "ask if AI matches a capable adult (amber) at everything".
    - Step 1 introduces "rung", so step 4 no longer needs "such as capable adult to professional".
    - The dial's middle setting, "Balanced", is now "Weak spots count more". The tick labels sit in three columns, so the middle one is centred under the slider and wraps on phones.
  - **Step 4:** people lead AI by less than one rung, so they're "ahead on learning and physical skill", not "far ahead".
  - **Evidence table:** the pinned header labels the hatched band "Beyond" wherever the scale is wider than 330px. At 360 and 768 it's hidden, and the legend above names the band.
  - **Shorter cards on phones.** At 390×664 the steps measure, before → after (px):

    | Step | Before | After | Room |
    |---|---|---|---|
    | 0 | 353 | 300 | 278 |
    | 1 | 262 | 262 | 258 |
    | 3 | 268 | 268 | 238 |
    | 4 | 352 | 299 | 299 |
    | 5 | 253 | 244 | 258 |

    "Press play to watch four years of progress" is cut, because the Play button sits beside it.
  - **Checked:**
    - 1440×900, 768×1024, 390×664 and 360×640.
    - Every step's score line and legend, all three dial settings, and a full Play run: no console errors, and no sideways scroll.
    - The detector shows only the 7 known false positives.

## Next, in order

### 1. Build the closing picture (critique P1 #2)
Shaped in `/impeccable shape` and confirmed by Ivan on 2026-09-25. This is the brief to build from.

- **What it's for:**
  - Readers reach the closing after the chart story, the timeline and the objection's numbers. Today the conclusion is prose only, so the aha is never shown as a picture.
  - The closing should show it as one picture that makes sense by itself, since that's what people will screenshot. This answers the critique's open question about what would make the chart the thing people share.
  - Mode: Read. Being understood comes first.
- **What the picture shows** (Ivan's call: AI against a capable adult):
  - Frontier AI in Sept 2026, on all 14 abilities, against a capable adult, with AI's score ring at "Weak spots count more".
  - That score is about a capable adult: 1.135 against 1.0. The thin blue ring sits about 4–5px outside the amber one.
  - All 14 abilities is deliberately the less flattering choice: on the 10 core abilities alone, AI reads "a little above a capable adult". Step 5 also uses all 14.
  - No sketched person. The capable adult is the yardstick AGI tests use.
  - The caption is generated from the data, not typed in: "Even with weak spots counting more, AI scores about a capable adult. About the same score, from a very different shape." The second sentence shows only while AI's score and the capable adult's get the same words.
- **Order and layout** (Ivan's call: a closing figure, not a seventh pinned step, plus the two lists):
  - The page runs: pinned chart → *Superhuman things we stopped noticing* → *The strongest objection* → **the closing** → table → Methods → Sources. *Easy for one mind, hard for the other* is no longer its own section. Nothing links to `#reverse`.
  - Inside the closing, in order:
    1. The heading "A mind comparable to ours, shaped very differently", set clearly larger than any other section heading.
    2. The chart, with its legend and caption, then a small line "Two jagged minds · Ivan Lay · Evidence as of September 2026", so a screenshot carries the title, author and date.
    3. The three closing paragraphs, unchanged ("So, is it AGI?…"). The last one ends "Ask what it's good at, and what we're good at".
    4. The two lists, amber and blue, which answer that line.
  - **Wide screens** (the chart story's breakpoint: 920px, or sideways from 560px): the chart sits in the same left column as the pinned chart, with the heading and paragraphs beside it, so the picture visibly comes back to where it was. The lists run full width underneath, in two columns.
  - **Phones held upright:** everything stacks in the order above, and the heading, chart and caption fit in one 390×664 screen. **Held sideways:** side by side, as in the chart story.
- **The chart:**
  - Drawn the same way as the pinned chart: the rings and their labels, the hatched band, the amber fill masked where AI covers it, the dots, and the haloed score ring. Same colours and type sizes, and nothing new visually.
  - It's a picture, not a control: no ability buttons and nothing added to the tab order. Screen readers get one image with a description written from the data. The table after it stays the version without a radar.
  - **Motion:** the first time the chart scrolls into view, AI's ring starts at its "Weakest link only" size and grows to its resting place, with the dial's 750ms ease. It shows the objection giving way to the verdict. It plays once; with reduced motion the ring is simply at rest.
  - The ring is labelled "AI's score" if the label fits clear of the "Capable adult" ring label. Otherwise the legend carries it.
- **What the code has to change:**
  - The drawing code assumes a single chart, with fixed ids (`beyondHatch`, `aiCut`, `chartClip`), one `fitChart()` and one `--u`.
  - It needs to draw a second copy that can't be clicked, sizes itself to its own width, and uses its own ids.
  - Both charts re-fit on resize and when the fonts load.
  - Without JavaScript, or if `data.js` fails, the closing chart is hidden, and the heading, paragraphs and lists still read on their own.
- **Not in this pass:**
  - Steps 0–5, the timeline and the objection's stat row stay as they are. The stat row is item 5 below.
  - No sketched person, no hard-coded numbers, and no box, card or share button around the chart.
  - The list items aren't tagged with their ability. That's a placement decision, so it waits on Ivan (see Open questions).
- **Finished when:**
  - The closing checks out at 1440×900, 768×1024, 390×664, 360×640 and 844×390, in light and dark.
  - The caption's words match the table, and no ids are duplicated.
  - The tab order has no new stops.
  - There are no console errors and no sideways scroll.
  - The detector shows only the 7 known false positives.

### 2. `/impeccable animate`: spokes in step 2 (critique P2 #4)
- `draw()` skips the tween when the number of abilities changes, so all ten spokes jump to new angles and the four extras appear side by side.
- Animate the new spokes in from zero, or spread out or flash the extras.

### 3. `/impeccable adapt`: phones (critique P2 #5, plus what's left from polish)
- Tapping a chip made the page jump 47px, because the pinned figure grows when the score line wraps. Reserve the caption's height on phones.
- The first phone screen has no instruction: at 390×664, the step 0 card starts at 600px and Play at 824px.
- Step cards against the room under the chart at 390×664, after the second clarify pass (card/room, px): step 0 300/278, step 1 262/258, step 3 268/238. Steps 2, 4 and 5 fit. At 360×640, steps 0–4 are over; step 5 fits.
- Hiding "Pick an ability to see its evidence" on phones until an ability is tapped would save about 23px but lose the hint.
- A card that's too tall still works: it scrolls through under the chart as it's read.

### 4. Smaller items from the critiques, for a polish pass
- No skip link or jump links to the evidence, methods and sources (heuristic 7). The 10–14 chart buttons come before Play in tab order, and arrow keys don't move between abilities.
- The hatched "beyond any human" band is hard to see (0.2 opacity), although step 1's text points to it.
- Scrubbing the time slider draws in-between shapes but labels them with the rounded year.
- Source numbers jump from [44] to [75] in Methods, because the collapsed table rows are numbered first.
- "Low" confidence is a quiet grey chip, while "High" is blue.
- Citation numbers are 9.5–9.9px (the detector's `undersized-ui-text`). The Methods list runs about 86 characters a line and the fine print about 98; 62ch would fix both.

### 5. `/impeccable layout`: the objection's stat row
- The four big numbers (70.9%, 20.8%, 17 h / 3 h, −19 points) use the generic "hero metric" layout that the design floor refuses, and their meaning sits in muted 14.5px captions.
- One idea from shaping: lead with the one contrast that matters, 70.9% of single tasks against 20.8% of whole projects.
- Left out of the closing-picture build on purpose, so it can be judged with the picture in place.

## Decisions waiting on Ivan

Decided 2026-09-25, when shaping the closing picture:
- **Placement:** a closing figure at the end, after the objection's numbers, rather than a seventh pinned step. The objection is heard before the verdict.
- **The claim:** AI against a capable adult on all 14 abilities, with AI's score ring at "Weak spots count more". No sketched person.
- **Scope:** the picture plus the two "Easy for…" lists, which move into the closing. The stat row waits (Next #5).

Decided 2026-09-25, in the second clarify pass:
- **The first number.** The capped view gives ladder words, not our own percentage. At both published dates, ours and the published scoring give the same words.
- **Math placement** in Sept 2026: 3.2 → 3.0 ("about the best humans"), matching the text and research note 01 §1.3.
- **Mismatches between numbers and words:** each goes to the reading that flatters AI less. Long projects 0.5 → 0.45, so it reads "well below" as written. Hearing's text changed from "Near a capable adult" to "Below a capable adult, and closing in", and its 0.8 is unchanged.

1. ~~**Dial treatment.**~~ Decided 2026-09-24: circles, with a ring for AI only. Built; see Done.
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
5. ~~**Section labels above headings.**~~ Decided 2026-09-24: remove them all, folding the two that carry meaning into the text. Done in polish.
6. **Navier–Stokes in the first-viewport caption.** It now lives only in the Math evidence. The plain version, if wanted back: "…OpenAI posts a computer-checked proof that a fluid pushed by an outside force can speed up without limit; experts are still reviewing it."
7. **PLAN.md's thesis paragraph** still says the page "gives the reader a dial between them instead of picking for them". Ivan's confirmed stance is to argue the thesis, fairly (PRODUCT.md). Update PLAN.md to match.
8. **Still open from PLAN.md:** the name, and the person presets (and whether "place yourself" is worth building).
9. ~~**Uneven bands in the score-line words.**~~ Decided 2026-09-24: finer steps with the same bands on every rung. Done in polish.

## Open questions from the critique

These are worth deciding before or during polish. None of them is scheduled yet.
- Should the first viewport teach the ladder (capable adult → professional → best human → beyond) before any AI shape appears?
- "Frontier AI" is a best-of-labs composite compared against single people. Should the default comparison be "the best human at everything", the only like-for-like human (AI reaches 56% of it)?
- ~~Should the page open with Hendrycks' published AGI-test score (57% for GPT-5) instead of our own 84%?~~ Decided 2026-09-25: neither number leads. The capped view gives ladder words, which the two scorings agree on.
- The objection pairs a Dec 2025 figure (70.9%, single tasks) with a Sept 2026 one (20.8%, whole projects). Is there a newer single-task figure?
- ~~If a reader screenshots one thing to share, today it's the "Easy for you / Easy for AI" lists. What would make it the chart?~~ Planned 2026-09-25: the closing picture (Next #1) is built to be screenshotted, with its title, author and date under it.
- Should each "Easy for…" list item be tagged with the ability it belongs to, so it points at its spike or dent on the chart? Most map cleanly: the analog clock is Vision, tidying a kitchen is Physical skill, and the novel in 22 seconds is Speed. Two don't: "Holding your ground when someone insists on something false" and "Diagnosing from a written case". The mapping is a placement, so it's Ivan's call.

## How to resume

- **Serve the page:** `python3 -m http.server -d site`. When checking with Playwright, disable the browser cache first (CDP `Network.setCacheDisabled`), or it serves stale `index.html` and `data.js`.
- **Product context:** `PRODUCT.md` is the product record. There's no `DESIGN.md`, so the current CSS is the visual authority.
- **Detector check:** after a block, run `/Users/ivanlay/.claude/skills/impeccable/scripts/impeccable detect --json site/index.html`. Seven findings are known false positives: 6 `cramped-padding` on `.step-card`, and 1 `repeating-stripes-gradient` on the "Beyond any human" legend swatch.
- **Finishing a block:** commit it, move it to **Done** above, and update this file.
