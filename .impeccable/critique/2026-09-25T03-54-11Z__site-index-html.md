---
target: site/index.html
total_score: 28
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
target_identity: "file:/Users/ivanlay/Documents/GitHub/agi/site/index.html"
target_fingerprint: "sha256:99595fed1ca5dd6495536b65e1ae6e1562ac38cbbbffe913aa35ca6abeae3cce"
target_path: /Users/ivanlay/Documents/GitHub/agi/site/index.html
timestamp: 2026-09-25T03-54-11Z
slug: site-index-html
closed: true
---
Method: dual-agent (A: design review in own Playwright tab · B: detector CLI + headless rendered-URL scans; Chrome overlay unavailable, extension not connected)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Active card, Play/Pause, year, pressed chips, announcements work; no "step 3 of 6" |
| 2 | Match System / Real World | 3 | "AGI tests" in step 0, AGI defined only in closing; "rung" hard in step 4 |
| 3 | User Control and Freedom | 3 | Evidence ↓ / Back ↑ restores scroll and focus; time slider only in step 0 |
| 4 | Consistency and Standards | 2 | Score unit switches 84% → rung words at step 1; Math text "at the level of the best humans" vs dot beyond any human |
| 5 | Error Prevention | 3 | Table + "averages, not areas" guard radar misreading; first number invites one |
| 6 | Recognition Rather Than Recall | 3 | Legend changes per step; flip and unit switch lean on memory |
| 7 | Flexibility and Efficiency | 2 | 10–14 chart buttons before Play in Tab order; no skip/jump links |
| 8 | Aesthetic and Minimalist Design | 3 | Calm; post-step-5 sections generic; hatch barely visible (0.2 opacity) |
| 9 | Error Recovery | 3 | Plain no-JS / data.js-failed notes with recovery |
| 10 | Help and Documentation | 3 | Strong Methods, confidence, theirs-vs-ours; "Balanced" unexplained at the dial |
| Total | | 28/40 | Good (70%) |

H9 scored this run (n/a in the first run): the harden pass added failure states with recovery.

## Design Specificity Verdict
Chart grammar is authored for the argument: capped zoom makes "tests stop at the amber line" physical; amber fill masked to where people lead AI; flipped ruler; haloed score ring; weakest abilities turn blue. The frame is category-standard scrollytelling (pinned figure left, dimmed cards right, serif + grotesk on grey), and after step 5 the page reverts to generic modules (dotted timeline, two lists, four-up stat row, prose-only closing, accordion) that abandon the two-shapes language. Missed: a closing picture of the two minds.

Detector: CLI 7, all false positives (6 cramped-padding on .step-card: static scan mixes breakpoints; 1 repeating-stripes on the "Beyond any human" data swatch). Rendered 1280×800: 88; 390×844: 80. undersized-ui-text ×78 = citation links 9.5–9.9px in 14–14.5px text (real, low; missed by review). line-length ×8 = .methods li/p ~86 chars, p.fine ~98 (72ch/80ch measure "0"; real, mild; missed by review). first-viewport-column-overflow (sticky layout) and tight-leading (exactly 1.3) = false positives. No overlay: Chrome extension not connected.

## What's Working
- Masked amber fill + capped zoom: the chart makes the story's turns with no chrome.
- The dial names its culprits ("held down by learning on the job and physical skill"): the objection's best form inside the thesis chart.
- Traceability: evidence + confidence per ability, Back to the chart restores place and focus, Methods shows ours beside the published scores.

## Priority Issues
1. [P1] First number is the least defensible, and its unit changes after it. "84% … by our count" is the page's generous re-scoring (own table: 69% ours vs 57% published for 2025; Speed 10 vs 3). Screenshots read "AI = 84% of a human"; step 1 switches to rung words so the two can't be compared. Fix: rung words in step 0 too; show or lead with the published figure. Command: /impeccable clarify
2. [P1] The aha is never shown as a picture. The pinned story ends on "Weakest link only: well below a capable adult"; the thesis arrives as text after a second telling of the objection (stat row). Best sentence lives in the 15px score line (step 3). Fix: a final pinned step / closing figure "Two jagged minds": AI and a real person side by side, dial at Balanced, aha sentence set large. Command: /impeccable shape
3. [P1] Skeptic holes. Math drawn at 3.2 (beyond any human) but its Sept 2026 note says "At the level of the best humans" and the table's screen-reader text says "beyond any human" (data.js ~line 125). Borderline: Long projects 0.5 ("below" vs text "well below"), Hearing 0.8 ("below" vs "Near a capable adult"). Presets carry the strongest comparison but are called sketches only in Methods. Methods doesn't address averaging a ranked ladder. Fix: reconcile Math (overlaps factual-flag decision); label presets "sketch" on chips/legend; one Methods line on the scale's limits. Command: /impeccable clarify
4. [P2] Step 2 loses track of the spokes: draw() skips the tween when the axis count changes (cur.ai.length !== ai.length), so all 10 spokes jump angle; the 4 extras sit adjacent; "the average barely moves" rests on an unchanged line. Fix: animate new spokes in from 0; spread or flash the extras. Command: /impeccable animate
5. [P2] Phone first screen has no instruction, and the pinned caption causes jumps. 390×664: step-0 card at 600px, Play at 824px. Figure grows when the score line wraps: tapping a chip jumped the page 47px. Steps 0 and 4 still overflow the space under the chart. Fix: reserve caption height on phones, shorten the gap before step 0, trim the two long cards. Command: /impeccable adapt

## Persona Red Flags
- Jordan: "AGI tests" before AGI is explained; "84%" reads as the conclusion; "hatched outer band" barely visible; step 4 rungs; "Balanced" unexplained.
- Casey: no Play/instruction in first screen; ~280px for cards; 47px jump on chip tap; dial at the bottom edge when step 5 starts.
- Sam: 10–14 chart buttons before Play; no arrow keys between abilities; dimmed inactive desktop cards ~2:1; values only in the table far below.
- Dana: generous 84% leads; Math text vs placement; invented mathematician carries the aha; averages over a ranked ladder; author-chosen extras clustered; Low confidence quiet grey vs High blue; research folder and corrections have no link.

## Minor Observations
- Citation numerals 9.5–9.9px in 14–14.5px text (detector).
- Methods ~86 chars/line, fine print ~98 (detector); 62ch fixes both.
- Table header scale has no label for the hatched band.
- Time-slider scrubbing draws in-between shapes labelled with the rounded year.
- Source numbers jump [44] → [75] in Methods (collapsed table rows numbered first).
- Four-up stat row is the generic hero-metric pattern; meaning sits in muted 14.5px captions.
- Dark mode solid: muted 6.95:1, links 6.61:1.

## Questions to Consider
- If the aha is "comparable, shaped differently", why does the pinned story end on "well below a capable adult"?
- Why is the first number a stranger sees our own re-scoring rather than the published test the page cites?
- Would you keep the mathematician comparison if a mathematician disputed two of its invented numbers?
- Could the later sections use the chart's own language, e.g. "Easy for one mind" items pinned onto the flipped radar?
