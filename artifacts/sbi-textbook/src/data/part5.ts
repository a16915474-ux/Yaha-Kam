import type { Chapter } from './types';

export const part5Chapters: Chapter[] = [
  {
    id: 20,
    title: 'Previous-Year Pattern & Final Strategy',
    part: 5,
    partTitle: 'Strategy',
    examWeight: 'Not a question chapter — this is your battle plan for exam day',
    whyItMatters:
      'You\'ve now walked through every chapter in the SBI PO Prelims Quantitative Aptitude syllabus. This chapter is your map of the battlefield: how 30 questions have actually been distributed in recent papers, how to allocate your 20 minutes, and the mental framework that separates a 90th-percentile score from an average one.',
    concepts: [
      {
        heading: 'Typical Question Distribution (30 questions)',
        body: 'Data Interpretation (2–3 sets): 10–15 questions. Number Series: 3–5 questions. Quadratic Equations / Quantity Comparison: 3–5 questions. Simplification / Approximation: 3–5 questions. Arithmetic word problems (Percentage, Ratio, Average, Profit-Loss, SI-CI, Time-Work, TSD, Mixture): 5–8 questions. Note: exact split varies slot-to-slot and year-to-year.',
      },
      {
        heading: 'The 20-Minute Attempt Order',
        body: 'Min 0–4: Simplification/Approximation + Number Series (fastest, safest marks). Min 4–9: Quadratic Equations (high accuracy, low time once factorisation is fluent). Min 9–16: One full DI set — choose the easiest-looking (usually Bar or Table, not Caselet). Min 16–20: Miscellaneous arithmetic word problems — pick instantly recognisable types, skip lengthy ones. Never attempt in printed order — always scan first, pick easy questions first.',
      },
      {
        heading: 'The 30-Second Scan Protocol',
        body: 'When the quant section opens: spend 30–40 seconds scanning ALL 30 questions. Tag each: E (easy — do immediately), M (medium — do after easy), H (hard — skip unless time remains). Solve E first, M second, H only if time permits. With 0.25 negative marking, a wrong answer costs 1.25 marks effectively (you lose 0.25 + miss the +1 you would have got from a correct guess if you knew it). Accuracy matters more than coverage.',
      },
      {
        heading: 'Chapter Difficulty Guide',
        body: 'High-accuracy, low-time (do first): Simplification, Quadratic Equations, Number Series. Moderate accuracy, moderate time: Averages, Ratio, Percentage, Profit-Loss, SI-CI. High accuracy if formula memorised: Mensuration, P&C. Highest time cost: Caselet DI, complex Time-Work multi-step. Skip entire DI set if it looks like Caselet and you\'re running out of time.',
      },
      {
        heading: 'How Difficulty Has Trended',
        body: 'Recent SBI PO Prelims has generally been "moderate" in difficulty — harder than pure recall but not as calculation-heavy as Clerk Mains. DI sets increasingly require 2–3 reasoning steps rather than single-step lookups. Number Series: Wrong Number format has been dominant. Approximation questions have become slightly more complex with multi-step expressions. Mains-style questions (missing from Prelims in some years) have occasionally crept in as the paper has evolved.',
      },
    ],
    formulas: [
      { label: 'Effective cost of a wrong answer', formula: '0.25 penalty + 1 mark lost = 1.25 marks net', note: 'Attempt only when >80% confident' },
      { label: 'Score needed for safe cut-off', formula: '18–21 out of 30 attempts with 85%+ accuracy' },
    ],
    tricks: [
      {
        title: 'The 3-Skip Rule',
        body: 'If any single question takes more than 60 seconds on a first read, SKIP it. Mark it, move to the next. Come back only if time remains. In 20 minutes, every second you "fight" a hard question costs you a softer question elsewhere.',
      },
      {
        title: 'DI Set Selection Rule',
        body: 'Among all DI sets, pick the one with the CLEAREST DATA first. If one set has a simple bar chart with 5 clear bars and another has a caselet paragraph, always do the bar chart first. Your first DI set should take no more than 5–6 minutes.',
      },
      {
        title: 'Last 2 Minutes Protocol',
        body: 'In the final 2 minutes, don\'t start any new multi-step question. If you have any unattempted easy questions flagged earlier, attempt them. Otherwise, use remaining time to verify questionable answers — wrong answers cost you double.',
      },
    ],
    traps: [
      'Attempting questions in printed order — the first few printed questions may be hard DI and slow you down.',
      'Spending more than 90 seconds on a single arithmetic question when easier questions wait.',
      'Attempting questions with only 50% confidence under negative marking — statistically, that\'s a losing bet.',
      'Not managing time per section — SBI has a 20-minute individual timer per section; you cannot borrow time from other sections.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'In a 20-minute quant section, how should you allocate time if you see: 5 simplification, 5 quadratic, 5 series, 15 DI questions?',
        solution: [
          'Simplification: 4 min (aim to solve all 5).',
          'Number Series: 4 min (solve all 5, avg <1 min each).',
          'Quadratic: 4 min (solve all 5, <1 min each once fluent).',
          'DI: 8 min (do 1 full set of 5, skip the 10 remaining if tight).',
          'Total = 20 min. Leave 15 DI as stretch goals.',
        ],
        answer: 'Focus on high-accuracy sections first; tackle DI last and do only 1 set thoroughly.',
      },
    ],
    practice: [
      { id: 1, question: 'You have 3 minutes left and 4 unattempted questions. Two are easy simplification, two are hard caselets. What should you do?', answer: 'Attempt the 2 simplification questions; skip the caselets', difficulty: 'Easy', explanation: 'Easy questions with high accuracy beats attempting hard questions with low confidence under −0.25 penalty.' },
      { id: 2, question: 'You\'ve attempted 22 questions, gotten 18 right, 4 wrong. What is your expected score?', answer: '17 marks', difficulty: 'Easy', explanation: '18×1 − 4×0.25 = 18 − 1 = 17.' },
      { id: 3, question: 'Is it worth attempting a question where you\'re 50% confident?', answer: 'No — expected value = 0.5×1 − 0.5×0.25 = +0.375, but risk-adjusted it\'s too low for exam strategy', difficulty: 'Medium', explanation: 'Statistically marginally positive but in exam conditions, stress lowers real accuracy. Skip unless >75% confident.' },
      { id: 4, question: 'Which chapter should you attempt LAST in a 20-minute quant section?', answer: 'Caselet DI or complex multi-step Time & Work', difficulty: 'Easy', explanation: 'These take the most time per question and have higher error risk under pressure.' },
      { id: 5, question: 'What should you memorise by exam morning for guaranteed benefit?', answer: 'Squares 1–30, cubes 1–15, tables 1–25, % fractions, cycle of unit digits, alligation cross method', difficulty: 'Easy', explanation: 'These appear in almost every question set and can shave 5–10 seconds per question.' },
    ],
    chapterSummary: [
      'Attempt order: Simplification → Series → Quadratic → 1 DI set → Arithmetic.',
      '30-second scan: tag every question E/M/H before starting.',
      '3-skip rule: >60 sec on first read = skip immediately.',
      'Final revision must-know: squares to 30, cubes to 15, tables to 25, % fractions.',
    ],
  },
];
