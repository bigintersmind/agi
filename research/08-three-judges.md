# 08 — The placements: three AI judges, two rounds

Research date: 2026-12-26. This replaces section 8 of note 07 and every "Placement" line in it. It also covers the evidence added to `site/data.js` after note 07, and the two reviews of the whole page that followed (section 11).

**Status key.** **V** = read on a primary page or in the evaluator's own data. "My count" and "my calculation" are Claude's, and nobody has published them.

---

## 1. Why, and how it worked

Until now the placements were one model's judgment. Ivan asked for reviews by models from other makers, to reach some form of consensus instead.

**The judges**

| Judge | Maker | Part in the page |
|---|---|---|
| Claude Opus 5.6 | Anthropic | Gathered the evidence and wrote the page |
| GPT-6.3 Astra | OpenAI | None |
| Gemini 4 Neon | Google | None |

**The rule was fixed before any score came back:**
- Final value: the middle of the three round 2 numbers, for every ability and date, no exceptions.
- Final confidence: the middle of the three labels.
- An ability counts as agreed when the middle number for December 2026 sits inside every judge's own "defensible range". If it doesn't, the middle still stands, but confidence can't be High and this note says who disagreed.
- If a wording and a number then disagree, the wording changes, not the number.

**Round 1, separate.** Astra and Neon got the evidence with every score, confidence label and verdict line removed. They were told not to open the project. Claude's round 1 numbers are the ones already in commit `eb6ead5`, made before the panel existed.

**Round 2, together.** All three saw every number and reason, labelled A, B and C rather than by name. Anyone could move or stay put. Claude's round 2 numbers were locked, with a checksum, before the others' were read.

**Checks.** The delegates' logs show that in round 2 each read only the material it was given and public web pages, and changed no files. Claude's locked file still matches its checksum.

---

## 2. The result

All 14 abilities count as agreed. Values are late 2022 and the ends of 2023, 2024, 2025 and 2026.

| Ability | Agreed values | In words, Dec 2026 | Confidence | Before the panel |
|---|---|---|---|---|
| Knowledge | 1.5, 2.25, 2.95, 3.35, **3.55** | beyond any human | High | 3.3, High |
| Reading & writing | 1.0, 1.55, 1.85, 2.1, **2.45** | between professional level and the best humans | Medium | 2.2, Medium |
| Math | 1.15, 1.5, 2.15, 2.75, **3.6** | beyond any human | High | 3.5, High |
| Reasoning on the spot | 0.2, 0.45, 1.05, 1.65, **2.35** | a little above professional level | Medium | 1.8, Medium |
| Working memory | 0.45, 0.8, 1.25, 1.55, **1.8** | a little below professional level | Low | 0.9, Low |
| Learning on the job | 0.05, 0.1, 0.2, 0.35, **0.8** | below a capable adult | Medium | 0.25, Medium |
| Recall without inventing | 0.35, 0.55, 0.75, 0.95, **1.1** | about a capable adult | Low | 0.7, Low |
| Vision | 0.2, 0.45, 0.65, 0.8, **1.05** | about a capable adult | Medium | 0.8, Medium |
| Hearing & speech | 0.1, 0.35, 0.75, 0.9, **1.0** | about a capable adult | Medium | 0.8, Medium |
| Speed | 2.6, 2.9, 3.15, 3.35, **3.55** | beyond any human | Medium | 3.2, Medium |
| Languages | 1.9, 2.55, 2.9, 3.15, **3.35** | beyond any human | Medium | 3.4, High |
| Coding | 1.05, 1.4, 1.85, 2.35, **2.7** | a little below the best humans | Medium | 2.8, Medium |
| Physical skill | 0.15, 0.2, 0.3, 0.4, **0.45** | well below a capable adult | Medium | 0.25, High |
| Long projects | 0.05, 0.15, 0.3, 0.55, **0.9** | about a capable adult | Medium | 0.7, Medium |

**The result is more generous to AI than the numbers before the panel, and than September's page.** Twelve of the 14 December values went up. Only languages and coding came down.

**What the page's totals become** (computed from `data.js`):

| View | Dec 2026 | In words |
|---|---|---|
| Capped, like an AGI test, ten core abilities | 0.98 | just below a capable adult |
| Everything counts, ten core abilities | 2.13 | about professional level |
| Everything counts, all 14 | 2.05 | about professional level |
| Weak spots count more, all 14 | 1.69 | a little below professional level |
| Weakest link only | 0.45 | well below a capable adult, because of physical skill alone |

