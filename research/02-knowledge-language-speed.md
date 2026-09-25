# 02: Knowledge, languages, speed, writing/persuasion, and professional reasoning

Research for **"Two jagged minds"**. Scope: the axes where frontier LLMs have large and often under-appreciated advantages over humans.
Compiled 2026-09-24. Every factual line carries a URL. Anything not checked against a primary or near-primary source is marked **UNVERIFIED**.

Conventions:
- "Frontier AI" means the best publicly available model at that date, not an average model.
- Human reference levels: **average adult**, **professional/expert**, and **best humans**.
- Placement scale for 2026: *below average adult*, *around average adult*, *around professional*, *above professional*, *around best humans*, *beyond best humans*.
- Vendor-reported numbers are labelled as such. Where an independent evaluator exists, it is preferred.

---

## Axis 1: Breadth of knowledge

### 1.1 Trajectory: MMLU (57 subjects, 4-way multiple choice)

| Date | Model | Result | Source |
|---|---|---|---|
| Nov 2022 (model) / Mar 2023 (reported) | GPT-3.5 | 70.0% (5-shot) | GPT-4 Technical Report, Table 2: https://arxiv.org/abs/2303.08774 |
| 14 Mar 2023 | GPT-4 | 86.4% (5-shot) | https://arxiv.org/abs/2303.08774 |
| 6 Dec 2023 | Gemini Ultra | 90.04% (CoT@32, vendor). The report states this is the first model above the 89.8% human-expert estimate. It scores 84.0% with greedy sampling. | https://arxiv.org/abs/2312.11805 |
| 12 Sep 2024 | OpenAI o1 (pre-release) | 92.3% (vendor); o1-preview 90.8% | https://openai.com/index/learning-to-reason-with-llms/ |
| Jan 2025 | DeepSeek-R1 | 90.8% (open weights, vendor) | https://arxiv.org/abs/2501.12948 |
| 2025–2026 | — | MMLU is saturated and many labs have stopped reporting it (see MMLU-Pro and MMMLU below). | https://arxiv.org/abs/2406.04127 |

**Human baselines (MMLU)**
- **Average adult (proxy):** Amazon Mechanical Turk non-experts scored **34.5%**. Chance is 25%. https://arxiv.org/abs/2009.03300
- **Expert:** the benchmark authors estimate **~89.8%** "expert-level" accuracy. They derived it from 95th-percentile scores on real exams where available and from educated guesses elsewhere. No single human took the whole test. https://arxiv.org/abs/2009.03300
- **Best humans:** not measured. No person is a 95th-percentile expert in all 57 subjects, so the 89.8% figure is a *composite* of 57 specialists.

### 1.2 Trajectory: MMLU-Pro (harder, 10-way multiple choice, 12k questions)

| Date | Model | Result | Source |
|---|---|---|---|
| Jun 2024 | GPT-4o (best at launch) | 72.6%; GPT-4-Turbo 63.7% | https://arxiv.org/abs/2406.01574 |
| 22 Jan 2025 | DeepSeek-R1 | 84.0% (vendor) | https://arxiv.org/abs/2501.12948 |
| Nov 2025 | Gemini 3 Pro Preview (high) | 89.8% (independent: Artificial Analysis) | https://artificialanalysis.ai/evaluations/mmlu-pro |
| Nov 2025 | Claude Opus 4.5 (reasoning) | 89.5% (independent: Artificial Analysis) | https://artificialanalysis.ai/evaluations/mmlu-pro |
| 2026 | Various | Aggregators list 2026 vendor numbers of about 90–94% (for example Gemini 3.1 Pro and Claude Fable 5). These are **UNVERIFIED** against primary sources, and the aggregators disagree with each other. | https://pricepertoken.com/leaderboards/benchmark/mmlu-pro , https://benchlm.ai/benchmarks/mmluPro |

No published human baseline exists for MMLU-Pro. Do not plot one.

### 1.3 Multilingual knowledge (MMMLU: MMLU professionally translated into 14 languages)

| Date | Model | Avg over 14 languages | Lowest language | Source |
|---|---|---|---|---|
| Jul 2024 | GPT-4o-mini | 70.5% | — | https://github.com/openai/simple-evals/blob/main/multilingual_mmlu_benchmark_results.md |
| Nov 2024 | GPT-4o (2024-11-20) | 81.4% | — | same |
| Dec 2024 | o1 | 87.7% | — | same |
| Apr 2025 | o3-high | 88.8% | Yoruba 78.0%; Swahili 86.0%; Italian 91.2% | same |
| Feb 2026 | Gemini 3.1 Pro | 92.6% (vendor) | — | https://deepmind.google/models/model-cards/gemini-3-1-pro/ |

In short, a frontier model in 2026 answers expert-level exam questions at roughly 90%+ **in each of 14 languages, including Swahili and Yoruba**. No human baseline exists for this. A human who scores ~90% on MMLU in 14 languages does not exist, which makes this one of the cleanest "beyond best humans" breadth points.

### 1.4 Harder "expert" knowledge: GPQA Diamond (graduate-level, "Google-proof" science)

This benchmark may belong to a separate science-reasoning axis. It is included here because it gives the clearest expert-vs-non-expert human baseline.

