# Backlog

The work still to do on `site/`, in order, and the decisions waiting on Ivan. Update this file at the end of each block of work and commit it with that block.

Last updated 2026-12-26, after the December update went live and the factual pass was finished. Line numbers are approximate and drift, so search by selector.

## Where this came from

The first design critique scored the page 23/36 ("Acceptable"). The full report is `.impeccable/critique/2026-09-25T01-50-26Z__site-index-html.md`, Its priority issues have all been worked through, and the snapshot is marked closed.

What Ivan agreed after the critique:
- Fix the readable-chart issues first.
- Fix all five priority issues.
- **Stay within the current look.** Fix function, clarity and accessibility; don't restyle.
- Nothing is off-limits, and copy changes don't need sign-off.

The second critique scored 28/40 ("Good"; heuristic 9 now counts, so the scale differs from the first). The report is `.impeccable/critique/2026-09-25T03-54-11Z__site-index-html.md`. It found no P0 issues and three P1s:
1. The first number, "84%", was our generous re-scoring, and its unit changed at step 1. **Done in clarify (second pass).**
2. The aha is never shown as a picture. **Done: the closing picture (see Done).**
3. Holes a skeptic would find: Math drawn beyond any human against text saying "at the level of the best humans", two smaller mismatches between numbers and words, presets not labelled as sketches on the chart, and no Methods line on averaging a ranked ladder. **Done in clarify (second pass).**

Its P2s are done: #4 (step 2's spokes) in animate, and #5 (phones) in the second adapt pass. The snapshot is marked closed.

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

