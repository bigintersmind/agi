# 05 — AGI framing: jaggedness, definitions, critiques, counterarguments, chart method

Research notes for the "Two jagged minds" explainer. Compiled 2026-09-24.
Convention: every factual line carries a URL. **UNVERIFIED** marks anything I couldn't confirm against a primary or strong secondary source. **CAVEAT** marks disputes or nuances a careful reader should know about. Quotes marked "verbatim" were read from the primary source. Quotes marked "(via summary)" came through a fetch tool that paraphrases, so re-check the wording before publishing it as a direct quotation.

---

## 0. The short version

- "Jagged" is now the standard word for AI's uneven profile, and it is used on every side of the debate: by Karpathy (2024), in the HBS/BCG "jagged technological frontier" paper (2023), and by Mollick, Toner, Hassabis and Pichai (2025). The two 2025–26 psychometric AGI definitions, Hendrycks et al. and DeepMind's March 2026 cognitive framework, also use it.
- **Every major AGI yardstick is built so that AI can't get credit for exceeding humans.** Hendrycks et al. cap each of 10 domains at "well-educated adult" level (10% each). DeepMind's Levels of AGI rate a system by its level "on most tasks". DeepMind's 2026 framework sets the AGI bar at "99th percentile across all ten cognitive faculties". ARC-AGI deliberately picks tasks that are "easy for humans, hard for AI". So a profile that's superhuman on some axes and subhuman on others scores low by construction. This is the page's core observation, and it's documented in the sources' own words.
- The honest counterweight: bottleneck and O-ring thinking (Kremer 1993; Gans & Goldfarb 2026), low end-to-end automation (Remote Labor Index: 2.5% in October 2025, about 21% by September 2026), the reliability gap (METR's 80% horizon is roughly 4–5x shorter than its 50% horizon), and the missing continual learning (Hendrycks MS = 0% for both GPT-4 and GPT-5). These are real reasons weakest-link scoring can be the *right* model for some questions, such as "can it replace a worker end-to-end?".
- For the chart, the most defensible precedent is DeepMind's 2026 framework: **score each faculty as the percentile of a human sample the system outperforms**, draw one radar per faculty profile, and don't collapse it into one number. Add an explicit "beyond the best human" zone, fix the axis order from an external taxonomy, and show the aggregate as a number with a compensability slider (Fourati 2025's generalized mean), not as polygon area.

---

## 1. "Jagged intelligence" and the "jagged frontier": origins and definitions

### 1.1 Dell'Acqua et al. (2023): the "jagged technological frontier" (origin of the term in the AI context)
- Citation: Dell'Acqua, McFowland, Mollick, Lifshitz-Assaf, Kellogg, Rajendran, Krayer, Candelon, Lakhani. "Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of AI on Knowledge Worker Productivity and Quality." HBS Working Paper 24-013, dated **September 22, 2023**. https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321 ; PDF mirror: https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf
- Abstract (verbatim, extracted from the PDF):
  > "We suggest that the capabilities of AI create a 'jagged technological frontier' where some tasks are easily done by AI, while others, though seemingly similar in difficulty level, are outside the current capability of AI. For each one of a set of 18 realistic consulting tasks within the frontier of AI capabilities, consultants using AI were significantly more productive (they completed 12.2% more tasks on average, and completed tasks 25.1% more quickly), and produced significantly higher quality results (more than 40% higher quality compared to a control group). … For a task selected to be outside the frontier, however, consultants using AI were 19 percentage points less likely to produce correct solutions compared to those without AI."
- The study used 758 BCG consultants (about 7% of individual contributors) and GPT-4. It also introduced the "Centaurs" and "Cyborgs" usage patterns (same abstract).
- **Use on the page:** this is the best empirical origin for "jaggedness has consequences". The 19-point drop outside the frontier is a counterargument for us: jaggedness is costly when people can't see where the edge is.

### 1.2 Ethan Mollick: the "jagged frontier" (2023) and "Jaggedness, Bottlenecks and Salients" (2025)
- "Centaurs and Cyborgs on the Jagged Frontier", One Useful Thing, **Sept 16, 2023**. https://www.oneusefulthing.org/p/centaurs-and-cyborgs-on-the-jagged-frontier
  - Metaphor (verbatim opening): "Imagine a fortress wall, with some towers and battlements jutting out into the countryside, while others fold back towards the center of the castle. That wall is the capability of AI…" The frontier is invisible, so tasks that look alike can fall on different sides.
- "The Shape of AI: Jaggedness, Bottlenecks and Salients", One Useful Thing, **Dec 20, 2025**. https://www.oneusefulthing.org/p/the-shape-of-ai-jaggedness-bottlenecks
  - "How can an AI be superhuman at differential medical diagnosis or good at very hard math (yes, they are really good at math now, famously outside the frontier until recently)…" (via summary)
  - **Bottlenecks:** "A system is only as functional as its worst components. We call these problems bottlenecks." (via summary)
  - He discusses the Hendrycks AGI-definition radar: "Reading, math, general knowledge, reasoning — all were things that AI was improving on rapidly. But memory, as we discussed, is a weak spot with very little improvement." (via summary)
  - **Reverse salients** (Thomas Hughes): the one weak component that holds a whole system back, and so becomes the focus of R&D. When it's fixed, the whole system jumps forward. On X he wrote: "It turns out that the AI jagged frontier worked as a reverse salient… Math & planning were reverse salients, so they have seen the most improvement." https://x.com/emollick/status/1973148208894451908
  - "So far, every lurch forward leaves yet more edges in which humans are needed." (via summary)
- **Use on the page:** Mollick fully accepts that jaggedness exists but draws a complementarity conclusion, not a "not AGI, so not important" one. The reverse-salient idea is also a strong counter to the static radar: weak axes attract investment and can move fast.

### 1.3 Andrej Karpathy: "Jagged Intelligence" (2024) to "ghosts" (2025)
- Coining post, X, **July 25, 2024**: https://x.com/karpathy/status/1816531576228053133
  > "Jagged Intelligence. The word I came up with to describe the (strange, unintuitive) fact that state of the art LLMs can both perform extremely impressive tasks (e.g. solve complex math problems) while simultaneously struggle with some very dumb problems. E.g. example from two days ago - which number is bigger, 9.11 or 9.9? Wrong."
  
  The rest of the post includes tic-tac-toe and letter-counting failures and ends with "Use LLMs for the tasks they are good at but be on a lookout for jagged edges, and keep a human in the loop." CAVEAT: X returned HTTP 402 to the fetch tool, so this text comes from the post preview and search snippets. Check it against the live post before quoting.
- Jan 2025 reply: "Yep I call it Jagged Intelligence. All of these favor thinking about current capability LLMs as tools, a bit more like text calculators." https://x.com/karpathy/status/1882518317585650064 (text from the X page title)
- "The space of minds", **Nov 29, 2025**. https://karpathy.bearblog.dev/the-space-of-minds/ Animal intelligence is "a single point (or a little cloud)" in a much larger space of possible minds. Animals live in multi-task, adversarial environments where "failing at _any_ task means death", which forces general competence. For LLMs, "failing to do a task does not mean death", so they come out spiky. (via summary)
- "2025 LLM Year in Review", **Dec 19, 2025**. https://karpathy.bearblog.dev/year-in-review-2025/
  - "We're not 'evolving/growing animals', we are 'summoning ghosts'."
  - Because verifiable domains allow RLVR, LLMs "spike" near those domains and show jagged performance: "at the same time a genius polymath and a confused and cognitively challenged grade schooler, seconds away from getting tricked by a jailbreak to exfiltrate your data."
  - "What does it look like to crush all the benchmarks but still not get AGI?"
  - The post includes a meme drawing **human intelligence (blue) and AI intelligence (red) as two different jagged shapes**. That is almost exactly the page's "two jagged minds" visual, so credit it or link it. (via summary. Look at the image before relying on the description.)
- **Use on the page:** Karpathy supplies both the word and the key reframe: human intelligence is *also* one particular jagged shape, and treating it as the reference circle is a choice.

### 1.4 Helen Toner: "Taking Jaggedness Seriously" (Nov 24, 2025)
- https://helentoner.substack.com/p/taking-jaggedness-seriously (a talk at The Curve, Berkeley, October 2025)
- Core framing: "AI models keep getting better and better" AND "AI models keep sucking, and the things they keep sucking at are kind of confusing." Also: "Maybe AI will keep getting better AND maybe AI will keep sucking in important ways." (via summary)
- She argues jaggedness may be *durable* for structural reasons: tasks differ in how easy they are to verify, in the context they need, in how adversarial they are, and in whether they're cognitive or physical. She suggests replacing AGI-endpoint talk with "what if AI just keeps getting better?" (via summary)
- **Use on the page:** she supports the thesis (drop the binary AGI endpoint) and also supplies a counterpoint (jaggedness may not smooth out, so the weak axes may stay weak).

### 1.5 Google and DeepMind: "AJI" and "jagged intelligences"
- Sundar Pichai used "AJI, artificial jagged intelligence" on the Lex Fridman podcast (June 2025) and credited Karpathy. Secondary: https://officechai.com/ai/aji-artificial-jagged-intelligence/ ; https://hyper.ai/en/headlines/100f18b6895b99a6ef4cbad15ca547ae. **UNVERIFIED** against the transcript.
- Demis Hassabis has repeatedly called current systems "jagged intelligences" or "uneven intelligences": good at some things, but failing on consistency, reliability, memory and world understanding (Google for Developers podcast; Axios, Dec 5, 2025, https://www.axios.com/2025/12/05/ai-deepmind-gemini-agi, which returned 403 to the fetch tool). **UNVERIFIED** exact wording. Secondary: https://x.com/haider1/status/2060949392526352472
- The **DeepMind 2026 framework paper** uses the term in its text (verbatim): "Given the jagged nature of system capabilities (Morris et al., 2026), many kinds of profiles are possible." https://arxiv.org/html/2605.28405v1. The cited "Morris et al., 2026" is a DeepMind paper I couldn't locate (**UNVERIFIED**, because the search budget ran out).

### 1.6 Other notable 2026 use
- Chen, Belkin, Bergen & Danks, "Does AI already have human-level intelligence? The evidence is clear", *Nature* comment, February 2026. https://www.nature.com/articles/d41586-026-00285-6 (paywalled). Quotes via secondary sources:
  - "By inference to the best explanation — the same reasoning we use in attributing general intelligence to other people — we are observing AGI of a high degree." https://3quarksdaily.com/3quarksdaily/2026/02/does-ai-already-have-human-level-intelligence-the-evidence-is-clear-yes.html
  - Chen: "There is a common misconception that AGI must be perfect — knowing everything, solving every problem — but no individual human can do that." https://today.ucsd.edu/story/is-artificial-general-intelligence-here
  - They say many critiques hold AI to standards "that individual humans fail to meet."
  - **This is the closest published ally to the page's thesis.** It's a peer-venue opinion piece, not an empirical study.

---

## 2. Definitions of AGI and how they score AI

### 2.1 Hendrycks et al. (2025), "A Definition of AGI" (agidefinition.ai). Candidate chart axes.
- arXiv: https://arxiv.org/abs/2510.18212 (v1 Oct 21, 2025; v2 Oct 23; v3 Dec 3, 2025). Site: https://www.agidefinition.ai/
- Authors: Dan Hendrycks, Dawn Song, Christian Szegedy, Honglak Lee, Yarin Gal, Erik Brynjolfsson, … Gary Marcus, Jaan Tallinn, Eric Schmidt, Yoshua Bengio (33 authors).
- **Definition (verbatim):** "AGI is an AI that can match or exceed the cognitive versatility and proficiency of a well-educated adult."
- **Abstract (verbatim, v3):** "…Application of this framework reveals a highly 'jagged' cognitive profile in contemporary models. While proficient in knowledge-intensive domains, current AI systems have critical deficits in foundational cognitive machinery, particularly long-term memory storage. The resulting AGI scores (e.g., GPT-4 at 27%, GPT-5 at 57%) concretely quantify both rapid progress and the substantial gap remaining before AGI."
- It's grounded in **Cattell-Horn-Carroll (CHC)** theory. There are 10 domains, each weighted 10%. "We give equal weight to each broad ability (10%) to prioritize breadth" (via summary).

**The 10 domains, with the paper's one-line definitions** (quotes via fetch of arXiv HTML):

| # | Domain (abbr.) | Paper's definition |
|---|---|---|
| 1 | General Knowledge (K) | "The breadth of factual understanding of the world, encompassing commonsense, culture, science, social science, and history." |
| 2 | Reading and Writing Ability (RW) | "Proficiency in consuming and producing written language, from basic decoding to complex comprehension, composition, and usage." |
| 3 | Mathematical Ability (M) | "The depth of mathematical knowledge and skills across arithmetic, algebra, geometry, probability, and calculus." |
| 4 | On-the-Spot Reasoning (R) | "The flexible control of attention to solve novel problems without relying exclusively on previously learned schemas." |
| 5 | Working Memory (WM) | "The ability to maintain and manipulate information in active attention across textual, auditory, and visual modalities." |
| 6 | Long-Term Memory Storage (MS) | "The capability to continually learn new information (associative, meaningful, and verbatim)." |
| 7 | Long-Term Memory Retrieval (MR) | "The fluency and precision of accessing stored knowledge, including the critical ability to avoid confabulation." |
| 8 | Visual Processing (V) | "The ability to perceive, analyze, reason about, generate, and scan visual information." |
| 9 | Auditory Processing (A) | "The capacity to discriminate, recognize, and work creatively with auditory stimuli, including speech, rhythm, and music." |
| 10 | Speed (S) | "The ability to perform simple cognitive tasks quickly, encompassing perceptual speed, reaction times, and processing fluency." |

**Scores (each domain out of 10%; total out of 100%):**

| Model | K | RW | M | R | WM | MS | MR | V | A | S | **Total** |
|---|---|---|---|---|---|---|---|---|---|---|---|
| GPT-4 | 8 | 6 | 4 | 0 | 2 | 0 | 4 | 0 | 0 | 3 | **27%** |
| GPT-5 ("Auto" mode) | 9 | 10 | 10 | 7 | 4 | 0 | 4 | 4 | 6 | 3 | **57%** |

Source: arXiv HTML Figure 1 / table, https://arxiv.org/html/2510.18212. The per-domain numbers sum correctly (8+6+4+0+2+0+4+0+0+3 = 27; 9+10+10+7+4+0+4+4+6+3 = 57).
- CAVEAT: GPT-5 is sometimes cited as **58%**, including in Fourati 2025 (below) and some press. The current arXiv abstract (v3) and agidefinition.ai say **57%**. Use 57%.
- CAVEAT: GPT-5 was scored in ChatGPT "Auto" mode. Speed notes that "thinking" mode is slow.
- **UNVERIFIED:** I found no official Hendrycks/CAIS scores for newer models (GPT-5.x, Claude, Gemini 3.x) as of Sept 2026. One search snippet claimed "Claude Mythos achieved 56.8% on the Hendrycks AGI Score", but it had no traceable primary source, so don't use it. Manifold runs markets on ">95% Hendrycks AGI score" dates: https://manifold.markets/AdamK/by-which-years-will-agi-be-released
- **Capping (important for us):** "A 100% AGI score represents a 'highly proficient' well-educated individual who has achieved mastery across these tested dimensions" (via summary). Each domain maxes out at 10%. So **being superhuman in a domain earns nothing extra, by construction.** GPT-5's perfect 10/10 in RW and M hides however far beyond a well-educated adult it actually is.
- It explicitly isn't about economic value: "Our AGI definition is about human-level AI, not economically-valuable AI, nor economy-level AI." It separates AGI from "Superintelligence … an AI that greatly exceeds the cognitive performance of humans in virtually all domains of interest." (via summary)
- **Hendrycks's case for looking at imbalance ("capability contortions"):** "Strengths in certain areas are leveraged to compensate for profound weaknesses in others. These workarounds mask underlying limitations and can create a brittle illusion of general capability." And: "An AI system with a 90% AGI Score but 0% on Long-Term Memory Storage would be functionally impaired by a form of 'amnesia,' … Therefore, we recommend reporting the cognitive profile and not just its AGI Score." (via summary) Examples of contortions: using huge context windows in place of memory, and using retrieval to cover hallucination.
- Limitations the paper states: no motor/kinesthetic abilities; English/US-centric items; "Scoring weights represent one of many possible configurations."
- Companion piece: Khoja & Hiscott, "AGI's Last Bottlenecks", AI Frontiers, Oct 22, 2025. https://ai-frontiers.org/articles/agis-last-bottlenecks. The authors say "the capability of the full system is arguably only as strong as its weakest link" (via summary). They report MS is "the only broad domain in which GPT-4 and GPT-5 both score zero", and GPT-5's hallucination rate is above 30%. Forecast: 50% chance of >95% AGI score by end of 2028, 80% by end of 2030.

**Why it matters for the chart:** the 10 CHC domains are a credible, citable, pre-committed axis set, which helps against accusations that we cherry-picked axes. But **used as-is, the Hendrycks scale can't show where AI exceeds us**, because the scale stops at human. See §5 for fixes.

### 2.2 Fourati (2025), "A Coherence-Based Measure of AGI": the formal imbalance penalty
- https://arxiv.org/abs/2510.20784 (v2 Nov 27, 2025; Fares Fourati, KAUST). HTML: https://arxiv.org/html/2510.20784
- The arithmetic mean "implicitly assumes a degree of *compensability*: that exceptional performance in some faculties can offset severe deficiencies in others." (via summary)
- The paper proposes a generalized mean with exponent p: p=1 is the arithmetic mean (fully compensatory), p=0 the geometric mean, and p=−1 the harmonic mean (strongly non-compensatory). **AGI_AUC** integrates across p ∈ [−1, 1].
- Results on the Hendrycks CHC profiles: **GPT-4**: AGI₁ = 27%, AGI₋₁ = 0%, **AUC = 7%**. **GPT-5**: AGI₁ = 58%, AGI₋₁ = 0%, **AUC = 24%**. (Any zero domain sends the harmonic mean to 0.) On a 17-benchmark suite, Gemini 3 Pro had AGI_AUC ≈ 67%.
- **This is the cleanest formalization of the "weakest-link" view, and it maps directly onto an interactive control.** See §5.

### 2.3 Google DeepMind, "Levels of AGI" (Morris et al., 2023; ICML 2024)
- https://arxiv.org/abs/2311.02462 (v1 Nov 4, 2023; v5 Sept 24, 2025). Authors: Morris, Sohl-Dickstein, Fiedel, Warkentin, Dafoe, Faust, Farabet, Legg.
- Performance levels (quotes via summary of arXiv HTML):
  - Level 0 No AI
  - Level 1 **Emerging**: "equal to or somewhat better than an unskilled human"
  - Level 2 **Competent**: "at least 50th percentile of skilled adults"
  - Level 3 **Expert**: "at least 90th percentile of skilled adults"
  - Level 4 **Virtuoso**, renamed **"Exceptional"** in the latest version: "at least 99th percentile of skilled adults"
  - Level 5 **Superhuman**: "outperforms 100% of humans"
  - These cross with **Narrow vs General**. Their examples place ChatGPT, Bard, Llama 2 and Gemini as "Emerging AGI" (as of late 2023).
- **How it scores jaggedness (verbatim sentences, via fetch):**
  - "This taxonomy specifies the minimum performance over most tasks needed to achieve a given rating"
  - "a Competent AGI must have performance at least at the 50th percentile for skilled adult humans on most cognitive tasks, but may have Expert, Exceptional, or even Superhuman performance on a subset of tasks"
  - "for General systems, capability development is likely to be uneven; for example, a Level 1 General AI ('Emerging AGI') may have Level 2 or perhaps even Level 3 performance across some subset of tasks"
  - Principles include "Focus on Capabilities, not Processes", "Focus on Generality and Performance", "Focus on Cognitive and Metacognitive, but not Physical, Tasks", "Focus on the Path to AGI, not a Single Endpoint".
- **Use on the page:** a *most-tasks minimum* rule is essentially a floor or low percentile over tasks. Superhuman spikes don't change the level. The percentile ladder (50/90/99/100) is a ready-made, well-sourced set of rings for a radar.

### 2.4 Google DeepMind, "Measuring Progress Toward AGI: A Cognitive Framework" (March 2026). The main 2026 update.
- Blog, **March 17, 2026**: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/measuring-agi-cognitive-framework/ ; paper: https://arxiv.org/abs/2605.28405 (HTML https://arxiv.org/html/2605.28405v1) ; PDF: https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/measuring-progress-toward-agi/measuring-progress-toward-agi-a-cognitive-framework.pdf
- Authors include Burnell, Morris, Dafoe, Goodman, Botvinick and Shane Legg.
- **10 faculties:** Perception, Generation, Attention, Learning, Memory, Reasoning, Metacognition, Executive Functions, plus the composites Problem Solving and Social Cognition.
- **Scoring method (verbatim):** "we can calculate the percentage of people from the human sample the system outperforms, and place the system along the distribution of human performance." They illustrate this with radar charts of cognitive profiles.
- **AGI bar (verbatim, via fetch):** "A system scores in the 99th percentile across all ten cognitive faculties… Such a system is demonstrating it can match almost anyone from the human sample across the entire cognitive space." CAVEAT: Fortune's summary described the bar as matching *median* human performance across all 10 (https://fortune.com/2026/03/30/agi-definition-jensen-huang-lex-fridman-deepmind-turing-text-cognitive-taxonomy/). The paper appears to describe several illustrative profiles, so check the exact threshold in the PDF before stating it.
- **On non-human abilities (verbatim):** "Indeed, AI systems already possess some capabilities not found in humans, such as LiDAR perception and native image generation. Future iterations of this taxonomy will need to explore how to identify, characterize, and incorporate these emergent components of intelligence." **This is a DeepMind admission that the human-anchored taxonomy leaves out AI's extra surface area. It's the best single primary-source quote for our thesis.**
- The paper reports no model scores. A $200K Kaggle hackathon (Mar 17–Apr 16, 2026) targeted learning, metacognition, attention, executive functions and social cognition.

### 2.5 OpenAI: the charter definition and GDPval
- Charter (2018): AGI means "highly autonomous systems that outperform humans at most economically valuable work." (openai.com/charter returned 403. The wording is confirmed verbatim as quoted in Levels of AGI, https://arxiv.org/html/2311.02462, and in Fortune.) The Levels of AGI authors critique it: "A shortcoming of this definition is that it does not capture all of the criteria that may be part of 'general intelligence.' There are tasks associated with intelligence that may not have a well-defined economic value".
- **GDPval** (Patwardhan et al., Oct 5, 2025): https://arxiv.org/abs/2510.04374 ; https://openai.com/index/gdpval/ (403 to the fetch tool). It covers 44 occupations in 9 sectors, with 1,320 tasks (220 gold, open-sourced) written by professionals averaging about 14 years' experience. The metric is blinded pairwise expert grading of the model's deliverable against a human expert's.
  - At launch the best model was Claude Opus 4.1: "47.6% of deliverables… graded as better than or as good as the human deliverable." GPT-5 was about 39–40%.
  - **GPT-5.2 Thinking (Dec 2025): "beats or ties top industry professionals on 70.9% of comparisons"**, at ">11x the speed and <1% the cost of expert professionals". https://openai.com/index/introducing-gpt-5-2/ (via secondary coverage: https://www.rdworldonline.com/how-gpt-5-2-stacks-up-against-gemini-3-0-and-claude-opus-4-5/). At the time Claude Opus 4.5 was about 60% and Gemini 3 Pro about 54%.
  - 2026: third-party variants (GDPval-AA, GDPval-MM) show GPT-5.5 and Claude Opus 4.8 above GPT-5.2 levels. https://artificialanalysis.ai/evaluations/gdpval-aa. **UNVERIFIED** exact figures. Check the leaderboard before citing.
  - Limitations stated in the paper: "Tasks are precisely-specified and one-shot, not interactive". Tasks are self-contained computer-based knowledge work and exclude tacit knowledge and heavy communication.
- **The contract definition:** the Microsoft–OpenAI "AGI" trigger was reportedly tied to about $100B in profits (Dec 2024 reporting). In Oct 2025 the companies moved to an independent expert panel that would verify any AGI declaration (https://blogs.microsoft.com/blog/2025/10/28/the-next-chapter-of-the-microsoft-openai-partnership/). On **April 27, 2026**, revenue share became payable "through 2030, independent of OpenAI's technology progress", which effectively killed the clause. https://simonwillison.net/2026/Apr/27/now-deceased-agi-clause/
- **Use on the page:** OpenAI's definition is the one yardstick that is *not* weakest-link, because it says "most" work, not all. On isolated, well-specified tasks, GDPval says frontier models already match or beat experts most of the time. The Remote Labor Index (§4) says end-to-end projects are a different story.

### 2.6 ARC Prize and Chollet: skill-acquisition efficiency
- Chollet, "On the Measure of Intelligence" (Nov 2019): https://arxiv.org/abs/1911.01547
- Definition (verbatim, via https://arcprize.org/arc-agi): "The intelligence of a system is a measure of its skill-acquisition efficiency over a scope of tasks, with respect to priors, experience, and generalization difficulty."
- ARC Prize's AGI definition (verbatim): "AGI is a system that can match the learning efficiency of humans." The design principle is "Easy for Humans, Hard for AI".
- ARC-AGI-3 launched **March 25, 2026**: interactive, game-like environments. At launch humans solved 100% of environments. Frontier LLMs scored below 0.4% (Gemini 3.1 Pro 0.37%, GPT-5.4 0.26%, Opus 4.6 0.25%), and the best purpose-built preview agent scored 12.58%. https://arcprize.org/blog/arc-agi-3-launch ; https://arxiv.org/abs/2603.24621. **UNVERIFIED:** the state of the leaderboard after the June 30 checkpoint.
- **Use on the page:** ARC is explicitly *adversarially selected* for the human-strength, AI-weakness region, which is fine for finding gaps. By design, though, it measures the dent in AI's shape, not the whole shape. Chollet's argument is also the strongest version of "your big surface area is just memorized skill, not intelligence". Present it fairly: skill ≠ intelligence if the skill was bought with unlimited data.

### 2.7 Other 2026 data points
- Jensen Huang on Lex Fridman (March 2026): "I think it's now. I think we've achieved AGI." His criterion was whether an AI could start and grow a $1B company. (via Fortune, https://fortune.com/2026/03/30/agi-definition-jensen-huang-lex-fridman-deepmind-turing-text-cognitive-taxonomy/)
- Epoch/LessWrong: "A Four-Axis Bayesian Epoch Capabilities Index with Human Baselines" (Essifi & Andréoletti, **Sept 7, 2026**). https://www.lesswrong.com/posts/gbJYR8TMaQKsvjrkh/a-four-axis-bayesian-epoch-capabilities-index-with-human. The four axes are Fluid Intelligence, Scientific Knowledge & Reasoning, Agentic, and Legacy QA, and it fits nine human tiers (from average human up to committees of experts) as test-takers. Reported results: AI is above all human tiers on scientific knowledge; above average humans but below experts on fluid intelligence; and reached the "Skilled Generalist" baseline on agentic tasks around August 2026. The authors note: "Some benchmarks are trivial for humans and hard for AI models, which breaks the single difficulty axis." (via summary; a community post, not peer-reviewed)

---

## 3. Critiques that support our thesis

1. **"General intelligence" doesn't exist, even in humans (LeCun).** From X, May 2024 (https://x.com/ylecun/status/1794731261669355655), text from the page title: "General intelligence, artificial or natural, does not exist. Cats, dogs, humans and all animals have specialized intelligence. They have different collections of skills and an ability to acquire new ones quickly." And "Every intelligence is specialized, including human intelligence." (LinkedIn: https://www.linkedin.com/posts/yann-lecun_every-intelligence-is-specialized-including-activity-7155116980432158720-ctF6). He prefers "AMI" (Advanced Machine Intelligence). CAVEAT: LeCun uses this to argue LLMs are *far* from human-level, especially in world models, planning and physical understanding. He is an ally on "human-level isn't 'general'", not on "AI already matches us".
2. **"AI as Normal Technology"** (Narayanan & Kapoor, April 15, 2025). https://knightcolumbia.org/content/ai-as-normal-technology
   - "Intelligence is not well defined, let alone measurable on a one-dimensional scale." (via summary)
   - "We do not think that viewing AI as a humanlike intelligence is currently accurate or useful for understanding its societal impacts." (via summary)
   - "We do not think there is a useful sense of the term 'intelligence' in which AI is more intelligent than people acting with the help of AI." (via summary) CAVEAT: this cuts both ways. They'd reject any single "who's bigger" comparison, including ours. Their main point is that diffusion is slow and bottlenecked by institutions, so capability ≠ impact.
3. **Karpathy's "space of minds"**: the human profile is one point, shaped by a particular optimization pressure (§1.3). Calling that point "general" is anthropocentric.
4. **Chen, Belkin, Bergen & Danks (Nature, Feb 2026)**: AGI needn't be perfect; no individual human is good at everything; critics apply standards "that individual humans fail to meet" (§1.6).
5. **Helen Toner**: drop the AGI endpoint and ask "what if AI just keeps getting better?" (§1.4).
6. **DeepMind's own 2026 admission** that the taxonomy leaves out AI capabilities humans lack (§2.4).
7. **Levels of AGI principle 6**: "Focus on the Path to AGI, not a Single Endpoint" (§2.3).
8. **Mollick**: jaggedness means complementarity and reverse salients, not "nothing to see" (§1.2).

**Framing note:** the honest version of our thesis is not "AI is AGI". It's this: *the AGI yardstick answers "can it substitute for a person on everything?"; "how much cognitive capability does it have, and where?" is a different question with a different answer.* Nearly every source above would agree with that sentence, even the ones that disagree with each other.

---

## 4. The strongest counterarguments (present these fairly)

1. **O-ring and bottleneck production.** Kremer (1993), "The O-Ring Theory of Economic Development", *QJE* 108(3): 551–575. The core idea is that "tasks of production must be executed proficiently together in order for any of them to be of high value." (https://en.wikipedia.org/wiki/O-ring_theory_of_economic_development). If output multiplies across tasks, **the geometric or min aggregate is the right model and "surface area" overstates value.** Gans & Goldfarb, "O-Ring Automation", NBER WP 34639, Jan 2026 (https://www.nber.org/papers/w34639): "the relevant object is not average task exposure but the structure of bottlenecks and how automation reshapes worker time around them." Linear exposure indices "overstate displacement when tasks are complements." CAVEAT for fairness: the same paper finds partial automation can *raise* the value of the remaining human bottleneck tasks, which supports complementarity.
2. **End-to-end work is still low.** Remote Labor Index (Mazeika et al., Scale AI & CAIS, Oct 30, 2025; https://arxiv.org/abs/2510.26787) uses 240 real freelance projects (median about 11.5 human-hours, $143,991 total value). At launch: "the highest-performing agent achieving an automation rate of 2.5%." Leaderboard as of Sept 2026 (https://labs.scale.com/leaderboard/rli): GPT 6 Astra 20.83%, Fable 5.1 17.92%, Fable 5 15.80%, Opus 4.8 8.33%, Codex GPT-5.5 6.25%. That's rising fast but still under a quarter. **Set this next to GDPval's roughly 71%+ task-level win rate. The gap between them is the bottleneck argument in numbers.**
3. **Reliability and long horizons.** METR time horizons (https://metr.org/time-horizons/, updated May 8, 2026) report both 50% and 80% horizons. The 80% horizon runs several times shorter, e.g. a reported ~16h+ at 50% vs ~3h at 80% for the top model (**UNVERIFIED** exact figures; page is interactive). METR's own caveat (Jan 22, 2026, https://metr.org/notes/2026-01-22-time-horizon-limitations/): "Some (reliability-critical and poorly verifiable) tasks require 98%+ success probabilities to be worth automating." The tasks are mostly software, ML and cyber, and visual computer-use horizons are 40–100x lower.
4. **Missing continual learning and memory.** Hendrycks MS = 0 for GPT-4 and GPT-5. Dwarkesh Patel, "Why I don't think AGI is right around the corner" (June 2025, https://www.dwarkesh.com/p/timelines-june-2025): "The lack of continual learning is a huge huge problem." And "…their inability to build up context will make it impossible to have them operate as actual employees at your firm." One missing capability can gate many others.
5. **Hendrycks's "capability contortions" argument** (§2.1): high scores on some axes are partly *produced by* workarounds for weak axes, such as context windows standing in for memory. That means adding up area double-counts, and the illusion is "brittle".
6. **Deployment risk of invisible edges.** Dell'Acqua et al.: using AI outside the frontier made consultants **19 points worse** (§1.1). Jaggedness is a hazard as well as a curiosity.
7. **Chollet: skill ≠ intelligence.** Much of AI's surface area may be data-bought skill in verifiable, heavily trained domains (Karpathy on RLVR spikes and benchmarks being "immediately susceptible to RLVR"). ARC-AGI-3 near 0% at launch shows fast adaptation to novel interactive tasks is still missing.
8. **Benchmarks overstate.** Karpathy: "benchmarks are almost by construction verifiable environments and are therefore immediately susceptible to RLVR" (year-in-review). A radar built from benchmarks inherits that bias toward AI's strong side.
9. **Diffusion (Narayanan & Kapoor).** Even large capability doesn't translate into impact quickly.
10. **Mollick's own point:** "A system is only as functional as its worst components."

**Fair synthesis for the page:** whether weakest-link or surface-area is "right" depends on the question. Use weakest-link when you ask *"can this replace a person on a job end-to-end without supervision?"*, where O-ring logic, reliability and memory dominate. Use surface-area when you ask *"how much useful cognitive capability exists, and how does it compare with ours?"* or *"what can a human plus AI do?"*. Let the reader switch between them (see §5.4).

---

## 5. Methodology for an honest capability radar

### 5.1 Precedents
- **Human-percentile normalization:** DeepMind 2026 ("percentage of people from the human sample the system outperforms", with radar profiles). Levels of AGI rings at 50/90/99/100th percentile of skilled adults.
- **IRT-based scalar:** Epoch Capabilities Index. https://epoch.ai/data/eci-documentation/methodology. It uses `performance(m,b) = σ(α_b [C_m − D_b])`, rescaled "so that Claude 3.5 Sonnet is fixed at 130, and GPT-5 is fixed at 150", and reports 90% bootstrap CIs. It's one-dimensional, so it hides jaggedness. The Sept 2026 four-axis Bayesian extension with human tiers (§2.7) is the closest precedent to a multi-axis, human-anchored IRT profile.
- **Capped profile:** Hendrycks (0–10 per domain, capped at a well-educated adult).
- **Compensability family:** Fourati's generalized mean over p ∈ [−1, 1].

### 5.2 Known radar-chart problems
- **Area depends on axis order.** Polygon area is A = ½·sin(2π/n)·Σ rᵢ·rᵢ₊₁. It depends on *neighbouring products*, so the same values in a different order give a different area. The example of five 5s and five 95s, alternated vs grouped, is in giacomowm's post: https://giacomowm.github.io/blog/proportional-area-radar-charts/ ; Fonnesbeck, "Radar Plots Must Die" (May 18, 2026): https://www.pymc-labs.com/blog-posts/radar-plots-must-die ; ordering study: https://arxiv.org/html/2510.20738
- **Quadratic scaling.** Doubling every value quadruples the area, which exaggerates differences between profiles.
- **Arbitrary adjacency** suggests relationships between neighbouring axes that don't exist, and non-adjacent axes are hard to compare. Scott Logic's critique: https://blog.scottlogic.com/2011/09/23/a-critique-of-radar-charts.html
- **Axis selection decides the result.** Add five "AI-native" axes and AI wins. Add five "embodied" axes and humans win. This is the biggest honesty risk for a "surface area" claim.
- **A reference circle for "human" is an artifact.** If the human is drawn at the 50th percentile on every axis, the human looks perfectly round (non-jagged) *by construction*, while any real individual is jagged.

### 5.3 Recommended approach (honest and defensible)
1. **Axes from an external taxonomy, not chosen by us.** Use the Hendrycks 10 CHC domains (they come with published GPT-4 and GPT-5 scores) or the DeepMind 2026 10 faculties. **Then** add an explicitly labelled, separate "outside the human taxonomy" sector with AI-native axes (breadth across fields, number of languages, speed/throughput, parallel copies, cost) and human-native axes the taxonomies drop (motor/embodied skill, continual learning in deployment, long-horizon reliability). Keep that sector visually distinct, and let readers toggle it off to see the "standard" picture. That's how the page shows surface area without hiding the choice.
2. **Radial unit: human percentile, uncapped.** 0 = worst human, 50 = median adult, 90 = expert, 99 = exceptional, 100 = best human (the Levels of AGI ladder). Add a **"beyond any human" band** outside the 100 ring, scaled in log multiples of the best human where a natural ratio exists (e.g. speed ×10, ×100). Mark that band as a different scale, e.g. hatched. This fixes the Hendrycks cap without pretending superhuman percentiles exist.
3. **Draw a realistic human, not a circle.** Show the human as a *band*, for example the 25th–75th percentile of individuals on each axis, or a few illustrative jagged individual profiles, so both "minds" are visibly jagged. That matches Karpathy's two-colour meme and the Chen et al. point.
4. **Fix axis order by rule.** Use the taxonomy's own order, or group related domains, and state the rule. Optionally add a "shuffle axes" button that shows the area changing while the numbers don't. That's a useful teaching moment that turns a flaw into disclosure.
5. **Don't let polygon area be the headline metric.** Compute the aggregate numerically and show it as text or bars. If you want area to carry meaning, use square-root radial scaling or the proportional-area curves approach so area tracks values. State this in a methods note.
6. **Put the compensability slider at the centre of the argument.** Aggregate the per-axis scores with a generalized mean M_p. At p = 1 (arithmetic) you get "surface area": strengths offset weaknesses. At p = 0 (geometric) you get the O-ring view. At p → −∞ (min) you get the pure weakest link, and Hendrycks with MS = 0 gives about 0. Show AI vs human totals as p moves. This makes the page's thesis and the counterargument **the same chart with one honest dial**, which follows Fourati (2025) and Kremer (1993).
7. **Show uncertainty and provenance.** Each axis needs a source, a date, the model and mode ("GPT-5 Auto"), and a confidence marker. Mark estimated or illustrative axes as such. Copy Epoch's CI habit where possible.
8. **Pair the radar with a dot-plot table** (one row per axis: AI dot, human band). This avoids every radar-geometry problem for readers who want exact comparisons (Fonnesbeck's recommended alternative).

### 5.4 Recommended framing, in one paragraph for the page
"Most AGI yardsticks ask whether AI can do *everything* a capable adult can. That's a floor test: one weak axis (today, learning on the job and long-term memory) sinks the score, and axes where AI exceeds any human don't count, because the scales stop at 'human'. That's the right test if you want to know whether an AI can replace a person end-to-end, and on that test AI still fails (roughly 2.5% of real freelance projects in late 2025, about 21% in September 2026). It's the wrong test if you want to know how much cognitive capability exists and where. Measure the whole shape instead of the lowest point, and today's AI is a different jagged mind: far past us on breadth, speed and some expert tasks, far behind on memory, adaptation and reliability. By total area it's plausibly comparable, and on some counts larger. Whether area or the weakest point matters more depends on the job, so we give you the dial."

---

## Source index (primary first)
- Dell'Acqua et al. 2023: https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321
- Mollick 2023: https://www.oneusefulthing.org/p/centaurs-and-cyborgs-on-the-jagged-frontier ; Mollick 2025: https://www.oneusefulthing.org/p/the-shape-of-ai-jaggedness-bottlenecks
- Karpathy: https://x.com/karpathy/status/1816531576228053133 ; https://karpathy.bearblog.dev/the-space-of-minds/ ; https://karpathy.bearblog.dev/year-in-review-2025/ ; https://karpathy.bearblog.dev/animals-vs-ghosts/
- Toner: https://helentoner.substack.com/p/taking-jaggedness-seriously
- Hendrycks et al.: https://arxiv.org/abs/2510.18212 ; https://www.agidefinition.ai/ ; https://ai-frontiers.org/articles/agis-last-bottlenecks
- Fourati: https://arxiv.org/abs/2510.20784
- Levels of AGI: https://arxiv.org/abs/2311.02462
- DeepMind 2026: https://arxiv.org/abs/2605.28405 ; https://blog.google/innovation-and-ai/models-and-research/google-deepmind/measuring-agi-cognitive-framework/
- GDPval: https://arxiv.org/abs/2510.04374 ; https://openai.com/index/gdpval/ ; GPT-5.2: https://openai.com/index/introducing-gpt-5-2/
- ARC: https://arxiv.org/abs/1911.01547 ; https://arcprize.org/arc-agi ; https://arcprize.org/blog/arc-agi-3-launch
- RLI: https://arxiv.org/abs/2510.26787 ; https://labs.scale.com/leaderboard/rli
- METR: https://metr.org/time-horizons/ ; https://metr.org/notes/2026-01-22-time-horizon-limitations/
- Kremer 1993 (QJE 108(3)); Gans & Goldfarb 2026: https://www.nber.org/papers/w34639
- Narayanan & Kapoor: https://knightcolumbia.org/content/ai-as-normal-technology
- LeCun: https://x.com/ylecun/status/1794731261669355655
- Chen et al. Nature 2026: https://www.nature.com/articles/d41586-026-00285-6
- Epoch ECI: https://epoch.ai/data/eci-documentation/methodology ; four-axis ECI: https://www.lesswrong.com/posts/gbJYR8TMaQKsvjrkh/a-four-axis-bayesian-epoch-capabilities-index-with-human
- Radar critiques: https://www.pymc-labs.com/blog-posts/radar-plots-must-die ; https://giacomowm.github.io/blog/proportional-area-radar-charts/ ; https://arxiv.org/html/2510.20738
- OpenAI–Microsoft AGI clause: https://simonwillison.net/2026/Apr/27/now-deceased-agi-clause/
