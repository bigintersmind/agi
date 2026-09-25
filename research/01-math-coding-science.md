# 01: Mathematics, coding, and expert science knowledge

Research for "Two jagged minds". Compiled 2026-09-24.

**How to read this file**

- The main quantitative source is Epoch AI's Benchmarking Hub. I downloaded the full dataset on 2026-09-24 from <https://epoch.ai/data/benchmark_data.zip> (CC-BY; cite as Epoch AI, "Capabilities & Benchmarking", <https://epoch.ai/benchmarks>). Unless a row says otherwise, Epoch ran these evaluations itself. They are not lab self-reports. Files ending `_external.csv` in that zip are third-party or lab numbers that Epoch collected.
- A "frontier" value means the best score of any model released on or before that date, taken from that dataset.
- **UNVERIFIED** marks anything I could not confirm against a primary or reputable secondary source.
- Several openai.com pages returned HTTP 403 to my fetcher. Where I quote OpenAI claims, I cite the page URL plus the secondary source I actually read.

---

## Axis 1: Mathematics

### 1.1 Trajectory of frontier AI

| Date | Model / system | Result | Source |
|---|---|---|---|
| 2022-11 (ChatGPT era) | GPT-3.5 | GSM8K (grade-school word problems) 57.1% (5-shot) | GPT-4 Technical Report, Table 2: <https://arxiv.org/abs/2303.08774> |
| 2023-03-14 | GPT-4 | GSM8K 92.0%. Caveat: part of the GSM8K *training* set was in GPT-4's pre-training mix | <https://arxiv.org/abs/2303.08774> (Table 2 and Appendix E) |
| 2023-03-14 | GPT-4 | AMC 12: 60/150 (45th–66th pct). AMC 10: 30/150 (6th–12th pct) | <https://arxiv.org/abs/2303.08774> (Table 1) |
| 2023-06 | GPT-4-0613 | MATH Level 5 (hardest competition tier) 23.0%. OTIS mock AIME 1.1% | Epoch data: <https://epoch.ai/benchmarks> |
| 2024-05 | GPT-4o | MATH Level 5 51.0% | Epoch data |
| 2024-07-25 | AlphaProof + AlphaGeometry 2 (Google DeepMind) | IMO 2024: 28/42, silver-medal level, one point below the gold cutoff of 29. Humans translated the problems into Lean by hand, and some problems took up to 3 days of compute. Tim Gowers and Joseph Myers did the grading | <https://deepmind.google/discover/blog/ai-solves-imo-problems-at-silver-medal-level/> |
| 2024-09-12 | o1-preview / o1-mini | MATH L5 81.6–89.2%. OTIS mock AIME 31–47% (a step change from about 10% before) | Epoch data |
| 2024-12-17 | o1 (high) | MATH L5 94.7%. OTIS mock AIME 73.3%. FrontierMath (v1) 9.3% | Epoch data |
| 2025-04-16 | o3 / o4-mini (high) | FrontierMath v1 up to 24.8%. OTIS mock AIME 84% | Epoch data |
| 2025-05-23 | Human-baseline study | o4-mini-medium scored 22% on a 23-problem FrontierMath subset. Expert human *teams* averaged 19% in 4.5 h (13–26%), and about 35% counting a problem solved if any team solved it | Epoch: <https://epochai.substack.com/p/is-ai-already-superhuman-on-frontiermath> |
| 2025-07-21 | Gemini Deep Think (advanced version) | IMO 2025: 35/42 (5 of 6 problems), **officially graded and certified by IMO coordinators**. Natural language, within 4.5 h per session | <https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/> |
| 2025-07-19 | OpenAI experimental reasoning model | IMO 2025: 35/42, **self-graded** by three former IMO medalists OpenAI hired. Not certified by the IMO | Summary with quotes: <https://thezvi.substack.com/p/google-and-openai-get-2025-imo-gold>; <https://www.axios.com/2025/07/21/openai-deepmind-math-olympiad-ai> |
| 2025-08-07 | GPT-5 (high) | FrontierMath v1 32.4%. OTIS mock AIME 91.4%. MATH L5 98.1% (saturated) | Epoch data |
| 2025-10-18 | GPT-5 "solved 10 Erdős problems" | **Retracted.** These were literature finds of existing solutions, not new proofs. Thomas Bloom, who maintains the Erdős database, corrected the claim, and Hassabis called it "embarrassing" | <https://the-decoder.com/leading-openai-researcher-announced-a-gpt-5-math-breakthrough-that-never-happened/> |
| 2025-12-11 | GPT-5.2 Pro | FrontierMath Tiers 1–3 (v2 re-scored) 74.0%. Tier 4 (v2) 46.0% | Epoch data |
| 2026-01-04 | GPT-5.2 Pro + Harmonic's Aristotle (Lean) | Erdős Problem #728 resolved autonomously by AI, with no prior literature solution found | <https://arxiv.org/abs/2601.07421>; <https://github.com/teorth/erdosproblems/wiki/AI-contributions-to-Erd%C5%91s-problems> |
| 2026-04-23 | GPT-5.5 (xhigh) | OTIS mock AIME **100%**. FrontierMath T1–3 v2 85.3% (Pro: 87.7%). Tier 4 v2 72.5% (Pro: 78.0%) | Epoch data |
| 2026-05-20 | OpenAI internal model | **Disproved Erdős's unit distance conjecture (1946)** by giving an infinite family of point sets with polynomially more unit distances than conjectured. A human-verified, digested write-up exists by Alon, Bloom, Gowers, Litt, Sawin, Shankar, Tsimerman, Wang, and Matchett Wood | <https://arxiv.org/abs/2605.20695>; <https://openai.com/index/model-disproves-discrete-geometry-conjecture/>; <https://gilkalai.wordpress.com/2026/05/21/amazing-erdos-unit-distance-problem-was-disproved-it-was-achieved-by-ai/> |
| 2026-06-09 | Claude Fable 5 (max) | FrontierMath Tier 4 v2 90.2% | Epoch data |
| 2026-06-30 | Tao's Erdős wiki snapshot (final update) | AI working standalone: 16 full solutions, 23 partial, 7 incorrect, 2 unverified. Also 80+ literature finds and 180+ formalizations. The wiki says explicitly that it "is not a benchmark" | <https://github.com/teorth/erdosproblems/wiki/AI-contributions-to-Erd%C5%91s-problems> |
| 2026-07 (IMO 2026, Shanghai) | Huawei Celia; Xiaohongshu dots-note-3.0 | **42/42, officially graded** under the IMO process, the first perfect AI scores. 7 of 666 human contestants also scored 42/42 | <https://techxplore.com/news/2026-07-ai-humans-score-math-contest.html>; <https://www.scmp.com/tech/article/3361482/worlds-first-ai-model-earn-perfect-score-maths-olympiad-comes-chinas-rednote> |
| 2026-07 | GPT-5.6 Sol, Claude Fable 5, Kimi K3, AxiomProver | 42/42 in **self-administered, AI-graded** runs, not IMO-certified | <https://www.digitalapplied.com/blog/imo-2026-perfect-scores-ai-benchmark-saturation> (secondary; its graders were Claude-based agents) |
| 2026-09-03 | GPT-6 Astra | FrontierMath T1–3 v2 **93.7%** and Tier 4 v2 **97.6%** (Epoch-run). FrontierMath Erdős (68 open Erdős problems, Lean solutions required) **2 of 68 (2.9%)**, the first nonzero score | Epoch data; Tier 4 page: <https://epoch.ai/benchmarks/frontiermath-tier-4-v2> |
| 2026-09-08 | OpenAI multi-agent system | Claimed finite-time blowup for **forced** 3D Navier–Stokes, with Lean formalization. **Not independently verified.** See section 1.4 | See section 1.4 |