**Against the published AGI test** (Hendrycks et al.), our capped view is well above theirs: 67% against 27% for 2023, and 90% against 57% for 2025. In ladder words ours sits one step higher both times: "below" against "well below" for 2023, and "just below" against "below" for 2025. Methods gives both sets of percentages.

---

## 3. Every judge's numbers

Each cell gives the five values, then the defensible range for December 2026, then confidence (High, Medium, Low).

**Round 1, separate**

| | Claude | Astra | Neon |
|---|---|---|---|
| Knowledge | 1.4 2.0 2.4 2.8 3.3 · 3.1–3.6 · H | 2.05 2.75 3.05 3.35 3.65 · 3.35–3.90 · H | 1.45 2.25 2.95 3.35 3.55 · 3.15–3.85 · H |
| Reading & writing | 0.5 0.6 1.2 1.8 2.2 · 1.7–2.6 · M | 1.05 1.55 1.85 2.10 2.45 · 2.10–2.85 · M | 1.00 1.60 2.00 2.25 2.45 · 2.00–2.85 · M |
| Math | 0.3 0.4 2.0 2.9 3.5 · 3.2–3.8 · H | 1.20 1.55 2.15 2.70 3.75 · 3.40–4.00 · H | 0.65 1.45 2.45 2.85 3.50 · 3.05–3.85 · M |
| Reasoning on the spot | 0.02 0.05 0.6 0.8 1.8 · 1.3–2.3 · M | 0.20 0.45 1.05 1.65 2.65 · 2.15–3.10 · M | 0.40 0.65 1.45 1.95 2.55 · 2.10–2.95 · M |
| Working memory | 0.15 0.2 0.35 0.5 0.9 · 0.6–1.6 · L | 0.70 1.10 1.40 1.70 2.30 · 1.50–3.10 · L | 0.55 0.90 1.20 1.45 1.65 · 1.05–2.40 · L |
| Learning on the job | 0 0 0.02 0.05 0.25 · 0.1–0.5 · M | 0.10 0.20 0.30 0.45 0.85 · 0.55–1.30 · L | 0.05 0.10 0.20 0.30 0.70 · 0.40–1.05 · M |
| Recall without inventing | 0.3 0.4 0.42 0.45 0.7 · 0.4–1.2 · L | 0.35 0.65 0.85 1.15 1.85 · 1.20–2.50 · L | 0.35 0.55 0.75 0.95 1.05 · 0.70–1.55 · L |
| Vision | 0 0.1 0.3 0.45 0.8 · 0.65–1.0 · M | 0.40 0.60 0.75 0.90 1.20 · 0.85–1.75 · M | 0.20 0.45 0.65 0.80 1.05 · 0.75–1.45 · M |
| Hearing & speech | 0.05 0.1 0.45 0.6 0.8 · 0.6–1.1 · M | 0.65 0.75 0.85 0.95 1.10 · 0.85–1.50 · M | 0.60 0.75 0.90 1.00 1.10 · 0.80–1.55 · L |
| Speed | 2.6 2.8 2.9 3.0 3.2 · 2.5–3.6 · M | 2.85 3.30 3.50 3.65 3.80 · 3.35–4.00 · H | 2.20 2.70 3.05 3.20 3.35 · 2.30–3.90 · M |
| Languages | 2.0 2.5 2.9 3.2 3.4 · 3.1–3.6 · H | 2.45 2.75 3.00 3.20 3.45 · 3.05–3.80 · M | 2.20 2.65 2.95 3.15 3.35 · 2.85–3.75 · M |
| Coding | 1.2 1.6 2.2 2.6 2.8 · 2.3–3.1 · M | 0.95 1.30 1.85 2.30 2.75 · 2.40–3.15 · M | 0.90 1.35 1.85 2.35 2.55 · 2.15–2.95 · M |
| Physical skill | 0.05 0.05 0.1 0.15 0.25 · 0.15–0.4 · H | 0.20 0.25 0.35 0.45 0.65 · 0.45–0.90 · M | 0.10 0.15 0.20 0.30 0.45 · 0.25–0.70 · M |
| Long projects | 0.02 0.05 0.15 0.3 0.7 · 0.5–1.1 · M | 0.05 0.15 0.35 0.65 1.25 · 0.80–1.80 · L | 0.10 0.25 0.50 0.90 1.50 · 1.10–1.90 · M |

After round 1, seven abilities weren't agreed. The middle fell outside Claude's range on reasoning, working memory, learning, vision, physical skill and long projects, and outside Astra's on recall. **Claude had been the harshest judge of AI on 11 of the 14**, and level with Neon on math.

