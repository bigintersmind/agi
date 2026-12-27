# Plan: Two jagged minds

## The page's single job

Give a non-technical reader one "aha": **measured by the whole shape of what it can do, rather than its weakest point, AI is already a mind comparable to ours, and it's shaped very differently.** Do it credibly enough that a skeptic can't dismiss it.

## Thesis, stated so our own sources would agree

The AGI yardstick answers "can it substitute for a person at everything?" How much cognitive capability AI has, and where, is a different question with a different answer. Both questions are legitimate. The page argues that the second is the better one, and argues it fairly: the dial gives the reader both answers, and the strongest objection gets its best numbers.

(Adapted from research/05-agi-framing.md §3 and §5.4.)

## Chart methodology (decided)

The first prototype drew the human and the AI on an arbitrary 0–5 scale and compared polygon areas. That's easy to attack. Area grows with the square of the values, it changes when you reorder the axes, and whoever picks the axes picks the winner.

1. **Axes come from an outside taxonomy.** We use the 10 domains of Hendrycks et al., "A Definition of AGI" (2025), renamed in plain language, with the mapping in the methods note. A separate, clearly marked set of **extra axes** covers things the standard test leaves out: two where AI leads (languages, coding) and two where humans lead (physical skill, multi-day projects). The extra axes start switched off.
2. **The radial unit is a human ladder, not a made-up score.** The rings are *typical adult*, *professional*, *best human*, and *beyond any human* (hatched, because it's a different kind of scale). This follows DeepMind's Levels of AGI (50th/90th/99th/100th percentile) and its 2026 cognitive framework, which places AI along the distribution of human performance.
3. **The human is drawn as a real person, not a perfect circle.** On a human-normed scale, "typical adult" is a circle by construction, and no real person looks like that. The chart offers presets for real kinds of people: a typical adult, a doctor, a software engineer, and the best mathematician alive. It also lets readers place themselves. Every real person is jagged too, which is the point.
4. **Totals are numbers, not areas.** The readouts use a generalized mean of ladder positions.
5. **A compensability dial is the centrepiece.** It runs from "everything counts" (arithmetic mean, the surface-area view) to "only the weakest link counts" (the minimum, the O-ring or AGI-test view). Our thesis and the strongest objection sit on one honest control. (Sources: Fourati 2025; Kremer 1993; Gans & Goldfarb 2026.)
6. **Show the AGI-test cap.** A toggle scores AI the way Hendrycks does, capped at the human line, and hatches the capability it throws away.
7. **Every placement is a judgment call, and says so.** Since December 2026 each is the middle of three AI judges' placements (`research/08-three-judges.md`). Clicking an axis shows the evidence and sources behind it, with a confidence rating. A table under the chart gives the same data without any radar geometry.

## Story structure (v2, after Ivan's feedback)

Above the fold: the chart, the time slider and one caption only. The opening view is zoomed so the capable-adult ring is the edge, which is how AGI tests see AI. Scrolling then changes the pinned chart one idea at a time:

1. Take the ceiling off (the chart zooms out to show ability beyond any human).
2. Count what the test leaves out (the four extra abilities).
3. Nobody is a circle (person presets).
4. Flip the ruler (AI as the circle, people mapped as rungs above or below it).
5. Where it still breaks (the weakest-link dial).

Then the plain sections: normalized superhuman timeline, reverse common sense, the strongest objection, the closing, the evidence table, methods and sources. The claude.ai artifact is retired; the local site is the only copy.

## Story structure (v1, superseded, with its original figures)

1. **Hero:** title, one-line thesis, and the chart. The chart opens on 2026 AI vs a typical adult.
2. **Guided chapters** that set the chart for each step and explain it:
   1. How most people picture it (2022: AI inside the human circle).
   2. Four years later (play the timeline).
   3. How AGI tests score it (the cap).
   4. Nobody is a circle (the best mathematician alive, then you).
   5. What counts? (the dial.)
   6. Outside the test (extra axes).
3. **Superhuman things we stopped noticing:** a timeline from ENIAC (1946) to 2026, with the AI effect quote.
4. **Reverse common sense:** easy for you and hard for AI, next to easy for AI and hard for you, each item sourced.
5. **The strongest objection:** the weakest-link argument in numbers. GDPval (AI matches or beats experts on about 71% of single tasks) against the Remote Labor Index (about 21% of whole freelance projects).
6. **So, is it AGI?** The closing argument.
7. **Methods and sources:** the axis mapping, the ladder, the limits of radar charts, and the full source list.

## Open decisions for Ivan

- The presets for "a real person", and whether "place yourself" earns its complexity.
- The name. "Two jagged minds" is kept for now.
- ~~Where to host it.~~ GitHub Pages, at https://ivanlay.com/agi/.
- ~~A second verification pass on the 2026 claims.~~ Done on 2026-12-26 for everything that had changed. See `research/07-update-2026-12.md`.