Notes on the table:

- FrontierMath was re-versioned on 2026-06-12. Epoch corrected 123 Tier 1–3 problems and 12 Tier 4 problems. v1 and v2 numbers are not directly comparable, and v2 numbers were re-run on older models in June–August 2026. Source: <https://epoch.ai/benchmarks/frontiermath-tier-4-v2>.
- Epoch-run frontier on FrontierMath v2 Tiers 1–3: GPT-3.5-turbo 0.0% → GPT-4-turbo 0.7% (Apr 2024) → o1 14.7% (Dec 2024) → GPT-5 55.4% (Aug 2025) → GPT-5.2 Pro 74.0% (Dec 2025) → GPT-5.5 Pro 87.7% (Apr 2026) → GPT-6 Astra 93.7% (Sep 2026).

### 1.2 Human reference points

| Level | Reference | Source |
|---|---|---|
| Average adult | U.S. PIAAC 2023 numeracy: mean 253/500, and **34% of adults 16–65 at Level 1 or below**. GSM8K is designed so that "a bright middle school student should be able to solve every problem" (no measured adult baseline) | <https://nces.ed.gov/surveys/piaac/2023/national_results.asp>; <https://arxiv.org/abs/2110.14168> |
| Educated non-specialist | On a 20-problem MATH sample, a CS PhD student who "does not especially like mathematics" scored about 40%. People who like math scored 65–75% | MATH paper, Hendrycks et al. 2021: <https://arxiv.org/abs/2103.03874> |
| Expert / strong competitor | A USAMO participant and a three-time IMO gold medalist each scored 18/20 (90%) on the MATH sample. On a FrontierMath subset, teams of 4–5 strong undergrads and domain experts averaged 19% in 4.5 h | <https://arxiv.org/abs/2103.03874>; <https://epochai.substack.com/p/is-ai-already-superhuman-on-frontiermath> |
| Best young humans | IMO 2024: 58 of 609 contestants earned gold (≥29). IMO 2025: about 67 of 630 earned gold (≥35). IMO 2026: 7 of 666 scored a perfect 42 | <https://deepmind.google/discover/blog/ai-solves-imo-problems-at-silver-medal-level/>; <https://thezvi.substack.com/p/google-and-openai-get-2025-imo-gold>; <https://techxplore.com/news/2026-07-ai-humans-score-math-contest.html> |
| Best research mathematicians | Open problems such as Erdős problems and Millennium problems. There is no benchmark score. Reference points are the unit-distance disproof, checked by Gowers, Alon, and others, and the Fields Medallists' 2026-09-11 declaration (25 signatories) | <https://arxiv.org/abs/2605.20695>; <https://terrytao.wordpress.com/2026/09/11/a-severe-misalignment-of-ai-in-mathematics/> |