**Round 2, together**

| | Claude | Astra | Neon |
|---|---|---|---|
| Knowledge | 1.5 2.2 2.75 3.15 3.5 · 3.2–3.8 · H | 2.05 2.75 3.05 3.35 3.65 · 3.35–3.90 · H | 1.45 2.25 2.95 3.35 3.55 · 3.15–3.85 · H |
| Reading & writing | 0.85 1.2 1.6 1.95 2.35 · 1.9–2.75 · M | 1.05 1.55 1.85 2.10 2.45 · 2.10–2.85 · M | 1.00 1.60 2.00 2.25 2.45 · 2.00–2.85 · M |
| Math | 0.65 1.1 2.1 2.75 3.5 · 3.2–3.8 · H | 1.20 1.55 2.15 2.70 3.75 · 3.40–4.00 · H | 1.15 1.50 2.45 2.85 3.60 · 3.15–3.90 · H |
| Reasoning on the spot | 0.1 0.25 0.95 1.35 2.3 · 1.8–2.75 · M | 0.20 0.45 1.05 1.65 2.35 · 1.95–2.85 · M | 0.25 0.45 1.35 1.85 2.55 · 2.10–2.95 · M |
| Working memory | 0.25 0.55 0.9 1.1 1.4 · 0.85–2.1 · L | 0.55 1.00 1.40 1.70 2.30 · 1.60–2.95 · L | 0.45 0.80 1.25 1.55 1.80 · 1.20–2.50 · L |
| Learning on the job | 0 0.05 0.1 0.15 0.6 · 0.35–0.85 · M | 0.10 0.20 0.30 0.45 0.90 · 0.55–1.30 · L | 0.05 0.10 0.20 0.35 0.80 · 0.45–1.15 · M |
| Recall without inventing | 0.25 0.4 0.5 0.65 1.05 · 0.65–1.6 · L | 0.35 0.60 0.80 1.00 1.65 · 1.00–2.25 · L | 0.35 0.55 0.75 0.95 1.10 · 0.75–1.75 · L |
| Vision | 0.1 0.3 0.45 0.6 0.8 · 0.6–1.1 · M | 0.25 0.55 0.75 0.90 1.10 · 0.80–1.55 · M | 0.20 0.45 0.65 0.80 1.05 · 0.75–1.45 · M |
| Hearing & speech | 0.1 0.35 0.65 0.8 0.95 · 0.7–1.3 · M | 0.15 0.50 0.75 0.90 1.00 · 0.75–1.40 · M | 0.10 0.35 0.75 0.95 1.05 · 0.75–1.45 · L |
| Speed | 2.6 2.9 3.0 3.1 3.3 · 2.6–3.7 · M | 2.85 3.30 3.50 3.65 3.80 · 3.35–4.00 · H | 2.20 2.75 3.15 3.35 3.55 · 2.85–3.95 · M |
| Languages | 2.0 2.55 2.9 3.2 3.4 · 3.1–3.65 · H | 1.90 2.55 2.90 3.15 3.35 · 2.95–3.75 · M | 1.90 2.55 2.90 3.15 3.35 · 2.85–3.75 · M |
| Coding | 1.15 1.5 2.05 2.5 2.7 · 2.3–3.05 · M | 0.95 1.30 1.85 2.30 2.75 · 2.40–3.15 · M | 1.05 1.40 1.85 2.35 2.55 · 2.15–2.95 · M |
| Physical skill | 0.05 0.1 0.15 0.2 0.35 · 0.2–0.5 · M | 0.20 0.25 0.35 0.45 0.70 · 0.45–0.90 · M | 0.15 0.20 0.30 0.40 0.45 · 0.25–0.75 · M |
| Long projects | 0.05 0.05 0.2 0.4 0.9 · 0.55–1.4 · M | 0.05 0.15 0.30 0.55 0.90 · 0.55–1.40 · L | 0.10 0.25 0.50 0.80 1.10 · 0.75–1.55 · M |

---

## 4. What changed minds in round 2

- **Neon, long projects 1.50 → 1.10.** It had counted specialist skill twice. Whether an ordinary adult could do a professional's job belongs in coding or math. This row is about staying on track.
- **Astra, long projects 1.25 → 0.90**, for the same reason. The freelance projects took people a median of only 11.5 hours.
- **Astra, reasoning 2.65 → 2.35.** The human samples are small. One detective-game study placed AI in the top few percent of people from five students.
- **Astra, recall 1.85 → 1.65.** It had given credit for knowing hard facts, which the Knowledge row already counts.
- **Neon, speed 3.35 → 3.55**, after checking a model built for speed at its source.
- **Claude, up on 10 of the 14**, most on working memory (0.9 → 1.4), reasoning (1.8 → 2.3), learning (0.25 → 0.6) and recall (0.7 → 1.05). It had weighed METR's finding on judgment, and the gap in sound and video, too heavily. It came down on coding.
- **Claude, physical skill confidence High → Medium.** No independent test in homes exists.

