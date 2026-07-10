// Hand-authored MCQ practice banks for English and Reasoning topics.
// Used both for the per-topic "Practice Questions" section and as the
// question pool for the local Mock Test / Question Generator.

export interface McqQuestion {
  id: string;
  subject: 'english' | 'reasoning';
  topicId: string;
  topicTitle: string;
  question: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const english: McqQuestion[] = [
  {
    id: 'eng-rc-1', subject: 'english', topicId: 'reading-comprehension', topicTitle: 'Reading Comprehension',
    question: "Passage: 'Digital payments in India have grown rapidly, driven by affordable smartphones and government initiatives. Yet a significant portion of the rural population remains excluded due to poor connectivity and low digital literacy.' What is the main idea?",
    options: { A: 'Digital payments have completely replaced cash in India', B: 'Growth in digital payments coexists with a rural digital divide', C: 'Smartphones are too expensive for most Indians', D: 'The government has failed to promote digital payments' },
    correctAnswer: 'B',
    explanation: "The passage presents both the growth (proponents' side) and the exclusion (limitation) — a 'both sides' passage about digital payments and rural exclusion.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-rc-2', subject: 'english', topicId: 'reading-comprehension', topicTitle: 'Reading Comprehension',
    question: "In the sentence 'The committee's decision was met with widespread skepticism', the word 'skepticism' most nearly means:",
    options: { A: 'Enthusiasm', B: 'Doubt', C: 'Approval', D: 'Indifference' },
    correctAnswer: 'B',
    explanation: "'Skepticism' means a doubting or questioning attitude — the closest match is 'doubt'.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-rc-3', subject: 'english', topicId: 'reading-comprehension', topicTitle: 'Reading Comprehension',
    question: "Passage: 'While automation boosts productivity, it also displaces low-skill workers, creating short-term social costs.' The author's tone is best described as:",
    options: { A: 'Purely celebratory', B: 'Balanced', C: 'Dismissive', D: 'Angry' },
    correctAnswer: 'B',
    explanation: "The author acknowledges both a benefit (productivity) and a cost (displacement) — a balanced, objective tone.",
    difficulty: 'Medium',
  },
  {
    id: 'eng-rc-4', subject: 'english', topicId: 'reading-comprehension', topicTitle: 'Reading Comprehension',
    question: "Which strategy is recommended when solving Reading Comprehension questions quickly?",
    options: { A: 'Read the questions before the passage', B: 'Memorise the entire passage first', C: 'Skip the passage and guess', D: 'Only read the last paragraph' },
    correctAnswer: 'A',
    explanation: "Reading questions first tells you what to look for while reading the passage, saving time on re-reading.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-cloze-1', subject: 'english', topicId: 'cloze-test', topicTitle: 'Cloze Test',
    question: "The new policy ______ a significant challenge for small businesses. Choose the best fit:",
    options: { A: 'poses', B: 'proposes', C: 'opposes', D: 'deposes' },
    correctAnswer: 'A',
    explanation: "'Poses a challenge' is a fixed collocation. 'Proposes' means to suggest, which changes the meaning.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-cloze-2', subject: 'english', topicId: 'cloze-test', topicTitle: 'Cloze Test',
    question: "Despite the heavy rain, the match ______ as scheduled. Choose the best fit:",
    options: { A: 'was cancelled', B: 'proceeded', C: 'postponed', D: 'delaying' },
    correctAnswer: 'B',
    explanation: "'Despite' signals contrast with an expected cancellation, so the match still went ahead — 'proceeded' fits grammatically and contextually.",
    difficulty: 'Medium',
  },
  {
    id: 'eng-cloze-3', subject: 'english', topicId: 'cloze-test', topicTitle: 'Cloze Test',
    question: "She is deeply ______ about environmental issues and volunteers every weekend. Choose the best fit:",
    options: { A: 'indifferent', B: 'passionate', C: 'ignorant', D: 'confused' },
    correctAnswer: 'B',
    explanation: "Volunteering every weekend indicates strong positive engagement, matching 'passionate' in tone.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-cloze-4', subject: 'english', topicId: 'cloze-test', topicTitle: 'Cloze Test',
    question: "The manager is responsible ______ overseeing the entire project. Choose the best preposition:",
    options: { A: 'of', B: 'for', C: 'to', D: 'with' },
    correctAnswer: 'B',
    explanation: "'Responsible for' is the correct preposition idiom.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-pj-1', subject: 'english', topicId: 'para-jumbles', topicTitle: 'Para Jumbles (Sentence Rearrangement)',
    question: "Arrange into a coherent paragraph: (A) This has led to water shortages in several cities. (B) Groundwater levels in India have been declining for decades. (C) However, recent conservation efforts show early signs of recovery. (D) Excessive extraction for agriculture is the primary cause.",
    options: { A: 'B → D → A → C', B: 'A → B → C → D', C: 'D → A → B → C', D: 'C → A → B → D' },
    correctAnswer: 'A',
    explanation: "B opens with the topic (declining groundwater). D explains the cause. A states the consequence ('this' = the decline). C contrasts with recent recovery signs.",
    difficulty: 'Medium',
  },
  {
    id: 'eng-pj-2', subject: 'english', topicId: 'para-jumbles', topicTitle: 'Para Jumbles (Sentence Rearrangement)',
    question: "Which sentence is LEAST likely to be the opening sentence of a paragraph?",
    options: { A: 'Renewable energy has become a global priority.', B: 'However, this approach has its own drawbacks.', C: 'Solar power is one of the fastest-growing energy sources.', D: 'Governments worldwide are investing heavily in clean energy.' },
    correctAnswer: 'B',
    explanation: "Sentences starting with 'however' signal a contrast to something already stated, so they cannot be the opening sentence.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-pj-3', subject: 'english', topicId: 'para-jumbles', topicTitle: 'Para Jumbles (Sentence Rearrangement)',
    question: "In para jumbles, a 'mandatory pair' is best identified by:",
    options: { A: 'Two sentences with the same length', B: 'A pronoun in one sentence referring to a noun introduced in another', C: 'Two sentences using the same punctuation', D: 'Sentences placed alphabetically' },
    correctAnswer: 'B',
    explanation: "Pronoun-noun links (e.g. 'he', 'this', 'it') create mandatory pairs — the sentence introducing the noun must come first.",
    difficulty: 'Medium',
  },
  {
    id: 'eng-ed-1', subject: 'english', topicId: 'error-detection', topicTitle: 'Error Detection / Spotting',
    question: "Identify the part with an error: 'Each of the students (A) / have submitted (B) / their assignment (C) / before the deadline. (D)'",
    options: { A: 'Part A', B: 'Part B', C: 'Part C', D: 'No error' },
    correctAnswer: 'B',
    explanation: "'Each' is singular and requires the singular verb 'has', not 'have'.",
    difficulty: 'Medium',
  },
  {
    id: 'eng-ed-2', subject: 'english', topicId: 'error-detection', topicTitle: 'Error Detection / Spotting',
    question: "Identify the part with an error: 'Neither the manager (A) / nor the employees (B) / was present (C) / at the meeting. (D)'",
    options: { A: 'Part A', B: 'Part B', C: 'Part C', D: 'No error' },
    correctAnswer: 'C',
    explanation: "With 'neither...nor', the verb agrees with the closer subject 'employees' (plural), so it should be 'were', not 'was'.",
    difficulty: 'Medium',
  },
  {
    id: 'eng-ed-3', subject: 'english', topicId: 'error-detection', topicTitle: 'Error Detection / Spotting',
    question: "Which sentence is grammatically correct?",
    options: { A: 'She is more taller than her brother.', B: 'This is the most best solution.', C: 'She is taller than her brother.', D: 'She is more tall than her brother.' },
    correctAnswer: 'C',
    explanation: "Double comparatives ('more taller') and double superlatives ('most best') are incorrect. 'Taller' alone is the correct comparative form.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-fib-1', subject: 'english', topicId: 'fill-in-the-blanks', topicTitle: 'Fill in the Blanks (Single & Double)',
    question: "The new policy, despite initial ______, has managed to ______ significant public support over time.",
    options: { A: 'applause / lose', B: 'resistance / garner', C: 'acceptance / build', D: 'success / gain' },
    correctAnswer: 'B',
    explanation: "'Despite' signals contrast: resistance (negative) contrasts with garnering support (positive) later.",
    difficulty: 'Medium',
  },
  {
    id: 'eng-fib-2', subject: 'english', topicId: 'fill-in-the-blanks', topicTitle: 'Fill in the Blanks (Single & Double)',
    question: "He remained ______ throughout the interview, answering every question with confidence.",
    options: { A: 'nervous', B: 'composed', C: 'flustered', D: 'hesitant' },
    correctAnswer: 'B',
    explanation: "Answering with confidence indicates a calm, composed state — the other options contradict this.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-fib-3', subject: 'english', topicId: 'fill-in-the-blanks', topicTitle: 'Fill in the Blanks (Single & Double)',
    question: "The team worked tirelessly to ______ the project deadline, despite facing numerous obstacles.",
    options: { A: 'miss', B: 'meet', C: 'delay', D: 'forget' },
    correctAnswer: 'B',
    explanation: "'Worked tirelessly' implies effort toward a positive outcome — meeting the deadline.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-vocab-1', subject: 'english', topicId: 'vocabulary', topicTitle: 'Vocabulary (Synonyms, Antonyms, Idioms)',
    question: "Synonym of EXACERBATE:",
    options: { A: 'Alleviate', B: 'Aggravate', C: 'Diminish', D: 'Pacify' },
    correctAnswer: 'B',
    explanation: "'Exacerbate' means to make a problem worse — 'aggravate' is the closest synonym.",
    difficulty: 'Medium',
  },
  {
    id: 'eng-vocab-2', subject: 'english', topicId: 'vocabulary', topicTitle: 'Vocabulary (Synonyms, Antonyms, Idioms)',
    question: "Antonym of LACONIC:",
    options: { A: 'Brief', B: 'Terse', C: 'Verbose', D: 'Quiet' },
    correctAnswer: 'C',
    explanation: "'Laconic' means using few words; its antonym is 'verbose' (using many words).",
    difficulty: 'Medium',
  },
  {
    id: 'eng-vocab-3', subject: 'english', topicId: 'vocabulary', topicTitle: 'Vocabulary (Synonyms, Antonyms, Idioms)',
    question: "Meaning of the idiom 'Burn the midnight oil':",
    options: { A: 'To waste resources', B: 'To work or study late into the night', C: 'To start a fire accidentally', D: 'To give up on a task' },
    correctAnswer: 'B',
    explanation: "This idiom refers to working or studying very late, originating from the era of oil lamps.",
    difficulty: 'Easy',
  },
  {
    id: 'eng-vocab-4', subject: 'english', topicId: 'vocabulary', topicTitle: 'Vocabulary (Synonyms, Antonyms, Idioms)',
    question: "Meaning of 'Once in a blue moon':",
    options: { A: 'Every night', B: 'Very rarely', C: 'During a full moon', D: 'Frequently' },
    correctAnswer: 'B',
    explanation: "'Once in a blue moon' means something that happens very rarely.",
    difficulty: 'Easy',
  },
];

const reasoning: McqQuestion[] = [
  {
    id: 'rea-puz-1', subject: 'reasoning', topicId: 'puzzles-seating', topicTitle: 'Puzzles & Seating Arrangement',
    question: "Six friends A, B, C, D, E, F sit in a row facing North. C sits at the extreme left. B sits immediately left of A, who sits third from the right end. Who is definitely NOT sitting at the extreme right?",
    options: { A: 'C', B: 'D', C: 'E', D: 'F' },
    correctAnswer: 'A',
    explanation: "C sits at the extreme left (position 1), so C cannot be at the extreme right (position 6).",
    difficulty: 'Medium',
  },
  {
    id: 'rea-puz-2', subject: 'reasoning', topicId: 'puzzles-seating', topicTitle: 'Puzzles & Seating Arrangement',
    question: "In a circular arrangement where all people face the centre, if P is sitting to the immediate right of Q, then Q is sitting to the:",
    options: { A: 'Immediate right of P', B: 'Immediate left of P', C: 'Directly opposite P', D: 'Cannot be determined' },
    correctAnswer: 'B',
    explanation: "If P is immediately right of Q, then by definition Q is immediately left of P — this relationship is always mutual and reversed.",
    difficulty: 'Easy',
  },
  {
    id: 'rea-puz-3', subject: 'reasoning', topicId: 'puzzles-seating', topicTitle: 'Puzzles & Seating Arrangement',
    question: "In a linear arrangement, all persons face South. For a person in this row, their 'left' corresponds to which real-world direction?",
    options: { A: 'West', B: 'East', C: 'North', D: 'South' },
    correctAnswer: 'B',
    explanation: "When facing South, left and right are reversed compared to facing North — left becomes East.",
    difficulty: 'Medium',
  },
  {
    id: 'rea-br-1', subject: 'reasoning', topicId: 'blood-relations', topicTitle: 'Blood Relations',
    question: "Pointing to a photograph, Rita said, 'She is the daughter of my grandfather's only son.' How is the girl in the photograph related to Rita?",
    options: { A: 'Sister', B: 'Cousin', C: 'Mother', D: 'Aunt' },
    correctAnswer: 'A',
    explanation: "Grandfather's only son is Rita's father. His daughter is Rita's sister (assuming the girl isn't Rita herself, this is the standard answer).",
    difficulty: 'Easy',
  },
  {
    id: 'rea-br-2', subject: 'reasoning', topicId: 'blood-relations', topicTitle: 'Blood Relations',
    question: "If A is the brother of B, and B is the sister of C, and C is the father of D, how is A related to D?",
    options: { A: 'Father', B: 'Uncle', C: 'Grandfather', D: 'Brother' },
    correctAnswer: 'B',
    explanation: "A is B's brother, B is C's sister — so A and C are siblings. C is D's father, so A is D's uncle.",
    difficulty: 'Medium',
  },
  {
    id: 'rea-br-3', subject: 'reasoning', topicId: 'blood-relations', topicTitle: 'Blood Relations',
    question: "In the coded relation 'A + B' means 'A is the father of B', what does 'A + B − C' most likely represent (given '−' means 'is the sister of')?",
    options: { A: 'A is father of B, and B is sister of C', B: 'A is father of C directly', C: 'C is father of A', D: 'B is father of A' },
    correctAnswer: 'A',
    explanation: "Reading left to right, 'A + B' establishes A is B's father, then 'B − C' establishes B is C's sister — decoded step by step.",
    difficulty: 'Medium',
  },
  {
    id: 'rea-syl-1', subject: 'reasoning', topicId: 'syllogism', topicTitle: 'Syllogism',
    question: "Statements: All pens are books. All books are tables. Conclusion: All pens are tables. Is the conclusion valid?",
    options: { A: 'Valid', B: 'Invalid', C: 'Cannot be determined', D: 'Partially valid' },
    correctAnswer: 'A',
    explanation: "This follows the standard 'All A are B, All B are C, therefore All A are C' syllogism chain, which is always valid.",
    difficulty: 'Easy',
  },
  {
    id: 'rea-syl-2', subject: 'reasoning', topicId: 'syllogism', topicTitle: 'Syllogism',
    question: "Statements: Some cats are dogs. Some dogs are rats. Conclusion: Some cats are rats. Is the conclusion valid?",
    options: { A: 'Valid', B: 'Invalid — cannot be definitely concluded', C: 'Always false', D: 'Definitely true' },
    correctAnswer: 'B',
    explanation: "Two 'Some' statements about a common middle term do not guarantee a valid conclusion — the overlap sets may not intersect as required.",
    difficulty: 'Medium',
  },
  {
    id: 'rea-syl-3', subject: 'reasoning', topicId: 'syllogism', topicTitle: 'Syllogism',
    question: "Statements: No apples are oranges. All oranges are fruits. Conclusion: Some fruits are not apples. Is this valid?",
    options: { A: 'Valid', B: 'Invalid', C: 'Cannot be determined', D: 'Contradictory' },
    correctAnswer: 'A',
    explanation: "Since all oranges are fruits and no apples are oranges, the oranges (which are fruits) are definitely not apples — so some fruits are not apples.",
    difficulty: 'Hard',
  },
  {
    id: 'rea-cd-1', subject: 'reasoning', topicId: 'coding-decoding', topicTitle: 'Coding-Decoding',
    question: "In a certain code, 'CAT' is written as 'DBU'. How is 'DOG' written in that code?",
    options: { A: 'EPH', B: 'EPI', C: 'FPH', D: 'EOH' },
    correctAnswer: 'A',
    explanation: "Each letter is shifted forward by 1: C→D, A→B, T→U. Applying the same rule: D→E, O→P, G→H = EPH.",
    difficulty: 'Easy',
  },
  {
    id: 'rea-cd-2', subject: 'reasoning', topicId: 'coding-decoding', topicTitle: 'Coding-Decoding',
    question: "If 'FRIEND' is coded as 'HTKGPF', what is the coding pattern?",
    options: { A: 'Each letter shifted back by 2', B: 'Each letter shifted forward by 2', C: 'Letters reversed', D: 'Each letter shifted forward by 1' },
    correctAnswer: 'B',
    explanation: "F→H, R→T, I→K, E→G, N→P, D→F — each letter is shifted forward by 2 positions in the alphabet.",
    difficulty: 'Medium',
  },
  {
    id: 'rea-ineq-1', subject: 'reasoning', topicId: 'inequality', topicTitle: 'Inequality',
    question: "Statements: A > B ≥ C > D. Conclusion I: A > D. Conclusion II: B > D. Which conclusion(s) follow?",
    options: { A: 'Only I follows', B: 'Only II follows', C: 'Both I and II follow', D: 'Neither follows' },
    correctAnswer: 'C',
    explanation: "A > B ≥ C > D implies A > D (chaining strict/non-strict inequalities keeps A greatest) and B ≥ C > D implies B > D.",
    difficulty: 'Medium',
  },
  {
    id: 'rea-ineq-2', subject: 'reasoning', topicId: 'inequality', topicTitle: 'Inequality',
    question: "If the coded symbol '@' means '≥' and '#' means '≤', which of these means 'P is definitely greater than R' given P @ Q # R?",
    options: { A: 'Cannot be determined', B: 'P is definitely greater than R', C: 'P is definitely less than R', D: 'P equals R' },
    correctAnswer: 'A',
    explanation: "P ≥ Q ≤ R does not establish a definite relationship between P and R since the inequality direction reverses at Q.",
    difficulty: 'Hard',
  },
  {
    id: 'rea-dir-1', subject: 'reasoning', topicId: 'direction-sense', topicTitle: 'Direction Sense',
    question: "A man walks 5 km North, then turns right and walks 3 km, then turns right again and walks 5 km. How far is he from his starting point?",
    options: { A: '3 km', B: '5 km', C: '8 km', D: '13 km' },
    correctAnswer: 'A',
    explanation: "He ends up parallel to his start but shifted 3 km East (the two 5 km legs cancel in the North-South direction), so the distance from start is 3 km.",
    difficulty: 'Medium',
  },
  {
    id: 'rea-dir-2', subject: 'reasoning', topicId: 'direction-sense', topicTitle: 'Direction Sense',
    question: "At 3 PM, the minute hand of a clock points North. In which direction does the shadow of a vertical pole fall if the sun is in the West?",
    options: { A: 'North', B: 'South', C: 'East', D: 'West' },
    correctAnswer: 'C',
    explanation: "A shadow falls opposite the direction of the sun; if the sun is in the West, the shadow falls East.",
    difficulty: 'Medium',
  },
  {
    id: 'rea-io-1', subject: 'reasoning', topicId: 'input-output', topicTitle: 'Input-Output Machine',
    question: "Input: 45 12 78 23 90. Step I rearranges numbers in descending order one at a time from the left. What is Step I output?",
    options: { A: '90 45 12 78 23', B: '12 45 78 23 90', C: '90 45 78 23 12', D: '45 90 12 78 23' },
    correctAnswer: 'A',
    explanation: "Step I places the largest number (90) at the front, shifting the rest — a common input-output machine pattern.",
    difficulty: 'Medium',
  },
  {
    id: 'rea-alpha-1', subject: 'reasoning', topicId: 'alphanumeric-series', topicTitle: 'Alphanumeric Series',
    question: "Find the next term: B2, D4, F8, H16, ?",
    options: { A: 'J32', B: 'J24', C: 'I32', D: 'J20' },
    correctAnswer: 'A',
    explanation: "Letters skip by 2 (B,D,F,H,J) and numbers double each time (2,4,8,16,32) — next term is J32.",
    difficulty: 'Easy',
  },
  {
    id: 'rea-alpha-2', subject: 'reasoning', topicId: 'alphanumeric-series', topicTitle: 'Alphanumeric Series',
    question: "In the word 'REASONING', how many consonants lie between the first vowel and the last vowel (reading left to right)?",
    options: { A: '1', B: '2', C: '3', D: '4' },
    correctAnswer: 'B',
    explanation: "R-E-A-S-O-N-I-N-G: vowels are at positions E(2), A(3), O(5), I(7). Between the first vowel (position 2) and last vowel (position 7), the letters are A(3, vowel), S(4, consonant), O(5, vowel), N(6, consonant) — exactly 2 consonants (S and N).",
    difficulty: 'Hard',
  },
];

export const englishPracticeMcq = english;
export const reasoningPracticeMcq = reasoning;

export function getEnglishPracticeForTopic(topicId: string): McqQuestion[] {
  return english.filter(q => q.topicId === topicId);
}

export function getReasoningPracticeForTopic(topicId: string): McqQuestion[] {
  return reasoning.filter(q => q.topicId === topicId);
}
