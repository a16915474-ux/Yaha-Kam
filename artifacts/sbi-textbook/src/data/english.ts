export interface EnglishTopic {
  id: string;
  title: string;
  description: string;
  examWeight: string;
  keyConcepts: { heading: string; body: string }[];
  tips: string[];
  traps: string[];
  examples: { type: string; content: string; question?: string; answer?: string; explanation?: string }[];
  chapterSummary: string[];
}

export const englishTopics: EnglishTopic[] = [
  {
    id: "reading-comprehension",
    title: "Reading Comprehension",
    description: "A passage is given followed by 5–7 questions. Tests ability to understand, infer, and find tone/theme.",
    examWeight: "5–7 questions per set; always present in SBI PO Prelims",
    keyConcepts: [
      { heading: "Question Types", body: "1) Main idea / Central theme — what is the passage ABOUT overall. 2) Factual / directly stated — answer is explicitly in the passage. 3) Inference — answer is implied, not stated. 4) Vocabulary in context — meaning of a word AS USED in the passage. 5) Tone / attitude — what is the author's attitude (critical, appreciative, neutral, sarcastic). 6) Title suggestion — what title best fits the passage." },
      { heading: "Reading Strategy", body: "Step 1: Read the QUESTIONS first — this tells you what to look for. Step 2: Read the passage once, underlining key ideas. Step 3: Eliminate options that are too broad, too narrow, or contradict the passage. For inference questions: the correct answer must be logically supported by the passage — not just 'possible'. 'True' in the real world is not good enough; it must be supported by THIS passage." },
      { heading: "Vocabulary in Context", body: "For word-meaning questions, ignore the dictionary meaning — find how the word is used in THAT sentence. Substitute each option back into the sentence and pick the one that preserves the meaning." },
    ],
    tips: [
      "Read questions first, then passage — saves re-reading.",
      "Underline topic sentences of each paragraph — the passage structure is usually: intro, problem, solution/viewpoint, conclusion.",
      "Eliminate options that use extreme language ('always', 'never', 'all') unless the passage is equally extreme.",
      "Main idea is usually in the first or last paragraph.",
    ],
    traps: [
      "Choosing an answer that is 'generally true' but not stated in or supported by the passage.",
      "Inference questions: going too far beyond what the passage says — the inference must be direct, not speculative.",
      "Tone questions: confusing 'critical' with 'dismissive' or 'objective' with 'indifferent'.",
    ],
    examples: [
      { type: "passage", content: "The rapid expansion of microfinance institutions in rural India has brought both opportunity and criticism. Proponents argue that access to small loans empowers women entrepreneurs and breaks cycles of poverty. Critics, however, contend that high interest rates and aggressive recovery methods have pushed some borrowers into deeper debt. A balanced regulatory framework is urgently needed to protect the vulnerable while preserving the legitimate benefits of financial inclusion." },
      { type: "question", content: "What is the central theme of the passage?", answer: "The dual nature of microfinance — benefits and risks — and the need for regulation.", explanation: "The passage presents both sides of microfinance and ends with a call for regulation. This is a 'both-sides' passage, not purely positive or negative." },
      { type: "question", content: "The word 'contend' (line 3) means:", answer: "argue / assert", explanation: "In context: 'Critics contend that...' — 'contend' here means 'argue' or 'maintain a position'." },
      { type: "question", content: "The author's tone can best be described as:", answer: "Balanced / objective", explanation: "The author presents both proponents' and critics' views and calls for a 'balanced' framework — indicating an objective stance, not taking sides." },
    ],
    chapterSummary: [
      "Read questions first, passage second — know what you're looking for.",
      "Inference = logically supported by passage, not just 'possible' or 'generally true'.",
      "Vocabulary in context: substitute option back into the sentence to verify.",
      "Eliminate extremes ('always', 'never') unless the passage uses them too.",
    ],
  },
  {
    id: "cloze-test",
    title: "Cloze Test",
    description: "A paragraph with 5–6 blanks. Each blank has 5 options. Select the word that best fits grammatically and contextually.",
    examWeight: "5–6 questions; among the most frequent in SBI PO Prelims",
    keyConcepts: [
      { heading: "How to Approach", body: "Step 1: Read the entire passage ONCE without filling blanks — understand the theme. Step 2: For each blank, read the FULL sentence containing it. Step 3: Use grammar (part of speech, subject-verb agreement, preposition idioms) to eliminate wrong options. Step 4: Use context (the theme of the passage) to choose the best fit. The correct word must satisfy BOTH grammar AND context." },
      { heading: "Common Word Types Tested", body: "Collocations (words that naturally go together): 'make a decision' not 'do a decision'. Preposition idioms: 'responsible FOR', 'depend ON', 'aim AT'. Connectors: however, therefore, despite, although, whereas — these carry logical relationships. Vocabulary: the correct word must match the tone (formal vs casual, positive vs negative)." },
      { heading: "Grammar Filters", body: "Blank after 'the' → noun or adjective. Blank after 'to' → verb infinitive (base form). Blank between 'is/was' and 'by' → past participle. Blank after 'very' → adjective or adverb. These grammar checks alone eliminate 2–3 options for most blanks." },
    ],
    tips: [
      "Read full paragraph theme first — positive/negative/neutral tone narrows choices immediately.",
      "If stuck between two options, say both aloud — natural English sound often reveals the collocation.",
      "Connectors (however, therefore, although) must match the logical relationship between clauses.",
      "When options look similar, check preposition collocations — 'interested IN', 'capable OF', 'aware OF'.",
    ],
    traps: [
      "Choosing a grammatically correct word that breaks the passage's tone or theme.",
      "Confusing connectors: 'however' (contrast) vs 'therefore' (result) vs 'although' (concession).",
      "Picking a word that sounds similar to the correct one but has a different meaning (e.g., 'adapt' vs 'adopt').",
    ],
    examples: [
      { type: "passage", content: "Climate change __(1)__ a major threat to global food security. Rising temperatures and __(2)__ rainfall patterns are making traditional farming methods increasingly __(3)__. Governments must __(4)__ immediate action to develop climate-resilient crops that can __(5)__ in these challenging conditions." },
      { type: "question", content: "Blank (1): poses / proposes / opposes / supposes / deposes", answer: "poses", explanation: "'Poses a threat' is a fixed collocation. 'Proposes' means suggests, which doesn't fit. The others change meaning entirely." },
      { type: "question", content: "Blank (3): reliable / unreliable / redundant / effective / outdated", answer: "outdated / unreliable", explanation: "Context: traditional farming becoming harder due to climate change → methods are 'outdated' (no longer suitable) or 'unreliable'. Both work; if 'outdated' is an option, prefer it as it's more specific to the passage." },
    ],
    chapterSummary: [
      "Read full passage theme first, then fill blanks.",
      "Each word must satisfy BOTH grammar AND context — one filter alone isn't enough.",
      "Collocations are frequently tested: poses/presents a threat, take action, play a role.",
      "Connectors (however/therefore/although) carry logic — get these right first as they're easiest.",
    ],
  },
  {
    id: "para-jumbles",
    title: "Para Jumbles (Sentence Rearrangement)",
    description: "4–6 sentences given in jumbled order. Arrange them into a coherent paragraph.",
    examWeight: "4–5 questions; moderate frequency in Prelims",
    keyConcepts: [
      { heading: "Find the Opening Sentence", body: "The opening sentence: introduces a topic without reference to prior context. Does NOT start with pronouns like 'he', 'she', 'they', 'it', 'this', 'these' (unless very clearly establishing a reference). Does NOT use transition words like 'however', 'therefore', 'but', 'thus'. Often starts with a general statement, a definition, or a broad context." },
      { heading: "Pronoun-Noun Links", body: "If sentence B has 'he/she/it/they', find the sentence that FIRST introduces that person/thing. That sentence comes BEFORE B. This creates mandatory pairs. List all pronoun references and trace them to their source sentences." },
      { heading: "Connector Chains", body: "'First...then...finally', 'On one hand...on the other', 'Initially...subsequently' — these signal sequence. 'However' signals contrast — find the sentence it contrasts WITH and put that BEFORE it. 'Therefore' signals result — put the cause BEFORE it." },
    ],
    tips: [
      "Find the mandatory pair first (pronoun→noun link) — this eliminates many options immediately.",
      "The closing sentence usually: concludes, gives a solution/result, or makes a broader generalisation.",
      "If you can't find the opening, find the closing — then work backwards.",
      "Try all options for the first sentence — eliminate those that start with pronouns or connectors.",
    ],
    traps: [
      "Assuming the sentence about a 'general topic' must be first — check for pronouns that need a reference first.",
      "Choosing a sequence that 'makes sense' but ignores connector logic (e.g. placing 'therefore' before the cause).",
      "Not checking all five options against the assembled sequence — verify the final order reads naturally.",
    ],
    examples: [
      { type: "question", content: "Arrange: (A) This imbalance has serious consequences for ecosystem stability. (B) Biodiversity refers to the variety of life forms on Earth. (C) However, human activities have drastically reduced this variety. (D) A rich diversity of species ensures resilience against environmental changes.", answer: "B → D → C → A", explanation: "B: opens with definition (no prior reference needed). D: explains why diversity matters (follows from definition). C: 'however' contrasts with D's positive view (human activities reducing variety). A: 'this imbalance' refers to C's reduction — conclusion follows." },
    ],
    chapterSummary: [
      "Opening sentence: no pronouns, no connectors, introduces topic fresh.",
      "Pronoun→noun links are mandatory pairs — find them first.",
      "Connector logic: 'however'=contrast before, 'therefore'=cause before, 'finally'=last in sequence.",
      "Verify assembled order reads naturally from start to finish.",
    ],
  },
  {
    id: "error-detection",
    title: "Error Detection / Spotting",
    description: "A sentence is divided into 4–5 parts. Identify the part containing a grammatical error.",
    examWeight: "4–5 questions in most Prelims papers",
    keyConcepts: [
      { heading: "Subject-Verb Agreement", body: "The verb must agree with the SUBJECT, not the nearest noun. 'A team of players IS' (not 'are' — team is singular). Indefinite pronouns: everyone, someone, nobody, each, either, neither → singular verb. Compound subjects with 'or/nor': verb agrees with the CLOSER subject. Collective nouns (jury, committee, government) → singular when acting as a unit." },
      { heading: "Tense Errors", body: "Conditional: If + past simple, would + infinitive (NOT 'would have' in the condition). Reported speech: present → past, will → would, can → could. 'Since' requires present perfect ('I have lived here since 2010', not 'I live'). 'For the past X years' requires present perfect continuous." },
      { heading: "Pronoun, Preposition, and Article Errors", body: "Pronoun case: 'between you and ME' (not I — object of preposition). Preposition idioms: 'different FROM' (not 'to' or 'than' in formal English). Articles: 'the' for specific/previously mentioned; 'a/an' for first mention/general. Double superlatives: 'most tallest' is WRONG — 'tallest' alone is correct." },
    ],
    tips: [
      "Read full sentence first. Identify subject → check verb agreement immediately.",
      "Preposition errors are the most common in SBI papers: 'by hook or crook', 'differ from', 'superior to'.",
      "Check for double comparatives/superlatives: 'more better', 'most fastest' — always wrong.",
      "Reported speech: check every modal and tense shift when indirect speech is involved.",
    ],
    traps: [
      "'No error' is a valid option — don't force-fit an error when the sentence is correct.",
      "Subject-verb: 'The quality of the apples were' — the subject is 'quality' (singular), so 'was' is correct.",
      "Confusing 'less' (uncountable) vs 'fewer' (countable): 'less people' is wrong — 'fewer people'.",
    ],
    examples: [
      { type: "question", content: "Each of the students / have submitted / their assignments / on time. / No error.", answer: "Part B ('have' should be 'has')", explanation: "'Each' is singular → requires singular verb 'has'. The error is in the verb agreement." },
      { type: "question", content: "Neither the manager / nor the employees / was present / at the meeting. / No error.", answer: "Part C ('was' should be 'were')", explanation: "With 'neither...nor', the verb agrees with the CLOSER subject 'employees' (plural) → 'were'." },
    ],
    chapterSummary: [
      "Subject-verb: find the TRUE subject (not nearest noun), ensure agreement.",
      "Preposition idioms are heavily tested: 'differ from', 'superior to', 'responsible for'.",
      "Fewer (countable) vs Less (uncountable); Less vs Least; comparative without 'more'.",
      "Neither...nor / Either...or: verb agrees with the CLOSER subject.",
    ],
  },
  {
    id: "fill-in-the-blanks",
    title: "Fill in the Blanks (Single & Double)",
    description: "One or two blanks per sentence. Select the word(s) that best complete the sentence.",
    examWeight: "4–5 questions; often paired as double-blank in recent papers",
    keyConcepts: [
      { heading: "Single Blank Strategy", body: "Three checks: 1) Grammar fit (part of speech, singular/plural, tense). 2) Meaning fit (positive/negative/neutral context). 3) Collocation fit (does this word naturally pair with neighbouring words?). A word passing all three is the answer." },
      { heading: "Double Blank Strategy", body: "Double blanks often have a logical relationship: contrast (one positive, one negative), parallel structure (both same tone), or cause-effect. Identify the relationship FIRST, then test options. Eliminate any pair where even one word fails a grammar or meaning check." },
      { heading: "Word Pairs to Know", body: "Not only...but also (addition). Either...or / Neither...nor (choice/negation). Both...and (inclusive). Whether...or (condition). So...that / Such...that (degree). The more...the more (proportion). These are tested frequently in double-blank questions." },
    ],
    tips: [
      "For double blanks: check if the two blanks are parallel (same tone) or contrasting (opposite tone).",
      "Know high-frequency vocabulary pairs: ambiguous/clear, pragmatic/idealistic, enhance/diminish, endorse/oppose.",
      "If unsure between two words, check their connotation: positive/negative/neutral — the sentence tone narrows it.",
    ],
    traps: [
      "Choosing a grammatically correct word that breaks the sentence's meaning.",
      "In double blanks, checking only the first word and ignoring the second — both must work together.",
    ],
    examples: [
      { type: "question", content: "The new policy, despite initial ______, has managed to ______ significant public support over time. Options: (A) applause/lose (B) resistance/garner (C) acceptance/build (D) success/gain", answer: "B — resistance/garner", explanation: "'Despite' signals contrast: resistance (negative) contrasts with garner support (positive). 'Garner' means to gather/accumulate — fits perfectly with 'public support'." },
    ],
    chapterSummary: [
      "Single blank: grammar fit → meaning fit → collocation fit (all three must pass).",
      "Double blank: identify the logical relationship (contrast/parallel/cause-effect) first.",
      "Connotation check: positive/negative/neutral — sentence tone eliminates options fast.",
      "Know word pairs: not only...but also, either...or, both...and.",
    ],
  },
  {
    id: "vocabulary",
    title: "Vocabulary (Synonyms, Antonyms, Idioms)",
    description: "Direct vocabulary questions: find the word closest in meaning (synonym) or opposite (antonym), or identify the correct meaning of an idiom/phrase.",
    examWeight: "3–5 questions; often embedded in RC or cloze test rather than standalone",
    keyConcepts: [
      { heading: "High-Frequency Banking Exam Words", body: "Pragmatic (practical), Laconic (brief), Verbose (wordy), Prudent (wise/careful), Impetuous (rash/hasty), Resilient (able to recover), Benevolent (well-meaning), Austere (severely simple/strict), Equivocal (ambiguous), Candid (frank/honest), Conciliatory (peace-making), Exacerbate (make worse), Mitigate (reduce/lessen), Alleviate (relieve), Perpetuate (make continue indefinitely)." },
      { heading: "Common Idioms & Phrases", body: "'Bite the bullet' — endure a painful situation. 'Burn bridges' — permanently damage a relationship. 'On the fence' — undecided. 'Pull strings' — use influence. 'Turn a blind eye' — deliberately ignore. 'Cry wolf' — raise false alarms. 'Hit the nail on the head' — say exactly the right thing. 'Spill the beans' — reveal a secret. 'Once in a blue moon' — very rarely. 'The writing on the wall' — an obvious sign of future failure." },
    ],
    tips: [
      "For synonyms: eliminate words with wrong connotation (positive/negative) first — narrows to 2 options.",
      "When unsure of a word: break it into roots. 'Benevolent' = bene (good) + volent (wishing) = wishing good = kind.",
      "Common prefixes: mal/mis = bad, bene/eu = good, im/in/un = not, pre = before, post = after, mono = one, poly = many.",
    ],
    traps: [
      "Choosing a synonym based on similar spelling: 'urban' ≠ 'urbane'. 'Perspire' ≠ 'inspire'.",
      "Antonym questions: don't find the synonym and choose its opposite — directly find the antonym.",
    ],
    examples: [
      { type: "question", content: "Synonym of EXACERBATE:", answer: "Aggravate / Worsen / Intensify", explanation: "'Exacerbate' means to make a problem worse. Antonym: alleviate, mitigate, ameliorate." },
      { type: "question", content: "Antonym of LACONIC:", answer: "Verbose / Loquacious / Garrulous", explanation: "'Laconic' = brief, using few words. Its antonym is verbose/loquacious (using many words)." },
      { type: "question", content: "Meaning of 'Burn the midnight oil':", answer: "Work late into the night", explanation: "This idiom refers to studying or working very late, originating from the days of oil lamps." },
    ],
    chapterSummary: [
      "Learn roots: bene=good, mal=bad, loqui=speak, mit=send, vers=turn — decodes unfamiliar words.",
      "Connotation filter first: positive/negative/neutral eliminates 2–3 wrong options immediately.",
      "High-frequency pairs: exacerbate↔mitigate, verbose↔laconic, candid↔evasive, prudent↔impetuous.",
      "Idiom meanings are fixed — no logic shortcut, must memorise common ones.",
    ],
  },
];