## 5. Where they still differ, and why

The gaps are between the highest and lowest December 2026 number.

- **Working memory, 0.90.** They agree on the facts: far ahead on text, ahead on spoken lists, behind on video with sound. They disagree on how much text should count when it's one of three senses in the description. In the published test it's 2 of 10 points.
- **Recall without inventing, 0.60.** Astra gives accurate recall 40% of the weight, and says nothing shows that ordinary adults do better. Claude and Neon put more on admitting ignorance and reporting its own work truthfully. No test in the row has a human score.
- **Speed, 0.50.** Astra scores the fastest systems on reading and writing. Claude weighs the published test, where AI was slow or absent on seven of ten quick-fire tasks.
- **Physical skill, 0.35.** Astra counts what lab robots can do with more time. Claude weighs their speed, about a third of a person's, and how simple the tasks are.
- **Learning on the job and vision, 0.30 each.** On learning, the question is how far improvement that lives in notes counts. On vision, it's how to weigh failing at everyday scenes against winning at inspection and puzzles.
- **The other eight are within 0.25.**

## 6. What counts as "AI"

The page has always shown two rules, and round 1's evidence file passed on only the second. That was Claude's mistake. The round 2 packet gave both.
- General-purpose AI built on language models, the kind behind chatbots.
- Its best public result from any lab, with whatever was built around it: tools, voice, notes, many copies, extra training.

Software made for one job doesn't count on its own, such as the 2017 phone-call transcription system or a stand-alone translator. **Physical skill is the exception:** any robot run by learned AI counts. Both other judges asked for that to be visible on the page, so Methods now has its own line on it.

This moved early hearing and languages down, and early math, coding and physical skill up, because language models had already done more in 2022 than the page gave them credit for.

---

## 7. Evidence added to the page

Every item is **V** and dated by its source.

