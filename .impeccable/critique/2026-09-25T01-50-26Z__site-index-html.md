---
target: site/index.html
total_score: 23
max_score: 36
na_heuristics: 9
p0_count: 0
p1_count: 5
target_identity: "file:/Users/ivanlay/Documents/GitHub/agi/site/index.html"
target_fingerprint: "sha256:37675e4345a9c95403b8c5112b311d65b92295282c31a393ddd2b2cd11b6d057"
target_path: /Users/ivanlay/Documents/GitHub/agi/site/index.html
timestamp: 2026-09-25T01-50-26Z
slug: site-index-html
closed: true
---
Method: dual-agent (A: design review, Playwright tab · B: detector CLI + rendered-URL scans; Chrome overlay unavailable)

## Design Health Score (H9 n/a: no input can error)

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Dial changes only a text line; chart identical at all 3 stops |
| 2 | Match System / Real World | 3 | First caption jargon ("Lean-checked Navier–Stokes blow-up…"); "1.7×", "+1/−2 rungs" |
| 3 | User Control and Freedom | 3 | "Evidence ↓" jumps ~7,700px with no return |
| 4 | Consistency and Standards | 2 | "Dashed ring" hidden under amber shape; % vs ×; "average, not a person" offered as a person; "Tap" on desktop |
| 5 | Error Prevention | 2 | Ratio of ladder ranks; table scale labels 70–260px from ticks |
| 6 | Recognition Rather Than Recall | 2 | Ring meanings only in Methods/under table; timeline dots unkeyed |
| 7 | Flexibility and Efficiency | 2 | No skip link / jump nav to Evidence, Methods, Sources |
| 8 | Aesthetic and Minimalist Design | 3 | Mauve overlap of fills; ~300px dead space under pinned chart |
| 9 | Error Recovery | n/a | No input can fail |
| 10 | Help and Documentation | 3 | Strong Methods/evidence; ring meanings absent where needed |
| Total | | 23/36 | Acceptable (64%) |

## Design Specificity Verdict
Argument-specific interaction and narrative (capped zoom → "take the ceiling off", presets, flipped ruler, one dial for thesis + objection, consistent amber/blue pairing); category-generic visual layer (eyebrow+serif h2 ×7, 4-up stat grid, dot timeline, pills, accordion, pale slate + Newsreader/grotesk). The human ladder is invisible ("1 2 3" at 10.5px). Missed: dial as circles, untested abilities as empty spokes from step 0, closing chart state.

Detector: CLI 7 (6 cramped-padding on .step-card = false positive; 1 repeating-stripes advisory on "beyond any human" legend swatch = false positive). Rendered desktop 147 / mobile 85: undersized-ui-text 78 = citation links [n] at 9.5–10.2px (real as tap targets); line-length 62 = evidence bullets/.where ~146–149 chars (real, missed by review); kicker-above-heading 6 (agrees; "Sources/Sources"); first-viewport-column-overflow (false positive, sticky); tight-leading (rounding artifact). No overlay: Claude in Chrome extension not connected.

## What's Working
- Step sequence maps one-to-one onto the argument; zoom makes the ceiling physical.
- Credibility built in: confidence chips, evidence per ability, "illustrative sketches", Theirs-vs-Ours table, "reported by OpenAI".
- "Easy for you / Easy for AI" pairs: concrete, plain, sourced, colour-keyed. Most shareable content.

## Priority Issues
1. [P1] Chart never names its scale: rings "1/2/3" only (index.html:436–438); "dashed ring" hidden under amber polygon in capped view; flipped view bare "+1/−1/−2". Fix: word labels ≥12px with halo; draw ring above polygon or change copy; flipped labels in rung words. Command: /impeccable clarify
2. [P1] Mobile chart labels ~7px: media rule (line 55) overridden by line 98; tap targets 9–19px; citation links ~10px; `small` computed once (line 425). Fix: reorder rule, 44px hit areas, matchMedia listener. Command: /impeccable adapt
3. [P1] Dial has no visual consequence; readout ungrammatical ("With everything counts,", line 510) and attackable ("1.7×" ratio of ranks). Fix: generalized-mean circles tweened with dial, highlight deciding spokes, rung words, per-stop leads, aria-valuetext. Command: /impeccable shape
4. [P1] The aha is never stated; both closing h2s hedge with "Maybe"; first caption is jargon (data.js:96). Fix: thesis as closing h2/pull line, final uncapped chart, plain-language milestone. Command: /impeccable clarify
5. [P1] Evidence table misaligned (label x=411 vs tick ~670; ticks drift ≤12px), scale only at bottom, tracks aria-hidden, evidence text ~148 chars/line. Fix: fixed columns, full-width track, top scale via x(), visually-hidden row text, ~70ch cap. Command: /impeccable layout then /impeccable harden

## Persona Red Flags
- Jordan: jargon caption; invisible dashed ring; unexplained 1/2/3; step 2 untweened reshuffle; ±rungs; "1.7×"; "−19 pts"; "Tap" on desktop.
- Casey: ~7px labels; 9–19px targets; ~450px text window under 394px chart, chart switches early, ~500px blank scroll; no rotation handling.
- Sam: stray "1 2 3 +1 −1 −2" in SVG name; #axisnote not live; #scoreline aria-live rewritten per frame during Play (line 564); no aria-valuetext; pressed chip 4.26:1; chip border 1.39:1.
- Dana (skeptic): first number (84%) is the page's own generous re-scoring unlabeled; best-of-labs composite vs single people; Dec 2025 vs Sept 2026 figures paired; "1.2× an ER doctor" from an illustrative sketch; no byline/as-of date; research folder unreachable; no corrections channel.

## Minor Observations
- tabular-nums spacing "1 . 7×", "10 . 0" (lines 110, 185)
- Score unchanged step 1→2 unexplained
- Duplicate row subtitles ("Speed / Speed")
- Sticky chart top-pinned on desktop, dead space below
- No <noscript>; all data sections script-rendered
- "Sources" eyebrow over "Sources" h2
- Console: favicon 404 only

## Questions to Consider
- Teach the ladder before showing any AI shape?
- Default comparison "the best human at everything" (like-for-like, 56%)?
- Open with Hendrycks' published number and show where you differ?
- What would make the chart, not the pairs list, the screenshot people share?