- **Closing picture (critique P1 #2).** Built from the brief shaped and confirmed on 2026-09-25 (decisions under "Decided 2026-09-25, when shaping the closing picture").
  - **The picture:**
    - The closing section opens on a second, still radar: frontier AI in Sept 2026, on every ability including the extras, against a capable adult.
    - AI's score ring is at "Weak spots count more". It rests just outside the amber ring, at 0.427R against 0.4R.
  - **Everything comes from the data:**
    - The caption reads "Even with weak spots counting more, AI scores about a capable adult. About the same score, from a very different shape." The second sentence shows only while the two scores share their ladder words.
    - The chart's title (with its ability count) and its screen-reader description are generated too. The description groups the abilities by ladder words, highest first.
  - **It works as a screenshot:**
    - A byline sits under it: "Two jagged minds · Ivan Lay · Evidence as of September 2026".
    - The legend has a key "*Italic*: outside the AGI test". The finish review added it so a shared picture doesn't show four unexplained italic abilities, two of which are AI's biggest spikes.
  - **Layout:**
    - The heading is 48px on desktop and 34px on phones, against 34px and 26px for other section headings.
    - Side by side, the chart takes the pinned chart's column: at 1440×900 it's the same left edge and size (563×479). The heading and prose sit beside it, and the lists run full width below.
    - On phones held upright, the heading, chart, caption and byline fit one screen: at 390×664 they end at 573px, and at 360×640 at 548px.
    - Held sideways, the chart is capped at `100vh − 150px`, so the whole figure fits 844×390.
  - **Motion:** the ring waits at its "Weakest link only" size and grows once, over 750ms, when the chart's middle is on screen. Its "AI's score" label fades in afterwards. With reduced motion, it's at rest from the start.
  - **Order:**
    - `#reverse` is gone. The "Easy for…" lists now end the argument, straight after "Ask what it's good at, and what we're good at".
    - The objection follows the timeline directly, and citation numbers are renumbered in page order.
  - **Code:**
    - The chart drawing is now a `Radar(svg, opts)` factory. `opts` holds `sfx` for ids, `flip` and `onPick`. The pinned chart is `main` and the closing one is `still`.
    - The code review compared the pinned chart's markup with the previous version at every step and size. Apart from the expected moves, it's byte-identical.
    - In the CSS, `.radar` replaces `#radar`, and the pointer and hover styles apply only to `.axis[role=button]`.
  - **Label collisions on small charts:**
    - When the rings sit closer together than a label is tall, "Professional" gives way, so "Capable adult" and "Best human" stay clear.
    - If the still chart's "AI's score" label would touch a ladder label, it's left out and the legend names the ring.
    - Both happen only in the closing chart at 667×375. The pinned chart keeps every label at every size checked.
  - **Without JavaScript, or if `data.js` fails:** the closing chart and lists are hidden, and the closing becomes one column.
  - **Checked:**
    - 1440×900 in light and dark, 1000×700, 768×1024, 390×664, 360×640 in dark, 844×390 and 667×375.
    - Rotation refits both charts. Also reduced motion, JavaScript off, and `data.js` returning 404.
    - All pinned steps, the dial, the chips, and Evidence ↓ / Back.
    - No console errors and no sideways scroll. The detector shows only the 7 known false positives.
  - **Reviews:**
    - The finish reviewer's first verdict was "fix", with two material fixes: the italic key, and the 844×390 fit. Its verdict pass scored both resolved.
    - It then raised the label overlap at 667×375. That was fixed as described above and checked by measurement (no overlapping labels at any size), not re-reviewed.
    - The code reviewer found no issues at 80% confidence or above. Its four lower-confidence notes were all taken.
  - `.impeccable/review/` (the review screenshots) is now gitignored.

- **Animate: step 2's new abilities (critique P2 #4).**
  - **What was wrong:** when step 2 added the four abilities the AGI test leaves out, `draw()` skipped its tween because the number of abilities changed. All ten spokes jumped to new angles, and the four extras appeared at once.
  - **The move (1.1s):**
    - The ten spokes turn to their new angles over the first 0.66s, opening a gap between Speed and Knowledge.
    - The four new spokes grow into that gap from the middle.
    - The new abilities arrive from the straight edge across the gap and keep that radius while it opens. From 0.33s they take their values: Languages and Coding stay out as spikes, and Physical skill and Long projects drop in, so the amber shows past AI there.
    - Their labels fade in over the last half-second.
    - The capable adult's corners move with the grid's, so the amber shape stays on the capable-adult ring throughout.
  - **Going back (0.8s):** the four labels fade first, then the abilities sink back into the edge and the gap closes.
  - **Every label rides its spoke.**
    - `spot()` is a continuous version of `axisLabels()` placement. The small differences at either end, from anchor steps and pushes, blend across.
    - Visible labels in flight are pushed apart by the same rule as at rest.
    - The chart draws past its box while it moves, since a label can pass up to 7px outside the fitted viewBox on small charts.
    - The ring labels slide with the first sector.
  - **Recount mark:** when a step recounts the average and its words don't change (step 1 ↔ 2), the words get a soft blue mark for 1.2s once the chart settles, to show it was counted again. That's the critique's "the average barely moves rests on an unchanged line".
  - **Reduced motion:** the chart changes at once and the four new labels fade in over 0.4s. The recount mark stays, since it's colour, not movement.
  - **Kept together, not spread:**
    - The critique offered "spread or flash the extras". They stay grouped, as in `data.js`, so the gap they open is the picture of "what the test leaves out", and a skeptic can see exactly which spikes were added.
    - Spreading them would change every 14-ability view and the closing picture. It's Ivan's call if he wants it (see Open questions).
  - **Code:**
    - `Radar()` now has `paint(slots)`, one entry per ability with angle, radii, grid-corner and spoke factors, and dot opacity. It's used at rest and in every frame, and the drawing is the same as before at rest.
    - `draw(idx, ai, hu, animate)` builds when the layout changes and moves from what's on screen (`vis`), so a step change in the middle of a move carries on from where things are.
    - Departing labels are faded copies (`.ghost`, hidden from screen readers and not focusable). Departing spokes and dots are temporary, and `settle()` clears them at the end.
    - Unused `xy()` and `pts()` are gone.
  - **From the code review:**
    - Nothing at 80% confidence or above. The review traced moves interrupted in both directions, a resize mid-move, the gap that wraps past Knowledge, and cleanup of the departing copies.
    - Two older issues from its lower-confidence notes are fixed:
      - A rebuild keeps keyboard focus on the same ability. Before, focus dropped to the page.
      - AI's dots fade with the grid when the chart flips in step 4. The fade was on each dot, but the flip changes the dots' group, so before they snapped.
  - **Checked:**
    - Frame by frame with a frozen clock at 1440×900 (light and dark), 390×664, 360×640, 844×390 and 667×375.
    - No position jump at the start, no overlapping labels in flight, and clean end states: no copies, offsets or inline styles left.
    - Interruptions: 1→2→1→2 mid-move, and a step 3 chip mid-move. Also a jump from step 0 straight to step 2, and reduced motion.
    - In real time at 1440×900, frames take a median of 8.3ms (95th percentile 9.8ms).
    - No console errors. The detector shows only the 7 known false positives.

- **Adapt, second pass: phones held upright (critique P2 #5).**
  - **Nothing under the chart moves any more.**
    - The pinned figure grew whenever its caption wrapped differently, which pushed the card being read. Before, at 390×664 it measured 364–425px depending on the step. Tapping a chip moved the card 20px, tapping an ability 19–38px, and the step changes 3 → 4 → 5 moved it by 61px.
    - Now, when stacked, the caption keeps one height: that of the tallest legend and score line the page can show at that width (`reserveCaption()`). It works through every state, including every point in time during Play, every sketch and every dial setting. The figure is 398px at 360×640, 403px at 390×664, 423px at 414×736 and 561px at 768×1024, in every step.
    - It's measured again only when the column width changes, so the resize events phone browsers fire as their toolbars slide don't redo it.
    - Side by side, nothing changed: the steps sit in their own column, so the caption never moved them.
  - **An ability's note drops over the cards instead of pushing them.**
    - When stacked, the note opens under the score line as before, but on top of the cards. Its bottom edge has a rule and a soft shadow. It has a drawn close button (44px), which returns focus to the ability.
    - It closes when the next step takes over, since it covers the top of the cards. Side by side, it stays as it was.
    - It drops in over 0.22s, and with reduced motion it fades.
  - **The hint "Pick an ability to see its evidence"** shows in step 0 when stacked, where the caption has room to spare. In later steps it's hidden from view but still read by screen readers, so its live region stays in place.
  - **First screen:** the header gives up some air below 600px wide: top padding 28 → 18px, byline gap 14 → 10px, gap above the chart 20 → 12px. At 390×664 step 0's heading now ends at 639px, inside the screen (the card starts at 597px). Play is one short scroll down, at 767px. The lede no longer leaves "do." alone on its last line (`text-wrap: pretty`).
  - **The trade-off:** a fixed caption means steps with short captions keep the empty space. At 390×664 there's room for 261px of card under the chart in every step. Before, it was 278 (step 0), 258 (steps 1, 2, 5), 238 (step 3) and 299 (step 4).
    - Cards against that room at 390×664 (card/room, px): step 0 300/261, step 1 262/261, step 2 226/261, step 3 268/261, step 4 299/261, step 5 244/261.
    - At 360×640 the room is 242: step 0 350, step 1 289, step 2 278, step 3 295, step 4 325, step 5 244.
    - A card that's too tall scrolls under the chart as it's read, and nothing jumps while it does.
  - **Code:**
    - `render()`'s legend and score line moved into `view(s)`, which works for any state, so the reservation can measure every state without drawing it. `activeIdx(s)` takes a state too.
    - The script sets `.stacked` on `<html>` from the same column count that picks where steps take over, and `data-step` on the pinned figure.
    - A new token, `--shade`, for the note's shadow.
  - **Checked:**
    - 360×640 (dark), 390×664, 414×736 and 768×1024.
    - Chips, all three dial settings, the time slider, a full Play run, and every ability label in every step. Each moved the card by 0px, and the figure kept one height.
    - Scrolling through all steps both ways, reduced motion, and rotation to 844×390 and back (side by side drops the reserved height and the overlay, and they come back).
    - 1440×900 unchanged. No console errors. The detector shows only the 7 known false positives.
    - Not yet tried on a real phone.

- **Polish, second pass.** It cleared the smaller items the critiques left.
  - **Keyboard and skipping ahead.**
    - A line under the byline: "Skip to the evidence, methods or sources", as a `nav`. It's the first thing Tab reaches.
    - The chart's ability labels are one tab stop (a toolbar with a roving tabindex), so Tab goes from the chart to Play in one step. The arrow keys move round the chart, Home and End go to Knowledge and the last ability, and Enter or Space opens the note as before. A rebuild keeps the stop on the same ability.
  - **The time slider goes a year at a time.** Before, it moved in steps of 0.01, so it could leave the chart on an in-between shape labelled with the nearest year, and the arrow keys needed 100 presses per year. Now the chart moves between years (0.75s) and always rests on the year shown. Play steps through the years the same way, 1.5s each, rather than gliding. With reduced motion the chart changes at once, as before.
  - **The hatched "beyond any human" band** is twice as strong (line opacity 0.2 → 0.4). The legend swatch now draws the same thin lines, leaning the same way as on the charts (it leaned the other way before).
  - **Citations.**
    - The evidence table's sources are numbered last, so the numbers in the text run 1–47 with no gap, and Methods reads [45], [46], [47] instead of jumping from [44] to [75]. The table has 48–77.
    - Citation numbers are never smaller than 11px (they were 9.5–10px in the stat captions, evidence and fine print). A word joiner and `nowrap` keep a citation from starting a line on its own (Methods had "AGI”:" at a line's end and "[75]" on the next).
    - The sources list's numbers read "1." rather than "1 .": browsers set list numbers in tabular figures, which in this font space out the period.
  - **Confidence chips.** "High" is no longer blue, a colour that means AI everywhere else. "Low" is the one that stands out, in ink with a stronger border, since it's the rating a careful reader most needs to see.
  - **Measure.** Methods and the fine print are at 62ch (about 70 characters a line, from about 86 and 98). The comparison table keeps the wider column, so it doesn't scroll.
  - **Phones held sideways.**
    - Ring labels: when two would sit closer than 0.4 of a label's height, "Professional" moves across the top spoke on the pinned chart (360×640, 667×375, 844×390), and it's left out of the closing picture, which keeps that side for AI's score. At 390 and 414 wide all three still fit on one side.
    - The closing picture, on screens that are wide and under 480px tall: the heading goes above, and the caption sits beside the chart. At 667×375 the chart is 352×276px, up from 225px tall, and the picture, caption and byline share one screen (the byline was 29px below it). At 844×390 the chart is 366px tall.
  - **The trade-off:** the skip line costs 20px on phones, so the gap above the pinned chart went 12 → 6px there. Step 0's heading ends at 657px at 390×664 (inside the screen), but at 360×640 it now ends 13px below the fold. The card's top edge still shows.
  - **Checked:**
    - 360×640, 390×664, 414×736, 667×375, 844×390 and 1440×900, light and dark.
    - Keyboard: tab order from the top, the arrows, Home and End, Enter and Space, and Tab out to the note's link and back.
    - The slider by keyboard, a full Play run (the stacked figure kept one height, 398px and 403px), and step 1 → 2 → 1 → 2 with "Professional" on either side.
    - No console errors. The detector shows only the 7 known false positives.

- **Layout: the objection's contrast.** The four equal numbers (70.9%, 20.8%, 17 h / 3 h, −19 points) were the "hero metric" layout, in four different units, with their meaning in muted 14.5px sans captions.
  - **The one contrast leads.** 70.9% of single tasks and 20.8% of whole projects are drawn as two bars on one 0–100% scale, in the chart's colours for AI (the legend swatch's fill and edge). A mark at half is labelled once, since the prose says "most of the time" and "mostly falls short".
  - Each number leads its own sentence ("70.9% of **single**, well-specified work tasks…"), set in ink serif at 1.06rem instead of the muted captions. "Single" is now bold, to match "whole".
  - **The other two are findings, not display numbers.** They became two prose paragraphs with plain-words lead-ins: "The longer the task, the less reliable." (METR) and "The edge is invisible from inside." (the jagged-frontier study; that sentence moved from the end to the front). The numbers are unchanged and stay in the text. "17 h / 3 h" meant nothing until you read its caption.
  - **No numbers or claims changed.** The citations run in the same order, [23]–[29].
  - **The judgment call:** drawing GDPval and RLI on one scale says the two are comparable. The prose already said so ("Judged task by task… Judged on whole projects…"), and each row's sentence says exactly what was measured.
  - **Sizes:**
    - At 1440×900 the numbers are 48px, the bars 604px wide, and the sentences 56ch.
    - On phones the number and bar share a line, and the sentence runs full width under them.
    - `GPT-5.2` no longer breaks at its hyphen (a new `.nowrap` class).
  - **The cost: the section is taller.** At 1440×900 it's 674px, up from 370, because four columns became one. At 390×664 it's 863px, up from 785.
  - **Checked:**
    - 1440×900 light and dark, 844×390, 768×1024, 390×664 and 360×640 dark, with no sideways scroll.
    - Screen-reader order: each number is read before its sentence, and the bars are hidden from screen readers.
    - No console errors. The detector shows only the 7 known false positives.

- **Hosting: GitHub Pages, public repo.** Live at https://ivanlay.com/agi/, from https://github.com/bigintersmind/agi.
  - `.github/workflows/deploy.yml` uploads `site/` as it is on every push to `main`, so every commit here republishes the page. The repo's Pages source is "GitHub Actions".
  - The address comes free: `bigintersmind.github.io` carries the ivanlay.com domain, so every project repo with Pages is served under it. `bigintersmind.github.io/agi/` redirects there. Renaming the repo would change the address, and Pages doesn't redirect the old one.
  - **Skimmed before going public:** all 15 commits, every file ever tracked, and the history for keys, tokens, passwords and personal details. Nothing sensitive. Commits carry ivan.lay@gmail.com, which the public `bigintersmind.github.io` repo already shows. Two files show the local path `/Users/ivanlay/…` (a critique snapshot, and this file's detector command, now `~/`). The README's link to the claude.ai prototype was private, so it now just says so.
  - **Sources fine print (Decision 3):** "research folder" links to the repo's `research/`, and "Corrections welcome on GitHub" links to its issues. README and PRODUCT.md record the hosting and the channel.
  - **Checked live:** the served `index.html` and `data.js` match the commit byte for byte. At 1440×900 and 390×664, both fonts load, the chart draws, all 77 sources and 114 citation links render, there's no sideways scroll, and no console errors or failed requests.

- **Content update, December 2026.** Ivan asked for the page to catch up with what had happened since September: the math results, the labs' reports of AI speeding up AI research, and METR's new numbers. The evidence is in `research/07-update-2026-12.md`.
  - **Six placements moved.** Math 3.0 → 3.5, Reasoning on the spot 1.3 → 1.8, Long projects 0.45 → 0.7, Learning on the job 0.2 → 0.25, Vision 0.75 → 0.8, Physical skill 0.2 → 0.25. The other eight stayed put. Confidence is now 4 High, 8 Medium, 2 Low.
    - Learning on the job and Physical skill share a value on purpose, so "Weakest link only" names both.
    - One generated line changed its words: "Weak spots count more" now reads "a little above a capable adult" (1.26; it was "about", at 1.13).
  - **The nine factual flags are settled,** and about a dozen other slips in the September copy are fixed (`research/07`, sections 4 to 7).
  - **Page copy.**
    - The last caption is the three Millennium Prize proofs. It replaces the Erdős conjecture, which stays in the timeline.
    - "Each time, the feat stopped counting as intelligence" is gone, since it isn't true of 2026's math. The section now says the bar is moving from solving to understanding, and gives Mark Braverman's defense of that.
    - The objection's two bars come from one source and one measure now: 82% of jobs under 15 minutes finished with nobody stepping in, 13% of those over a week. Single tasks against whole projects can't carry the objection any more (84.9% against 52.9%), so those two became the finding "The gap is closing".
    - A new finding, now the strongest objection: AI often can't tell when its own work falls short.
    - "So, is it AGI?" no longer leans on a test whose published scores stop at GPT-5. It says which meanings of AGI AI has passed and which it hasn't.
    - A new closing paragraph on the pace: the clock example, METR's doubling time, and both labs' reports that AI is speeding up their research. It says neither claims AI can do that work alone.
    - Methods has a "What moved since September 2026" item, and says where the page departs from the authors of the ladder it borrows, who set an AI's level by its weakest ability.
  - **Code.**
    - With the cap on, an average just short of the capable-adult rung now reads "below" it, never "about" it (`cappedWords()`). It's 0.845 now, 0.005 short of the old wording flipping.
    - The closing caption adds "Close in score, very different in shape." while AI's score is within half a rung.
    - **"Professional" now sits left of the top spoke at every size.** On the right it covered AI's point for reading and writing, and at 3.5 it covered Math on 390px and 430px phones. In the closing picture it gives way to "AI's score" when there isn't room for both (390px and narrower, and 667×375).
  - **Checked:**
    - Every source key resolves (117 sources, 171 citation links), and every number on the page appears in the research notes.
    - No source link is dead. Twelve go to sites that refuse scripts (Nature, Science, JAMA and others), so a person has to click those.
    - 1440×900 light and dark, 768×1024, 390×664, 360×640 dark and 844×390: no sideways scroll and no console errors. Also a full Play run, every chip, dial setting and ability note.
    - Label positions on ten sizes from 320 to 1440px. No label covers a point on upright screens from 390px up. On smaller charts (360px, and phones held sideways) two labels touch a point in step 1 without hiding it. 320px still has overlaps, as before.
    - The detector shows only the 7 known false positives.
  - **Not checked again at this point:** older figures that didn't change, such as *The Great Gatsby*, reading and typing speeds, and the timeline before 2016. (Checked later the same day; see "The factual pass is finished".)

- **Three-judge scoring, December 2026.** Ivan asked for models from other makers to score the abilities too, so the page rests on some form of consensus instead of one model's judgment. The full record is `research/08-three-judges.md`. It replaces the six placements and the confidence counts in the entry above.
  - **How it worked.** Claude Opus 5.6, GPT-6.3 Astra and Gemini 4 Neon each placed all 14 abilities at all five dates, alone. Then each saw the others' numbers and reasons, without names, and placed them again. The page uses the middle number every time, by a rule fixed before any scores came in.
  - **The result.** All 14 count as agreed: the middle number sits inside every judge's own range. Working memory is the loosest, with judges from 1.4 to 2.3.
  - **It's more generous to AI.** 12 of the 14 December values went up, and languages and coding came down slightly. Confidence is now 2 High, 10 Medium, 2 Low.
  - **Generated lines that changed:**
    - Everything counts: "about professional level" (it was "a little below").
    - Weak spots count more: "a little below professional level" (it was "a little above a capable adult").
    - Weakest link only: held down by physical skill alone.
    - The capped line read "below a capable adult" at all five dates, so its words didn't change during Play. (The page reviews changed that; see the next entry.)
  - **The evidence follows the numbers.** 19 new sources, mostly for the early dates and for vision, working memory and learning. Eight verdict lines are rewritten.
  - **Lines that were one-sided are fixed:** the board game (AI started higher, with less room to improve), Epoch's test on its own work (none met the staff standard, but the best averaged 82% of it) and robots on tasks with several steps.
  - **"Easy for you, hard for AI"** swaps two items. "Getting better with practice" is now "Keeping what you learn", and impossible physics gives way to reading a scene at a glance (people 93%, best AI 54%).
  - **Methods** now says how the placements were made, what counts as AI, and that our AGI-test view is well above the published one, with three reasons.
  - **Checked:**
    - Every source key resolves (134 sources shown, 194 citation links), every number on the page appears in the research notes, and all 19 new links work.
    - 1440×900 light and dark, 768×1024, 390×664, 360×640 dark and 844×390: no sideways scroll and no console errors. Also a full Play run, and every chip, dial setting and ability note.
    - No label covers a point from 390px up. On smaller charts "Capable adult" touches Math's point in step 1 without hiding it. 320px still has overlaps, as before.
    - The detector shows only the 7 known false positives.

- **Page reviews by Astra and Neon, December 2026.** Fresh GPT-6.3 Astra and Gemini 4 Neon delegates each reviewed the whole page at `c570dd6`, separately, without changing it. Astra raised 16 findings and Neon 12. Claude checked each at its source, and all but a few suggestions are in. The record, with what wasn't taken up and why, is `research/08-three-judges.md`, section 11. Both would stand behind the page with their findings fixed. No placement moved.
  - **The first line now moves during Play:** "below" for 2022 to 2024, then "just below" for 2025 and December 2026. The words change at 85%, like the page's other wording (`cappedWords()`).
  - **Every test names its leader.** Before, Claude's top scores were named and most of OpenAI's and Google's weren't.
  - **The unfair memory comparison is gone.** It set a Google model from February against an OpenAI one from September, at different lengths. The page now uses a test Google ran on several makers' models.
  - **Work inside Google** now says that another Gemini model did the judging, and no longer says that a person had to step in.
  - **Methods** links to every judge's numbers.
  - **Claude leads 13 of the page's figures, not eight** as the notes first said. All are listed in `research/07` and `research/08`, and each was checked by at least one other maker's model.
  - **Smaller corrections:** what the 89.8% expert mark on MMLU is, how Humanity's Last Exam changed, how small some human samples are, who got the perfect 2026 Olympiad scores and who says so, and others listed in the notes.
  - **Checked:**
    - Every source key resolves (139 sources shown, 201 citation links), and every number on the page appears in the research notes.
    - Same sizes as the entry above, plus a full Play run and every chip, dial setting and ability note on desktop and phone: no sideways scroll and no console errors. The detector shows only the 7 known false positives.

- **Published, December 2026 (`d3f8a39`).** The content update, the three-judge scoring and the review fixes went live together, by a fast-forward of `main`.
  - **Fewer caveats.** Ivan felt the page carried more disclaimers than it needed. The rule, now in PRODUCT.md: a caveat stays only if a reader would get the number wrong without it, and it's said once. About a dozen were cut. `research/08`, section 11, lists the ones that now live only in the notes.
  - **How the page was made** is one line in Methods: Ivan made it with Claude, which gathered the evidence and wrote the text, and models from OpenAI and Google checked it.
  - The closing line no longer calls the page a prototype.
  - **Checked live:** the served `index.html` and `data.js` match the commit byte for byte. At 1440×900, 390×664 and 360×640 dark: 139 sources and 200 citation links render, with no sideways scroll and no console errors. A full Play run works on desktop and phone, and the Methods link opens.

- **The factual pass is finished, December 2026.** Between them, the two page reviews covered every row, and the older figures left over were read at open copies of their sources. All were right. One citation wasn't: the ENIAC page didn't contain its number, so the timeline now cites one that does. AtCoder gains an open source next to the paywalled one. Details are at the end of `research/08`.

## Next, in order

The page is live, and nothing on the factual side is holding up sharing it.
1. **Share it**, when Ivan's ready.
2. Suggested, not required: a third `/impeccable critique`, to score the page with the closing picture, both polish passes, the objection's layout and the new copy in place.
3. **Expect to do this again by spring.** Results are arriving within weeks of each other. The first to go stale will be the freelance projects, METR's task length, the robot-arm figures and the status of the three proofs.

## Decisions waiting on Ivan

Decided 2026-09-25, when shaping the closing picture:
- **Placement:** a closing figure at the end, after the objection's numbers, rather than a seventh pinned step. The objection is heard before the verdict.
- **The claim:** AI against a capable adult on all 14 abilities, with AI's score ring at "Weak spots count more". No sketched person.
- **Scope:** the picture plus the two "Easy for…" lists, which move into the closing. The stat row waited for its own pass, now done (see Done, "Layout: the objection's contrast").

Decided 2026-09-25, in the second clarify pass:
- **The first number.** The capped view gives ladder words, not our own percentage. At both published dates, ours and the published scoring gave the same words. (Since the page reviews ours reads one step higher at both dates, and Methods says so.)
- **Math placement** in Sept 2026: 3.2 → 3.0 ("about the best humans"), matching the text and research note 01 §1.3.
- **Mismatches between numbers and words:** each goes to the reading that flatters AI less. Long projects 0.5 → 0.45, so it reads "well below" as written. Hearing's text changed from "Near a capable adult" to "Below a capable adult, and closing in", and its 0.8 is unchanged.

1. ~~**Dial treatment.**~~ Decided 2026-09-24: circles, with a ring for AI only. Built; see Done.
2. ~~**Nine factual flags from the `data.js` pass.**~~ Settled 2026-12-26; the answers are in `research/07-update-2026-12.md`, section 6. As they stood:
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
3. ~~**Corrections channel.**~~ Decided 2026-09-25: GitHub issues on the public repo, and "research folder" links to `research/` there. Done; see Done, "Hosting". Issues need a GitHub account, which many non-technical readers won't have. An email address would be friendlier, if Ivan wants one public.
4. ~~**Hosting and a remote repo.**~~ Decided 2026-09-25: GitHub Pages from a public repo, at https://ivanlay.com/agi/. Done; see Done, "Hosting".
5. ~~**Section labels above headings.**~~ Decided 2026-09-24: remove them all, folding the two that carry meaning into the text. Done in polish.
6. ~~**Navier–Stokes in the first-viewport caption.**~~ Superseded 2026-12-26: the caption now covers all three Millennium Prize proofs.
7. ~~**PLAN.md's thesis paragraph.**~~ Updated 2026-12-26 to match the confirmed stance: argue the thesis, fairly.
8. **Still open from PLAN.md:** the name, and the person presets (and whether "place yourself" is worth building).
9. ~~**Uneven bands in the score-line words.**~~ Decided 2026-09-24: finer steps with the same bands on every rung. Done in polish.
10. ~~**Say who did the December research?**~~ Decided 2026-12-26: no disclaimer. Instead, models from OpenAI and Google scored every ability alongside Claude, and the page uses the middle number. Methods says so in neutral words; see Done, "Three-judge scoring". Methods also has one line on how the page was made (see 12).
11. ~~**The ICPC source.**~~ Done 2026-12-26. Ivan opened ICPC's own page and it confirms the 12 out of 12, so the page now cites it instead of The Decoder. ICPC also says the AI wasn't held to the teams' limits, so the wording says it was a separate experiment with looser rules.
12. ~~**Say that Claude wrote the page?**~~ Decided 2026-12-26: yes, in one line of Methods, with no other disclaimers about it. The byline stays Ivan's.

## Open questions from the critique

These are worth deciding before or during polish. None of them is scheduled yet.
- Should the first viewport teach the ladder (capable adult → professional → best human → beyond) before any AI shape appears?
- "Frontier AI" is a best-of-labs composite compared against single people. Should the default comparison be "the best human at everything", the only like-for-like human (AI reached 56% of it in September 2026 and 68% in December, after the three-judge scoring)?
- ~~Should the page open with Hendrycks' published AGI-test score (57% for GPT-5) instead of our own 84%?~~ Decided 2026-09-25: neither number leads. The capped view gives ladder words.
- ~~The first line stays the same during Play. Should December 2026 say "just below" instead?~~ Answered 2026-12-26: yes. Both page reviewers said so, and it now reads "just below" for 2025 too.
- ~~The objection pairs a Dec 2025 figure (70.9%, single tasks) with a Sept 2026 one (20.8%, whole projects). Is there a newer single-task figure?~~ Answered 2026-12-26: 84.9% (GPT-5.5, April 2026), the last on that test. The bars now come from one source, so the mismatch is gone.
- ~~If a reader screenshots one thing to share, today it's the "Easy for you / Easy for AI" lists. What would make it the chart?~~ Done 2026-09-25: the closing picture is built to be screenshotted, with its title, author and date under it.
- Should the four extras stay grouped between Speed and Knowledge, or be spread among the ten? Grouped (as now), step 2's move opens one gap for them and shows exactly what was added. Spread, the 14-ability shape looks less like a block of hand-picked additions, but it changes every 14-ability view, including the closing picture. The animate pass kept them grouped.
- **Play on the first phone screen.** When stacked, the time row (Play, slider, year) could move out of step 0's card and into the chart's caption, where Play controls what's pinned above it. Play would then be on the first screen, and step 0's card would fit under the chart. The cost: 14px less room for cards in every other step, and during a first-screen Play the year's milestone text is still below the fold. The adapt pass left it in the card.
- Should each "Easy for…" list item be tagged with the ability it belongs to, so it points at its spike or dent on the chart? Most map cleanly: reading a scene is Vision, tidying a stranger's home is Physical skill, and the novel in 22 seconds is Speed. Two don't: "Knowing when your work isn't good enough" and "Diagnosing from a written case". The mapping is a placement, so it's Ivan's call.

## How to resume

- **Serve the page:** `python3 -m http.server -d site`. When checking with Playwright, disable the browser cache first (CDP `Network.setCacheDisabled`), or it serves stale `index.html` and `data.js`.
- **After editing `data.js`:** check that every source key exists in `SRC` (`cite()` shows nothing, with no error, for a missing one), and re-read the generated lines: the score line in every step, chip and dial setting, and the closing caption. `research/08`, section 2, lists what they should say.
- **Product context:** `PRODUCT.md` is the product record. There's no `DESIGN.md`, so the current CSS is the visual authority.
- **Detector check:** after a block, run `~/.claude/skills/impeccable/scripts/impeccable detect --json site/index.html`. Seven findings are known false positives: 6 `cramped-padding` on `.step-card`, and 1 `repeating-stripes-gradient` on the "Beyond any human" legend swatch.
- **Finishing a block:** commit it, move it to **Done** above, and update this file. Pushing to `main` republishes the live page, so push only what's ready to be seen.
