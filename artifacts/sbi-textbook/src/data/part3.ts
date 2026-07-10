import type { Chapter } from './types';

export const part3Chapters: Chapter[] = [
  {
    id: 13,
    title: 'Permutation, Combination & Probability',
    part: 3,
    partTitle: 'Advanced Arithmetic & Logic',
    examWeight: '1–2 questions; usually easy–moderate (cards, dice, committee selection)',
    whyItMatters:
      'P&C and Probability test the same skill: organised counting. Permutation = arrangement (order matters). Combination = selection (order doesn\'t matter). Probability = favourable / total. One word in the question — "arrange" vs "select" — decides everything.',
    concepts: [
      {
        heading: 'Factorial and the Core Formulas',
        body: 'n! = n×(n−1)×…×1. 0! = 1. 1! = 1. Permutation (arrangement): nPr = n!/(n−r)! — pick r from n, ORDER matters. Combination (selection): nCr = n!/[r!(n−r)!] — pick r from n, order does NOT matter. Always: nCr = nC(n−r). nPr = r! × nCr.',
      },
      {
        heading: 'Arrangement with Restrictions',
        body: 'Circular arrangement of n distinct objects: (n−1)! ways (fix one, arrange rest). Necklace/garland: (n−1)!/2 (flip doesn\'t create new arrangement). Arrangement with identical objects: n!/[p!q!r!…] where p,q,r are counts of identical objects. NEVER together: Total − (always together). Letters always together: treat as one unit, arrange the bundle.',
      },
      {
        heading: 'Probability Fundamentals',
        body: 'P(E) = Favourable outcomes / Total outcomes. 0 ≤ P(E) ≤ 1. P(E) + P(E′) = 1. P(A or B) = P(A) + P(B) − P(A and B). For mutually exclusive events: P(A or B) = P(A) + P(B). For independent events: P(A and B) = P(A) × P(B).',
      },
      {
        heading: 'Standard Probability Spaces',
        body: 'Deck of 52 cards: 4 suits (clubs, diamonds, hearts, spades), 13 cards each (A,2,3,4,5,6,7,8,9,10,J,Q,K). 12 face cards (J,Q,K × 4 suits). 4 aces. Dice: 1–6 equally likely. Two dice: 36 outcomes. Sum=7 has most outcomes (6): (1,6),(2,5),(3,4),(4,3),(5,2),(6,1).',
      },
    ],
    formulas: [
      { label: 'Permutation', formula: 'nPr = n! / (n−r)!' },
      { label: 'Combination', formula: 'nCr = n! / [r!(n−r)!]' },
      { label: 'Probability', formula: 'P(E) = Favourable / Total' },
      { label: 'Complementary', formula: 'P(E) = 1 − P(E\')' },
      { label: 'Circular arrangement', formula: '(n−1)!' },
    ],
    tricks: [
      {
        title: 'Order or No Order — One-Word Test',
        body: '"Arrange", "seat", "form a word", "rank" = Permutation. "Select", "choose", "committee", "team", "group", "combination" = Combination. "Distribute" = usually Permutation if people are distinct.',
      },
      {
        title: 'Complement is Faster',
        body: 'P(at least one) = 1 − P(none). P(at least two) = 1 − P(none) − P(exactly one). Always use complement when "at least" appears — it\'s faster than listing all cases.',
      },
      {
        title: 'Card Probability Shortcuts',
        body: 'P(red card) = 26/52 = 1/2. P(face card) = 12/52 = 3/13. P(ace) = 4/52 = 1/13. P(king or heart) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13 (king of hearts counted in both).',
      },
    ],
    traps: [
      'Using Permutation for a committee selection — order of members in a committee does NOT matter.',
      'Forgetting that P(A or B) = P(A)+P(B) only when events are mutually exclusive.',
      'In dice: listing outcomes for sum=8 — don\'t miss (2,6),(6,2),(3,5),(5,3),(4,4) = 5, not 4.',
      'Circular arrangement: students sometimes use n! instead of (n−1)!.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'In how many ways can 3 letters from "TABLE" be arranged?',
        solution: ['5 distinct letters, arrange 3: ⁵P₃ = 5×4×3 = 60.'],
        answer: '60',
      },
      {
        level: 'Prelims',
        question: 'Committee of 3 from 5 men and 4 women: exactly 2 men, 1 woman.',
        solution: ['Select 2 men: ⁵C₂ = 10. Select 1 woman: ⁴C₁ = 4. Total = 40.'],
        answer: '40',
      },
      {
        level: 'Prelims',
        question: 'Two dice thrown. Probability of sum = 8.',
        solution: ['Pairs: (2,6),(3,5),(4,4),(5,3),(6,2) = 5. P = 5/36.'],
        answer: '5/36',
      },
      {
        level: 'Prelims',
        question: 'A bag has 5 red and 4 blue balls. P(drawing 2 red together)?',
        solution: ['Total ways: ⁹C₂ = 36. Favourable (2 red from 5): ⁵C₂ = 10. P = 10/36 = 5/18.'],
        answer: '5/18',
      },
      {
        level: 'Challenging',
        question: '4 boys and 3 girls to be seated in a row. P(no two girls sit together)?',
        solution: [
          'Boys can sit in 4! = 24 ways.',
          'Gaps between/around boys: _ B _ B _ B _ B _ = 5 gaps.',
          'Place 3 girls in 5 gaps: ⁵P₃ = 60.',
          'Favourable = 24 × 60 = 1440.',
          'Total arrangements = 7! = 5040.',
          'P = 1440/5040 = 2/7.',
        ],
        answer: '2/7',
      },
    ],
    practice: [
      { id: 1, question: 'How many 4-digit numbers can be formed using 1,2,3,4,5,6 without repetition?', answer: '360', difficulty: 'Easy', explanation: '⁶P₄ = 6×5×4×3 = 360.' },
      { id: 2, question: 'A bag has 5 red and 4 blue balls. P(drawing 2 red together)?', answer: '5/18', difficulty: 'Easy', explanation: '⁵C₂/⁹C₂ = 10/36 = 5/18.' },
      { id: 3, question: 'Select 4 from 6 boys, 5 girls with exactly 2 boys.', answer: '150', difficulty: 'Medium', explanation: '⁶C₂ × ⁵C₂ = 15 × 10 = 150.' },
      { id: 4, question: 'P(king or queen) from a pack of 52?', answer: '2/13', difficulty: 'Easy', explanation: '8 cards/52 = 2/13.' },
      { id: 5, question: 'In how many ways can 5 people be seated around a round table?', answer: '24', difficulty: 'Easy', explanation: '(5−1)! = 4! = 24.' },
      { id: 6, question: 'How many words from MASTER where vowels are always together?', answer: '240', difficulty: 'Medium', explanation: 'Vowels: A,E. Treat as unit: 5 units × 2! = 5!×2 = 120×2 = 240.' },
      { id: 7, question: 'Two cards drawn from 52. P(both aces)?', answer: '1/221', difficulty: 'Medium', explanation: '⁴C₂/⁵²C₂ = 6/1326 = 1/221.' },
      { id: 8, question: 'P(getting at least one head in 3 coin tosses)?', answer: '7/8', difficulty: 'Easy', explanation: '1 − P(all tails) = 1 − 1/8 = 7/8.' },
      { id: 9, question: 'In how many ways can 3 boys and 3 girls sit alternately in a row?', answer: '72', difficulty: 'Medium', explanation: 'Alternating: start with boy or girl. BGBGBG: 3!×3!=36. GBGBGB: 36. Total=72.' },
      { id: 10, question: 'From a group of 7, a committee of 3 is formed. How many committees if 2 specific persons must be included?', answer: '5', difficulty: 'Medium', explanation: 'Fix 2 persons, choose 1 from remaining 5: ⁵C₁=5.' },
      { id: 11, question: 'P(sum ≥ 10 from two dice)?', answer: '1/6', difficulty: 'Medium', explanation: 'Pairs: (4,6),(5,5),(6,4),(5,6),(6,5),(6,6) = 6. P = 6/36 = 1/6.' },
      { id: 12, question: 'Letters of EQUATION arranged. P(all vowels together)?', answer: '1/7', difficulty: 'Hard', explanation: 'EQUATION: 8 letters, vowels: E,U,A,I,O,O = 5 vowels (but O repeats twice — actually EQUATION: E-Q-U-A-T-I-O-N, vowels: E,U,A,I,O = 5 distinct vowels). Total arrangements: 8! = 40320. Vowels together as unit: 4 units × 5!. = 24 × 120 = 2880. P = 2880/40320 = 1/14.' },
    ],
    chapterSummary: [
      '"Arrange/rank/word" = Permutation (order matters). "Select/committee/team" = Combination.',
      'P(at least one) = 1 − P(none) — complement is almost always faster.',
      'Circular arrangement = (n−1)!. Necklace = (n−1)!/2.',
      'Standard card probabilities: P(face) = 3/13, P(ace) = 1/13, P(red) = 1/2.',
    ],
  },
  {
    id: 14,
    title: 'Mensuration (2D & 3D)',
    part: 3,
    partTitle: 'Advanced Arithmetic & Logic',
    examWeight: '1 direct question; formulas required in Data Sufficiency too',
    whyItMatters:
      'Mensuration turns shapes into numbers — the area of a bank branch floor, the volume of a storage container. This chapter rewards clean formula memorisation more than clever tricks. Treat it as a formula-drill chapter with clean arithmetic.',
    concepts: [
      {
        heading: '2D Shapes',
        body: 'Square: Area = a², Perimeter = 4a. Rectangle: Area = l×b, Perimeter = 2(l+b), Diagonal = √(l²+b²). Triangle: Area = (1/2)×base×height = √[s(s−a)(s−b)(s−c)] (Heron\'s). Equilateral triangle: Area = (√3/4)a², Height = (√3/2)a. Circle: Area = πr², Circumference = 2πr. Sector: Area = (θ/360)×πr², Arc length = (θ/360)×2πr. Trapezium: (1/2)×(sum of parallel sides)×height. Rhombus: Area = (1/2)×d₁×d₂.',
      },
      {
        heading: '3D Shapes',
        body: 'Cube: Volume = a³, TSA = 6a², Diagonal = a√3. Cuboid: Volume = l×b×h, TSA = 2(lb+bh+hl), Diagonal = √(l²+b²+h²). Cylinder: Volume = πr²h, CSA = 2πrh, TSA = 2πr(r+h). Cone: Volume = (1/3)πr²h, CSA = πrl, TSA = πr(r+l), Slant height l = √(r²+h²). Sphere: Volume = (4/3)πr³, SA = 4πr². Hemisphere: Volume = (2/3)πr³, CSA = 2πr², TSA = 3πr².',
      },
      {
        heading: 'Key Relationships',
        body: 'If a wire of length l is bent into a circle: circumference = l, radius = l/2π. If a rectangle with perimeter P is given, and it\'s converted to a square: side = P/4. Among all shapes with equal perimeter, circle has maximum area. Among all rectangles with equal area, square has minimum perimeter.',
      },
    ],
    formulas: [
      { label: 'Circle area', formula: 'πr²' },
      { label: 'Cylinder volume', formula: 'πr²h' },
      { label: 'Cone volume', formula: '(1/3)πr²h' },
      { label: 'Sphere volume', formula: '(4/3)πr³' },
      { label: 'Slant height', formula: '√(r² + h²)' },
      { label: 'Heron\'s formula', formula: '√[s(s−a)(s−b)(s−c)], s=(a+b+c)/2' },
    ],
    tricks: [
      {
        title: 'π = 22/7 or 3.14 — SBI uses 22/7',
        body: 'Unless told otherwise, use π = 22/7 for clean integer answers in SBI questions. 22/7 × 7 = 22, 22/7 × 14 = 44, 22/7 × 49 = 154, etc.',
      },
      {
        title: 'Sector to Cone Connection',
        body: 'A sector (radius R, arc length = circumference of cone base) forms a cone when folded. Cone base radius r = (arc length)/(2π). Slant height = sector radius R.',
      },
    ],
    traps: [
      'Confusing CSA (Curved Surface Area) with TSA (Total Surface Area) — TSA includes the base(s).',
      'In Heron\'s formula, using side lengths directly — you must first compute s = (a+b+c)/2.',
      'For a hollow cylinder, using only the outer radius in volume — must subtract inner cylinder volume.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'Rectangle: length 15 cm, breadth 8 cm. Area?',
        solution: ['Area = 15×8 = 120 cm².'],
        answer: '120 cm²',
      },
      {
        level: 'Prelims',
        question: 'Cylindrical tank: radius 7m, height 10m. Volume? (π=22/7)',
        solution: ['V = (22/7)×49×10 = 22×7×10 = 1540 m³.'],
        answer: '1540 m³',
      },
      {
        level: 'Prelims',
        question: 'Cone: radius 5 cm, height 12 cm. Slant height?',
        solution: ['l = √(5²+12²) = √(25+144) = √169 = 13 cm.'],
        answer: '13 cm',
      },
      {
        level: 'Challenging',
        question: 'A sphere and a cylinder have equal volumes. Sphere radius = 3 cm, cylinder height = 4 cm. Find cylinder radius.',
        solution: [
          '(4/3)π×27 = π×r²×4.',
          '36 = r²×4 → r² = 9 → r = 3 cm.',
        ],
        answer: '3 cm',
      },
    ],
    practice: [
      { id: 1, question: 'Square area is 225 cm². Find perimeter.', answer: '60 cm', difficulty: 'Easy', explanation: 'Side=15. Perimeter=60.' },
      { id: 2, question: 'CSA of cylinder is 440 cm², height 10 cm. Find radius. (π=22/7)', answer: '7 cm', difficulty: 'Easy', explanation: '2πrh=440 → 2×(22/7)×r×10=440 → r=7.' },
      { id: 3, question: 'Volume of cube with TSA = 96 cm²?', answer: '64 cm³', difficulty: 'Easy', explanation: '6a²=96 → a²=16 → a=4. Volume=64.' },
      { id: 4, question: 'Area of equilateral triangle with side 6 cm?', answer: '9√3 cm²', difficulty: 'Easy', explanation: '(√3/4)×36 = 9√3.' },
      { id: 5, question: 'Sphere radius 6 cm. Surface area? (π=22/7)', answer: '≈452.6 cm²', difficulty: 'Easy', explanation: '4πr²=4×(22/7)×36=3168/7≈452.6.' },
      { id: 6, question: 'Diagonal of a rectangle is 10 cm, one side is 6 cm. Area?', answer: '48 cm²', difficulty: 'Medium', explanation: 'Other side=√(100−36)=8. Area=6×8=48.' },
      { id: 7, question: 'Water flows through a cylindrical pipe of radius 3.5 cm at 3 m/s. Volume in 2 minutes? (π=22/7)', answer: '13.86 m³', difficulty: 'Hard', explanation: 'Volume/sec = π×(0.035)²×3 = (22/7)×0.001225×3 = 0.01155 m³/s. In 120s: 1.386 m³. Hmm: r=0.035m. V=22/7×0.035²×3×120=22/7×0.001225×360=22×0.001225×360/7=9702/7000≈1.386 m³.' },
      { id: 8, question: 'Triangle: sides 13, 14, 15 cm. Area (by Heron\'s)?', answer: '84 cm²', difficulty: 'Hard', explanation: 's=(13+14+15)/2=21. Area=√(21×8×7×6)=√7056=84.' },
      { id: 9, question: 'A wire bent into a circle has area 616 cm². If bent into a square, what is the area? (π=22/7)', answer: '484 cm²', difficulty: 'Hard', explanation: 'πr²=616 → r²=196 → r=14. Circumference=88. Square side=22. Area=484.' },
      { id: 10, question: 'Hemisphere radius 7 cm. Total surface area? (π=22/7)', answer: '462 cm²', difficulty: 'Medium', explanation: 'TSA=3πr²=3×(22/7)×49=462.' },
      { id: 11, question: 'A room 5m×4m×3m. Cost of painting 4 walls at Rs.12/m²?', answer: 'Rs.648', difficulty: 'Medium', explanation: '4 walls area = 2(l+b)h = 2×9×3=54 m². Cost=54×12=648.' },
      { id: 12, question: 'Volume of cone = volume of cylinder. Both have same base radius. Height of cone is 12 cm. Height of cylinder?', answer: '4 cm', difficulty: 'Medium', explanation: '(1/3)πr²×12 = πr²×h → 4=h.' },
    ],
    chapterSummary: [
      'Use π=22/7 for SBI questions (gives clean integer answers).',
      'Slant height l = √(r²+h²) — never confuse with vertical height h.',
      'TSA = CSA + base areas. For cylinder: +2 circles; cone: +1 circle.',
      'Heron\'s: s = (a+b+c)/2, Area = √[s(s−a)(s−b)(s−c)].',
    ],
  },
  {
    id: 15,
    title: 'Data Sufficiency',
    part: 3,
    partTitle: 'Advanced Arithmetic & Logic',
    examWeight: '3–5 questions; draws content from every other chapter',
    whyItMatters:
      'Data Sufficiency doesn\'t test whether you can SOLVE a problem — it tests whether you can recognise WHEN a problem BECOMES solvable. This is a pure logical thinking chapter. Never compute the final answer — just check whether a unique answer exists.',
    concepts: [
      {
        heading: 'The Five Answer Options',
        body: '(A) Statement I alone sufficient, II alone NOT sufficient. (B) Statement II alone sufficient, I alone NOT sufficient. (C) Both together sufficient, neither alone sufficient. (D) Either statement alone is sufficient. (E) Both together are NOT sufficient.',
      },
      {
        heading: 'The Decision Process',
        body: 'Step 1: Test Statement I alone — does it uniquely determine the answer? Yes → A or D. No → B, C, or E. Step 2: Test Statement II alone — does it uniquely determine the answer? If I failed but II works → B. If both work → D. If II fails too → C or E. Step 3: Combine both — does the answer become unique? Yes → C. No → E.',
      },
      {
        heading: 'Sufficiency vs. Answer',
        body: 'A statement is sufficient if it leads to EXACTLY ONE possible answer — even if that answer is "No" or "Zero". A statement saying x > 5 when you need to know if x > 3 is sufficient (answer: Yes). If x could be 1 OR 10, that is NOT sufficient. The exam doesn\'t need you to compute x — just confirm whether x is uniquely determined.',
      },
    ],
    formulas: [
      { label: 'Decision rule', formula: 'A=I only, B=II only, C=both, D=either, E=neither' },
    ],
    tricks: [
      {
        title: 'Unique Answer Test',
        body: 'Ask: "Does this statement allow exactly ONE value for the answer?" If two or more values are possible, the statement is NOT sufficient. Cube roots and odd roots always have unique real answers (sufficient). Square roots have two answers (±) — unless context restricts (age must be positive → one answer, sufficient).',
      },
      {
        title: 'Never Compute Fully',
        body: 'The moment you can confirm a unique answer exists, stop. Don\'t find the actual value. This alone halves your time on this chapter.',
      },
    ],
    traps: [
      'Actually computing the final numerical answer — unnecessary, wastes time.',
      'Confusing "not sufficient to answer Yes" with "sufficient to answer No" — both are forms of sufficiency.',
      'Rushing to (C) without properly testing each statement alone first.',
    ],
    examples: [
      {
        level: 'Prelims',
        question: 'What is the two-digit number? I. Sum of digits is 9. II. Difference between digits is 3.',
        solution: [
          'I alone: many numbers (18,27,36,45,54,63,72,81,90) — NOT sufficient.',
          'II alone: many numbers (14,25,30,41,52,63,74,85,96) — NOT sufficient.',
          'Both: digit sum=9, diff=3 → digits 6&3 → numbers 63 or 36. Two possible numbers → NOT sufficient.',
        ],
        answer: '(E)',
      },
      {
        level: 'Prelims',
        question: 'Is x > 0? I. x² = 16. II. x³ = −64.',
        solution: [
          'I alone: x = 4 or −4 — cannot determine sign. NOT sufficient.',
          'II alone: x = −4 uniquely (cube root is unique). x < 0, so answer is No. SUFFICIENT.',
        ],
        answer: '(B)',
      },
      {
        level: 'Challenging',
        question: 'What is A\'s age? I. A is 5 years older than B. II. Five years ago A\'s age was twice B\'s.',
        solution: [
          'I alone: A=B+5. Two unknowns — NOT sufficient.',
          'II alone: A−5=2(B−5) = 2B−10. One equation, two unknowns — NOT sufficient.',
          'Both: A=B+5 and A=2B−5 → B+5=2B−5 → B=10, A=15. Unique answer. SUFFICIENT.',
        ],
        answer: '(C)',
      },
    ],
    practice: [
      { id: 1, question: 'Speed of train? I. Crosses a pole in 9 sec. II. Train is 180m long.', answer: '(C)', difficulty: 'Easy', explanation: 'Need both: speed = 180/9 = 20 m/s.' },
      { id: 2, question: 'Is n even? I. n divisible by 4. II. n divisible by 6.', answer: '(D)', difficulty: 'Easy', explanation: 'Divisible by 4 → even. Divisible by 6 → even. Either alone sufficient.' },
      { id: 3, question: 'CP of article? I. Sold at 20% profit. II. SP is Rs.600.', answer: '(C)', difficulty: 'Easy', explanation: 'Need both: CP = 600/1.2 = 500.' },
      { id: 4, question: 'What is the value of x? I. x² − 5x + 6 = 0. II. x is a positive integer.', answer: '(C)', difficulty: 'Medium', explanation: 'I alone: x=2 or 3. II alone: many values. Both: x=2 or 3, both positive integers → still not unique! So (E).' },
      { id: 5, question: 'Is triangle equilateral? I. All angles equal. II. Perimeter is 30 cm and one side is 10 cm.', answer: '(D)', difficulty: 'Medium', explanation: 'All angles equal → equilateral. Perimeter 30, one side 10 → all sides 10 → equilateral. Either sufficient.' },
      { id: 6, question: 'Area of rectangle? I. Perimeter is 24 m. II. Diagonal is 6√2 m.', answer: '(E)', difficulty: 'Hard', explanation: 'I: l+b=12, many solutions. II: l²+b²=72. Both: l+b=12, l²+b²=72 → (l+b)²=144, 2lb=144−72=72, lb=36. Area=36. (C).' },
      { id: 7, question: 'By what % was price reduced? I. Price after reduction is Rs.360. II. Original price was Rs.400.', answer: '(C)', difficulty: 'Easy', explanation: 'Need both: (400−360)/400=10%.' },
      { id: 8, question: 'How many students in class? I. 45% are boys. II. Number of girls is 33.', answer: '(C)', difficulty: 'Easy', explanation: '55% are girls = 33 → total = 60.' },
      { id: 9, question: 'Is n divisible by 12? I. n is divisible by 4. II. n is divisible by 6.', answer: '(C)', difficulty: 'Medium', explanation: 'LCM(4,6)=12. Both together → divisible by 12. Each alone is insufficient (n=6 div by 6 but not 12).' },
      { id: 10, question: 'What is the simple interest on a sum? I. Rate is 5% p.a. II. Time is 3 years and principal is Rs.1,000.', answer: '(C)', difficulty: 'Easy', explanation: 'Need all three: SI=1000×5×3/100=150.' },
      { id: 11, question: 'Is x > y? I. x = y + 5. II. y > 10.', answer: '(A)', difficulty: 'Medium', explanation: 'I: x = y+5 > y for all y. Sufficient. II alone: doesn\'t tell us about x. Not sufficient.' },
      { id: 12, question: 'Can a rectangle with integer dimensions have area 36 cm² and perimeter 26 cm?', answer: '(D) either, answer is Yes', difficulty: 'Hard', explanation: 'l+b=13. lb=36. Check: l²−13l+36=0 → (l−9)(l−4)=0. l=9,b=4 works. Yes.' },
    ],
    chapterSummary: [
      'Never actually solve — just check: does exactly one answer exist?',
      'Test each statement ALONE first, THEN combined.',
      'A=I only, B=II only, C=both needed, D=either works, E=neither works.',
      '"No" can also be a sufficient, unique answer.',
    ],
  },
];