| Date | Model | Result | Source |
|---|---|---|---|
| Nov 2023 | GPT-4 (few-shot CoT) | ~39% on the main set (paper) | https://arxiv.org/abs/2311.12022 |
| Jan 2025 | DeepSeek-R1 | 71.5% (vendor) | https://arxiv.org/abs/2501.12948 |
| Jul 2025 | Grok 4 | 87% ±2% (independent: Epoch AI) | https://epoch.ai/benchmarks/gpqa-diamond |
| Feb 2026 | Gemini 3.1 Pro | 94.3% (vendor) | https://deepmind.google/models/model-cards/gemini-3-1-pro/ |

Human baselines: **PhD-level domain experts 65%** (74% after discounting mistakes the experts later acknowledged). **Skilled non-experts 34%**, even with over 30 minutes and unrestricted web access. https://arxiv.org/abs/2311.12022. Epoch cites a **69.7%** expert baseline from OpenAI's recruited PhDs: https://epoch.ai/benchmarks/gpqa-diamond

### 1.5 Professional exams (dated)

**Bar exam (US)**

| Date | Model | Result | Source |
|---|---|---|---|
| 29 Dec 2022 | GPT-3.5 (text-davinci-003) | 50.3% on a practice MBE (multiple choice). Chance is 25%. Passing level on Evidence and Torts only. | https://arxiv.org/abs/2212.14402 |
| 14–15 Mar 2023 | GPT-3.5 (ChatGPT) | UBE 213/400, **~10th percentile** (OpenAI) | https://arxiv.org/abs/2303.08774 |
| 14–15 Mar 2023 | GPT-4 | UBE **~297–298/400**. Claimed "~90th percentile". MBE 75.7% vs 68% human average. | https://arxiv.org/abs/2303.08774 ; https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4389233 |
| 2024 (published *AI & Law* vol. 33) | Martínez critique | The 90th-percentile figure is inflated. Against a July exam population GPT-4 scores **below the 69th percentile** (~48th on essays). Against those who passed, it scores **~48th percentile** overall and **~15th percentile on essays**. The MBE score replicates; essay grading is questioned. | https://link.springer.com/article/10.1007/s10506-024-09396-9 ; preprint https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4441311 |
| study finalized May 2025, blog 23 Sep 2025 | 59 LLMs on 200 practice MBE questions | More than two-thirds of models beat the average human test-taker. Top model ("ChatGPT-5" per blog) 97.6%. | https://matthewstubenberg.com/blog/AI%20Race%20to%20100%20Percent%20on%20the%20Bar%20Exam ; code/data https://github.com/HawaiiLawSchoolTechIncubator/AI-MBE-Benchmark |
| 13 Jul 2026 (LinkedIn post) | Claude Fable 5 | **210/210 (100%)** on the same practice MBE set, ~$6 API cost, ~10 s per question | https://www.linkedin.com/posts/matthew-stubenberg_well-it-finally-happened-an-ai-model-correctly-activity-7482410775534448641-urAX (date decoded from post ID; practice questions, not an official administration) |

**Medical licensing (USMLE-style)**

