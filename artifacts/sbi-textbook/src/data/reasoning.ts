export interface ReasoningTopic {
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

export const reasoningTopics: ReasoningTopic[] = [
  {
    id: "puzzles-seating",
    title: "Puzzles & Seating Arrangement",
    description: "Given a set of conditions, arrange people/objects in a specific order (linear row, circular table, floors, etc.).",
    examWeight: "10–15 questions (2–3 sets); THE highest-weightage topic in Reasoning",
    keyConcepts: [
      { heading: "Types of Puzzles", body: "1) Linear Arrangement: people in a row, facing same direction or opposite. 2) Circular Arrangement: people around a table, facing centre or outward. 3) Floor Puzzle: people on different floors of a building. 4) Scheduling Puzzle: tasks/meetings on different days. 5) Box/Shelf: items stacked in order. Most sets combine 2 types (e.g., circular + profession)." },
      { heading: "The Grid Method", body: "For every puzzle, draw a grid immediately. Rows = positions (Floor 1–7, Seat 1–8). Columns = attributes (Name, Profession, Colour, etc.). Fill definite clues first. Use a separate 'Not' grid to track what's definitively ruled out. Revisit conditional clues ('If A is on floor 3, then B is on floor 5') AFTER placing definite people." },
      { heading: "Linear Row — Facing Direction", body: "If all face North: LEFT of A = person to A's physical left. If facing South: LEFT of A = person to A's physical right (reversed). When two rows face each other: person 'opposite' to A is the one directly across — this is a common condition." },
    ],
    tips: [
      "Always draw the arrangement structure FIRST (empty row/circle/floors) before reading clues.",
      "Fill 100% certain clues first, then revisit conditional clues.",
      "In circular puzzles: there is no absolute 'left' or 'right' — it's always relative to the person's facing direction.",
      "After completing the grid, verify ALL clues — one wrong deduction invalidates everything.",
    ],
    traps: [
      "Confusing 'immediate left' with 'second to the left' — read ordinals carefully.",
      "Circular: person faces centre by default unless stated otherwise.",
      "In linear opposite-facing rows: A's right is the person across and to A's right from A's perspective.",
      "Rushing to fill in before establishing which clues are definite vs conditional.",
    ],
    examples: [
      { type: "setup", content: "Six people A,B,C,D,E,F sit in a row facing North. A sits third from the right end. B sits immediately left of A. C sits at the extreme left. D sits between C and B. E sits at one end." },
      { type: "question", content: "Who sits at the extreme right?", answer: "F", explanation: "From clues: C is leftmost (Position 1). A is 3rd from right = Position 4. B is immediately left of A = Position 3. D is between C(1) and B(3) = Position 2. E is at one end — Position 1 taken by C, so E = Position 6 (right end). F is the remaining person = Position 5. Wait — E must be at an end, and Position 1 is C, so E is at Position 6. F = Position 5. Extreme right = E." },
    ],
    chapterSummary: [
      "Draw the structure before reading any clue — this prevents confusion.",
      "Fill definite clues first, conditional clues last.",
      "Facing direction is critical: facing North = left is west. Facing South = left is east.",
      "Verify all clues after completing — one wrong deduction cascades.",
    ],
  },
  {
    id: "blood-relations",
    title: "Blood Relations",
    description: "Given statements about family relationships, determine how two specified people are related.",
    examWeight: "2–3 questions; quick marks when approached systematically",
    keyConcepts: [
      { heading: "Generation Chart Method", body: "Draw a family tree with: Generation +1 (grandparents), Generation 0 (parents), Generation −1 (children), Generation −2 (grandchildren). Males = box/square, Females = circle. Married couples connected by '='. Parent-child connected by vertical line. Siblings connected by horizontal line above. Fill in every given relationship before answering." },
      { heading: "Standard Relationships", body: "Father's/Mother's father = Grandfather. Father's/Mother's sister = Aunt. Father's/Mother's brother = Uncle. Uncle's/Aunt's son or daughter = Cousin. Husband's/Wife's brother = Brother-in-law. Husband's/Wife's sister = Sister-in-law. Son's wife = Daughter-in-law. Daughter's husband = Son-in-law." },
      { heading: "Coded Relations", body: "Some questions give codes: 'A + B means A is father of B', 'A − B means A is sister of B', etc. Decode each symbol, draw the tree, then trace the relationship." },
    ],
    tips: [
      "ALWAYS draw the family tree — never solve blood relations purely in your head.",
      "Gender-ambiguous names: determine gender from the relationship clue ('X's wife' → X is male).",
      "Start from the most specific clue (the one naming the most concrete relationship) and build outward.",
    ],
    traps: [
      "Assuming gender from names — Indian names can be misleading; always confirm from the relationship context.",
      "Confusing maternal vs paternal lines — 'mother's brother' vs 'father's brother' are both 'uncle' but different branches.",
      "Coded relation questions: applying the code in the wrong direction (A→B vs B→A).",
    ],
    examples: [
      { type: "question", content: "Pointing to a photograph, Rohan says 'She is the daughter of the only son of my grandfather.' How is the girl related to Rohan?", answer: "Sister (or Cousin)", explanation: "My grandfather's only son = my father. The daughter of my father = my sister. If 'only son' strictly means Rohan's own father, the girl is Rohan's sister." },
    ],
    chapterSummary: [
      "Always draw the family tree — never attempt mentally.",
      "Decode all relationships before answering the final question.",
      "Gender confirmation: extract from relationship context, not from name assumptions.",
      "Standard terms: aunt = father's/mother's sister; uncle = father's/mother's brother; cousin = uncle's/aunt's child.",
    ],
  },
  {
    id: "syllogism",
    title: "Syllogism",
    description: "Two or more statements (premises) are given. Determine which conclusions logically follow.",
    examWeight: "3–5 questions; high accuracy potential with the Venn Diagram method",
    keyConcepts: [
      { heading: "The Four Statement Types", body: "A: Universal Affirmative — 'All A are B' (circle A entirely inside circle B). E: Universal Negative — 'No A is B' (circles A and B fully separate). I: Particular Affirmative — 'Some A are B' (circles overlap). O: Particular Negative — 'Some A are not B' (part of A is outside B)." },
      { heading: "Venn Diagram Approach", body: "Draw diagrams for MAXIMUM and MINIMUM cases. 'All A are B': A's circle sits entirely inside B. 'Some A are B': A and B circles partially overlap (minimum = just 1 element, maximum = all A are B). A conclusion is DEFINITE if it holds true in ALL possible diagram arrangements. A conclusion is POSSIBLE if it holds true in at least ONE arrangement." },
      { heading: "The Either-Or Conclusion", body: "When neither conclusion I nor II individually follows, check if together they form a complementary pair. 'Some A are B' and 'No A is B' are complementary (one must be true). 'All A are B' and 'Some A are not B' are complementary. If the pair is complementary, choose 'Either I or II follows'." },
    ],
    tips: [
      "When 'All A are B' and 'All B are C': definitively conclude 'All A are C'.",
      "When 'Some A are B' and 'All B are C': definitively conclude 'Some A are C'.",
      "When 'No A is B' and 'All C are A': definitively conclude 'No C is B'.",
      "Negative + Negative premises: NO definite conclusion possible.",
    ],
    traps: [
      "Assuming 'All A are B' means 'All B are A' — it does NOT. The circle is inside, not equal.",
      "Particular + Particular (Some + Some): usually NO definite conclusion.",
      "Ignoring 'either-or' option when both individual conclusions fail — check for complementary pairs.",
    ],
    examples: [
      { type: "question", content: "Statements: All dogs are cats. Some cats are birds. Conclusions: I. Some dogs are birds. II. Some birds are dogs.", answer: "Neither conclusion follows definitely", explanation: "All dogs are cats (A inside B). Some cats are birds (B and C overlap). Dogs might or might not overlap with birds — the 'some cats' that are birds may or may not be dogs. Neither I nor II is definite." },
      { type: "question", content: "Statements: All pens are books. No book is a table. Conclusions: I. No pen is a table. II. Some tables are pens.", answer: "Only conclusion I follows", explanation: "All pens are books (pens inside books circle). No book is table (books and tables separate). Therefore, pens are also not tables → 'No pen is a table' MUST follow. Conclusion II is impossible." },
    ],
    chapterSummary: [
      "Draw Venn diagrams for both maximum and minimum cases before concluding.",
      "A conclusion must hold in ALL cases to 'definitely follow'.",
      "All+All=All (chain). Some+All=Some. No+All=No (reversed). Some+Some=Nothing definite.",
      "Check complementary pairs ('either-or') when both individual conclusions fail.",
    ],
  },
  {
    id: "coding-decoding",
    title: "Coding-Decoding",
    description: "Words or numbers are coded according to a pattern. Identify the pattern and decode/encode given words.",
    examWeight: "3–5 questions; fast marks once the pattern is identified",
    keyConcepts: [
      { heading: "Word Coding Types", body: "1) Letter substitution: each letter shifts by a fixed number (Caesar cipher). A+3=D, B+3=E. Reverse coding: A→Z, B→Y (mirror). Odd positions shift differently from even positions. 2) Number substitution: each letter assigned a number (A=1, B=2... or Z=1, Y=2). 3) Mixed: letters replaced by symbols or other letters based on a pattern. 4) Jumbled words: letters of the word are rearranged by a fixed positional rule." },
      { heading: "Number Pattern Coding", body: "If MANGO=15631 and BANANA=243134, identify: M=1, A=3, N=6, G=5, O? No wait — map each letter to its number from the code. Then apply the same mapping to the asked word. Always create a letter-to-digit mapping table from the given example." },
      { heading: "New Pattern (SBI Recent): Statement Coding", body: "'In a code, \"he is good\" is written as \"#@ $%\"'. Multiple sentences given, each with its code. Find the code for a single word by elimination: find which code appears across sentences containing that word, and disappears from sentences not containing it." },
    ],
    tips: [
      "Always write out the alphabet with positions (A=1, B=2, ..., Z=26) on rough paper at exam start.",
      "For statement coding: find the word that appears in only ONE given sentence — its code is uniquely identifiable.",
      "Check both forward (A=1) and reverse (A=26) mappings when a pattern isn't obvious.",
      "Opposite letter pairs: A↔Z, B↔Y, C↔X, D↔W, E↔V, F↔U, G↔T, H↔S, I↔R, J↔Q, K↔P, L↔O, M↔N.",
    ],
    traps: [
      "Assuming A=1 when the question uses A=26 (reverse) — always verify from the example.",
      "In statement coding: concluding a code for a word when that word-code pair appears in multiple sentences that also share another word.",
      "Missing that a shift of +3 wraps around: Z+3 = C (not Z+3 outside the alphabet).",
    ],
    examples: [
      { type: "question", content: "If TIGER is coded as UJHFS, how is LION coded?", answer: "MJPO", explanation: "Each letter shifted +1: T→U, I→J, G→H, E→F, R→S. Apply same: L→M, I→J, O→P, N→O. Answer: MJPO." },
      { type: "question", content: "'She is smart' = 'px qr st'. 'He is brave' = 'mn qr lk'. Code for 'is'?", answer: "qr", explanation: "'qr' appears in both sentences. 'is' appears in both sentences. By elimination, 'is' = 'qr'." },
    ],
    chapterSummary: [
      "Write A=1 to Z=26 table on rough paper at exam start — saves time every question.",
      "Identify the pattern type first (shift/reverse/substitution/jumble) from the given example.",
      "Statement coding: use elimination — the code for a unique word is the symbol that only appears when that word appears.",
      "Opposite pairs: A↔Z, B↔Y ... M↔N — memorise for reverse coding questions.",
    ],
  },
  {
    id: "inequality",
    title: "Inequality (Coded & Direct)",
    description: "Mathematical or coded inequalities between variables. Determine which conclusions are true.",
    examWeight: "3–5 questions; highest accuracy and lowest time cost in Reasoning",
    keyConcepts: [
      { heading: "Direct Inequality", body: "Given: A > B ≥ C = D < E. Conclusions: I. A > D (trace chain: A>B≥C=D, so A>D ✓), II. E > C (E>D=C, so E>C ✓). The chain must be unbroken and in consistent direction. If you encounter > followed by < at any point, the relationship is INDETERMINATE." },
      { heading: "Coded Inequality", body: "Given: '$' means '>', '@' means '<', '#' means '=', '&' means '≥', '*' means '≤'. Decode first, then solve as direct inequality. Always decode before attempting — never try to reason with symbols directly." },
      { heading: "The Either-Or Case", body: "When neither conclusion I nor II is definitely true, check if together they form a complementary pair: 'A > B' and 'A ≤ B' are complementary (one must be true). If complementary → 'Either I or II follows'." },
    ],
    tips: [
      "This is the fastest chapter in Reasoning — aim to solve each question in under 30 seconds.",
      "Chain-trace rule: follow the chain, check every link. One broken/reversed link = indeterminate.",
      "'≥' means 'greater than OR equal to' — if the chain says A≥B and B≥C, then A≥C (not just A>C).",
      "Decode all symbols FIRST in coded inequality — write out A>B=C<D before attempting conclusions.",
    ],
    traps: [
      "A≥B and B>C → A>C? Yes. But A=B and B=C → A=C (not A>C). Watch the equality links.",
      "Breaking the chain: A>B<C — you CANNOT conclude A vs C from this (directions are opposite).",
      "Coded inequalities: misreading which symbol means which operation when done in a hurry.",
    ],
    examples: [
      { type: "question", content: "If K ≥ L = M > N and N ≥ P. Conclusion I: K > P. Conclusion II: M > P.", answer: "Both I and II follow", explanation: "I: K≥L=M>N≥P → K≥M>N≥P → K>P ✓. II: M>N≥P → M>P ✓. Both definitely follow." },
    ],
    chapterSummary: [
      "Fastest Reasoning topic — solve in <30 seconds each by mechanically tracing the chain.",
      "Broken chain (direction reversal): conclude 'indeterminate', not true/false.",
      "≥ in a chain means 'at least as large as' — be careful when both ≥ links are present.",
      "Either-or: applies when I and II together cover all cases (complementary pair).",
    ],
  },
  {
    id: "direction-sense",
    title: "Direction Sense",
    description: "A person travels in various directions. Determine final position, direction faced, or distance from start.",
    examWeight: "2–3 questions; solvable in under 1 minute with a diagram",
    keyConcepts: [
      { heading: "The Compass and Turns", body: "Always fix: North = Up, South = Down, East = Right, West = Left on your diagram. Right turn = clockwise: N→E→S→W. Left turn = anti-clockwise: N→W→S→E. After each turn, re-establish which direction is now 'forward'. Never try to track directions mentally — always draw." },
      { heading: "Shortest Distance", body: "After all movements, draw the final position on the diagram. Shortest distance = straight-line distance from start to end point = use Pythagorean theorem: √(horizontal² + vertical²). Common Pythagorean triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25." },
      { heading: "Shadow Problems", body: "Sun rises in the East, sets in the West. Morning (sunrise): shadow falls in the WEST (opposite to sun). Evening (sunset): shadow falls in the EAST. Noon: sun is exactly overhead, shadows are very short/directly below." },
    ],
    tips: [
      "Draw a compass rose with all 8 directions (N, NE, E, SE, S, SW, W, NW) at the start.",
      "Track coordinates: maintain an (x, y) count. +x=East, −x=West, +y=North, −y=South. Final distance = √(x²+y²).",
      "Shadow questions: morning shadow = west (sun in east). Evening shadow = east (sun in west).",
    ],
    traps: [
      "Not redrawing direction after a turn — especially confusing when question says 'turns right' mid-route going South (right from South = West, not East).",
      "Calculating Manhattan distance (sum of all moves) instead of straight-line (Pythagoras) distance.",
      "South-facing person: their 'right' is West, their 'left' is East — opposite of normal.",
    ],
    examples: [
      { type: "question", content: "Ravi walks 5 km North, turns right and walks 12 km, then turns right again and walks 5 km. How far is he from starting point and in which direction?", answer: "12 km East", explanation: "Start (0,0). North 5km → (0,5). Right turn = East, walk 12km → (12,5). Right turn = South, walk 5km → (12,0). Displacement: 12km East, 0km North/South. Distance = 12 km. Direction: East." },
    ],
    chapterSummary: [
      "Always draw the path — no mental calculation for direction questions.",
      "Track (x,y) coordinates: East=+x, North=+y, West=−x, South=−y.",
      "Shortest distance = √(Δx² + Δy²) — use Pythagorean triples for clean answers.",
      "Shadow: morning=west, evening=east, noon=below.",
    ],
  },
  {
    id: "input-output",
    title: "Input-Output Machine",
    description: "A machine processes a row of words/numbers in steps. Identify the pattern and determine a specific step's output.",
    examWeight: "4–5 questions per set; moderate frequency in recent Prelims",
    keyConcepts: [
      { heading: "Identifying the Pattern", body: "Step 1: Compare Input with Step 1 — what changed? (Something moved to a fixed position — leftmost, rightmost, etc.) Step 2: Compare Step 1 with Step 2 — does the same pattern repeat? Most problems use ONE consistent rule: e.g., smallest number moves to left, largest word moves to right, alphabetically first word moves to leftmost, etc. Identify the rule in 2 comparisons and apply it." },
      { heading: "Common Machine Rules", body: "1) Ascending/Descending sort (numbers and/or words separately). 2) Numbers shift to one side, words shift to the other. 3) Alternating: in odd steps a number moves, in even steps a word moves. 4) Position-based: element at position 1 goes to the end, rest shift left (circular shift). Always verify the identified rule holds across ALL given steps before applying." },
    ],
    tips: [
      "Label each step clearly (Input, Step 1, Step 2...) and UNDERLINE what changed between consecutive steps.",
      "Usually only 1 element changes position per step — find WHICH element and WHERE it goes.",
      "Once you find the rule, count steps forward to reach the asked step — don't redo all intermediate steps.",
    ],
    traps: [
      "Applying the rule without fully verifying it across all given steps — what seemed like a pattern may have an exception.",
      "Confusing 'Step 3' with 'after 3 steps' — they're the same thing, but re-read to make sure.",
    ],
    examples: [
      { type: "setup", content: "Input: 47 blue 21 red 85 green 36. Step 1: 21 47 blue red 85 green 36. Step 2: 21 36 47 blue red 85 green. Step 3: 21 36 47 85 blue red green. [Pattern: Numbers being sorted to left in ascending order, words shift right]" },
      { type: "question", content: "What is Step 4 of the above arrangement?", answer: "21 36 47 85 blue green red", explanation: "All numbers are placed. Now words sort alphabetically: blue, green, red. Step 4: 21 36 47 85 blue green red." },
    ],
    chapterSummary: [
      "Identify the rule by comparing Input → Step 1 and Step 1 → Step 2. Verify on Step 3.",
      "One element usually changes per step — find WHICH element and WHERE it moves.",
      "Once rule is confirmed, count steps mechanically — no need to write every intermediate step.",
      "Common rules: sort numbers left, sort words right, alphabetical/ascending/descending order.",
    ],
  },
  {
    id: "alphanumeric-series",
    title: "Alphanumeric Series & Arrangement",
    description: "A sequence of letters, numbers, and symbols. Answer questions about positions, missing elements, and counting.",
    examWeight: "3–5 questions; quick marks, usually the easiest in Reasoning",
    keyConcepts: [
      { heading: "Types of Questions", body: "1) Count how many Xs are immediately followed by Y. 2) Which element is Nth from left/right? 3) If all numbers are dropped, what is the 5th element? 4) How many letters are between positions M and N? 5) Which element is exactly in the middle? Write the series in a numbered column before attempting — position marking eliminates visual errors." },
      { heading: "Critical Counting Technique", body: "When counting elements satisfying a condition (e.g., 'vowels followed by a number'): scan left-to-right ONE element at a time. Check each element + the element to its right. Mark with a tick or cross. Count ticks. Never count in your head — mark on paper." },
    ],
    tips: [
      "Write element position numbers (1, 2, 3...) above or below the series — Nth from right = (total+1−N)th from left.",
      "For 'elements dropped' questions: write the new series after removing the dropped elements, then count.",
      "Middle element: for series of N elements, middle = position (N+1)/2 if N is odd.",
    ],
    traps: [
      "Counting inclusive vs exclusive: '3rd element from left' starts counting from 1, not 0.",
      "Nth from right conversion: if 10 elements, 3rd from right = 10+1−3 = 8th from left.",
      "Confusing 'followed by' (A then B, in that order) with 'preceded by' (B comes after A — same thing, different wording).",
    ],
    examples: [
      { type: "question", content: "Series: B 4 @ K 7 M # 2 P A * 9 R. Which is 4th to the right of the 6th element from the left?", answer: "* (asterisk)", explanation: "6th from left = M. 4th to the right of M: count M(1), #(2), 2(3), P(4)... wait: M is position 6. 4 positions right = position 10 = A. Let me recount: B(1) 4(2) @(3) K(4) 7(5) M(6) #(7) 2(8) P(9) A(10) *(11) 9(12) R(13). 6th = M. 4th right of M = position 10 = A." },
    ],
    chapterSummary: [
      "Number every position in the series before answering — visual errors are the only source of mistakes here.",
      "Nth from right = (Total + 1 − N)th from left — convert and then count.",
      "Counting conditions: scan strictly left-to-right, mark each qualifying pair — don't count in your head.",
      "After removing elements: rewrite the shorter series and count fresh.",
    ],
  },
];
