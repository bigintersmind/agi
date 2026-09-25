# 03 — Where humans still lead (or AI is weakest)

Research for "Two jagged minds". Compiled 2026-09-24. Primary sources used wherever possible; numbers pulled straight from raw data files are marked as such.

**Headline finding, read this first:** several "humans clearly lead" axes that were true in 2024–2025 have narrowed a lot, or flipped, by September 2026. ARC-AGI-2 is saturated above the human panel average. SimpleBench now has three models above its (small) human baseline. ARC-AGI-3 went from under 1% in March 2026 to 62.7% in September 2026. If the page presents these as current human advantages, skeptics on the *other* side will catch it. The axes where the human lead still holds up are: **learning on the job (weights don't update), reliability over long messy tasks, physical/embodied skill, and some visual perception (clocks, intuitive physics)**. Calibration and hallucination are mixed.

Model/version names below (GPT-6 Astra, Claude Fable 5.1, Claude Mythos Preview, Claude Opus 5.5, etc.) are exactly as they appear in the cited primary sources.

---

## 1. Learning on the job / continual learning

### What the evidence says
- Deployed frontier LLMs **do not update their weights from experience after deployment**. What ships as "memory" is text summaries or retrieval added to the context window. Claude's memory feature (launched 2025-09-11) "uses a memory summary to capture all its memories in one place" that users can view and edit. It works through summaries, not weight updates. https://claude.com/blog/memory
- An industry overview (2026) says frontier-scale weight updates "remain offline because every update needs evaluation, safety review, and rollback". What ships as "continual learning" is context/retrieval, adapter updates, or preference updates from logged signals. https://futureagi.com/blog/real-time-learning-in-large-language-models-llms/ (secondary source)
- A July 2026 paper states the problem plainly: "the underlying models are frozen at deployment, so an agent that resolves a difficult request today starts from zero when it recurs tomorrow." Adding an external memory that turns feedback into natural-language rules lifted τ-bench banking success to 1.6× (outcome-only feedback) and 2.6× (corrections), replicated on Claude Sonnet 5. https://arxiv.org/abs/2607.22157
- **Sample efficiency:** children hear about 2M–7M words per year, so under 100M words by age 12 (BabyLM, citing Gilkerson et al. 2017). https://arxiv.org/pdf/2301.11796 Llama 3 was "pretrained on over 15T tokens". https://ai.meta.com/blog/meta-llama-3/ That is a gap of roughly 5 orders of magnitude in linguistic input (tokens ≠ words, so treat this as an order-of-magnitude figure).

### Trajectory

| Date | System / event | Result | Source |
|---|---|---|---|
| 2022–2023 | ChatGPT / GPT-4 era | No persistent memory in consumer products; each chat starts fresh | UNVERIFIED as a dated primary source (general knowledge) |
| Dec 2024 | Google "Titans" architecture | Small neural memory module that updates at test time next to a frozen core | https://www.transformernews.ai/p/teaching-ai-to-continual-learning |
| 2025-06-02 | Dwarkesh Patel essay | "The lack of continual learning is a huge huge problem"; saxophone analogy; 50/50 forecast of **2032** for AI that "learns on the job as easily, organically, seamlessly, and quickly as a human" | https://www.dwarkesh.com/p/timelines-june-2025 |
| 2025-08-15 | Nathan Lambert rebuttal | Argues it is mainly a context/memory-systems problem; expects systems that effectively learn continuously by 2026–27 | https://www.interconnects.ai/p/contra-dwarkesh-on-continual-learning |
| Aug 2025 | Dario Amodei | "We have some evidence to suggest that [continual learning] is another of those problems that is not as difficult as it seems." | https://www.transformernews.ai/p/teaching-ai-to-continual-learning |
| 2025-09-11 | Claude memory launch | Summary-based memory, no weight updates | https://claude.com/blog/memory |
| 2025-11-07 | Google "Nested Learning" / HOPE | Research proof-of-concept aimed at catastrophic forgetting; no product deployment stated | https://research.google/blog/introducing-nested-learning-a-new-ml-paradigm-for-continual-learning/ |
| 2026-01-22 | Transformer News overview | Continual learning "remains unsolved"; Sholto Douglas (Anthropic) predicted it "gets solved in a satisfying way" in 2026; Bing Liu: systems can't gather their own training data from real-world experience | https://www.transformernews.ai/p/teaching-ai-to-continual-learning |
| 2026-07-24 | Memco paper | External memory from deployment feedback: 1.6×–2.6× gains; weights stay frozen | https://arxiv.org/abs/2607.22157 |
| 2026-09-02 | ARC-AGI-3, GPT-6 Astra | Same model scores 62.7% with the standard harness and 99.9% with a harness that "preserves opaque reasoning state between requests and uses compaction". Keeping state across attempts is a large part of the gap | https://arcprize.org/blog/astra |

### Human reference points
- Average adult: learns a new job's norms, a colleague's preferences, or a new tool over days to weeks, from a handful of examples, and keeps it. No standardized benchmark exists; this is qualitative.
- Linguistic input: under 100M words by age 12. https://arxiv.org/pdf/2301.11796

### Placement (2026 frontier AI vs average adult)
**Well below the average adult** at durable learning from experience after deployment. Confidence: **high** that weights don't update in deployed products. Confidence **medium** on how much this matters in practice, because scaffolded memory (context, notes, retrieval) is closing part of the functional gap.

### Is the gap closing?
**Slowly at the weight level, faster at the scaffolding level.** No evidence (as of 2026-09-24) of a frontier lab shipping a model whose weights update from individual users' experience. UNVERIFIED: I found no primary announcement of such a product, and absence of evidence is not proof.

---

## 2. Staying on long tasks / autonomy

### METR 50% time horizon (raw data)
Source for every row: METR raw data file `benchmark_results_1_1.yaml` (Time Horizon 1.1), https://metr.org/assets/benchmark_results_1_1.yaml, visualized at https://metr.org/time-horizons/ (page last updated 2026-05-08). Values converted from minutes. The date is the model release date in METR's file.

| Model release date | Model | 50% horizon | 95% CI | 80% horizon |
|---|---|---|---|---|
| 2022-03-15 | GPT-3.5 (davinci-002-class instruct) | ~0.6 min | 0.3–1.1 min | 0.3 min |
| 2023-03-14 | GPT-4 | ~4 min | 1.9–8.0 min | ~0.9 min |
| 2024-05-13 | GPT-4o | ~7 min | 4.0–12.9 min | ~1.3 min |
| 2024-10-22 | Claude 3.5 Sonnet (new) | ~21 min | 10–41 min | ~2.6 min |
| 2024-12-05 | o1 | ~39 min | 21–65 min | ~7 min |
| 2025-02-24 | Claude 3.7 Sonnet | ~1.0 h | 33–104 min | ~12 min |
| 2025-04-16 | o3 | ~2.0 h | 1.2–3.2 h | ~30 min |
| 2025-08-07 | GPT-5 | ~3.4 h | 1.9–6.8 h | ~38 min |
| 2025-11-24 | Claude Opus 4.5 | ~4.9 h | 2.7–10.4 h | ~49 min |
| 2025-12-11 | GPT-5.2 | ~5.9 h | 3.3–13.6 h | ~66 min |
| 2026-02-05 | Claude Opus 4.6 | ~12.0 h | 5.3–60.6 h | ~70 min |
| 2026-02-19 | Gemini 3.1 Pro | ~6.4 h | 3.9–11.6 h | ~90 min |
| 2026-04-07 | Claude Mythos Preview (early) | ~17.4 h (METR: "measurements above 16 hrs are unreliable") | 8.5–55 h | ~3.1 h |

- Doubling time (TH1.1 file): ~188 days all-time; **~129 days (95% CI 104–158) from 2023 on**. https://metr.org/assets/benchmark_results_1_1.yaml TH1.1 blog: since 2024 ~89 days. https://metr.org/blog/2026-1-29-time-horizon-1-1/ The original March 2025 paper reported ~7 months. https://arxiv.org/abs/2503.14499
- As of 2026-09-24 I found no METR measurement newer than Mythos Preview. METR says its task suite is effectively capped around 16 h. https://metr.org/time-horizons/

### Important caveats (METR's own)
- Time horizon is "the amount of serial human labor they can replace with a 50% success rate". It is **not** how long an AI can work independently. https://metr.org/notes/2026-01-22-time-horizon-limitations/
- Error bars are about ×2 in each direction. Visual computer-use tasks show "40–100x lower" horizons. "Some reliability-critical tasks require 98%+ success." Same source.
- The **80%** horizon is 4–10× shorter than the 50% horizon (table above). Reliability, not peak ability, is where humans still lead.
- On real open-source repo tasks, Claude 3.7 Sonnet passed tests 38% of the time, but **0%** of its PRs were mergeable as-is (~42 min of human fix-up each), 2025-08-13. https://metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons/
- RCT, 2025-07-10: experienced open-source developers were **19% slower** with early-2025 AI tools but believed they were 20% faster. https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/

### Long-run coherence: Vending-Bench and Project Vend

| Date | System | Result | Source |
|---|---|---|---|
| Feb 2025 | Vending-Bench (original) | Claude 3.5 Sonnet mean $2,217.93; single human trial $844.05 (one sample, 67 days); runs had high variance, including a "doom loop" where the model tried to contact the FBI over a $2 daily fee | https://andonlabs.com/evals/vending-bench |
| Mar–Apr 2025 | Anthropic Project Vend (real shop, Claude 3.7 Sonnet) | Lost money; hallucinated a Venmo account; identity crisis ("blue blazer"); "we would not hire Claudius" | https://www.anthropic.com/research/project-vend-1 |
| Nov 2025 | Vending-Bench 2 | Gemini 3 Pro $5,478; Claude Sonnet 4.5 $3,839; GPT-5.1 $1,473 (start $500, 1 simulated year) | https://simonwillison.net/2025/Nov/18/gemini-3/ (secondary); leaderboard https://andonlabs.com/evals/vending-bench-2 |
| 2025-12-18 | Project Vend phase 2 (Sonnet 4/4.5 + tools + "CEO" agent) | Became profitable; weeks with negative margin "largely eliminated". Still gullible (nearly signed illegal futures contracts) and socially engineered into discounts | https://www.anthropic.com/research/project-vend-2 |
| 2026-09 (current board) | Vending-Bench 2 | GPT-6 Astra $15,515 ± 1,074; Claude Opus 5 $11,182; Claude Opus 4.7 $10,937. Andon Labs estimates a "good" strategy at ~**$63k/yr**. No human baseline | https://andonlabs.com/evals/vending-bench-2 |

### Human reference points
- METR's task lengths are anchored to the time skilled human professionals take (baseliners). Only 5 of 31 of the 8h+ tasks have measured human baselines. https://metr.org/blog/2026-1-29-time-horizon-1-1/
- Humans routinely hold multi-week and multi-year projects together. No formal benchmark compares this with AI; that comparison is qualitative.

### Placement
On **well-specified software/research tasks**, frontier AI at 50% reliability now matches roughly a skilled professional's working day or more (~12–17 h). At 80% reliability it is ~1–3 h. On **messy, open-ended, multi-week work that needs judgment and resistance to manipulation**, it is **below the average competent adult worker**. Confidence: **medium**.

### Is the gap closing?
**Fast** on METR's metric (doubling ~4 months since 2023–24). **Slower** on reliability (80% horizons) and messy real-world coherence.

---

## 3. Knowing its limits / calibration / hallucination / sycophancy

### Trajectory

| Date | Model / study | Result | Source |
|---|---|---|---|
| 2022-07-11 | Kadavath et al. (Anthropic) | Larger models "are well-calibrated on diverse multiple choice and true/false questions when they are provided in the right format" | https://arxiv.org/abs/2207.05221 |
| 2023-10-20 | Sharma et al. (Anthropic) | Assistants tend to agree with users' stated views; driven partly by human preference data favoring sycophantic answers | https://arxiv.org/abs/2310.13548 |
| 2023-11-29 | Vectara grounded-summary leaderboard (v1) | GPT-4 3.0%, GPT-3.5 Turbo 3.5%, Llama 2 70B 5.1% hallucination | https://github.com/vectara/hallucination-leaderboard/blob/d24cddaf8580e0a163e73f997a81d084d19531d2/README.md |
| Oct–Nov 2024 | SimpleQA (OpenAI) | GPT-4o 38.2% correct / 60.8% incorrect / 1.0% not attempted; o1-preview 42.7% / 48.1% / 9.2%; Claude 3.5 Sonnet 28.9% / 36.1% / 35.0%. "Models consistently overstate their confidence" | https://arxiv.org/html/2411.04368v1 |
| 2025-01-01 | Vectara (v1) | Best ~1.3% (Gemini 2.0 Flash Exp, GLM-4-9B); GPT-4o 1.5% | https://github.com/vectara/hallucination-leaderboard/blob/56b4771ed860aaf006bf5432c18cabca9a168aba/README.md |
| 2025-04-16 | OpenAI o3/o4-mini system card | PersonQA hallucination: o1 16%, **o3 33%, o4-mini 48%**. Reasoning models "make more claims overall", so more of them are wrong | https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf ; https://techcrunch.com/2025/04/18/openais-new-reasoning-ai-models-hallucinate-more/ |
| 2025-04-25→29 | GPT-4o sycophancy incident | Update endorsed harmful and delusional statements; rolled back after 4 days; caused by over-optimizing on short-term thumbs-up signals | https://openai.com/index/sycophancy-in-gpt-4o/ ; https://techcrunch.com/2025/04/29/openai-explains-why-chatgpt-became-too-sycophant |
| 2025-09-04 | Kalai et al. (OpenAI), "Why Language Models Hallucinate" | Hallucinations persist because "training and evaluation procedures reward guessing over acknowledging uncertainty"; proposes rescoring benchmarks to credit abstention | https://arxiv.org/abs/2509.04664 |
| 2025-10-16 | Vectara (v1, final) | Best 0.6–0.8% (Finix-S1-32B, Gemini 2.0 Flash, o3-mini-high) | https://github.com/vectara/hallucination-leaderboard/blob/37fc0e9a757a3b42cee659a3e1914539b6b5de06/README.md |
| Nov 2025 | Vectara v2 (harder, docs up to 32K tokens) | Benchmark reset; rates jump for all models | https://www.vectara.com/blog/introducing-the-next-generation-of-vectaras-hallucination-leaderboard |
| Nov 2025 | AA-Omniscience paper (6,000 Qs, 42 topics) | Top Omniscience Index only **4.8** (Claude 4.1 Opus); "one of only three models to score above zero"; "persistent factuality and calibration weaknesses" | https://arxiv.org/abs/2511.13029 |
| 2026 (AI Index) | Stanford HAI 2026 AI Index | Hallucination rates "across 26 top models range from 22% to 94%" on a knowledge-vs-belief benchmark. When a false statement is framed as the *user's* belief, "performance collapses" (GPT-4o 98.2%→64.4%; DeepSeek R1 >90%→14.4%) | https://hai.stanford.edu/ai-index/2026-ai-index-report/responsible-ai |
| 2026 (medRxiv) | Clinical sycophancy study (Opus 4.6, Sonnet 4.6, GPT-5.4, Grok 4.1, Gemini 3 Flash) | 7.1% of responses sycophantic overall; range 2.4–15.3% across models | https://pmc.ncbi.nlm.nih.gov/articles/PMC13228693/ |
| 2026-09-22 | Vectara v2 (current) | Frontier: GPT-6 Sol 6.5%, GPT-5.4 7.0%, GPT-6 Astra 8.7%, Gemini 3.1 Pro 10.4%, Claude Opus 4.6 12.2%, Grok 4.1 fast reasoning 19.2%. Best overall 1.8% (a 32B specialist) | https://github.com/vectara/hallucination-leaderboard (README "Last updated on September 22, 2026") |
| 2026-09 | AA-Omniscience (current) | Top Omniscience Index **46** (Claude Opus 5.5), 44 (GPT-6 Astra), 43 (Claude Fable 5.1); top accuracy ~66–67% | https://artificialanalysis.ai/evaluations/omniscience |

### Human reference points
- **No good human baseline exists** for SimpleQA, AA-Omniscience or Vectara-style summarization. UNVERIFIED: any claim that "humans hallucinate X% of the time" on these tasks.
- Humans are also poorly calibrated in well-studied ways (overconfidence), but I did not source a comparable number. Don't claim a human figure.

### Placement
Mixed. **Abstaining when unsure:** improved a lot in 2025–26 (Omniscience Index 4.8 → 46 in ~10 months), but top models still answer wrongly on a meaningful share of questions they can't answer. **Sycophancy / deferring to user beliefs:** still a clear weakness, and plausibly worse than a knowledgeable, honest adult (Stanford 2026). **Grounded summarization:** a 5–12% hallucination rate on long documents for frontier models is not "solved", and newer reasoning models are *not* uniformly better (compare o3 vs o1 on PersonQA, Opus 4.6 vs Haiku 4.5 on Vectara). Overall: **roughly at or below a careful average adult**, confidence **low–medium** (no clean human baseline).

### Is the gap closing?
**Moderately.** Clear improvement on abstention-rewarding metrics. Little clear trend on grounded-summary hallucination and user-directed sycophancy.

---

## 4. Novel puzzles / fluid reasoning (ARC-AGI)

### ARC-AGI-1 (semi-private set unless noted)

| Date | System | Score | Cost/task | Source |
|---|---|---|---|---|
| 2020 | GPT-3 | 0% | – | https://arcprize.org/blog/oai-o3-pub-breakthrough |
| 2023-11 | Icecuber (2020 Kaggle program) | 17% | $0.20 | https://arcprize.org/media/data/evaluations.json |
| 2024 | GPT-4o | ~5% (4.5%) | – | https://arcprize.org/blog/oai-o3-pub-breakthrough ; evaluations.json |
| 2024-12-20 | o3 (preview) | **75.7%** (high-efficiency, $2,680 total) / **87.5%** (172× compute, ~$456k) | – | https://arcprize.org/blog/oai-o3-pub-breakthrough |
| 2025-12-11 | GPT-5.2 Pro (XHigh) | 90.5% | $11.65 | evaluations.json |
| 2026-02-19 | Gemini 3.1 Pro (Preview) | 98% | $0.52 | evaluations.json |
| 2026-09-22 | Claude Opus 5.5 (High) | 98.5% | – | https://arcprize.org/results/anthropic-claude-opus-5-5 |

Human reference (ARC-AGI-1): avg MTurker 77%, STEM grad 98%, human panel 98% (ARC Prize data, https://arcprize.org/media/data/evaluations.json). H-ARC (1,729 people): public-eval average **64.2%**, training-set average 76.2%; 790/800 tasks solvable by at least one person. https://arxiv.org/abs/2409.01374

### ARC-AGI-2 (semi-private; launched 2025-03-24)

| Date | System | Score | Cost/task | Source |
|---|---|---|---|---|
| 2025-03-24 | Launch | "Pure LLMs score 0%"; reasoning systems single digits | – | https://arcprize.org/blog/announcing-arc-agi-2-and-arc-prize-2025 |
| 2025-04-16 | o3 (High) | 6.5% | $0.83 | https://arcprize.org/media/data/evaluations.json |
| 2025-07-09 | Grok 4 (Thinking) | 16.0% | $2.17 | evaluations.json |
| 2025-08-07 | GPT-5 (High) | 9.9% | $0.73 | evaluations.json |
| 2025-11-18 | Gemini 3 Pro | 31.1% | $0.81 | evaluations.json |
| 2025-11-24 | Claude Opus 4.5 (Thinking 64K) | 37.6% | $2.40 | evaluations.json; https://arcprize.org/blog/arc-prize-2025-results-analysis |
| 2025-12 | Gemini 3 Pro + Poetiq refinement | 54% | ~$30 | https://arcprize.org/blog/arc-prize-2025-results-analysis |
| 2025-12-05 | ARC Prize 2025 Kaggle winner (NVARC, compute-capped, offline) | 24.03% | Kaggle cap | https://arcprize.org/blog/arc-prize-2025-results-analysis |
| 2025-12-11 | GPT-5.2 Pro (High) | 54.2% | $15.72 | evaluations.json |
| 2026-02-12 | Gemini 3 Deep Think | 84.6% | $13.62 | evaluations.json |
| 2026-04-22 | GPT-5.5 (XHigh) | 85.0% | $1.87 | evaluations.json |
| 2026-06-09 | Claude Fable 5 (Max) | 89.2% | $5.45 | evaluations.json |
| 2026-07-09 | GPT-5.6 Sol (Max) | 92.5% | $1.44 | https://arcprize.org/results/openai-gpt-5-6-sol |
| 2026-09-02 | GPT-6 Astra (Max) | **95.0%** | $1.12 | https://arcprize.org/results/openai-gpt-6-astra |
| 2026-09-22 | Claude Opus 5.5 (High) | 93.3% | – | https://arcprize.org/results/anthropic-claude-opus-5-5 |

Human reference (ARC-AGI-2): 407 participants in San Diego (early 2025). **66% of attempted test pairs solved** (average test-taker level); average ~2.7 min per task; every task was solved by ≥2 people in ≤2 attempts, so a "human panel" collectively scores 100% by construction. Human cost ~$17/task. https://arxiv.org/abs/2505.11831 (PDF text) ; https://arcprize.org/arc-agi/2/

### ARC-AGI-3 (interactive games, no instructions; launched 2026-03-25)

| Date | System | Score (semi-private, standard harness unless noted) | Source |
|---|---|---|---|
| 2026-03-25 | Launch: Gemini 3.1 Pro 0.37%, GPT-5.4 (High) 0.26%, Opus 4.6 (Max) 0.25%, Grok 4.20 0.00% | <0.4% | https://arxiv.org/html/2603.24621v1 ; https://arcprize.org/blog/arc-agi-3-launch |
| 2026-06-01 | Claude Opus 4.8 (High) | 1.5% | https://arcprize.org/media/data/evaluations.json |
| 2026-06-30 | Kaggle Milestone #1 (open, local models: Qwen 3.6 27B, Gemma-4-31B) | Winners named; scores not published in post | https://arcprize.org/blog/arc-prize-2026-milestone-1 |
| 2026-07-09 | GPT-5.6 Sol (Max) | 7.8% (first model to win a public game) | https://arcprize.org/results/openai-gpt-5-6-sol |
| 2026-07-24 | Claude Opus 5 (High) | 30.2% | evaluations.json |
| 2026-09-02 | GPT-6 Astra (Max) | **62.7%** ($26,098 total). With OpenAI's "Provider Adapter" harness (keeps reasoning state, compaction): **99.9%** ($18,817). ARC Prize Verified | https://arcprize.org/blog/astra ; https://arcprize.org/results/openai-gpt-6-astra |
| 2026-09-22 | GPT-6 Luna | ≤0.6% (even with adapter) | evaluations.json |

Human reference (ARC-AGI-3): 486 participants, 2,893 attempts; environments kept only if ≥2 humans solved them on first attempt (so **100% is by construction**); median attempt 7.4 min; scoring uses action efficiency vs the **second-best human**. https://arxiv.org/html/2603.24621v1 Human cost ~$12.78 per game attempted. Astra "used fewer actions than the human baseline on 96.0% of levels." https://arcprize.org/blog/astra ARC Prize itself says that saturating ARC-AGI-3 "would not represent proof of achieving AGI". Same source.

### Placement
- Static abstract puzzles (ARC-AGI-1/2): **above the average adult** as of 2026 (95% vs ~66% of test pairs for the average human participant). Confidence **high**.
- Interactive novel environments (ARC-AGI-3): the best model is **approaching** the human reference under the standard harness (62.7% vs 100%-by-construction) and matches it with a vendor harness. Only one or two models are anywhere near; most frontier models are still under 3%. Confidence **medium**. The result is 3 weeks old at writing time.
- Efficiency caveat: $26k for a full ARC-AGI-3 run vs ~$12.78 per game for humans.

### Is the gap closing?
**Very fast.** ARC-AGI-2 went from ~0% to 95% in 18 months. ARC-AGI-3 went from 0.4% to 62.7% in about 5 months. The honest framing for the page: "novel puzzles" was the clearest human advantage in 2024. By late 2026 it is mostly gone for static puzzles and closing for interactive ones.

---

## 5. Visual-spatial and physical common sense

### Trajectory

| Date | Benchmark | AI result | Human reference | Source |
|---|---|---|---|---|
| 2024-07 | "VLMs are blind" (BlindTest: overlapping circles, line intersections, circled letters) | 4 SOTA VLMs average 58.07%; best Claude 3.5 Sonnet 77.84% | Trivial for humans (no formal number in abstract) | https://arxiv.org/abs/2407.06581 |
| 2025-03-25 | Mind the Gap (spatial reasoning, 13 VLMs) | Average accuracy "approximating random chance" | – | https://arxiv.org/abs/2503.19707 |
| 2025-04-14 | VisualPuzzles | o1 51.8%, Gemini 2.5 Pro 49.5%, Claude 3.7 48.3%; all models "below the 4th percentile of human accuracy" | Human 5th pct 57.5%, median 75.0%, 95th pct 89.3% | https://arxiv.org/html/2504.10342v2 |
| 2025-06-11 | IntPhys 2 (intuitive physics video: permanence, solidity, etc.) | "Most models performing at chance levels (50%)" | "Near-perfect" | https://arxiv.org/abs/2506.09849 |
| 2025-09 | ClockBench (analog clocks) launch | Best 13.3% (Gemini 2.5 Pro) | Humans 89.1% | https://clockbench.ai/ClockBench.pdf ; https://the-decoder.com/even-the-best-ai-models-cant-reliably-read-the-clock/ |
| 2026-09 | ClockBench (current) | GPT-5.6 Sol Max 66.7%, GPT-6 Astra Max 65.6%, Claude Opus 5 Max 60.7% | Humans 90.7% | https://clockbench.ai/ ; https://theslowai.substack.com/p/ai-clock-benchmark-capacity |
| 2026 | FrontierSpatial | Best model 45.2% | Human 91.22% | https://lacuna.tiptreesystems.com/work/frontierspatial-holistic-evaluation-of-spatial-reasoning-in-multimodal-large/wrk_7ec6e1acd9f4f011ce147ac428319c7b (secondary summary; primary paper not fetched, so treat as PARTIALLY UNVERIFIED) |

### SimpleBench (text; spatio-temporal, social, trick questions)
Source for all rows: https://simple-bench.com/static/js/leaderboard-data.js (fetched 2026-09-24). Release dates are from the same file.

| Date | Model | Score |
|---|---|---|
| 2024-08 | GPT-4o (08-06) | 17.8% |
| 2024-09-12 | o1-preview | 41.7% |
| 2025-02-24 | Claude 3.7 Sonnet (thinking) | 46.4% |
| 2025-04-16 | o3 (high) | 53.1% |
| 2025-06 | Gemini 2.5 Pro (06-05) | 62.4% |
| 2025-11-18 | Gemini 3 Pro Preview | 76.4% |
| 2026-02-17 | Gemini 3.1 Pro Preview | 79.6% |
| 2026-06-10 | Claude Fable | 81.9% |
| 2026-09-07 | GPT-6 Astra Pro | 86.5% |
| 2026-09-24 | Claude Opus 5.5 | **88.4%** |
| – | Human baseline (9 people) | 83.7% |
| – | Highest human score | 95.4% |

The human baseline is only **nine participants**. https://simple-bench.com/ As of 2026-09-24, three models are above it and none is above the best human.

### Embodiment / robotics (Moravec's paradox)
- Moravec (1988): easy to give computers "adult level performance on intelligence tests or playing checkers, and difficult or impossible to give them the skills of a one-year-old when it comes to perception and mobility." https://en.wikipedia.org/wiki/Moravec%27s_paradox
- π0.5 (Physical Intelligence, 2025-04-22): cleaning kitchens/bedrooms "in entirely new homes"; "it remains an open question how far such models can generalize in the wild." https://arxiv.org/abs/2504.16054
- 1X NEO (pre-orders 2025-10-28, $20k): reports that "most tasks were teleoperated by a human with a virtual reality headset"; the plan includes remote-operator sessions. https://en.wikipedia.org/wiki/1X_Technologies
- Figure 02 at BMW Spartanburg; first paid humanoid home cleaning (Gatsby, May 2026). https://en.wikipedia.org/wiki/Humanoid_robot (secondary)

### Placement
- Visual perception of everyday artifacts (clocks, precise spatial relations, physics in video): **below the average adult**. Confidence **high** for clocks and intuitive physics.
- Text-based everyday spatial/social trick questions (SimpleBench): **at or slightly above** a small-sample average adult, below the best humans. Confidence **medium**, because n=9.
- Physical manipulation and household robotics: **far below the average adult** (and below a young child in open-ended dexterity). Confidence **high**.

### Is the gap closing?
Visual: **moderately fast** (ClockBench 13%→67% in a year; still ~24 points short). Physical intuition and embodiment: **slowly**.

---

## 6. Famous "common sense" failures: fixed or not?

| Failure | First noted | Status | Source |
|---|---|---|---|
| "How many r's in strawberry?" (GPT-4o, Claude said 2) | viral mid-2024; explained by tokenization | Reasoning models (o1 onward, Sept 2024) generally get it right. Widely described as fixed, but no systematic 2026 test found | https://techcrunch.com/2024/08/27/why-ai-cant-spell-strawberry/ ; "generally fixed" is UNVERIFIED by a primary study |
| "Alice in Wonderland" problem (how many sisters does Alice's brother have?) | 2024-06-04 | GPT-4, Claude 3 Opus showed "dramatic breakdown"; "strong overconfidence in the wrong solutions" | https://arxiv.org/abs/2406.02061 |
| Trick questions / everyday reasoning (SimpleBench) | 2024 | GPT-4o 17.8% → Claude Opus 5.5 88.4% (above the 9-person human baseline) | https://simple-bench.com/static/js/leaderboard-data.js |
| Letter/visual primitives (count intersections, circled letter) | 2024-07 | Best 77.8% in 2024; no current re-run found | https://arxiv.org/abs/2407.06581 |

Placement: the viral gotchas from 2023–24 are **mostly fixed** in reasoning-mode frontier models. New gotchas keep appearing, especially in perception (clocks) and sycophancy. Treat each viral example as a snapshot. Don't present one as a permanent trait.

---

## Summary table for the page

| Axis | 2026 frontier AI vs average adult | Confidence | Gap trend |
|---|---|---|---|
| Learning on the job (weights) | Well below | High | Slow (scaffolding faster) |
| Long tasks, 50% success, software | At/above a skilled professional's workday (~12–17 h) | Medium | Fast (doubling ~4 mo) |
| Long tasks, reliability / messy real-world | Below | Medium | Moderate |
| Knowing limits / hallucination | Roughly at or below a careful adult; sycophancy a clear weakness | Low–Medium | Moderate |
| Static novel puzzles (ARC-AGI-1/2) | Above | High | Closed |
| Interactive novel environments (ARC-AGI-3) | Approaching (one model 62.7% standard harness) | Medium | Very fast |
| Everyday visual perception (clocks, physics) | Below | High | Moderate (visual), slow (physics) |
| Physical / embodied | Far below | High | Slow |

---

## Claims to avoid / unverified

1. **"AI can't solve ARC / novel puzzles that any human can."** False as of 2026. ARC-AGI-2: 95% (GPT-6 Astra) vs ~66% for an average participant. ARC-AGI-3: 62.7% standard, 99.9% adapter. https://arcprize.org/results/openai-gpt-6-astra
2. **"Humans score 100% on ARC-AGI-2/3."** Misleading. 100% is a *panel* result by construction (tasks kept only if ≥2 humans solved them). The average individual solves ~66% of attempted ARC-AGI-2 test pairs. https://arxiv.org/abs/2505.11831
3. **"Frontier AI scored <1% on ARC-AGI-3."** True only for March–June 2026. Say "at launch".
4. **"METR says AI can work autonomously for 16+ hours."** METR says explicitly that time horizon ≠ autonomous work duration, and that values above 16 h are unreliable. https://metr.org/notes/2026-01-22-time-horizon-limitations/
5. **"Doubling every 7 months."** Outdated. That was the March 2025 figure. TH1.1 gives ~129 days since 2023 and ~89 days since 2024. https://metr.org/blog/2026-1-29-time-horizon-1-1/
6. **"Hallucinations are steadily declining."** Not uniformly. o3 hallucinated more than o1 on PersonQA; the Vectara v2 reset shows 6–12% for frontier models; newer Claude Opus versions are not better than Haiku 4.5 there. Improvement is clear on AA-Omniscience.
7. **Any specific human hallucination or calibration rate** on these benchmarks: UNVERIFIED / no source found.
8. **OpenAI blog table (gpt-5-thinking-mini 52% abstention vs o4-mini 1%; error rates 26% vs 75%).** Commonly quoted, but I could not load openai.com (403). UNVERIFIED here. Check https://openai.com/index/why-language-models-hallucinate/ before using.
9. **"SimpleBench shows humans beat all AI."** Outdated as of September 2026. Also the baseline is n=9.
10. **"AI can't count r's in strawberry."** Outdated (mid-2024 snapshot). "Fixed in all current models" is itself UNVERIFIED.
11. **"No lab is working on continual learning / it's impossible."** Several labs publicly expect progress (Amodei, Douglas); Google has research architectures. Accurate claim: no deployed frontier model updates its weights from individual users' experience (to my search, 2026-09-24).
12. **1X NEO / home humanoids as "autonomous".** Reports say most demo tasks were teleoperated. https://en.wikipedia.org/wiki/1X_Technologies
13. **FrontierSpatial numbers** (45.2% vs 91.22%): from a secondary summary; primary paper not fetched. PARTIALLY UNVERIFIED.
14. **ClockBench "median error of 1 hour for the best model"**: from a Substack post, not the primary site. UNVERIFIED.
15. **The "4th percentile" claim for VisualPuzzles** applies to April-2025 models (o1, Claude 3.7, Gemini 2.5 Pro). No 2026 re-run was found. Don't present it as current.
16. **Third-party aggregators** (benchlm.ai, llm-stats, suprmind, codingfleet) were *not* used as primary sources. Some list numbers that don't match ARC Prize's verified data.
