# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary reader is a curious non-expert. They hear "AGI" in the news, have no technical background, and usually arrive through a link someone shared. They want to understand where AI stands compared with people without first learning the benchmarks.

Skeptics are the credibility check, not the audience. The page must hold up for a hostile reader who opens every source and questions the method, but it is not written to them.

## Product Purpose

A public explainer about jagged intelligence: AI and humans each have an uneven capability profile, and each finds easy some things the other finds hard.

The page has one job (docs/PLAN.md). It should give the reader one "aha": **measured by the whole shape of what it can do rather than its weakest point, AI is already a mind comparable to ours, and it's shaped very differently.**

Supporting intents (README.md):

1. Both minds are jagged.
2. "AGI", meaning matching humans everywhere, is a useful yardstick, mostly an economic one, but a misleading way to judge capability.
3. Frontier AI has come a long way, in mathematics for example, and we have already normalized many superhuman abilities.
4. Every claim is sourced, the chart method is explained, and the strongest objections get a fair hearing.

Success means the reader leaves with the aha, and a close, skeptical reading can't dismiss it on method or sourcing.

## Positioning

Most AGI talk asks whether AI can stand in for a person at everything, which scores AI by its weakest point. This page measures the whole shape instead, and builds the comparison so it is hard to attack:

- **Outside axes.** The ten core abilities are the domains of Hendrycks et al., "A Definition of AGI" (2025), so the author didn't pick them. Four marked extras cover what that test leaves out: two where AI leads and two where it doesn't.
- **A human-anchored scale.** The rungs are capable adult, professional, best human, and beyond any human, adapted from DeepMind's Levels of AGI.
- **People are jagged too.** Real people are shown as presets, not as a perfect circle.
- **Totals are generalized means, not polygon areas.**
- **One dial holds the argument.** It runs from "everything counts" to "weakest link", so the thesis and the strongest objection share one honest control.

Every placement is labeled as a judgment call, with a confidence rating and the evidence behind it. Since December 2026 each is the middle of three judgments, by AI models from Anthropic, OpenAI and Google (`research/08`).

## Operating Context

- Read in a browser in one sitting, usually after following a shared link.
- A scrollytelling piece. A pinned chart changes one idea per step: take the ceiling off, count what the test leaves out, nobody is a circle, flip the ruler, where it still breaks. Plain sections follow: superhuman things we stopped noticing, easy for one mind and hard for the other, the strongest objection, the closing, the evidence table, methods, and sources.
- *Inferred from code:* the current layout handles both phone and desktop, and on phones the chart pins to the top half of the screen. Nobody has measured how readers split between the two.
- The content is dated. It describes AI as of December 2026, with a time slider back to late 2022. Claims go stale within months: between September and December 2026, one of the six "hard for AI" examples stopped being true and all 14 placements moved, partly because they're now scored by three judges.

## Capabilities and Constraints

- **Static site with no build step.** `site/index.html` holds layout, chart and scroll logic. `site/data.js` holds all data: `AXES`, `PEOPLE`, `MILESTONES`, `TIMELINE`, `SRC`. There are no dependencies beyond Google Fonts, and any static server can serve `site/`.
- **14 abilities.** Ten core: Knowledge, Reading & writing, Math, Reasoning on the spot, Working memory, Learning on the job, Recall without inventing, Vision, Hearing & speech, Speed. Four extras, off by default: Languages, Coding, Physical skill, Long projects.
- **Five points in time:** late 2022, 2023, 2024, 2025, Dec 2026.
- **Person presets:** a capable adult, an ER doctor, the best mathematician alive, and the best human at everything. All except the capable adult are illustrative sketches, not measurements.
- **Interactions:** a play button and time slider, person presets, the weakest-link dial, abilities that open to show their evidence, and a table with the same data and no radar.
- **Terminology:**
  - "Jagged" describes an uneven capability profile.
  - "Capable adult" is the ring AGI tests measure against.
  - "Beyond any human" is ability no person has.
  - "Frontier AI" means general-purpose AI built on language models, at its best public result from any lab at each point in time, with whatever was built around it. For physical skill, any robot run by learned AI counts.
  - "The AGI test" is the capped scoring of Hendrycks et al.
- **Open decisions:**
  - The name. "Two jagged minds" is a working title.
  - The final person presets, and whether "place yourself" is worth its complexity.

## Brand Commitments

- **Signed by Ivan Lay, by name**, with a way to send corrections: the repo's GitHub issues, linked from Sources. Hosted on GitHub Pages at https://ivanlay.com/agi/, from a public repo, so the research notes are readable too.
- **Stance: argue the thesis, fairly.** The page takes the position that the whole shape is the better question. It gives the weakest-link objection its strongest form, with real numbers.
- **Voice, from the current copy:** plain words for non-experts, short sentences, and no hype. Claims are hedged exactly as far as the evidence warrants. A caveat stays only if a reader would get the number wrong without it, and it's said once; the rest goes in the research notes. Citations are inline and numbered.

## Evidence on Hand

- `research/01`–`08`: research notes covering trajectories, human baselines, placements, skeptic caveats, AGI definitions, and a milestone fact-check. 01–06 are current to 2026-09-24. 07 brings them up to 2026-12-26 and corrects them where it says so. 08 holds the current placements and how three AI judges reached them.
- `site/data.js`:
  - the full source list with URLs;
  - for each ability, evidence items tied to sources and a confidence rating (2 High, 10 Medium, 2 Low).
- Headline figures, all sourced in `data.js`:
  - computer-checked proofs of three Millennium Prize Problems, with none peer reviewed and no prize awarded;
  - inside Google, 82% of jobs under 15 minutes finished with nobody stepping in, against 13% of those over a week;
  - GDPval 84.9% of single tasks and RLI 52.9% of whole projects;
  - METR's 40-hour task length (range 13 to 2,645), doubling about every 3.6 months;
  - 37% of AI work reports with a false or unsupported claim;
  - experts' 8.6% and forecasters' 2.3% odds of Olympiad gold by 2025.
- **Absent:** testimonials, reader feedback, press, analytics, expert endorsements, author credentials, and any check of the placements by a person. Never invent any of them, and never add a number or claim that doesn't trace to a source in the research notes.
- **Under review:** several 2026 results, above all the three Millennium Prize proofs. The Clay Institute calls the Riemann proof "a moment of enormous historic significance" but has awarded no prize, and none of the three is peer reviewed.
- The original claude.ai prototype is retired. `site/` is the only copy.

## Product Principles

1. **One aha, earned.** Every section serves the single idea; material that doesn't gets cut.
2. **Argue, fairly.** State the position plainly, and put the strongest objection in front of the reader with its best numbers.
3. **Every number traceable.** No claim without a source. Every placement shows its confidence and opens to its evidence. Uncertainty is stated, not hidden.
4. **Defensible over persuasive.** When a more striking presentation would be easier to attack, such as areas, hand-picked axes, or a perfect-circle human, choose the defensible one and explain why.
5. **Plain words first.** A non-expert should never need to know a benchmark's name to follow the argument.

## Accessibility & Inclusion

No formal standard set. PLAN.md commits to one thing: all chart data is also available as a plain table without radar geometry, for readers who can't or won't read the chart.