| Date | Model | Result | Source |
|---|---|---|---|
| 9 Feb 2023 | ChatGPT (GPT-3.5) | At or near the ~60% pass threshold on USMLE Steps 1–3 | https://journals.plos.org/digitalhealth/article?id=10.1371/journal.pdig.0000198 |
| 20 Mar 2023 | GPT-4 | Exceeds the USMLE pass score by **>20 points** with no special prompting | https://arxiv.org/abs/2303.13375 |
| May 2023 | Med-PaLM 2 | 86.5% on MedQA (USMLE-style) | https://arxiv.org/abs/2305.09617 (**UNVERIFIED in this session**; figure confirmed only via secondary https://benchmarkingagents.com/medqa-medical-benchmark/) |
| late 2024 | OpenAI o1 | ~96.5% on MedQA (secondary leaderboard) | **UNVERIFIED** (secondary: https://pricepertoken.com/leaderboards/benchmark/medqa). Treat MedQA as saturated. |

**Accounting (CPA)**

| Date | Model | Result | Source |
|---|---|---|---|
| Apr 2023 | ChatGPT (GPT-3.5) | Failed all four sections (AUD 46, BEC 48, FAR 35, REG 39) | https://www.accountingtoday.com/news/we-ran-the-cpa-exam-through-chatgpt-and-it-failed-miserably |
| May 2023 | GPT-4 | Passed all four sections (AUD 91.5, BEC 85.7, FAR 78, REG 82) in an academic study (with prompting aids) | https://www.cfodive.com/news/chatgpt-aces-cpa-exam-prior-version-flunked-accounting-audit/651333/ ; paper https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4452175 (paper **UNVERIFIED in this session**) |

**Sommelier (theory only)**

| Date | Model | Result | Source |
|---|---|---|---|
| Mar 2023 | GPT-3.5 | Intro 80%, Certified 58%, Advanced 46% | https://arxiv.org/abs/2303.08774 (Table 1) |
| Mar 2023 | GPT-4 | Intro 92%, Certified 86%, Advanced 77% (theory knowledge only; no tasting or service) | https://arxiv.org/abs/2303.08774 |

### 1.6 Placement judgment (2026)
- **Versus average adult:** far above. Non-experts score 34.5% on MMLU and 34% on GPQA even with web access.
- **Versus a single professional in their own field:** at or above on multiple-choice exam knowledge. On GPQA, frontier models (87–94%) exceed PhD experts answering questions in their own field (65–74%).
- **Versus best humans:** **beyond** on *breadth*. No human holds expert-level exam knowledge across 57 subjects in 14+ languages at once. On *depth* at the research frontier, AI does not clearly exceed the best specialists; HLE-type benchmarks are still unsolved (see caveats).
- **Radar value suggestion:** breadth of knowledge is 2026's clearest "beyond best humans" axis. **Confidence: high** for breadth. **Medium** for "exceeds experts within their own specialty".

### 1.7 Skeptic's caveats
- **Contamination and memorization:** exam questions circulate online. GPT-4's report ran contamination checks, but these are imperfect. https://arxiv.org/abs/2303.08774
- **Benchmark errors cap the ceiling:** an estimated 6.49% of MMLU questions contain errors, and 57% of the Virology subset is flawed. Scores above ~93% say little. https://arxiv.org/abs/2406.04127
- **The expert baseline is synthetic:** 89.8% is a composite of estimated expert scores, not a measured human. https://arxiv.org/abs/2009.03300
- **Exam-passing is not practice:** the bar exam percentile was inflated (Martínez). Multiple choice is the format where LLMs look strongest; essays and performance tests are weaker. https://link.springer.com/article/10.1007/s10506-024-09396-9
- **Knowledge is not reliable recall:** models still hallucinate confidently. The Rodman study quotes "The models are equally convincing whether they are right or wrong." https://spectrum.ieee.org/ai-clinical-decision-support
- **Hard frontier questions remain:** on Humanity's Last Exam, 2026 leaderboards show frontier models at roughly 55–67%, and the protocols vary (tools or no tools). https://benchlm.ai/benchmarks/hle ; https://siliconangle.com/2026/09/22/anthropic-releases-claude-opus-5-5-and-openai-counters-with-two-cheaper-gpt-6-models/ (Opus 5.5: 67.7% with tools, vendor)

---

## Axis 2: Languages

### 2.1 Trajectory

| Date | System | Result | Source |
|---|---|---|---|
| Jul 2022 (pre-period anchor) | Meta NLLB-200 (specialist MT, not an LLM) | Translation across 200 languages; FLORES-200 benchmark of 204 languages, professionally translated | https://arxiv.org/abs/2207.04672 ; Nature 2024: https://www.nature.com/articles/s41586-024-07335-x |
| Mar 2023 | GPT-4 | On MMLU machine-translated into 26 languages, GPT-4 beats GPT-3.5's *English* score in 24 of 26, including Latvian, Welsh and Swahili | https://arxiv.org/abs/2303.08774 |
| Sep 2023 | MTOB benchmark | Human baseline: author Garrett Tanzer studied a 573-page Kalamang grammar for **~10 hours over several weeks**, then scored 51.6 chrF (kgv→eng) and 57.0 (eng→kgv). The best LLMs at the time were lower (44.7 and 45.8). | https://arxiv.org/abs/2309.16575 ; https://lukemelas.github.io/mtob/ |
| Feb 2024 (v5 Dec 2024) | Gemini 1.5 Pro, in-context, ~250k tokens of Kalamang materials | Human-rated (0–6): **eng→kgv 5.46 vs human learner 5.58**; **kgv→eng 4.14 vs 5.52**. Kalamang has <200 speakers; 0-shot scores were essentially random. | https://arxiv.org/abs/2403.05530 |
| Jun 2024 | Google Translate (PaLM 2) | +110 languages, total **243** | https://blog.google/products-and-platforms/products/translate/google-translate-new-languages-2024/ |
| Jul 2024 | GPT-4 vs human translators (Yan et al.) | GPT-4 is **comparable to junior translators** on total errors and **lags medium and senior translators**. Quality falls toward low-resource directions; the model tends to translate literally. | https://arxiv.org/abs/2407.03658 |
| Nov 2024 | WMT24 findings | Most submissions were LLM-based. One system outranked the human reference for English→German, but not significantly. Title: "The LLM Era Is Here but MT Is Not Solved Yet". | https://aclanthology.org/2024.wmt-1.1/ |
| Feb 2025 | WMT24++ (55 languages and dialects) | LLMs (o1, Gemini 1.5 Pro, Claude 3.5) are the best MT systems **in all 55 languages** *by automatic metrics*. The authors caution that metrics may be biased against human translation. | https://arxiv.org/abs/2502.12404 |
| Apr 2025 | o3-high on MMMLU | 88.8% average over 14 professionally translated languages; Yoruba 78.0% | https://github.com/openai/simple-evals/blob/main/multilingual_mmlu_benchmark_results.md |
| Nov 2025 | WMT25 findings (human evaluation, ESA/MQM) | **Gemini 2.5 Pro** is in the top cluster for 14 of 16 pairs and **on par with or better than human translation in 10**. **Human references were in the winning cluster for only 6 of 15 pairs.** | https://aclanthology.org/2025.wmt-1.22.pdf |
| Feb 2026 | Gemini 3.1 Pro | MMMLU 92.6% (vendor) | https://deepmind.google/models/model-cards/gemini-3-1-pro/ |
| Dec 2025 – Jun 2026 | Google Translate / Gemini Live | Gemini-powered text translation plus live speech-to-speech in 70+ languages | https://blog.google/products-and-platforms/products/search/gemini-capabilities-translation-upgrades/ (details **partly UNVERIFIED**; the 249-language total for April 2026 comes from secondary sources only) |

### 2.2 Human baselines
- **Average adult:** in the EU, **59%** can hold a conversation in at least one foreign language and **28%** in at least two (Special Eurobarometer 540, 2024). So the typical European adult speaks 1–2 languages beyond, or including, their native one. https://translation.ec.europa.eu/languages-eu-why-multilingualism-matters/europeans-language-skills_en ; https://europa.eu/eurobarometer/surveys/detail/2979. A figure for adults worldwide or in the US is **UNVERIFIED** in this session.
- **Professional:** professional translators usually work in 1–3 language pairs. That figure is **UNVERIFIED** and is common industry knowledge only. The GPT-4 comparison above uses junior, medium and senior professionals as tiers. https://arxiv.org/abs/2407.03658
- **Best humans:** Michael Erard's "hyperpolyglot" threshold is about **11 languages**. https://themorningnews.org/king-of-the-hyperpolyglots/. Emil Krebs reportedly spoke **68 languages**, a historical claim that has not been tested. https://en.wikipedia.org/wiki/Emil_Krebs

### 2.3 Placement judgment (2026)
- **Breadth of languages (number used competently):** **beyond best humans**. Frontier LLMs answer expert-level questions at ~78–93% across 14 tested languages and are the top MT systems by metrics across 55 languages. That breadth exceeds any documented hyperpolyglot. **Confidence: high.**
- **Translation quality in high-resource pairs:** **around professional**. The best LLM matches or beats human reference translations in most WMT25 pairs. In 2024 it matched junior professionals but trailed senior ones. **Confidence: medium.** Evidence from 2026 on senior translators was not found.
- **Low-resource and in-context language learning:** **around a motivated human learner with the same materials** (MTOB). The model reached that level in seconds of reading; the human needed ~10 hours of study. **Confidence: medium.** See the critique below.

### 2.4 Skeptic's caveats
- **The Kalamang result is mostly parallel examples, not grammar:** Aycock et al. (Sep 2024, revised Apr 2025) found that "almost all improvements stem from the book's parallel examples rather than its grammatical explanations". A fine-tuned encoder-decoder does comparably. https://arxiv.org/abs/2409.19151
- **The MTOB human rater was a non-fluent learner who could recognize his own translations**, so the 0–6 scores "should be interpreted in context". https://arxiv.org/abs/2403.05530
- **Human references are not a gold ceiling:** WMT25 notes that humans landing outside the top cluster may reflect "stylistic or lexical preferences of the annotators". Past parity claims based on isolated segments were later refuted. https://aclanthology.org/2025.wmt-1.22.pdf ; https://aclanthology.org/2024.wmt-1.1/
- **Metric bias:** the WMT24++ all-55-language win relies on automatic metrics, which the authors themselves flag. https://arxiv.org/abs/2502.12404
- **Performance drops steeply for low-resource languages** (Yoruba 78% vs Italian 91% on MMMLU). https://github.com/openai/simple-evals/blob/main/multilingual_mmlu_benchmark_results.md
- **Speaking is not text:** most results here are text-only. Pronunciation, conversational fluency and cultural pragmatics are less well evaluated.

---

## Axis 3: Speed and scale

### 3.1 Context window trajectory (how much the model can "hold in view" at once)

| Date | Model | Max context | Source |
|---|---|---|---|
| 14 Mar 2023 | GPT-4 | 8,192 / 32,768 tokens | https://en.wikipedia.org/wiki/GPT-4 |
| 11 May 2023 | Claude (100K) | 100,000 tokens (~75K words). Claude Instant read *The Great Gatsby* (72K tokens) and found an altered line in **22 seconds**. Anthropic: a person needs "~5+ hours" to read 100K tokens. | https://www.anthropic.com/news/100k-context-windows |
| Nov 2023 | GPT-4 Turbo | 128K | https://en.wikipedia.org/wiki/GPT-4 |
| Feb 2024 | Gemini 1.5 Pro | 1M in production, **10M tested**. 10M tokens ≈ 7M words, or "more than ten times" *War and Peace* (587,287 words). | https://arxiv.org/abs/2403.05530 |
| 27 Jun 2024 | Gemini 1.5 Pro | 2M tokens open to all developers | https://developers.googleblog.com/en/new-features-for-the-gemini-api-and-google-ai-studio/ |
| 5 Apr 2025 | Llama 4 Scout | 10M tokens | https://ai.meta.com/blog/llama-4-multimodal-intelligence/ |
| Feb 2026 | Gemini 3.1 Pro | 1M | https://deepmind.google/models/model-cards/gemini-3-1-pro/ |
| Sep 2026 | Claude Opus 5.5, GPT-6 family | ~1M tokens (per the Artificial Analysis leaderboard and secondary reports) | https://artificialanalysis.ai/leaderboards/models (secondary: https://www.morphllm.com/claude-context-window) |

### 3.2 Throughput and human comparison

| Quantity | Human | Frontier AI (2026) | Source |
|---|---|---|---|
| Silent reading | **238 wpm** non-fiction, 260 wpm fiction (meta-analysis of 190 studies, 18,573 participants) | Ingestion is much faster than generation. In 2023, 72K tokens took 22 s, about 3,300 tokens/s (~2,450 words/s). | https://www.sciencedirect.com/science/article/pii/S0749596X19300786 (PDF mirror https://gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf) ; https://www.anthropic.com/news/100k-context-windows |
| Typing / writing | **51.6 wpm** average (SD 20.2) across 168,000 volunteers. The brief's ~40 wpm is the common textbook figure. | Top frontier models generate **~50–90 output tokens/s** on standard serving (e.g. Opus 5.5 ~79–92 t/s; GPT-6 Astra ~50–53 t/s). Specialized hardware runs smaller or open models at **~1,000–3,000 t/s**. | https://userinterfaces.aalto.fi/136Mkeystrokes/ ; https://artificialanalysis.ai/leaderboards/models ; https://artificialanalysis.ai/providers/cerebras |
| Oral reading | 183 wpm | — | Brysbaert 2019 (above) |

**Derived comparisons.** These are our arithmetic, not source claims. Tokens are converted to words at 0.75 words/token, the ratio Anthropic gives ("100,000 tokens ... around 75K words").
- A **1M-token** corpus ≈ 750,000 words ≈ **~1.3 × *War and Peace*** ≈ **~52 hours** of non-stop reading at 238 wpm, or roughly 1.5 working weeks. A 1M-context model takes it in as a single prompt. Measured ingestion time at 1M tokens is **UNVERIFIED**. At the 2023 rate of ~3,300 tokens/s it would be about 5 minutes; current prefill rates are likely faster but were not measured here.
- Generation: 80 tokens/s ≈ 60 words/s ≈ **3,600 wpm**, about **70×** average typing speed. On ~1,000 t/s hardware the gap is about 850×.
- **Parallelism:** a human does one of these at a time. An API user can run many instances at once, limited only by rate limits and budget. This is not a benchmarked figure.

### 3.3 Cost per task vs human labor

| Date | Finding | Source |
|---|---|---|
| Mar 2023 → 2025 | Price to reach a fixed capability level fell **9× to 900× per year** depending on the task. For GPT-4-level GPQA performance it fell ~40×/year. The fastest drops are recent and may not persist. | https://epoch.ai/data-insights/llm-inference-price-trends (12 Mar 2025) |
| 25 Sep 2025 | GDPval: 220 gold tasks across 44 occupations, built by professionals averaging 14 years' experience. Best model **Claude Opus 4.1: 47.6%** win-or-tie vs expert deliverables. | https://arxiv.org/abs/2510.04374 |
| 25 Sep 2025 | GDPval **naive** speed/cost ratios vs experts: GPT-5 **90× faster, 474× cheaper**; GPT-4o 327×/5,172×. **Review-adjusted** (the expert reviews the model output and redoes it if bad): GPT-5 only **1.12× faster, 1.18× cheaper**, and GPT-4o is *slower and costlier* (0.87×/0.90×). | https://arxiv.org/html/2510.04374v1 |
| 11 Dec 2025 | GPT-5.2 Thinking: beats or ties professionals on **70.9%** of GDPval comparisons, at ">11× the speed and <1% the cost" (vendor claim) | https://openai.com/index/introducing-gpt-5-2/ (403 to our fetcher; wording confirmed via https://www.inc.com/ben-sherry/openais-latest-model-is-scarily-good-at-these-important-work-functions/91278177). Treat as **vendor-reported**. |
| Jun–Sep 2026 | GDPval-AA v2 (Artificial Analysis Elo version). Opus 5.5 at 1846 Elo (vendor-reported), up from Opus 5's 1708. | https://artificialanalysis.ai/evaluations/gdpval-aa ; https://siliconangle.com/2026/09/22/anthropic-releases-claude-opus-5-5-and-openai-counters-with-two-cheaper-gpt-6-models/ |
| 22 Sep 2026 | Prices: Claude Opus 5.5 $4 in / $20 out per 1M tokens; GPT-6 Luna $0.10 / $0.50 | https://siliconangle.com/2026/09/22/anthropic-releases-claude-opus-5-5-and-openai-counters-with-two-cheaper-gpt-6-models/ |
| Jul 2026 | A perfect score on 210 practice MBE questions cost ~$6 in API fees, at ~10 s per question | https://www.linkedin.com/posts/matthew-stubenberg_well-it-finally-happened-an-ai-model-correctly-activity-7482410775534448641-urAX |

### 3.4 Placement judgment (2026)
- **Raw reading and writing throughput:** **beyond best humans** by 1–3 orders of magnitude. Speed-readers do not change this. **Confidence: high.**
- **Working memory / span of text held at once:** **beyond best humans**. About 1M tokens is available in one pass, though quality at that length is limited (see caveats). **Confidence: high** for capacity, **medium** for usable comprehension.
- **Cost per task, all-in:** **cheaper than professionals on raw output, near parity once review is counted** (GDPval 2025). The 2026 figure likely favours AI more, but there is no independent all-in measurement. **Confidence: medium.**

### 3.5 Skeptic's caveats
- **A long context is not long understanding:** Gemini 3.1 Pro's own card reports MRCR v2 at **84.9% at 128k but 26.3% at 1M** tokens (pointwise). https://deepmind.google/models/model-cards/gemini-3-1-pro/
- **Naive speed and cost ratios mislead:** once experts review and fix outputs, GDPval's 90×–474× gains shrink to about 1.1–1.2× (GPT-5, 2025). The ratios also exclude "the cost of catastrophic mistakes". https://arxiv.org/html/2510.04374v1
- **Reasoning models trade speed for quality:** high-effort settings produce many hidden tokens. On WMT25, running Gemini 2.5 Pro with no reasoning budget produced a 6.6× increase in output tokens. https://aclanthology.org/2025.wmt-1.22.pdf
- **Typing is not composing:** 52 wpm is transcription speed. Humans compose original prose far more slowly. A composition-rate figure is **UNVERIFIED** here, so do not cite one.
- **Headline t/s figures come from specific providers and hardware**, not the default experience.

---

## Axis 4: Writing and persuasion quality

### 4.1 Trajectory

| Date | Study | Result | Source |
|---|---|---|---|
| Sep 2023 (CHI 2024) | Chakrabarty et al., "Art or Artifice?" | LLM stories passed **3–10× fewer** Torrance Test of Creative Writing criteria than stories by professional authors. LLM judges did not correlate with experts. | https://arxiv.org/abs/2309.14556 ; https://dl.acm.org/doi/10.1145/3613904.3642731 |
| Sep 2024 | Costello, Pennycook & Rand (Science) | Dialogues with GPT-4 Turbo reduced conspiracy belief by **~20%** among 2,190 believers. The effect lasted 2 months. **Editorial Expression of Concern, 11 Jun 2026:** data-processing errors were found, but the authors say corrected results match in direction, significance and size. | https://www.science.org/doi/10.1126/science.adq1814 ; https://www.eurekalert.org/news-releases/1131247 |
| Nov 2024 | Porter & Machery (Sci. Reports) | 1,634 non-expert readers identified AI poems at **46.6%**, below chance. ChatGPT-3.5 poems in the style of Shakespeare, Dickinson and others were *more* often judged human and rated higher on rhythm and beauty. | https://www.nature.com/articles/s41598-024-76900-1 |
| 31 Mar 2025 | Jones & Bergen, three-party Turing test | **GPT-4.5 (with persona prompt) judged human 73%** of the time, more often than real humans; LLaMa-3.1-405B 56%; GPT-4o 21%; ELIZA 23% | https://arxiv.org/abs/2503.23674 |
| 19 May 2025 | Salvi et al. (Nature Human Behaviour) | 900 US crowdworkers in debates. **Personalized GPT-4 was more persuasive than humans 64.4% of the time** (+81.2% relative odds). **Without personalization, GPT-4 was not significantly better than humans.** | https://www.nature.com/articles/s41562-025-02194-6 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12367540/ |
| Jul 2025 / Science Dec 2025 | Hackenburg et al., "The levers of political persuasion" | 19 LLMs, 76,977 responses from 42,357 people. Post-training raised persuasiveness by up to 51% and prompting by up to 27%, more than personalization or scale. **Methods that raised persuasiveness systematically reduced factual accuracy.** | https://www.science.org/doi/10.1126/science.aea3884 ; https://arxiv.org/abs/2507.13919 |
| 15 Oct 2025 | Chakrabarty, Ginsburg & Dhillon | Pastiches of 50 award-winning authors. **Prompted** AI was strongly disfavored by MFA readers on quality (OR 0.13); lay readers preferred it (OR 1.82). **Fine-tuned** on each author's work, AI was preferred even by MFA readers (quality OR 1.87) and more strongly by lay readers (OR 5.42). | https://arxiv.org/abs/2510.13939 |
| 15 Jun 2026 | Hackenburg et al., "AI systems out-persuade expert humans" (preprint) | 4 preregistered experiments, 6,923 participants, 18,978 conversations, using Claude Opus 4.1/4.6, GPT-4o, GPT-5.4, Grok 4.20 and Gemini 2.5 Pro. AI advantage in attitude change: **+8.2 pp over laypeople, +5.9 over professional canvassers, +4.6 over elite debaters** (world championship level). AI also out-raised professional fundraisers in real (small) donations. **When AI was held to human speed and message length, the gap to coached elite debaters fell to 0.0 pp.** | https://arxiv.org/abs/2606.16475 |

### 4.2 Human baselines
- **Average adult:** the laypeople and crowdworker opponents in Salvi 2025 and Hackenburg 2026. Non-expert poetry readers in Porter & Machery 2024.
- **Professional:** professional canvassers and fundraisers (Hackenburg 2026). MFA-trained writers (Chakrabarty 2025). Professional authors (Chakrabarty CHI 2024).
- **Best humans:** world-championship debaters (Hackenburg 2026). Canonical poets (Porter & Machery 2024, but judged by lay readers). Award-winning authors as style targets (Chakrabarty 2025).

### 4.3 Placement judgment (2026)
- **Persuasion in text conversation:** **above professional, around or above best humans** per one large 2026 preprint. Much of the edge comes from speed and volume of information rather than per-message skill. **Confidence: medium.** The key 2026 result is not yet peer-reviewed.
- **Writing as judged by lay readers:** **above average adult, often preferred over professionals.** **Confidence: medium.**
- **Literary and creative quality as judged by experts:** **around professional at best, and only when fine-tuned on a target author.** Out-of-the-box prompting is still clearly below expert writers in expert eyes. **Confidence: medium-low.** The evidence is mixed and dated.

### 4.4 Skeptic's caveats
- **Lay preference is not literary quality.** Porter & Machery used non-experts and classic poems in older idiom. Critiques: https://lithub.com/on-the-report-of-poetrys-death-or-what-does-that-ai-poetry-study-really-tell-us/
- **Salvi 2025's human opponents were Prolific crowdworkers**, not skilled persuaders, arguing randomly assigned sides. Unpersonalized GPT-4 was *not* significantly better. https://pmc.ncbi.nlm.nih.gov/articles/PMC12367540/
- **Persuasiveness trades off against truth** (Hackenburg, Science 2025). This is a risk, not a pure capability win. https://www.science.org/doi/10.1126/science.aea3884
- **The Turing-test "win" depended on a persona prompt.** GPT-4o without one scored below ELIZA. https://arxiv.org/abs/2503.23674
- **The Costello et al. data carries an Expression of Concern** (Jun 2026). https://www.eurekalert.org/news-releases/1131247
- **The 2026 expert-debater result is a preprint.** The advantage vanished under human-matched speed and length. https://arxiv.org/abs/2606.16475

---

## Axis 5: Medical and professional reasoning "in the wild"

### 5.1 Trajectory

| Date | Study | Result | Source |
|---|---|---|---|
| Feb–Mar 2023 | USMLE-style exams | ChatGPT at or near the pass threshold, then GPT-4 more than 20 points above it (see §1.5) | https://journals.plos.org/digitalhealth/article?id=10.1371/journal.pdig.0000198 ; https://arxiv.org/abs/2303.13375 |
| 28 Oct 2024 | Goh et al., JAMA Netw Open, RCT, 50 physicians (26 attendings, 24 residents) | Diagnostic reasoning score: **physicians + GPT-4 76%** vs **physicians + conventional resources 74%** (no significant difference, P=.60). **GPT-4 alone 92%**, 16 pp above the control group (P=.03). | https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2825395 |
| 14 Dec 2024 (preprint); **30 Apr 2026 (Science)** | Brodeur, Rodman et al. | o1-preview matched or exceeded physicians in all 6 experiments. NEJM CPC cases: exact or very close diagnosis **88.6%** vs GPT-4's 72.9%. **Real Beth Israel ED cases (preprint, 79 cases):** o1 65.8% at triage, 69.6% at the ED physician stage, 79.7% at admission, vs attending physicians at **54.4 / 60.8 / 75.9%** and **48.1 / 50.6 / 68.4%**. Blinded raters could not tell AI from human. | preprint https://arxiv.org/abs/2412.10849 ; Science https://www.science.org/doi/10.1126/science.adz4433 ; https://www.harvardmagazine.com/ai/ai-outperforms-doctors-diagnosis-harvard-study |
| 30 Jun 2025 | Microsoft MAI-DxO (orchestrating o3), preprint | 304 NEJM case records, run as sequential diagnosis (the model orders tests step by step). **85.5%** accuracy at the max-accuracy setting (80% at a lower-cost setting) vs **20%** mean for **21 generalist physicians (5–20 years' experience)**. ~20% lower test costs than physicians. | https://arxiv.org/abs/2506.22405 ; https://microsoft.ai/news/the-path-to-medical-superintelligence/ |
| Sep 2025 → Dec 2025 | GDPval (44 occupations, including nurses, lawyers and analysts) | Win-or-tie vs experienced professionals: **47.6%** (Claude Opus 4.1, Sep 2025) → **70.9%** (GPT-5.2 Thinking, Dec 2025; vendor) | https://arxiv.org/abs/2510.04374 ; https://openai.com/index/introducing-gpt-5-2/ |

### 5.2 Human baselines
- **Average adult:** not meaningful for diagnosis. Lay-public baselines were not found.
- **Professional:** attendings and residents (Goh). ED attending physicians (Brodeur/Rodman). Generalist physicians (MAI-DxO). Professionals with ~14 years' experience (GDPval).
- **Best humans:** specialist expert panels exist only as graders, not as competitors. No head-to-head against top specialist diagnosticians was found. The NEJM CPC discussants are top experts, but their accuracy as a baseline was **not found**.

### 5.3 Placement judgment (2026)
- **Text-based diagnostic reasoning on vignettes and records:** **above typical physicians.** Replicated across Goh 2024, Brodeur/Rodman (Science 2026) and MAI-DxO 2025. **Confidence: medium-high** for "above typical physician on text cases".
- **Versus best specialists and in real clinical practice:** **unknown or unproven.** No prospective clinical outcome trials were found. **Confidence: low.**

### 5.4 Skeptic's caveats
- **MAI-DxO's physicians were handicapped:** generalists with no access to colleagues, textbooks, the internet or generative AI, working on deliberately hard NEJM puzzle cases. The 20% baseline is not realistic practice. It is a preprint, and Microsoft says the system is not validated clinically. https://microsoft.ai/news/the-path-to-medical-superintelligence/
- **Text-only:** the ED study gave no images, ECGs, physical exam or patient conversation (Manrai, in Harvard Magazine). https://www.harvardmagazine.com/ai/ai-outperforms-doctors-diagnosis-harvard-study
- **Scoring disputes:** with other rubrics, the same models score poorly on differential lists (Rao et al., per IEEE Spectrum). There is "no perfect way to evaluate LLMs in clinical reasoning". https://spectrum.ieee.org/ai-clinical-decision-support
- **Human + AI did not beat AI alone (Goh 2024).** This is a collaboration problem, but it also means that deploying AI to doctors does not automatically deliver the AI-alone number. https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2825395
- **The ED percentages above come from the preprint (79 cases).** Harvard Magazine describes 76 cases in the published Science version, and the final numbers may differ. Check the Science paper before quoting exact figures.

---

## Summary: suggested 2026 radar placements for these axes

| Axis | 2026 frontier AI vs humans | Confidence |
|---|---|---|
| Breadth of knowledge | Beyond best humans (breadth); at or above experts on in-field MCQ | High / Medium |
| Languages (breadth) | Beyond best humans | High |
| Translation quality (high-resource) | Around professional | Medium |
| Reading/writing speed and span | Beyond best humans (orders of magnitude) | High |
| Cost per task (all-in) | Cheaper on raw output; near parity after review (2025 evidence) | Medium |
| Persuasion (text) | Above professional, possibly above elite debaters | Medium |
| Creative writing (expert-judged) | Below to around professional | Medium-low |
| Text-based diagnostic reasoning | Above typical physician | Medium-high |

Late-2022 anchor points for the animation:
- Knowledge: GPT-3.5 at 70% on MMLU (https://arxiv.org/abs/2303.08774).
- Bar exam: about 50% on a practice MBE, ~10th percentile on the UBE (https://arxiv.org/abs/2212.14402).
- Context: ~4K tokens. **UNVERIFIED** for ChatGPT at launch (Nov 2022); only GPT-4's 8K/32K was verified.
- Medicine: ChatGPT was near the USMLE pass line (Feb 2023, https://journals.plos.org/digitalhealth/article?id=10.1371/journal.pdig.0000198).

---

## Claims to avoid / unverified

1. **"GPT-4 scored in the 90th percentile on the bar exam."** Avoid without qualification. Martínez puts it below the 69th percentile vs July takers and ~48th vs passers (15th on essays). https://link.springer.com/article/10.1007/s10506-024-09396-9
2. **"AI passed the bar / USMLE, so it can practice law or medicine."** These are exam results, mostly multiple choice. They are not licensure or real-world performance.
3. **"MMLU human expert = 89.8%" presented as a measured human.** It is an estimated composite. https://arxiv.org/abs/2009.03300
4. **"AI is 100× faster and 100× cheaper than experts" (GDPval).** This is naive, inference-only. Review-adjusted, it was ~1.1–1.2× for GPT-5 in 2025. https://arxiv.org/html/2510.04374v1
5. **"Gemini learned Kalamang from a grammar book."** It mostly used the book's parallel sentences (https://arxiv.org/abs/2409.19151). It matched a human learner only for eng→kgv, and it lagged for kgv→eng (4.14 vs 5.52).
6. **"LLMs translate better than professional translators" in general.** True in several WMT25 pairs by human evaluation, but junior-level vs seniors in 2024. Not established for literary, legal or low-resource work.
7. **"AI poetry is better than Shakespeare."** Only lay readers preferred it. Expert judgments differ.
8. **"AI is more persuasive than humans" (Salvi 2025) without the personalization condition.** Unpersonalized GPT-4 was not significantly better.
9. **MAI-DxO "4× better than doctors."** The doctors were restricted generalists on puzzle cases. It is a preprint and not clinically validated.
10. **2026 MMLU-Pro scores of 93–94% (Gemini 3.1 Pro, Claude Fable 5, Opus 4.8).** Aggregator-only. **UNVERIFIED.**
11. **MedQA 96.5% (o1).** Secondary source only. **UNVERIFIED.**
12. **Med-PaLM 2 86.5%.** Widely reported. Primary paper not fetched in this session: **UNVERIFIED** (https://arxiv.org/abs/2305.09617).
13. **CPA academic study (GPT-4 85.1% average).** Seen only via news coverage. Primary SSRN paper not fetched: **UNVERIFIED**.
14. **Google Translate "249 languages" (Apr 2026).** Secondary only. The verified figure is 243 (Jun 2024).
15. **Human writing composition speed, translator words per day, and global or US bilingualism rates:** not verified. Do not cite numbers.
16. **Emil Krebs's "68 languages"** is a historical claim, not tested.
17. **GPT-5.2 "70.9%, >11× speed, <1% cost"** is vendor-reported. The OpenAI page returned 403 to our fetcher; the figures were confirmed via press coverage only.
18. **ChatGPT (Nov 2022) context of ~4K tokens:** **UNVERIFIED** in this session.
19. **ED numbers from Brodeur/Rodman:** from the preprint (79 cases). The published Science version (76 cases) may differ. **Verify before quoting.**
