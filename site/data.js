// Two jagged minds: all chart data and sources.
// Ladder: 1 = capable adult, 2 = professional, 3 = best human alive, 4 = far beyond any human.
(function () {
  'use strict';
  /* ---------- sources ---------- */
  var SRC = {
    hendrycks: ['Hendrycks et al., “A Definition of AGI” (2025)', 'https://arxiv.org/abs/2510.18212'],
    mmlu: ['Hendrycks et al., “Measuring Massive Multitask Language Understanding” (MMLU, 2020)', 'https://arxiv.org/abs/2009.03300'],
    gpt4: ['OpenAI, GPT-4 Technical Report (2023)', 'https://arxiv.org/abs/2303.08774'],
    gpqa: ['Rein et al., “GPQA: A Graduate-Level Google-Proof Q&A Benchmark” (2023)', 'https://arxiv.org/abs/2311.12022'],
    epochgpqa: ['Epoch AI, GPQA Diamond results', 'https://epoch.ai/benchmarks/gpqa-diamond'],
    hle: ['Phan et al., “Humanity’s Last Exam” (2025)', 'https://arxiv.org/abs/2501.14249'],
    hleboard: ['Scale AI, Humanity’s Last Exam leaderboard', 'https://labs.scale.com/leaderboard/humanitys_last_exam'],
    poetry: ['Porter & Machery, “AI-generated poetry is indistinguishable from human-written poetry…”, Scientific Reports (2024)', 'https://www.nature.com/articles/s41598-024-76900-1'],
    persuade26: ['Hackenburg et al., “AI systems out-persuade expert humans” (preprint, 2026)', 'https://arxiv.org/abs/2606.16475'],
    literary: ['Chakrabarty, Ginsburg & Dhillon, expert vs lay readers on AI pastiche (2025)', 'https://arxiv.org/abs/2510.13939'],
    faith: ['Dziri et al., “Faith and Fate: Limits of Transformers on Compositionality” (2023)', 'https://arxiv.org/abs/2305.18654'],
    alphaproof: ['Google DeepMind, AI achieves silver-medal standard at the IMO (2024)', 'https://deepmind.google/discover/blog/ai-solves-imo-problems-at-silver-medal-level/'],
    o1: ['OpenAI, “Learning to reason with LLMs” (2024)', 'https://openai.com/index/learning-to-reason-with-llms/'],
    imo25: ['Google DeepMind, Gemini Deep Think officially achieves IMO gold-medal standard (2025)', 'https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/'],
    imo26: ['Tech Xplore, AI systems and humans post perfect scores at IMO 2026', 'https://techxplore.com/news/2026-07-ai-humans-score-math-contest.html'],
    unitdist: ['Alon, Bloom, Gowers, Litt & Sawin, on the AI disproof of the unit-distance conjecture (2026)', 'https://arxiv.org/html/2605.20695v1'],
    clay: ['Clay Mathematics Institute, statement on the Navier–Stokes announcement (Sept 2026)', 'https://www.claymath.org/news/navier-stokes-announcement/'],
    nssciam: ['Scientific American, “Did OpenAI solve the wrong Navier-Stokes problem?” (2026)', 'https://www.scientificamerican.com/article/did-openai-solve-the-wrong-navier-stokes-problem/'],
    fm4: ['Epoch AI, FrontierMath Tier 4 results', 'https://epoch.ai/benchmarks/frontiermath-tier-4-v2'],
    fmhuman: ['Epoch AI, “Is AI already superhuman on FrontierMath?” (2025)', 'https://epochai.substack.com/p/is-ai-already-superhuman-on-frontiermath'],
    arc2human: ['Chollet et al., ARC-AGI-2 technical paper, including the human study (2025)', 'https://arxiv.org/abs/2505.11831'],
    astra: ['ARC Prize, verified ARC-AGI results for GPT-6 Astra (2026)', 'https://arcprize.org/blog/astra'],
    arc3: ['ARC Prize, ARC-AGI-3 launch (2026)', 'https://arcprize.org/blog/arc-agi-3-launch'],
    simplebench: ['SimpleBench leaderboard and human baseline', 'https://simple-bench.com/'],
    gemcard: ['Google DeepMind, Gemini 3.1 Pro model card (2026)', 'https://deepmind.google/models/model-cards/gemini-3-1-pro/'],
    claudemem: ['Anthropic, memory in Claude (2025)', 'https://claude.com/blog/memory'],
    babylm: ['Warstadt et al., BabyLM Challenge (2023)', 'https://arxiv.org/pdf/2301.11796'],
    llama3: ['Meta, Introducing Llama 3 (2024)', 'https://ai.meta.com/blog/meta-llama-3/'],
    omni: ['Artificial Analysis, AA-Omniscience index', 'https://artificialanalysis.ai/evaluations/omniscience'],
    vectara: ['Vectara hallucination leaderboard', 'https://github.com/vectara/hallucination-leaderboard'],
    aiindex: ['Stanford HAI, AI Index 2026, Responsible AI chapter', 'https://hai.stanford.edu/ai-index/2026-ai-index-report/responsible-ai'],
    clock: ['ClockBench, analog clock reading benchmark', 'https://clockbench.ai/'],
    intphys: ['Bordes et al., “IntPhys 2” intuitive physics benchmark (2025)', 'https://arxiv.org/abs/2506.09849'],
    dmcog: ['Google DeepMind, “Measuring Progress Toward AGI: A Cognitive Framework” (2026)', 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/measuring-agi-cognitive-framework/'],
    mssr: ['Microsoft, human parity in conversational speech recognition (2016)', 'https://blogs.microsoft.com/blog/2016/10/18/historic-milestone-microsoft-researchers-achieve-human-parity-conversational-speech-recognition/'],
    reading: ['Brysbaert, “How many words do we read per minute?” (2019)', 'https://www.sciencedirect.com/science/article/pii/S0749596X19300786'],
    typing: ['Dhakal et al., 136 million keystrokes typing study (2018)', 'https://userinterfaces.aalto.fi/136Mkeystrokes/'],
    gatsby: ['Anthropic, Introducing 100K context windows (2023)', 'https://www.anthropic.com/news/100k-context-windows'],
    aa: ['Artificial Analysis, model speed leaderboard', 'https://artificialanalysis.ai/leaderboards/models'],
    wmt25: ['Findings of the WMT25 General Machine Translation task (2025)', 'https://aclanthology.org/2025.wmt-1.22.pdf'],
    gemini15: ['Gemini Team, Gemini 1.5 technical report (2024)', 'https://arxiv.org/abs/2403.05530'],
    aycock: ['Aycock et al., “Can LLMs really learn to translate a low-resource language from one grammar book?” (2024)', 'https://arxiv.org/abs/2409.19151'],
    euro: ['European Commission, Europeans’ language skills (Eurobarometer 540, 2024)', 'https://translation.ec.europa.eu/languages-eu-why-multilingualism-matters/europeans-language-skills_en'],
    codeforces: ['OpenAI, “Competitive Programming with Large Reasoning Models” (2025)', 'https://arxiv.org/html/2502.06807v2'],
    icpc: ['Google DeepMind, Gemini at the ICPC World Finals (2025)', 'https://deepmind.google/blog/gemini-achieves-gold-medal-level-at-the-international-collegiate-programming-contest-world-finals/'],
    swepro: ['Scale AI, SWE-bench Pro leaderboard', 'https://labs.scale.com/leaderboard/swe_bench_pro_public'],
    metrmerge: ['METR, reconciling developer slowdown with time horizons (2025)', 'https://metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons/'],
    moravec: ['Moravec’s paradox, citing Moravec, Mind Children (1988)', 'https://en.wikipedia.org/wiki/Moravec%27s_paradox'],
    pi05: ['Physical Intelligence, “π0.5” (2025)', 'https://arxiv.org/abs/2504.16054'],
    neo: ['1X Technologies and the NEO home robot', 'https://en.wikipedia.org/wiki/1X_Technologies'],
    metr: ['METR, task-completion time horizons (updated 2026)', 'https://metr.org/time-horizons/'],
    metrlimits: ['METR, limitations of time horizons (2026)', 'https://metr.org/notes/2026-01-22-time-horizon-limitations/'],
    vending: ['Andon Labs, Vending-Bench 2', 'https://andonlabs.com/evals/vending-bench-2'],
    chatgpt: ['OpenAI, Introducing ChatGPT (2022)', 'https://openai.com/index/chatgpt/'],
    turing: ['Jones & Bergen, “Large Language Models Pass the Turing Test” (2025)', 'https://arxiv.org/abs/2503.23674'],
    forecast: ['Forecasting Research Institute, accuracy of 2022 AI forecasts (2025)', 'https://forecastingresearch.org/research/near-term-xpt-accuracy'],
    eniac: ['Penn Engineering, ENIAC', 'https://www.engineering.upenn.edu/about/history-heritage/eniac/'],
    deepblue: ['IBM, Deep Blue', 'https://www.ibm.com/history/deep-blue'],
    watson: ['IEEE Spectrum, IBM Watson on Jeopardy!', 'https://spectrum.ieee.org/ibm-watson-jeopardy-computer-shuts-down-humans'],
    imagenet: ['He et al., “Delving Deep into Rectifiers” (2015)', 'https://arxiv.org/abs/1502.01852'],
    alphago: ['Nature, AlphaGo defeats Lee Sedol (2016)', 'https://www.nature.com/articles/nature.2016.19575'],
    libratus: ['Brown & Sandholm, Libratus, Science (2017)', 'https://www.science.org/doi/10.1126/science.aao1733'],
    alphafold: ['Nobel Prize in Chemistry 2024, press release', 'https://www.nobelprize.org/prizes/chemistry/2024/press-release/'],
    graphcast: ['Lam et al., GraphCast, Science (2023)', 'https://www.science.org/doi/10.1126/science.adi2336'],
    alphadev: ['Google DeepMind, AlphaDev discovers faster sorting algorithms (2023)', 'https://deepmind.google/discover/blog/alphadev-discovers-faster-sorting-algorithms/'],
    tesler: ['Larry Tesler and “Tesler’s Theorem”', 'https://en.wikipedia.org/wiki/Larry_Tesler'],
    aieffect: ['Quote Investigator, “AI is whatever hasn’t been done yet” (2024)', 'https://quoteinvestigator.com/2024/06/20/not-ai/'],
    ayers: ['Ayers et al., physician vs chatbot responses, JAMA Internal Medicine (2023)', 'https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2804309'],
    goh: ['Goh et al., LLM influence on diagnostic reasoning, JAMA Network Open (2024)', 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2825395'],
    jagged: ['Dell’Acqua et al., “Navigating the Jagged Technological Frontier” (HBS/BCG, 2023)', 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321'],
    karpathy: ['Andrej Karpathy, “Jagged Intelligence” (2024)', 'https://x.com/karpathy/status/1816531576228053133'],
    gdpval: ['Patwardhan et al., “GDPval” (2025)', 'https://arxiv.org/abs/2510.04374'],
    gpt52: ['OpenAI, Introducing GPT-5.2 (2025)', 'https://openai.com/index/introducing-gpt-5-2/'],
    rli: ['Scale AI & CAIS, Remote Labor Index leaderboard', 'https://labs.scale.com/leaderboard/rli'],
    rlipaper: ['Mazeika et al., “Remote Labor Index” (2025)', 'https://arxiv.org/abs/2510.26787'],
    fourati: ['Fourati, “A Coherence-Based Measure of AGI” (2025)', 'https://arxiv.org/abs/2510.20784'],
    oring: ['Gans & Goldfarb, “O-Ring Automation”, NBER (2026)', 'https://www.nber.org/papers/w34639'],
    levels: ['Morris et al., “Levels of AGI” (Google DeepMind, 2023)', 'https://arxiv.org/abs/2311.02462'],
    chen: ['Chen, Belkin, Bergen & Danks, “Does AI already have human-level intelligence?”, Nature (2026)', 'https://www.nature.com/articles/d41586-026-00285-6'],
    toner: ['Helen Toner, “Taking Jaggedness Seriously” (2025)', 'https://helentoner.substack.com/p/taking-jaggedness-seriously'],
    radar: ['Fonnesbeck, “Radar Plots Must Die” (2026)', 'https://www.pymc-labs.com/blog-posts/radar-plots-must-die']
  };
  /* ---------- data ---------- */
  var YEARS = ['Late 2022', '2023', '2024', '2025', 'Sept 2026'];
  var MILESTONES = [
    { t: 'ChatGPT launches on 30 November. It writes fluent prose but fumbles multi-digit multiplication.', s: ['chatgpt', 'faith'] },
    { t: 'GPT-4 passes the bar exam and many professional tests, and starts reading images. It still makes up facts.', s: ['gpt4'] },
    { t: 'Reasoning models arrive, thinking before they answer. OpenAI’s o1 scores 83% on a hard math contest, up from about 13%. DeepMind’s AlphaProof reaches Olympiad silver.', s: ['o1', 'alphaproof'] },
    { t: 'At the International Mathematical Olympiad, DeepMind’s Gemini is officially graded at gold. AI also solves all 12 problems at the world programming finals.', s: ['imo25', 'icpc'] },
    { t: 'An AI disproves an 80-year-old conjecture by the mathematician Paul Erdős. Fields Medal winner Tim Gowers helps check it.', s: ['unitdist'] }
  ];

  // AI ladder positions per snapshot: late 2022, end 2023, end 2024, end 2025, Sept 2026.
  // 1 = capable adult, 2 = professional, 3 = best human, 4 = far beyond any human.
  var AXES = [
    { id: 'K', name: 'Knowledge', lines: ['Knowledge'], hk: 'General knowledge', extra: false,
      desc: 'How much a mind knows about the world: science, history, culture, everyday facts.',
      ai: [1.4, 2.0, 2.4, 2.8, 3.3], conf: 'High',
      where: 'Beyond any human in breadth; at or above experts on questions in their own field.',
      ev: [
        { t: 'On MMLU, a test spanning 57 subjects, GPT-4 scored 86.4% (March 2023) and Google’s Gemini Ultra 90.0% (December 2023). Non-experts score 34.5%. The 89.8% “expert” mark combines a different expert for each subject. No single person holds it.', s: ['mmlu', 'gpt4'] },
        { t: 'On GPQA Diamond, graduate science questions built to resist web search, AI went from 36% (GPT-4, 2023) to 95.8% (GPT-6 Astra, September 2026). PhDs answering in their own field score 65–74%; skilled non-experts with web access score 34%.', s: ['gpqa', 'epochgpqa'] },
        { t: 'Humanity’s Last Exam is built from expert questions that AI got wrong when the test was made. Scores went from 2.7% in January 2025 to about 55% by September 2026, without tools like web search. There’s no human score to compare with, and some answer keys are disputed.', s: ['hle', 'hleboard'] },
        { t: 'On the AGI test by Hendrycks et al., GPT-4 scores 8/10 here and GPT-5 9/10. The test caps scores at a capable adult’s level. Points were lost on some everyday common-sense items.', s: ['hendrycks'] }
      ] },
    { id: 'RW', name: 'Reading & writing', lines: ['Reading &', 'writing'], hk: 'Reading and writing', extra: false,
      desc: 'Understanding and producing written language, from comprehension to composition and argument.',
      ai: [0.5, 0.6, 1.2, 1.8, 2.2], conf: 'Medium',
      where: 'Professional level for most writing, but still behind the best writers when judged by experts.',
      ev: [
        { t: 'On the AGI test by Hendrycks et al., GPT-4 scores 6/10 and GPT-5 10/10, the maximum. The test caps scores at a capable adult’s level.', s: ['hendrycks'] },
        { t: 'Asked which poems were written by AI, 1,634 readers were right only 46.6% of the time, worse than a coin flip. They also rated the AI poems higher than poems by Shakespeare and Dickinson.', s: ['poetry'] },
        { t: 'A 2026 preprint (not yet peer-reviewed) found that AI changed people’s minds more than professional canvassers and world-championship debaters did. The edge disappeared when the AI was limited to human speed and message length.', s: ['persuade26'] },
        { t: 'In 2025, expert readers still strongly preferred skilled human prose to AI that was only prompted to imitate an author. When the AI was fine-tuned, meaning given extra training on that author’s work, even experts preferred it.', s: ['literary'] }
      ] },
    { id: 'M', name: 'Math', lines: ['Math'], hk: 'Mathematical ability', extra: false,
      desc: 'From arithmetic to research mathematics: solving problems and proving things.',
      ai: [0.3, 0.4, 2.0, 2.9, 3.0], conf: 'High',
      where: 'At the level of the best humans in competition math, with a handful of genuine research results.',
      ev: [
        { t: 'Late 2022: AI language models still failed at multi-digit multiplication.', s: ['faith'] },
        { t: 'July 2024: Google DeepMind’s AlphaProof scores 28/42 at the International Mathematical Olympiad, the world’s top high-school math contest. That’s one point short of gold. September 2024: OpenAI’s o1, which reasons step by step before answering, scores 83% on AIME, a hard US high-school math contest, against about 13% for GPT-4o.', s: ['alphaproof', 'o1'] },
        { t: 'July 2025: Google DeepMind’s Gemini Deep Think is officially graded at gold, 35/42. July 2026: two AI systems are officially graded at a perfect 42/42. Seven of the 666 human contestants also got perfect scores.', s: ['imo25', 'imo26'] },
        { t: 'FrontierMath Tier 4, research-level problems: 97.6% (GPT-6 Astra, September 2026). Teams of expert mathematicians averaged 19% on a subset in 2025. OpenAI funded the benchmark.', s: ['fm4', 'fmhuman'] },
        { t: 'May 2026: an OpenAI model disproves Erdős’s 1946 unit-distance conjecture, a guess about how many pairs of points can be exactly one unit apart. Mathematicians Alon, Bloom, Gowers, Litt and Sawin check it.', s: ['unitdist'] },
        { t: 'September 2026: OpenAI posts a proof, checked by the proof software Lean, about the Navier–Stokes equations of fluid flow. In it, a fluid pushed by an outside force speeds up without limit in a finite time (a “blow-up”). It meets the letter of the Clay Institute’s Millennium Prize problem but hasn’t been refereed. Clay says the problem has “apparently been settled” but hasn’t accepted the result, and the unforced case, with no outside force, stays open.', s: ['clay', 'nssciam'] }
      ] },
    { id: 'R', name: 'Reasoning on the spot', lines: ['Reasoning', 'on the spot'], hk: 'On-the-spot reasoning', extra: false,
      desc: 'Solving puzzles you haven’t seen before, without a learned recipe.',
      ai: [0.02, 0.05, 0.6, 0.8, 1.3], conf: 'Medium',
      where: 'Above a capable adult on abstract puzzles; closing in on people at brand-new interactive games.',
      ev: [
        { t: 'ARC-AGI-2, a set of abstract puzzles: at launch in March 2025, language models that answer without reasoning first scored 0%. OpenAI’s GPT-6 Astra scored 95.0% in September 2026. The average person in the human study solved about 66% of the puzzles they attempted.', s: ['arc2human', 'astra'] },
        { t: 'ARC-AGI-3, interactive games with no instructions: AI scored under 0.4% at launch in March 2026 and 62.7% by September 2026. Each game was kept only if at least two people solved it on their first try.', s: ['arc3', 'astra'] },
        { t: 'SimpleBench, trick questions about everyday situations: GPT-4o scored 17.8% in 2024 and the best model 88.4% in 2026. A sample of 9 people averaged 83.7%, and the best person scored 95.4%.', s: ['simplebench'] },
        { t: 'On the AGI test by Hendrycks et al., GPT-4 scores 0/10 and GPT-5 7/10.', s: ['hendrycks'] }
      ] },
    { id: 'WM', name: 'Working memory', lines: ['Working', 'memory'], hk: 'Working memory', extra: false,
      desc: 'Holding things in mind and working with them, across words, sounds and images.',
      ai: [0.15, 0.2, 0.35, 0.5, 0.9], conf: 'Low',
      where: 'Jagged within itself: vast for text, weaker across sound and images.',
      ev: [
        { t: 'On the AGI test by Hendrycks et al., GPT-4 scores 2/10 and GPT-5 4/10 on tasks that mix text, sound and images.', s: ['hendrycks'] },
        { t: 'For text alone, frontier models hold about a million tokens at once. Tokens are word pieces, so that’s roughly 750,000 words, or 52 hours of reading.', s: ['gemcard', 'reading'] },
        { t: 'Recall across that span is patchy. On a recall test in Google’s own report on Gemini 3.1 Pro (its model card), it scored 84.9% at 128,000 tokens but 26.3% at a million.', s: ['gemcard'] }
      ] },
    { id: 'MS', name: 'Learning on the job', lines: ['Learning', 'on the job'], hk: 'Long-term memory storage', extra: false,
      desc: 'Learning from experience and keeping it: a colleague’s preferences, a new tool, last week’s mistake.',
      ai: [0, 0, 0.02, 0.05, 0.2], conf: 'High',
      where: 'Far below a capable adult. The clearest human advantage.',
      ev: [
        { t: 'On the AGI test by Hendrycks et al., GPT-4 and GPT-5 both score 0/10. It’s the only ability where both score zero.', s: ['hendrycks'] },
        { t: 'Once released, models don’t change from experience. Chatbot “memory” features save notes that are added to the next conversation.', s: ['claudemem'] },
        { t: 'A child learns language from under 100 million words by age 12. Meta’s Llama 3 model was trained on over 15 trillion tokens (word pieces).', s: ['babylm', 'llama3'] },
        { t: 'Keeping notes helps a lot. On ARC-AGI-3, a set of interactive puzzle games, GPT-6 Astra scored 62.7% normally and 99.9% when allowed to carry its reasoning between attempts.', s: ['astra'] }
      ] },
    { id: 'MR', name: 'Recall without inventing', lines: ['Recall without', 'inventing'], hk: 'Long-term memory retrieval', extra: false,
      desc: 'Pulling up what you know accurately, and saying “I don’t know” instead of making something up.',
      ai: [0.3, 0.4, 0.42, 0.45, 0.7], conf: 'Low',
      where: 'Below a capable adult. Improving, unevenly.',
      ev: [
        { t: 'On the AGI test by Hendrycks et al., GPT-4 and GPT-5 score 4/10 each.', s: ['hendrycks'] },
        { t: 'On AA-Omniscience, a knowledge test that rewards saying “I don’t know”, the top score rose from 4.8 in November 2025 to 46 in September 2026.', s: ['omni'] },
        { t: 'When summarizing long documents, frontier models still add unsupported claims 6–12% of the time.', s: ['vectara'] },
        { t: 'When a false statement is framed as the user’s own belief, many models’ accuracy collapses.', s: ['aiindex'] }
      ] },
    { id: 'V', name: 'Vision', lines: ['Vision'], hk: 'Visual processing', extra: false,
      desc: 'Seeing and reasoning about images, space and everyday physical scenes.',
      ai: [0, 0.1, 0.3, 0.45, 0.75], conf: 'High',
      where: 'Below a capable adult on everyday seeing, though it can generate images no person could draw.',
      ev: [
        { t: 'ChatGPT couldn’t see images at launch. GPT-4’s ability to read images reached users in September 2023.', s: ['gpt4'] },
        { t: 'Reading analog clocks: the best model managed 13.3% in September 2025 and 66.7% a year later. People score about 90%.', s: ['clock'] },
        { t: 'Intuitive physics in video, such as whether an object can pass through a wall: most models did no better than guessing in 2025, while people were near perfect.', s: ['intphys'] },
        { t: 'On the AGI test by Hendrycks et al., GPT-4 scores 0/10 and GPT-5 4/10.', s: ['hendrycks'] }
      ] },
    { id: 'A', name: 'Hearing & speech', lines: ['Hearing &', 'speech'], hk: 'Auditory processing', extra: false,
      desc: 'Recognizing speech, sounds, rhythm and music.',
      ai: [0.05, 0.1, 0.45, 0.6, 0.8], conf: 'Low',
      where: 'Below a capable adult, and closing in. Our least-researched ability.',
      ev: [
        { t: 'Machine transcription matched professional transcribers on a standard test of recorded phone calls back in 2016–17.', s: ['mssr'] },
        { t: 'On the AGI test by Hendrycks et al., GPT-4 scores 0/10 (it had no audio input) and GPT-5 6/10.', s: ['hendrycks'] },
        { t: 'We didn’t research 2026 audio in depth, so treat this placement as the least certain.', s: [] }
      ] },
    { id: 'S', name: 'Speed', lines: ['Speed'], hk: 'Speed', extra: false,
      desc: 'How fast a mind reads, writes and works through simple tasks.',
      ai: [2.6, 2.8, 2.9, 3.0, 3.2], conf: 'Medium',
      where: 'Reads and writes far faster than any person. Slower to answer quick, simple questions when it stops to think.',
      ev: [
        { t: 'People read about 238 words a minute and type about 52.', s: ['reading', 'typing'] },
        { t: 'In 2023, Anthropic’s Claude read The Great Gatsby and found one changed line in 22 seconds. A person needs about three hours just to read it.', s: ['gatsby'] },
        { t: 'Frontier models write about 50–90 tokens (word pieces) a second, roughly 40–70 times faster than a person types.', s: ['aa'] },
        { t: 'On the AGI test by Hendrycks et al., GPT-5 scores only 3/10 here. In “thinking” mode, where it reasons before answering, it’s slow at quick-fire tasks a person answers in a second. We give more weight to how fast AI reads and writes. See Methods.', s: ['hendrycks'] }
      ] },
    { id: 'L', name: 'Languages', lines: ['Languages'], hk: null, extra: true,
      desc: 'How many languages a mind can work in, and how well it translates between them.',
      ai: [2.0, 2.5, 2.9, 3.2, 3.4], conf: 'High',
      where: 'Beyond any human in breadth; around professional translators in quality.',
      ev: [
        { t: 'GPT-4 (March 2023) took MMLU, a 57-subject knowledge test, translated into 26 languages. In 24 of them, including Latvian, Welsh and Swahili, it beat earlier models’ best score in English.', s: ['gpt4'] },
        { t: 'In the 2025 translation championship (WMT25), graded by people, Google’s Gemini 2.5 Pro matched or beat human translators in 10 of 16 language pairs.', s: ['wmt25'] },
        { t: 'Given one grammar book for Kalamang, a language with under 200 speakers, Google’s Gemini 1.5 translated into it about as well as a person who studied the same book. Most of the gain came from the book’s example sentences.', s: ['gemini15', 'aycock'] },
        { t: 'Most European adults speak at most two languages. “Hyperpolyglots” who speak eleven or more are rare.', s: ['euro'] }
      ] },
    { id: 'C', name: 'Coding', lines: ['Coding'], hk: null, extra: true,
      desc: 'Writing working software, from contest puzzles to changes in real codebases.',
      ai: [1.2, 1.6, 2.2, 2.6, 2.8], conf: 'Medium',
      where: 'At the level of the best humans in contests. Roughly professional on real codebases, but less reliable there.',
      ev: [
        { t: 'On Codeforces, a competitive-programming site that rates contestants, GPT-4o was rated 808 in 2024, higher than 11% of human competitors. OpenAI’s o3 reached 2,724 in early 2025, higher than 99.8%.', s: ['codeforces'] },
        { t: 'At the 2025 ICPC World Finals, the top university programming contest, OpenAI’s system solved all 12 problems, which no human team did. Google’s Gemini solved one problem that no human team solved, in 30 minutes.', s: ['icpc'] },
        { t: 'On real code changes, the picture is weaker. In 2026, AI scored about 61% on SWE-bench Pro, a test built from real tasks in real software projects. In a 2025 study, none of the AI’s pull requests (proposed code changes) could be merged without human fixes.', s: ['swepro', 'metrmerge'] }
      ] },
    { id: 'P', name: 'Physical skill', lines: ['Physical', 'skill'], hk: null, extra: true,
      desc: 'Using a body in the real world: grasping, walking, tidying a room you’ve never seen.',
      ai: [0.05, 0.05, 0.1, 0.15, 0.2], conf: 'High',
      where: 'Far below a capable adult, and below a young child.',
      ev: [
        { t: 'Moravec, 1988: it is “comparatively easy to make computers exhibit adult level performance on intelligence tests… and difficult or impossible to give them the skills of a one-year-old when it comes to perception and mobility.”', s: ['moravec'] },
        { t: 'In 2025 research, robots cleaned kitchens in homes they had never seen before. How far that carries over to the wider world is still “an open question”, the researchers say.', s: ['pi05'] },
        { t: 'Reports say most tasks in a 2025 home-robot demo were remote-controlled by a person.', s: ['neo'] }
      ] },
    { id: 'LP', name: 'Long projects', lines: ['Long', 'projects'], hk: null, extra: true,
      desc: 'Staying reliable over long, messy work that takes days or weeks.',
      ai: [0.02, 0.05, 0.15, 0.3, 0.45], conf: 'Medium',
      where: 'Rising fast, but still well below a capable adult on reliability.',
      ev: [
        { t: 'METR, an AI evaluation group, measures how long a software task takes a skilled person. It then asks how long a task AI can finish half the time: about 4 minutes for GPT-4 (2023), 39 minutes for OpenAI’s o1 (late 2024), 5 hours for Claude Opus 4.5 (late 2025) and about 17 hours for Claude Mythos Preview (2026). At 80% success, the latest figure drops to about 3 hours.', s: ['metr'] },
        { t: 'METR says plainly that this measures task length, not how long an AI can work on its own. It also says measurements above 16 hours are unreliable.', s: ['metrlimits'] },
        { t: 'Running a simulated vending business for a year, the best AI made about $15,500. Andon Labs, which runs the test, estimates a good strategy earns about $63,000.', s: ['vending'] }
      ] }
  ];

  // Illustrative people. Order: K, RW, M, R, WM, MS, MR, V, A, S, L, C, P, LP
  var PEOPLE = [
    { id: 'adult', label: 'A capable adult', short: 'A capable adult', v: [1,1,1,1,1,1,1,1,1,1,1,1,1,1] },
    { id: 'doctor', label: 'An ER doctor', short: 'An ER doctor', v: [1.6,1.4,1.1,1.4,1.3,1.6,1.6,1.6,1.3,1.2,1.0,0.4,1.8,1.8] },
    { id: 'math', label: 'The best mathematician alive', short: 'The best mathematician', v: [1.6,1.6,3.0,2.6,2.2,2.0,1.8,1.5,1.0,1.3,1.3,1.3,1.0,2.4] },
    { id: 'all', label: 'The best human at everything', short: 'The best human at everything', v: [3,3,3,3,3,3,3,3,3,3,3,3,3,3] }
  ];
  var TIMELINE = [
    { y: '1946', t: '<strong>Arithmetic.</strong> ENIAC does 5,000 additions a second. Calculating had been a job for people, who were called “computers”.', s: ['eniac'] },
    { y: '1997', t: '<strong>Chess.</strong> Deep Blue beats world champion Garry Kasparov. Today a free phone app beats any grandmaster.', s: ['deepblue'] },
    { y: '2011', t: '<strong>Trivia.</strong> IBM Watson wins Jeopardy! against its two greatest champions.', s: ['watson'] },
    { y: '2015', t: '<strong>Recognizing images.</strong> A neural network beats the human benchmark on ImageNet, a standard photo-recognition test.', s: ['imagenet'] },
    { y: '2016', t: '<strong>Go and speech.</strong> DeepMind’s AlphaGo beats top Go player Lee Sedol 4–1. Speech recognition matches professional transcribers, which is why captions and dictation now feel ordinary.', s: ['alphago', 'mssr'] },
    { y: '2017', t: '<strong>Poker.</strong> Libratus beats four top professionals at no-limit hold’em, a game of bluffing and hidden information.', s: ['libratus'] },
    { y: '2020', t: '<strong>Protein folding.</strong> AlphaFold solves a 50-year-old problem in biology. Its creators share the 2024 Nobel Prize in Chemistry.', s: ['alphafold'] },
    { y: '2023', t: '<strong>Weather and code.</strong> DeepMind’s GraphCast beats the gold-standard weather forecast on 90% of the measures tested. Sorting code found by AI ships inside a library used by billions of programs.', s: ['graphcast', 'alphadev'], llm: false },
    { y: '2025', t: '<strong>The Turing test.</strong> In a controlled study, people picked GPT-4.5 as the human 73% of the time, more often than the real humans. It needed instructions to adopt a humanlike persona.', s: ['turing'], llm: true },
    { y: '2025', t: '<strong>Olympiad gold.</strong> AI earns gold at the International Mathematical Olympiad, and a perfect 12/12 at the world programming finals.', s: ['imo25', 'icpc'], llm: true },
    { y: '2026', t: '<strong>Research mathematics.</strong> An AI disproves an 80-year-old Erdős conjecture. Fields Medal winner Tim Gowers helps check it.', s: ['unitdist'], llm: true }
  ];

  var EASY_YOU = [
    { t: '<strong>Remembering what you learned at work last week.</strong> Once released, AI models don’t learn from experience. Their “memory” is notes added to the next chat.', s: ['hendrycks', 'claudemem'] },
    { t: '<strong>Reading an analog clock.</strong> People get about 90% right. The best AI got 67% in 2026, up from 13% a year earlier.', s: ['clock'] },
    { t: '<strong>Knowing a ball that rolled behind a box is still there.</strong> In 2025, most AI models did no better than guessing at basic physics in video.', s: ['intphys'] },
    { t: '<strong>Tidying a stranger’s kitchen.</strong> Home robots are still largely research projects or remote-controlled.', s: ['pi05', 'neo'] },
    { t: '<strong>Holding your ground when someone insists on something false.</strong> Many models cave when a false claim is framed as the user’s belief.', s: ['aiindex'] },
    { t: '<strong>Staying on a messy project for weeks.</strong> AI’s reliability drops fast as tasks get longer.', s: ['metr', 'vending'] }
  ];
  var EASY_AI = [
    { t: '<strong>Reading a novel in 22 seconds</strong> and finding the one line that was changed. You’d need about three hours just to read it.', s: ['gatsby'] },
    { t: '<strong>Answering PhD-level science questions in fields you never studied.</strong> AI scores 95.8%, against 34% for skilled non-experts searching the web.', s: ['gpqa', 'epochgpqa'] },
    { t: '<strong>Working in dozens of languages</strong>, and matching human translators in most language pairs tested in 2025.', s: ['gpt4', 'wmt25'] },
    { t: '<strong>Writing a poem readers can’t tell from Dickinson’s.</strong> Readers told AI poems from human ones only 46.6% of the time, worse than a coin flip.', s: ['poetry'] },
    { t: '<strong>Solving a world-finals programming problem that no human team could</strong>, in 30 minutes.', s: ['icpc'] },
    { t: '<strong>Diagnosing from a written case.</strong> In a 2024 study, GPT-4 alone scored 92% and physicians 74–76%. Real clinical practice is a different test.', s: ['goh'] }
  ];


  window.TJM = { SRC: SRC, YEARS: YEARS, MILESTONES: MILESTONES, AXES: AXES, PEOPLE: PEOPLE, TIMELINE: TIMELINE, EASY_YOU: EASY_YOU, EASY_AI: EASY_AI };
})();