**Knowledge**
- MMLU over time: Flan-PaLM **75.2%** (Oct 2022, https://arxiv.org/abs/2210.11416), GPT-4 **86.4%** (March 2023), Gemini Ultra **90.0%** (Dec 2023, by a vote over **32** tries; 84.0% on single answers, https://arxiv.org/abs/2312.11805). The page says both Google scores drew on many tries. The human marks are 34.5% for non-experts and **89.8%** for experts. The second is an estimate, from top exam scores and, where there were none, educated guesses (https://arxiv.org/abs/2009.03300).
- SimpleQA Verified, **1,000** short factual questions, no web: Claude Fable 5.2 **94%**, Claude Opus 5.6 89%, GPT-Ada 79%, GPT-6.3 Astra 76%, Gemini 4 Neon 75%. Epoch tells each model "This is a guessing game", so it measures knowing, not admitting a gap. No human score. https://epoch.ai/benchmarks/simple-qa-verified

**Reading & writing**
- GPT-4 in OpenAI's own exam simulations, March 2023: GRE verbal about the **99th** percentile, GRE writing about the **54th**. https://arxiv.org/abs/2303.08774

**Math**
- Minerva, 2022: **50.3%** of MATH by majority vote, 33.6% on single answers. The page mentions the vote. About half its mistakes were slips in calculation. https://research.google/blog/minerva-solving-quantitative-reasoning-problems-with-language-models/
- The human scores on MATH come from **20** problems done by hand in an hour: a computer-science PhD student who doesn't especially like math **40%**, a three-time Olympiad gold medalist **90%**. https://arxiv.org/abs/2103.03874
- GPT-4, March 2023: about the **89th** percentile on SAT math, in OpenAI's own exam simulations. https://arxiv.org/abs/2303.08774
- **Correction.** The page gave o1's AIME score as 83%. That was a vote over 64 tries. One try averaged **74%**, against **12%** for GPT-4o, and the page now compares like with like. https://openai.com/index/learning-to-reason-with-llms/

**Reasoning on the spot**
- ARC-AGI-1: GPT-3 **0%** in 2020 and GPT-4o about **5%** in 2024; an early o3 **75.7%** in December 2024, or **87.5%** with 172 times the computing. https://arcprize.org/blog/oai-o3-pub-breakthrough . People averaged **64.2%** on the public set, which isn't the same set of puzzles. https://arxiv.org/abs/2409.01374
- ARC-AGI-2's human figure: 66% of all attempts pooled, or 75% averaged by task. The page keeps "about 66% of the puzzles they attempted".

**Working memory**
- Ten classic memory tests, 100 people (86 finished all ten): models score near the ceiling. They include recalling digits in reverse and retelling a short story. https://arxiv.org/abs/2605.25680
- RAIL version 2, Table 24, 24 adults against Gemini 3.1 Pro: a spoken list as it changes **56.5** against **100**; sounds that aren't words **53.2** against **45.0**; free recall 26.5 against 99.4; memory overall 61.5 against 83.2. https://arxiv.org/html/2606.11260v2
- Long silent video: people **94.4%** (https://arxiv.org/abs/2406.08035), Gemini 4 Argon **91.7%**, Google's own count (https://deepmind.google/models/model-cards/gemini-4-argon/).

**Learning on the job**
- Epoch says the gap to people on the board game is "likely because models start with higher scores and have less room to improve". https://epoch.ai/data-insights/ebr-bench-learning-from-practice
- Learn2Play, **20** new text games: the best AI setup gained **27.1** points between its early and late tries, the average college student **10.4**, the best student in each game **21.6**. The AI's earlier tries stayed in one ongoing session, with saved memory switched off. https://arxiv.org/html/2610.08215v1

**Recall without inventing**
- AA-Omniscience, Claude Opus 5.6: right **76%**, wrong about **7%**, the rest declined or partly right. https://artificialanalysis.ai/evaluations/omniscience
- Vectara: the lowest rate on the board is **1.8%**, from a smaller model, against 6–12% for frontier models. https://github.com/vectara/hallucination-leaderboard

**Vision**
- Flamingo answered questions about pictures and video in 2022. https://arxiv.org/abs/2204.14198
- The 55-test study, GPT-6 Astra against people: 3D scenes **89.6** to **94.1**, flat puzzles 96.0 to 95.8. https://arxiv.org/abs/2609.35718
- Humanity's Sixth Sense, Oct 2026, 522 questions about what a scene means: people **93.1%**, best AI **53.6%** (GPT-6 Astra). With tools to zoom and crop, 59.3% on 388 of them, where it had scored 54.4% without. https://arxiv.org/abs/2610.08966
- Furniture Assembly, Epoch, Sept 2026, 60 photos: **15** volunteers averaged **63%**, the best for each product combined 84%, the best AI **94%** (Claude Opus 5.6). Next: GPT-Ada 93%, Claude Fable 5.2 90%, GPT-6.3 Astra and Gemini 4 Neon 89%. AI could zoom and use Python, and also had to describe the mistake. https://epoch.ai/benchmarks/furniture-assembly

**Hearing & speech**
- GPT-4o took in sound directly from May 2024. https://openai.com/index/hello-gpt-4o/

**Speed**
- GPT-5.3-Codex-Spark writes more than **1,000** tokens a second, OpenAI's figure. https://openai.com/index/introducing-gpt-5-3-codex-spark/

**Coding**
- AlphaCode, 2022: top **54%** (54.3%) on average in simulated Codeforces contests. https://arxiv.org/abs/2203.07814
- Codeforces ratings: GPT-4o 808 (11th percentile), o1 1,673 (**89th**), o3 2,724 (**99.8th**). https://arxiv.org/html/2502.06807v2

**Physical skill**
- PaLM-SayCan, Google, 2022, 101 instructions such as bringing someone a drink: **74%** carried out in the mock kitchen it was trained in, **60%** in a real office kitchen. https://arxiv.org/abs/2204.01691
- Tasks with two or three steps, four minutes allowed: a person at the controls **76.9%** (19 of 23), the best AI **36.6%** (7 of 18). https://arxiv.org/abs/2612.16633
- With eight minutes allowed: Claude Opus 5.6 **79%**, GPT-6.3 Astra **76%**, from 8 to 33 tries each. https://positronic.ro/claude-opus-5-6-on-droid
- Speed on the same arm: a person **1.94** tasks a minute, GPT-6.3 Astra **0.60**. https://phail.ai/

**Long projects and the objection**
- The freelance projects took people a median of **11.5** hours and a mean of 28.9. https://labs.scale.com/leaderboard/rli
- Epoch's test on its own work: averages of **82%** (Claude Fable 5.2), 78% (Claude Opus 5.5), 67% (Gemini 4 Argon), 65% (GPT-6.2 Astra), 64% (Claude Fable 5.1) and 56% (GPT-6 Astra) of the standard it expects of staff. None met it on any task. Models preferred their own output to better human work in **23 of 24** cases; the exception was Gemini 4 Argon. https://epoch.ai/publications/how-good-are-fable-5-2-and-gpt-6-2-astra-at-real-work

## 8. Raised by the judges, not on the page

- **Following two videos at once** and saying which showed what: people 89.6 to 92.2%, Gemini 3.1 Pro 49.0 to 62.5%. Early-2026 models. https://arxiv.org/abs/2606.05008
- **Continual Learning Exam:** the best system cleared all five linked tasks in 23.3% of 120 ladders. No human comparison. https://arxiv.org/abs/2610.33956
- **Watson & Holmes**, a detective game: AI near the top of the human range, but from five students. https://arxiv.org/abs/2602.19914
- **MusicListenBench:** people 87.0%, the best commercial AI 74.2%. A small model trained for it reached 86.0% but called 27 of 42 pairs of the same chord different. https://arxiv.org/html/2611.29375v1
- **SWE-NFI**, clean-up jobs in real software: at most 70.0% of valid AI changes kept the program's behavior. https://arxiv.org/abs/2607.27409
- **Anthropic on its own research:** in October, AI did most of the work, under direction, in 78% of the most clearly defined work and 14% of the fuzziest. https://www.anthropic.com/research/ai-changing-ai-research

---

## 9. Corrections to note 07 and to the panel's own evidence

- **"What it gains is mostly facts"** (note 07, 4.5) went further than the evidence. METR measured one model in one game. The page now says "may be learning mostly what can be written down".
- **The board-game line was one-sided.** It left out Epoch's own explanation, that AI started higher and had less room to improve.
- **"Skill doesn't build"** (note 07, section 8) is too strong after Learn2Play.
- **"None met the standard"** left out the 82% average. Both are now on the page.
- **"AI prefers its own work to better work by people"** is now 23 of 24 cases, not all of them.
- **The child and Llama 3 comparison** is gone from the learning row. It was about training, not learning on the job.
- **"Spotting impossible physics" and "Getting better with practice"** no longer stand under "Easy for you, hard for AI". AI is at 85.6% on the first, and the second is no longer clearly true.
- **The persuasion study's charity test was misstated in the panel's evidence.** AI raised giving by 21.3 points over the control group and professional canvassers by 6.6. That's about three times the effect, not three times as much money. Astra caught it. Claude's round 2 reason for reading and writing repeats the mistake; its number (2.35) wasn't the middle one, and the page never used the claim.
- **"The AI kept full logs"** in Learn2Play was also wrong in the evidence. Its tries stayed in one session.
- **The 2026 Olympiad.** Notes 01 and 06 say the two perfect scores were "officially graded". The reports say less: Huawei and Xiaohongshu each announced 42/42, and Xiaohongshu said the organizers graded its answers. The page now says that each company reports its score. https://www.thestar.com.my/tech/tech-news/2026/07/23/ai-catches-up-with-humans-to-score-100-at-top-maths-contest
- **MMLU's expert mark.** Note 04 says it "combines different experts", and the page repeated that. It's an estimate, as note 02 says.

## 10. Limits

- **Three AI models can share the same blind spots.** They learned from much of the same material, and agreeing isn't the same as being right. No person has checked these placements.
- **The evidence was gathered by one of the judges.** The others could look things up, and did, but Claude chose what the file contained.
- **All three makers have results on the page.** Claude models hold the top score in **13** of its figures. This note first said eight.
  - Claude Opus 5.6: freelance projects, FrontierCode, ARC-AGI-3, ClockBench, AA-Omniscience, Furniture Assembly and the robot arm's eight-minute test.
  - Claude Fable 5.2: SimpleQA Verified, Epoch's work test, Humanity's Last Exam, SimpleBench and MirrorCode.
  - Claude Opus 5: Learn2Play.
  - Two more are shared: FrontierMath Tier 4 (five models at 100%) and ARC-AGI-3's second setup (three at 100).
  - Each was read on the evaluator's own page or in its data, and at least one of the other two makers' models checked it there too.
- **Consensus here means inside each judge's range, not the same number.** Working memory is the clearest case: the judges run from 1.4 to 2.3.
- **Labels didn't hide everything.** The judges saw A, B and C, but a model may recognize its own round 1 reasons.

---

## 11. The page reviews

With the numbers settled, GPT-6.3 Astra and Gemini 4 Neon each reviewed the whole page as it stood in commit `c570dd6`. They were new delegates, worked separately and changed nothing. Astra raised 16 findings and Neon 12; five were the same point. Claude opened the source behind each one before changing anything, and the facts held up every time. What wasn't taken up is listed at the end. No placement changed.

Both said they would stand behind the page once their findings were fixed. Neither saw a deliberate slant toward one lab.

Every item is **V**.

**Comparisons that weren't fair, or left something out**
- **Recall in long texts.** The page set GPT-6 Astra's 96.3% beside Gemini 3.1 Pro's 26.3%. OpenAI's figure is an average from half a million to a million tokens. Google's is a single point at the full million, from a model seven months older. The page now uses a test Google ran itself on several makers' models, at 256,000 to a million tokens: Gemini 4 Carbon **96.2%**, GPT-6 Astra **71.8%**, Claude Opus 5.5 **66.8%**. https://deepmind.google/models/model-cards/gemini-4-carbon/
- **Leaders without names.** Claude's top scores were named and most of OpenAI's and Google's weren't. Every test in the evidence now names its leader.
- **ARC-AGI-3** gives a score out of 100 for winning in few moves, not a share of games won. In the standard setup Claude Opus 5.6 has 86.6 and GPT-6.3 Astra 83.0. Where AI keeps its earlier reasoning, Opus 5.6, GPT-6.2 Astra and GPT-6.3 Astra all reach 100, and Gemini 4 Neon **98.3**. https://arcprize.org/leaderboard
- **Knowing against bluffing** (AA-Omniscience). Claude Opus 5.6 knows more than Google's models, but bluffs more. Gemini 4 Carbon gets 58.3% right, and a wrong answer makes up **11.4%** of what it doesn't get right. For Opus 5.6 it's 76.2% and **31.0%**, and Gemini 4 Neon's rate is 14.4%. https://artificialanalysis.ai/evaluations/omniscience . The September score of 46 comes from the version before the test was revised, on an archived copy: https://web.archive.org/web/20260930205158/https://artificialanalysis.ai/evaluations/omniscience
- **Furniture:** Claude Opus 5.6's lead over GPT-Ada, 94.2% to 93.3%, is smaller than the test's margin of error. The page now gives both.
- **FrontierCode** has two scores. **62.3%** is how often every must-fix check passes; the full checklist gives **57.6%**. Claude Opus 5.6 leads on both. https://cognition.com/frontiercode
- **Freelance projects:** the newest OpenAI entry is GPT-6 Astra, at 20.8%. GPT-6.2 and GPT-6.3 Astra hadn't been tested. The page says "a test built from 240 real freelance projects", because the test's own documents disagree on whether 240 or 230 were graded. Better tools and a bigger budget: https://safe.ai/blog/significant-increase-in-digital-labor-automation
- **Epoch's work test** was published on 17 November 2026, before December's models came out. The page now dates it.

**Claims that went further than the source**
- **Work inside Google.** Of **114** jobs that would take under 15 minutes, 82% were finished alone. Of **59** that would take over a week, 13% were, people stepped in on 83%, and 4% failed or were unclear. Another Gemini model, Flash 3.8, judged each job's length and result. The report shows that people stepped in, not that they had to, and the page no longer says they had to. Page 78, https://storage.googleapis.com/deepmind-media/gemini/gemini_4_safety_report.pdf
- **Humanity's Last Exam** had 3,000 questions at launch and 2,500 after a revision. The newer score uses the **2,158** that are text alone. https://artificialanalysis.ai/evaluations/humanitys-last-exam
- **Impossible physics:** the human 96.4% is a majority vote of three viewers. Gemini 2.5 Flash's 55.6% was the best language model in 2025; a specialist video model had 57.5%. https://arxiv.org/abs/2506.09849
- **Clocks:** the human figures come from five adults. https://clockbench.ai/ClockBench.pdf
- **Kalamang:** Gemini also had a dictionary and about **400** extra sentences, not only the grammar book. https://arxiv.org/abs/2403.05530
- **GPT-4 in 26 languages** beat GPT-3.5's score in English (70.1%) in 24 of them, not every earlier model's. Flan-PaLM already had 75.2%.
- **AlphaProof and AlphaGeometry 2** had people put the problems into formal math first, and up to three days. Students get **nine hours**. https://deepmind.google/discover/blog/ai-solves-imo-problems-at-silver-medal-level/
- **MirrorCode** covers **15** programs. Epoch's estimate of **2–17 weeks** is for one of them, and AI may have seen some of the code in training. https://epoch.ai/MirrorCode
- **AlphaDev's** sorting code is in a library used by millions of developers. "Billions of programs" was wrong. https://deepmind.google/discover/blog/alphadev-discovers-faster-sorting-algorithms/
- **What chatbots keep.** Most save notes, and the model itself usually stays the same. A few companies do retrain on what people use their models for: https://cursor.com/blog/real-time-rl-for-composer
- **The ladder's authors** rate an AI by the level it reaches on most thinking tasks, not by its single weakest ability. https://arxiv.org/abs/2311.02462
- **Forecasts.** The institute says its method is better at finding forecasts that were too low. The page now says they've been too low "so far".

**Details**
- **Nine** mathematicians wrote the check of the unit-distance result, not five. https://arxiv.org/abs/2605.20695
- In the 2024 diagnosis study GPT-4 alone scored **92%**. Physicians scored **74%** without it and **76%** with it; the page had blurred the last two into a range.
- ChatGPT users got image input in September 2023. https://openai.com/index/chatgpt-can-now-see-hear-and-speak/
- The changed line in The Great Gatsby called its narrator a software engineer, so it was easy to spot. https://www.anthropic.com/news/100k-context-windows
- The proof OpenAI's AI found in 88 hours is for Navier–Stokes with an outside force. The closing list now says so.
- Reasoning's verdict line now matches its 2.35: "Past professional level".

**The first chart's line.** It read "below a capable adult" at all five dates while the capped score went from 54% to 98%. Both reviewers wanted "just below" for December 2026. It now applies from 85% up, the point where the page's other wording changes too, so 2025 and December 2026 both say "just below".

**Methods.** Both said the account of the scoring was incomplete. They wanted it to say that Claude gathered the evidence, that no person has checked the placements, and how far apart the judges ended up. The page now has one line on how it was made: Claude gathered the evidence and wrote the text, and models from OpenAI and Google checked it. The rest is here, in sections 5 and 10, and Methods links to this note. The claim that placements are "good to about half a step" is gone, because nothing shows it. What the final numbers do show is that for December 2026, no judge ended more than 0.55 from the number used.

**Trimmed before publishing.** Ivan felt the page carried more caveats than it needed. The rule now is that a caveat stays only if a reader would get the number wrong without it, and it's said once. So these are here and not on the page: FrontierCode's second score, OpenAI's newest models missing from the freelance test, how the furniture test differed for AI, the exact makeup of Humanity's Last Exam, and the Olympiad organizers' part. That the three proofs aren't peer reviewed and have won no prize is said in the math row and the timeline, not in five places.

**Not taken up, and why**
- **A caveat that the forecasters aren't sure the proofs meet their conditions.** That was written on 23 September. Their November post treats Navier–Stokes as the event they had given 10%, and their next survey leaves it out of the problems still to be solved. https://forecastingresearch.substack.com/p/early-findings-from-our-efforts-to
- **"AI solving" instead of "AI helping to solve" a Millennium problem.** The question the experts answered covered AI that solves one or "substantially" assists.
- **"Just below" only from 95%.** See above.
- **Dropping the September score of 46**, which Astra couldn't confirm. The archived page does.

**What the reviewers couldn't open:** ICPC's page (Ivan supplied its text), the AtCoder article, which is behind a paywall, and several journal pages.

**The last older figures.** Claude then read open copies for those, and for the older figures that hadn't been rechecked since September. All were right, but one citation wasn't.
- **ENIAC.** The Penn Engineering page we cited, here and in note 04, never gives the 5,000 additions a second. Penn's Almanac does, and it also describes the "human computers". The page now cites that. https://almanac.upenn.edu/archive/v42/n18/eniac.html
- **AtCoder:** The Decoder's report is open and says the same, so the page cites it first. https://the-decoder.com/openais-ai-beats-every-human-at-atcoder-a-top-competitive-programming-contest/
- **Typing:** 51.56 words a minute on average. https://userinterfaces.aalto.fi/136Mkeystrokes/resources/chi-18-analysis.pdf
- **Reading:** 238 words a minute for non-fiction and 260 for fiction. https://gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf
- **Poems:** 1,634 people, 46.6% right. https://pmc.ncbi.nlm.nih.gov/articles/PMC11564748
- **Consultants:** 19 percentage points, from MIT Sloan's account of the study. https://mitsloan.mit.edu/ideas-made-to-matter/how-generative-ai-can-boost-highly-skilled-workers-productivity
- **Libratus** beat four top professionals at no-limit hold'em. https://www.cmu.edu/news/stories/archives/2017/january/AI-beats-poker-pros.html