### 1.3 Placement in 2026 (my judgment)

- **Versus the average adult: far above.** Confidence: **high**. Frontier models saturated GSM8K-style arithmetic by 2023 and competition-level MATH by 2025. A third of U.S. adults are at or below the lowest numeracy level.
- **Versus professionals and experts: above on bounded, answer-checkable problems.** Confidence: **high**. Examples: FrontierMath T1–3 at 93.7% and Tier 4 at 97.6% (Epoch-run), against expert human teams averaging 19% on a subset in 2025. The professional workflow is still weaker: choosing questions, judging significance, and writing readable proofs (see the Fields Medallists' letter).
- **Versus the best humans:**
  - **Olympiad math: matched.** Confidence: **high**. Two systems scored officially graded 42/42 at IMO 2026, tied with the top 7 humans.
  - **Research math: at the frontier in isolated cases, not broadly.** Confidence: **medium**. Examples: the unit-distance disproof, which top mathematicians called "a milestone" and "the first result produced autonomously by an AI that I find interesting in itself" (Gowers and Litt, quoted in <https://theconversation.com/an-ai-solution-to-an-80-year-old-problem-has-shocked-mathematicians-283686>), and about 16 standalone Erdős solutions. Counterweight: FrontierMath Erdős, where the best model solves only 2 of 68 open problems.

### 1.4 The Navier–Stokes claim: exactly what is and isn't established

**Established (primary or multiple reputable sources):**

1. **Announcement.** On **2026-09-08**, OpenAI published "On the Navier–Stokes Millennium Prize Problem" (<https://openai.com/index/navier-stokes-solution/>, 403 to my fetcher). It also released a paper titled "Finite Time Blowup for Navier–Stokes", credited to "OpenAI" (<https://cdn.openai.com/pdf/32d9f210-8b73-45e0-91bc-82a30aef8a9a/navier-stokes.pdf>, which I read directly, 166 pages).
2. **The theorem is about the *forced* problem.** Theorem 1.1 of the paper says: for every viscosity ν > 0, there exists a smooth, compactly supported force f and a smooth solution with **zero initial velocity** and bounded kinetic energy whose velocity becomes unbounded as t → 1. The paper states that this "establishes alternative (C)" of Fefferman's official problem statement, and via compact support, alternative (D) on the torus. Source: PDF above.
3. **Lean formalization.** A public repository, <https://github.com/openai/NavierStokesAndEuler>, contains Lean 4 formalizations of the Navier–Stokes (C)/(D) statements and an Euler blowup result. It includes build instructions and a "ComparatorChallenges" directory for independent checking. The repo README does not enumerate axioms or `sorry`s. Secondary review notes its review status as "self-assessed": <https://www.remio.ai/post/openai-navier-stokes-proof-adds-lean-4-but-verification-is-not-finished>, <https://kingy.ai/blog/navier-stokes-ai-proof-claims-dispute/>.
4. **Scale.** About 10,000 agents ran for about 88 hours, producing about 130 billion output tokens. OpenAI staff estimated the cost at "millions of dollars". Sources: <https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_existence_and_smoothness>, <https://www.implicator.ai/clay-institute-navier-stokes-openai-proof-claim/>.
5. **No prize claim.** OpenAI said it will not claim the $1M prize (Wikipedia, above).
6. **Clay Institute.** On 2026-09-11, Clay said the problem has "apparently been settled". Its review will be "deliberately unhurried" and it recognizes solutions only after peer-reviewed publication and community vetting. It did not award or verify anything. Sources: <https://www.implicator.ai/clay-institute-navier-stokes-openai-proof-claim/>, <https://seoulinside.substack.com/p/did-openai-just-solve-navierstokes>.
7. **Priority dispute.** Tristan Buckmaster (NYU) and Levent Alpöge (Anthropic) released their own AI-assisted, Lean-formalized forced-blowup results for Euler, Boussinesq, and porous-media equations about 12 hours before OpenAI. Tao blogged on them on 2026-09-07 and said the method had "a high likelihood of also extending to Navier-Stokes". Buckmaster alleged that OpenAI learned of their approach, and OpenAI (Bubeck) denies it. Sources: <https://terrytao.wordpress.com/2026/09/07/finite-time-blowup-with-smooth-forcing-term-for-the-incompressible-porous-medium-boussinesq-and-incompressible-euler-equations/>, <https://techcrunch.com/2026/09/08/openai-fought-dirty-on-career-making-math-problem-says-nyu-mathematician/>, <https://www.scientificamerican.com/article/openai-claims-blockbuster-math-breakthrough-amid-swirl-of-controversy/>, <https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_priority_controversy>.

**Not established:**

- **Independent verification.** Wikipedia says that as of **2026-09-18** the proof of (C) "has not yet been independently verified". I found no report of an outside group reproducing the Lean build and auditing whether the formal statement matches the Clay statement.
- **The problem most mathematicians mean.** The unforced case, or the case with real-analytic forcing, "remains unsolved" per Wikipedia. Tao has argued that the forced alternatives (C)/(D) were arguably the wrong formulation. Stan Palasek identified obstacles to removing the forcing. Sources: Wikipedia and <https://kingy.ai/blog/navier-stokes-ai-proof-claims-dispute/>.
- **Which model did the work.** The Implicator piece names GPT-6 Astra. Other reports say "unreleased next-generation model" or "internal frontier model". **UNVERIFIED.**

**Wording safe for the page:** "In September 2026 OpenAI released a Lean-formalized construction of finite-time blowup for the *forced* 3D Navier–Stokes equations (Clay alternatives C/D). The Clay Institute says the question 'apparently' has been settled but has not verified it, independent verification is pending, and the classic unforced problem remains open."

**Do not write:** "AI solved the Navier–Stokes Millennium Prize problem" or "won the Millennium Prize".

### 1.5 Caveats a skeptic would raise (math)

- **Contamination.** GPT-4's pre-training included GSM8K training data (<https://arxiv.org/abs/2303.08774>). AIME and IMO problems are public after the contest. Only contests run live, such as IMO 2025 and 2026, avoid this.
- **Conflict of interest.** OpenAI funded FrontierMath and "has exclusive access to a subset" (<https://epoch.ai/benchmarks/frontiermath-tier-4-v2>). The top Tier 4 scores are OpenAI models.
- **Compute versus humans.** AlphaProof used up to 3 days per problem with human formalization. OpenAI's IMO model "thinks for hours" and used parallel sampling. The Navier–Stokes run used about 10,000 agents at a cost of millions of dollars. None of these are human-equivalent conditions.
- **Self-graded versus certified.** OpenAI's IMO 2025 score and four of the six IMO 2026 perfect scores were self-graded.
- **Unreleased models.** The IMO 2025 gold models, the unit-distance model, and the Navier–Stokes system were internal when the results were announced.
- **Selection bias on Erdős problems.** Many are obscure rather than hard, and Tao's wiki says it "is not a benchmark". Noga Alon called the solved problems "not particularly important" (<https://www.quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803/>).

---

## Axis 2: Coding, competitive programming, and software engineering

### 2.1 Trajectory of frontier AI

| Date | Model / system | Result | Source |
|---|---|---|---|
| 2022-11 | GPT-3.5 | HumanEval 48.1%. Codeforces rating 260 (below 5th pct) | <https://arxiv.org/abs/2303.08774> |
| 2023-03-14 | GPT-4 | HumanEval 67.0%. **Codeforces rating 392 (below 5th percentile)** | <https://arxiv.org/abs/2303.08774> |
| 2023-10-10 | Claude 2 | Original SWE-bench (2,294 real GitHub issues): **1.96%** | <https://arxiv.org/abs/2310.06770> |
| 2024-11 | GPT-4o (2024-11-20) | SWE-bench Verified 31.0% (Epoch-run) | Epoch data |
| 2024-09 → 2025-02 | GPT-4o → o1-preview → o1 → o1-ioi → o3 | Codeforces ratings 808 (11th pct) → 1258 (62nd) → 1673 (89th) → 2214 (98th) → **2724 (99.8th pct, "among the top 200 active participants")**. The paper adds that "the very best human competitors remain much stronger than o3" | <https://arxiv.org/html/2502.06807v2> |
| 2024-08 (IOI 2024) | o1-ioi / o3 (retrospective) | o1-ioi scored 213 live (49th pct) with 50 submissions, and gold only with 10,000 submissions. o3 later scored 395.64, above the gold cutoff, under standard limits (evaluated after the contest) | <https://arxiv.org/html/2502.06807v2> |
| 2025-02-24 | Claude 3.7 Sonnet | SWE-bench Verified 61.0% | Epoch data |
| 2025-07-16 | OpenAI model at AtCoder World Tour Finals Heuristic (10 h) | Finished **2nd** to human Przemysław "Psyho" Dębiak. **Partially verified**: the contest page confirms the date, format, and OpenAI sponsorship. The placing comes from OpenAI's post, which I could not fetch | <https://atcoder.jp/contests/awtf2025heuristic>; <https://x.com/OpenAI/status/1954969035713687975> |
| 2025-08 (IOI 2025) | OpenAI reasoning ensemble | Gold-level score, **ranked #6 when placed among about 300 human contestants**, under the 5 h / 50-submission rules with no internet. This was an online AI track, not an official medal | <https://news.smol.ai/frozen-issues/25-08-11-ioi-gold.html>; open-weights replication: <https://arxiv.org/abs/2510.14232> |
| 2025-09-04 (ICPC WF, Baku) | OpenAI (GPT-5 + experimental model) | **12/12 problems**, officially in the ICPC on-site AI track. No human team solved all 12, and the best human team solved 11 | <https://venturebeat.com/ai/google-and-openais-coding-wins-at-university-competition-show-enterprise-ai> |
| 2025-09-04 | Gemini 2.5 Deep Think | 10/12, which would rank **2nd** among university teams. It solved Problem C, which **no human team** solved. Competed under ICPC supervision | <https://deepmind.google/blog/gemini-achieves-gold-medal-level-at-the-international-collegiate-programming-contest-world-finals/> |
| 2025-11-24 | Claude Opus 4.5 | SWE-bench Verified 76.7% | Epoch data |
| 2026-02-05 | Claude Opus 4.6 | SWE-bench Verified 78.7%. METR 50% time horizon about 12 h (719 min) | Epoch data; METR method: <https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/> |
| 2026-04-07 | Claude Mythos Preview (early) | METR 50% time horizon **about 17 h (1,045 min; 95% CI about 8.5 h–55 h)**. 80% horizon about 3.1 h | Epoch data (METR-Horizon-v1.1) |
| 2026-04-16 | Claude Opus 4.7 (max) | **SWE-bench Verified 83.5%**, the top Epoch-run score in the dataset | Epoch data |
| 2026 (current) | Muse Spark 1.1 (Meta) / GPT-5.4 xHigh | **SWE-bench Pro** (public set, harder and contamination-resistant): 61.5% / 59.1% | <https://labs.scale.com/leaderboard/swe_bench_pro_public> |
| 2026-09-03 | GPT-6 Astra | DeepSWE v1.1 74.1% and Terminal-Bench 4.0 57.7 (lab-reported) | <https://www.vellum.ai/blog/gpt-6-astra-benchmarks-explained> (secondary); <https://openai.com/index/gpt-6-astra/> (403) |

METR 50% time-horizon frontier, meaning the length of software task (measured by human-expert completion time) that AI completes 50% of the time (Epoch copy of METR data):

| Model | Release | 50% time horizon |
|---|---|---|
| GPT-4 | 2023-03 | 5.4 min |
| Claude 3.5 Sonnet | 2024-06 | 11 min |
| o1 | 2024-12 | 39 min |
| o3 | 2025-04 | 1.5–2 h |
| GPT-5 | 2025-08 | 3.4 h |
| GPT-5.2 | 2025-12 | 5.9 h |
| Claude Opus 4.6 | 2026-02 | 12 h |
| Claude Mythos Preview | 2026-04 | 17 h |

### 2.2 Human reference points

| Level | Reference | Source |
|---|---|---|
| Average adult | No standardized coding baseline exists. Most adults cannot program, so they would score about 0% on HumanEval and SWE-bench. This is a judgment; I found no survey number | none (judgment) |
| Professional engineer | SWE-bench Verified tasks are human-validated real GitHub issues. METR's horizons are calibrated on how long skilled professionals take, so a 17 h horizon means tasks that take a professional about 2 working days, at 50% reliability | <https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/> |
| Strong competitive programmer | Codeforces "grandmaster" is rated 2400+. o3's 2724 was the 99.8th percentile | <https://arxiv.org/html/2502.06807v2> |
| Best humans | Codeforces (API, 2026-09-24): jiangly 3810 (max 4039), Benq 3676, Kevin114514 3655, tourist max 4009. ICPC 2025's best human team solved 11/12. IOI 2025: 5 humans beat OpenAI's system. AtCoder WTF Heuristic 2025 was won by Psyho over OpenAI | <https://codeforces.com/api/user.info?handles=tourist;jiangly;Benq;Kevin114514>; <https://venturebeat.com/ai/google-and-openais-coding-wins-at-university-competition-show-enterprise-ai> |

### 2.3 Placement in 2026 (my judgment)

- **Versus the average adult: far above.** Confidence: **high**.
- **Versus the professional engineer: at or near parity on well-specified, test-checked tasks, and below on open-ended, long-horizon, real-codebase work.** Confidence: **medium**.
  - For parity: SWE-bench Verified 83.5% and multi-hour METR horizons.
  - Against: SWE-bench Pro is about 60%, and 80%-reliability horizons are only about 3 h.
- **Versus the best humans in competitive programming: at the top.** Confidence: **medium-high**.
  - For: first place at ICPC WF 2025 on problems solved, and an unsolved-by-humans problem cracked by Gemini.
  - Against: 6th at IOI 2025 and 2nd at AtCoder Heuristic. I found no verified 2026 Codeforces rating comparable to jiangly's 3810 (**gap: UNVERIFIED for 2026**).

### 2.4 Caveats (coding)

- **Contamination of SWE-bench Verified.** Its public GitHub issues predate model training. SWE-bench Pro was built to address contamination (<https://labs.scale.com/leaderboard/swe_bench_pro_public>). I could not fetch OpenAI's reported post about dropping SWE-bench Verified: **UNVERIFIED**.
- **Contest conditions.** o1-ioi reached gold only with 10,000 submissions per problem. ICPC and IOI AI entries ran in separate AI tracks with the organizers' supervision, but used large parallel compute and ensembles. ICPC's review did not validate the systems themselves (<https://deepmind.google/blog/gemini-achieves-gold-medal-level-at-the-international-collegiate-programming-contest-world-finals/>).
- **Lab-reported agentic scores.** DeepSWE, Terminal-Bench, and similar numbers depend on the harness and the reasoning-effort setting.
- **Wide METR confidence intervals.** For example, 8.5–55 h for Mythos Preview.

---

## Axis 3: Expert science knowledge

### 3.1 Trajectory of frontier AI

| Date | Model | Result | Source |
|---|---|---|---|
| 2022-11 | GPT-3.5 | GPQA did not exist yet (first published Nov 2023). No comparable data point | — |
| 2023-03-14 | GPT-4 (0314) | GPQA Diamond 35.7% (Epoch-run; chance = 25%) | Epoch data |
| 2023-11-20 | GPT-4 | 39% on GPQA (paper baseline) | <https://arxiv.org/abs/2311.12022> |
| 2024-06-20 | Claude 3.5 Sonnet | GPQA Diamond 54.0% | Epoch data |
| 2024-09-12 | o1-mini (high) | GPQA Diamond 62.4% | Epoch data |
| 2024-12-17 | o1 (high) | **GPQA Diamond 76.8%**, above the PhD-expert baselines. HLE 8.0% | Epoch data |
| 2025-01-24 | HLE released | 2,500 expert-written questions, filtered to be ones frontier LLMs failed. GPT-4o scored 2.7% | <https://arxiv.org/abs/2501.14249>; Epoch data |
| 2025-03-25 | Gemini 2.5 Pro | GPQA Diamond 83.8%. HLE 18.2% | Epoch data |
| 2025-08-07 | GPT-5 (high) | HLE 25.3% | Epoch data (external) |
| 2025-11-18 | Gemini 3 Pro preview | GPQA Diamond 92.6%. HLE 37.5% | Epoch data |
| 2026-02-19 | Gemini 3.1 Pro | GPQA Diamond 94.1%. HLE 46.4% | Epoch data |
| 2026-09-03 | GPT-6 Astra | **GPQA Diamond 95.8%** (Epoch-run; OpenAI reports 96.0%). **HLE 54.8%** (no tools, per Epoch's external data). OpenAI reports 57.2% with tools, and Claude Fable 5.1 is reported at 65.0% with tools | Epoch data; <https://www.vellum.ai/blog/gpt-6-astra-benchmarks-explained> |

### 3.2 Human reference points

| Level | Reference | Source |
|---|---|---|
| Average adult | Pew (2019), 11-question basic science quiz: U.S. adults averaged 6.7/11. On GPQA, an average adult would be expected near chance (25%). That is an inference: *non-expert PhDs with web access* scored only 34% | <https://www.pewresearch.org/science/2019/03/28/what-americans-know-about-science/>; <https://arxiv.org/abs/2311.12022> |
| Skilled non-expert | GPQA: 34%, from PhD-level validators outside the domain with more than 30 min and unrestricted web access | <https://arxiv.org/abs/2311.12022> |
| Domain expert (PhD) | GPQA: 65% (74% after discounting mistakes the experts themselves identified in retrospect). OpenAI's recruited PhD experts scored 69.7% on GPQA Diamond | <https://arxiv.org/abs/2311.12022>; OpenAI o1 post <https://openai.com/index/learning-to-reason-with-llms/> (403; figure corroborated at <https://epoch.ai/benchmarks/gpqa-diamond>) |
| Best humans | HLE has **no published human baseline**. Each question was written by an expert, but no single human covers every field | <https://arxiv.org/abs/2501.14249> |

### 3.3 Placement in 2026 (my judgment)

- **Versus the average adult: far above.** Confidence: **high**.
- **Versus domain PhD experts (GPQA-style multiple choice): well above**, at about 96% against 65–74% for experts working in their own field. Confidence: **high**. Caveat: some remaining GPQA Diamond items may be mislabeled, so the effective ceiling is below 100%.
- **Versus the best humans (HLE-style frontier questions across all fields): likely above any single human in breadth.** No human baseline exists, so this is inference. Confidence: **medium**.
- **Knowing is not doing.** These are knowledge and reasoning quizzes, not lab science. Agentic science benchmarks are much lower, for example Terminal-Bench Science 64.6% and GeneBench Pro 37.8% for GPT-6 Astra (lab-reported, <https://www.vellum.ai/blog/gpt-6-astra-benchmarks-explained>).

### 3.4 Caveats (science)

- **Label errors in HLE.** FutureHouse found that about 29% (±3.7%) of HLE's text-only chemistry and biology answers conflict with peer-reviewed literature. HLE's own re-review found about 18%. The cause was the adversarial "LLM-can't-answer" filter combined with short expert review. Source: <https://www.futurehouse.org/research/hle-exam> (2025-07-23). Scores above about 70–80% may therefore be unreachable, or may mean matching wrong keys.
- **Multiple-choice format.** GPQA is multiple choice, so elimination strategies help.
- **Tools.** HLE "with tools" and "no tools" results differ by up to about 10 points, so the setting should always be stated.

---

## Normalized superhuman feats people forget

| Year | Feat | Source |
|---|---|---|
| 1976 | Four-colour theorem, proved with essential computer case-checking (Appel & Haken) | <https://en.wikipedia.org/wiki/Four_color_theorem> |
| 2014–2015 | Flyspeck: formal machine-checked proof of the Kepler conjecture | <https://arxiv.org/abs/1501.02155> |
| 2016 | Boolean Pythagorean triples problem solved by SAT solver. The proof is about 200 TB, compressed to a 68 GB certificate | <https://arxiv.org/abs/1605.00723> |
| 2020–2024 | AlphaFold 2 solved protein structure prediction at CASP14, leading to the 2024 Nobel Prize in Chemistry (Hassabis, Jumper; shared with Baker) | <https://www.nobelprize.org/prizes/chemistry/2024/summary/> (403 to my fetcher; well-established) |
| 2022 | AlphaTensor found faster matrix-multiplication algorithms (e.g., 4×4 in 47 multiplications over GF(2)) | <https://www.nature.com/articles/s41586-022-05172-4> |
| 2023 | AlphaDev sorting routines are up to 70% faster for short sequences and are merged into LLVM libc++, so billions of programs run AI-discovered code | <https://deepmind.google/discover/blog/alphadev-discovers-faster-sorting-algorithms/> |
| 2023 | FunSearch (LLM + evaluator) found new cap-set constructions, a new mathematical discovery using an LLM | <https://www.nature.com/articles/s41586-023-06924-6> |
| 2025 | AlphaEvolve: 4×4 complex matrix multiplication in 48 scalar multiplications (beating Strassen 1969 in that setting), a new kissing-number bound in 11D (593), and 0.7% of Google's global compute recovered | <https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/> |
| 2024→2026 | "PhD-level" science Q&A: GPQA went from a benchmark AI failed (39%) to one it beats experts on (o1 at 77%, Dec 2024), and is now saturated at about 96% | Epoch data; <https://arxiv.org/abs/2311.12022> |
| 2025→2026 | IMO: silver (2024) → certified gold (2025) → certified perfect score (2026) in 24 months | Sources in section 1.1 |

---

## Claims to avoid / unverified

- **"AI solved the Navier–Stokes Millennium Prize problem."** Avoid. Accurate version: OpenAI claimed the *forced* alternatives (C)/(D) with a Lean formalization (2026-09-08). As of 2026-09-18 it was not independently verified. Clay says "apparently settled" but has neither verified nor awarded anything. The unforced problem is open. There is also a live priority dispute (Buckmaster/Alpöge).
- **"The Navier–Stokes run used GPT-6 Astra."** UNVERIFIED. Sources conflict.
- **"GPT-5 solved 10 open Erdős problems" (Oct 2025).** False. They were literature finds, and the claim was retracted.
- **"OpenAI won IMO 2025 gold."** Imprecise. The result was self-graded gold-level, not IMO-certified. Only Google DeepMind's 35/42 was certified.
- **"GPT-5.6 Sol / Claude Fable 5 got a perfect IMO 2026 score" as an official result.** These were self-administered and AI-graded. Only Huawei Celia and Xiaohongshu dots-note-3.0 were officially graded at 42/42.
- **"OpenAI won IOI 2025 gold medal."** Imprecise. It was a gold-level score in an AI track (#6 when ranked with humans), not an awarded medal.
- **"AI is the best competitive programmer in the world."** Not established for individual rated contests. Top humans are rated about 3,600–3,800 on Codeforces, and I found no verified 2026 model rating. Psyho beat OpenAI at AtCoder WTF Heuristic 2025.
- **"AI beats humans at HLE."** There is no human baseline, and about 18–29% of bio/chem keys are disputed.
- **FrontierMath Tier 4 97.6% presented as independent of OpenAI.** Epoch ran it, but OpenAI funded the benchmark and has access to part of it. Disclose this.
- **"OpenAI no longer reports SWE-bench Verified because of contamination."** UNVERIFIED (page returned 403).
- **The AtCoder WTF 2025 placing (2nd).** Placement comes from OpenAI's own post plus widespread reporting. Not independently confirmed from AtCoder standings.
- **GPT-4 GSM8K 92% as a clean measurement.** Contaminated: the GSM8K training split was in pre-training.
- **The ICPC 2025 best human team.** VentureBeat lists several teams at 11/12. DeepMind says 10/12 would rank 2nd, which implies only one team reached 11 (St. Petersburg State University). Use "no human team solved all 12; the best solved 11".
- **The Wikipedia IMO article's statement that an OpenAI 2025 solution "received zero points".** UNVERIFIED and inconsistent with other reporting. Do not use.
