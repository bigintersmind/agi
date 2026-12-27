# Two jagged minds

A public explainer about jagged intelligence. AI and humans each have an uneven capability profile. The usual AGI question ("can AI match a person at everything?") scores AI by its weakest points and ignores where it already beats us.

Live at https://ivanlay.com/agi/, published by GitHub Pages from `site/` on every push to `main` (`.github/workflows/deploy.yml`).

The original prototype was a private claude.ai artifact.

## Intent

1. Show non-technical readers that AI and humans are both jagged, and that each finds easy some things the other finds hard.
2. Show that "AGI" (matching humans everywhere) is one useful yardstick, mostly an economic one, but a misleading way to judge how capable these systems are.
3. Show how far frontier AI has come in areas like mathematics, where it now outdoes the best humans at proving things, and how many superhuman abilities we've already normalized and stopped noticing.
4. Stay credible to skeptics: every claim is sourced, the chart method is explained, and the strongest objections get a fair hearing.

## Layout

| Path | What |
|---|---|
| `research/01-math-coding-science.md` | Math, coding, science: trajectories, human baselines, placements |
| `research/02-knowledge-language-speed.md` | Knowledge, languages, speed, writing, medicine |
| `research/03-human-advantages.md` | Where humans still lead (and where that has changed) |
| `research/04-normalized-superhuman.md` | Timeline of normalized superhuman feats, AI effect, public perception |
| `research/05-agi-framing.md` | Jaggedness, AGI definitions, counterarguments, chart methodology |
| `research/06-milestones-2025-2026.md` | Fact-check of slider milestones, including Navier–Stokes |
| `research/07-update-2026-12.md` | What changed from 24 September to 26 December 2026, with corrections to earlier notes. Read this first |
| `research/08-three-judges.md` | Where the placements come from: how AI models from Anthropic, OpenAI and Google scored every ability, where they still differ, and what their reviews of the page changed |
| `docs/PLAN.md` | Story structure, chart methodology, open decisions |
| `docs/BACKLOG.md` | Remaining design work in order, decisions waiting on Ivan, how to resume |
| `PRODUCT.md` | Product record: reader, stance, positioning, constraints, evidence |
| `site/index.html` | The page: layout, chart and scroll logic |
| `site/data.js` | All chart data, evidence and sources |
| `.github/workflows/deploy.yml` | Publishes `site/` to GitHub Pages |

## Viewing

The published page is at https://ivanlay.com/agi/. To view it locally, serve the `site/` folder with any static server, for example `python3 -m http.server -d site`, then open http://localhost:8000. There is no build step and no dependencies beyond Google Fonts.

## Editing the data

All chart data is in `site/data.js`: the `AXES`, `PEOPLE`, `MILESTONES`, `TIMELINE` and `SRC` arrays. Each axis carries its five AI placements (late 2022, then the ends of 2023, 2024, 2025 and 2026), a confidence rating, and evidence with source keys.

The words in the score lines and the closing caption are generated from the placements, so changing one can change the page's sentences. A source key that isn't in `SRC` shows no citation and no error, so check the keys after an edit.
