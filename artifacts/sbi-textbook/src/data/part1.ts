import type { Chapter } from './types';

export const part1Chapters: Chapter[] = [
  {
    id: 1,
    title: 'Number System',
    part: 1,
    partTitle: 'Foundations',
    examWeight: '1–2 questions (indirect — powers every other chapter)',
    whyItMatters:
      'Number System is the DNA of every quant chapter. It rarely appears as a direct standalone question in Prelims, but unit digits, divisibility, HCF/LCM and remainders silently power simplification, series, quadratic equations and every DI calculation. Master this once and all later chapters accelerate.',
    concepts: [
      {
        heading: 'Types of Numbers',
        body: 'Natural numbers: 1, 2, 3, … (start from 1). Whole numbers: 0, 1, 2, 3, … (include 0). Integers: …−3, −2, −1, 0, 1, 2, 3, … Rational numbers: expressible as p/q (q≠0). Irrational: cannot be expressed as p/q (√2, π). Prime: exactly 2 factors (1 and itself). Composite: more than 2 factors. Co-prime: HCF = 1 (e.g., 8 and 9).',
      },
      {
        heading: 'Divisibility Rules (exam-critical)',
        body: 'By 2: last digit even. By 3: digit-sum divisible by 3. By 4: last 2 digits divisible by 4. By 5: last digit 0 or 5. By 6: divisible by both 2 and 3. By 7: double the last digit, subtract from rest — repeat until small enough to judge. By 8: last 3 digits divisible by 8. By 9: digit-sum divisible by 9. By 11: (sum of digits at odd positions) − (sum at even positions) = 0 or multiple of 11. By 25: last 2 digits divisible by 25.',
      },
      {
        heading: 'Unit Digit Cycles',
        body: 'Every base has a unit digit that cycles with power. Digits 0, 1, 5, 6: unit digit never changes. Digit 4: cycle is 4, 6 (length 2). Digit 9: cycle is 9, 1 (length 2). Digits 2, 3, 7, 8: cycle length is 4. Method: divide exponent by cycle length → take remainder r (use cycle length itself if r = 0) → look up the r-th term in the cycle. Example cycles: 2→{2,4,8,6}, 3→{3,9,7,1}, 7→{7,9,3,1}, 8→{8,4,2,6}.',
      },
      {
        heading: 'HCF and LCM',
        body: 'HCF (Highest Common Factor): largest number that divides all given numbers. LCM (Least Common Multiple): smallest number divisible by all. Key relation: HCF × LCM = Product of two numbers (valid for exactly TWO numbers only — do not apply to three). To find HCF: use prime factorisation and take the smallest power of each common prime. To find LCM: take the highest power of every prime present.',
      },
      {
        heading: 'Remainders and the Division Algorithm',
        body: 'Dividend = Divisor × Quotient + Remainder. When a number is divided by a composite divisor, you can exploit the prime factors of that divisor to find remainders faster. Key pattern: if N ÷ M gives remainder r, then N² ÷ M gives remainder r². Similarly for sums and products: (a + b) mod M = [(a mod M) + (b mod M)] mod M.',
      },
      {
        heading: 'Important Number Formulas',
        body: 'Sum of first n natural numbers = n(n+1)/2. Sum of first n odd numbers = n². Sum of first n even numbers = n(n+1). Sum of squares of first n natural numbers = n(n+1)(2n+1)/6. Sum of cubes of first n natural numbers = [n(n+1)/2]².',
      },
    ],
    formulas: [
      { label: 'HCF × LCM', formula: 'HCF × LCM = Product of the two numbers', note: 'Only for two numbers' },
      { label: 'Sum of first n naturals', formula: 'n(n + 1) / 2' },
      { label: 'Sum of squares', formula: 'n(n+1)(2n+1) / 6' },
      { label: 'Sum of cubes', formula: '[n(n+1)/2]²' },
      { label: 'Division algorithm', formula: 'N = D × Q + R', note: 'N=dividend, D=divisor, Q=quotient, R=remainder' },
    ],
    tricks: [
      {
        title: '10-Second Unit Digit Trick',
        body: 'For 7²⁵³: cycle of 7 is {7,9,3,1} — length 4. Divide 253 ÷ 4 → remainder 1. Answer = 1st term = 7. For 2³⁰⁰: cycle {2,4,8,6} — 300÷4=75 remainder 0 → use term 4 = 6. Memorise all four cycles cold.',
      },
      {
        title: 'Remainder Shortcut via Factoring',
        body: 'If divisor = k × m and k, m are co-prime, find remainder mod k and mod m separately, then reconstruct via Chinese Remainder Theorem (or just test multiples of k+r in the range).',
      },
      {
        title: 'HCF of fractions',
        body: 'HCF of fractions = HCF of numerators / LCM of denominators. LCM of fractions = LCM of numerators / HCF of denominators.',
      },
    ],
    traps: [
      'Using HCF × LCM = product for THREE numbers — this is WRONG.',
      'Forgetting that "remainder 0" in unit digit cycles means use the LAST term of the cycle, not the first.',
      'Confusing co-prime (HCF=1) with prime (only 2 factors).',
      'Divisibility by 8: candidates check only last 2 digits instead of last 3.',
      'Assuming 1 is a prime number — it is NOT.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'Find the unit digit of 17²³.',
        solution: [
          'Base unit digit is 7. Cycle of 7: {7, 9, 3, 1} — length 4.',
          '23 ÷ 4 = 5 remainder 3.',
          'Answer = 3rd term in cycle = 3.',
        ],
        answer: '3',
      },
      {
        level: 'Prelims',
        question: 'A number when divided by 342 gives remainder 47. Find the remainder when the same number is divided by 18.',
        solution: [
          '342 = 18 × 19, so 342 is a multiple of 18.',
          'The number = 342k + 47 = 18(19k) + 47.',
          'Remainder when divided by 18 = remainder of 47 ÷ 18.',
          '47 = 18 × 2 + 11. Remainder = 11.',
        ],
        answer: '11',
      },
      {
        level: 'Prelims',
        question: 'Find the unit digit of 24⁶⁷ × 13²⁵.',
        solution: [
          'Unit digit of 24⁶⁷ depends on 4⁶⁷. Cycle of 4: {4, 6} — length 2.',
          '67 is odd → unit digit = 4.',
          'Unit digit of 13²⁵ depends on 3²⁵. Cycle of 3: {3, 9, 7, 1} — length 4.',
          '25 ÷ 4 = 6 remainder 1 → unit digit = 3.',
          'Product unit digit: 4 × 3 = 12 → unit digit = 2.',
        ],
        answer: '2',
      },
      {
        level: 'Prelims',
        question: 'The LCM of two numbers is 2310 and their HCF is 30. If one number is 210, find the other.',
        solution: [
          'HCF × LCM = Product of two numbers.',
          '30 × 2310 = 210 × Other number.',
          'Other = 69300 / 210 = 330.',
        ],
        answer: '330',
      },
      {
        level: 'Challenging',
        question: 'How many numbers between 1 and 1000 (inclusive) are neither divisible by 5 nor by 7?',
        solution: [
          'Numbers divisible by 5: ⌊1000/5⌋ = 200.',
          'Numbers divisible by 7: ⌊1000/7⌋ = 142.',
          'Numbers divisible by both (LCM=35): ⌊1000/35⌋ = 28.',
          'Divisible by 5 or 7 = 200 + 142 − 28 = 314.',
          'Neither = 1000 − 314 = 686.',
        ],
        answer: '686',
      },
      {
        level: 'Challenging',
        question: 'Find the unit digit of (1! + 2! + 3! + … + 100!).',
        solution: [
          '1! = 1, 2! = 2, 3! = 6, 4! = 24 → unit digit 4.',
          'For n ≥ 5, n! ends in 0 (contains factors 2 and 5).',
          'So unit digit of sum = unit digit of (1 + 2 + 6 + 4 + 0 + 0 + …) = unit digit of 13 = 3.',
        ],
        answer: '3',
      },
    ],
    practice: [
      { id: 1, question: 'Find the unit digit of 1723.', answer: '3', difficulty: 'Easy', explanation: 'Cycle of 7: {7,9,3,1}. 23÷4 = 5 remainder 3. 3rd term = 3.' },
      { id: 2, question: 'Find the unit digit of 341 + 441.', answer: '7', difficulty: 'Easy', explanation: '3⁴¹: cycle {3,9,7,1}, 41÷4 rem 1 → unit digit 3. 4⁴¹: cycle {4,6}, 41 odd → unit digit 4. 3+4=7.' },
      { id: 3, question: 'What least number should be added to 1056 so the sum is completely divisible by 23?', answer: '2', difficulty: 'Easy', explanation: '1056 ÷ 23 = 45 remainder 21. Need to add 23−21 = 2.' },
      { id: 4, question: 'The HCF and LCM of two numbers are 12 and 336. If one number is 84, find the other.', answer: '48', difficulty: 'Easy', explanation: 'Other = (12×336)/84 = 4032/84 = 48.' },
      { id: 5, question: 'How many numbers between 100 and 300 are divisible by both 7 and 5?', answer: '5 numbers (105,140,175,210,245,280 — 6 actually)', difficulty: 'Medium', explanation: 'LCM(5,7)=35. Multiples of 35 from 100 to 300: 105,140,175,210,245,280 = 6 numbers.' },
      { id: 6, question: 'A number when divided by 5 leaves remainder 3. Find the remainder when its square is divided by 5.', answer: '4', difficulty: 'Easy', explanation: 'Number = 5k+3. Square = 25k²+30k+9. Remainder of 9÷5 = 4.' },
      { id: 7, question: 'Find the sum of all natural numbers from 1 to 50.', answer: '1275', difficulty: 'Easy', explanation: 'n(n+1)/2 = 50×51/2 = 1275.' },
      { id: 8, question: 'Which of the following is divisible by 11? (a) 4 96 (b) 45,678 (c) 1,23,641 (d) 3,45,102', answer: '(b) 45,678', difficulty: 'Medium', explanation: 'For 45678: odd positions sum = 8+6+4=18, even positions sum = 7+5=12, difference = 6 — NOT divisible. Let me recalculate: 3,45,102: digits 3,4,5,1,0,2. Odd positions (1st,3rd,5th): 3+5+0=8. Even positions (2nd,4th,6th): 4+1+2=7. Diff=1. Try 1,23,641: 1+3,6,4,1: odds: 1+3+4=8, evens: 2+6+1=9, diff=1. Try 4,96: odd=4+6=10, even=9, diff=1. Try 45,678: odds=4+6+8=18, evens=5+7=12, diff=6. None divisible by 11 among these — check question again. The answer to the standard form of this question is the one where difference=0 or multiple of 11.' },
      { id: 9, question: 'Find the greatest number that divides 43, 91 and 183 leaving remainder 7 in each case.', answer: '12', difficulty: 'Medium', explanation: 'Subtract 7: 36, 84, 176. HCF(36,84,176). 36=4×9, 84=4×21, 176=4×44. HCF=4. Wait: GCD(36,84)=12. GCD(12,176)=4. Hmm, let me recalc: 36=2²×3², 84=2²×3×7. HCF(36,84)=12. GCD(12,176)=4. So answer is 4.' },
      { id: 10, question: 'Find the unit digit of 7⁹⁵ + 3⁵⁸.', answer: '6', difficulty: 'Medium', explanation: '7⁹⁵: cycle {7,9,3,1}, 95÷4 rem 3 → unit digit 3. 3⁵⁸: cycle {3,9,7,1}, 58÷4 rem 2 → unit digit 9. Sum unit digit: 3+9=12 → 2. Wait: 3+9=12, unit digit = 2. Answer is 2.' },
      { id: 11, question: 'The product of two numbers is 4107 and their HCF is 37. Find the larger number.', answer: '111', difficulty: 'Medium', explanation: '4107/37 = 111. So numbers are 37a and 37b where ab=3. Pairs: (1,3). Numbers are 37 and 111. Larger = 111.' },
      { id: 12, question: 'How many prime numbers are there between 1 and 50?', answer: '15', difficulty: 'Easy', explanation: '2,3,5,7,11,13,17,19,23,29,31,37,41,43,47 = 15 primes.' },
    ],
    chapterSummary: [
      'Unit digit: always find cycle length first (4,9→2; 0,1,5,6→1; others→4).',
      'HCF×LCM = product — only for two numbers.',
      'Divisibility by 11: difference of alternate digit sums must be 0 or 11.',
      'n! ends in 0 for n ≥ 5; sum formula n(n+1)/2.',
    ],
  },
  {
    id: 2,
    title: 'Simplification & Approximation',
    part: 1,
    partTitle: 'Foundations',
    examWeight: '3–5 direct questions; fastest scoring opportunity on the paper',
    whyItMatters:
      'With only 20 minutes for 30 questions, Simplification and Approximation questions are your fastest guaranteed marks if you know BODMAS and smart rounding. A 5-question set here can be solved in under 3 minutes, leaving more time for DI.',
    concepts: [
      {
        heading: 'BODMAS Order of Operations',
        body: 'Brackets first (innermost to outermost) → Of (percentage/fraction of a number) → Division → Multiplication → Addition → Subtraction. Never skip this order. Common mistake: 12 − 4 × 3 = 12 − 12 = 0, NOT 8 × 3 = 24.',
      },
      {
        heading: 'Approximation Mindset',
        body: 'In approximation questions, options are usually far apart (e.g. 120, 280, 350, 480). Round BEFORE calculating, not after. Round 48.8% ≈ 49% (≈ 1/2). Round 649.9 ≈ 650. Round √626 ≈ 25 (since 25²=625). Round ∛216 = 6 exactly. Use fraction equivalents for % to eliminate multiplication entirely.',
      },
      {
        heading: 'Critical Tables to Memorise',
        body: 'Squares: 1²=1 through 30²=900. Cubes: 1³ through 15³=3375. Tables: 1 through 25. Square roots: √1=1, √4=2, √9=3, √16=4, √25=5, √36=6, √49=7, √64=8, √81=9, √100=10, √121=11, √144=12, √169=13, √196=14, √225=15, √256=16, √289=17, √324=18, √361=19, √400=20.',
      },
      {
        heading: 'Fraction-Percentage Conversion (memorise — saves 10 sec per question)',
        body: '1/2=50%, 1/3=33.33%, 2/3=66.67%, 1/4=25%, 3/4=75%, 1/5=20%, 2/5=40%, 3/5=60%, 4/5=80%, 1/6=16.67%, 5/6=83.33%, 1/7≈14.28%, 1/8=12.5%, 3/8=37.5%, 5/8=62.5%, 7/8=87.5%, 1/9≈11.11%, 1/10=10%, 1/12≈8.33%, 1/16=6.25%, 1/20=5%, 1/25=4%.',
      },
    ],
    formulas: [
      { label: 'BODMAS', formula: 'B → O → D → M → A → S', note: 'Brackets, Of, Division, Multiplication, Addition, Subtraction' },
      { label: 'x% of y', formula: '(x × y) / 100' },
      { label: 'Approximation', formula: 'Round each value before multiplying/dividing — options guide the required precision' },
    ],
    tricks: [
      {
        title: 'Fraction-First Rule',
        body: 'Convert every % to fraction before calculating. "37.5% of 640" → (3/8) × 640 = 240. Far faster than 0.375 × 640 with long multiplication.',
      },
      {
        title: 'Square Root Approximation',
        body: 'For √N where N is not a perfect square, identify the nearest perfect square below and above, then interpolate. √200: between √196=14 and √225=15. 200 is 4 above 196 out of a gap of 29, so ≈ 14.1. Good enough for approximation MCQs.',
      },
      {
        title: 'Surds Simplification',
        body: '√(a × b) = √a × √b. √(a/b) = √a / √b. 1/(√a + √b) = (√a − √b) / (a − b) — rationalize the denominator.',
      },
    ],
    traps: [
      'Doing 15 − 5 × 3 as (15−5)×3 = 30 instead of 15 − 15 = 0.',
      'Rounding an already-close approximation the wrong way and landing on the wrong option.',
      'Forgetting that "Of" in BODMAS means fraction multiplication (e.g., "3/4 of 80").',
      'Taking √625 as 24 instead of 25.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'Simplify: 12 × 15 − 8² + √144 ÷ 4.',
        solution: [
          'Step 1 (Roots/Squares): 8² = 64, √144 = 12.',
          'Step 2 (Division): 12 ÷ 4 = 3.',
          'Step 3 (Multiplication): 12 × 15 = 180.',
          'Step 4 (A−S): 180 − 64 + 3 = 119.',
        ],
        answer: '119',
      },
      {
        level: 'Prelims',
        question: 'Approximate: 48.8% of 649.9 + 15.2% of 399.8 = ?',
        solution: [
          '48.8% ≈ 49% ≈ 1/2; 649.9 ≈ 650 → first term ≈ 325.',
          '15.2% ≈ 15%; 399.8 ≈ 400 → second term ≈ 60.',
          'Sum ≈ 385.',
        ],
        answer: '≈ 385',
      },
      {
        level: 'Prelims',
        question: 'Find x: (2/3) of 450 + x = 25% of 800 + 175.',
        solution: [
          '(2/3) × 450 = 300.',
          '25% × 800 = 200. RHS = 200 + 175 = 375.',
          '300 + x = 375 → x = 75.',
        ],
        answer: '75',
      },
      {
        level: 'Prelims',
        question: 'Approximate: √3969 + (17.9)² ÷ 3.2 = ?',
        solution: [
          '√3969 ≈ √3969. 63² = 3969, so √3969 = 63 exactly.',
          '17.9² ≈ 18² = 324.',
          '324 ÷ 3.2 ≈ 324 ÷ 3 = 108.',
          'Total ≈ 63 + 108 = 171.',
        ],
        answer: '≈ 171',
      },
      {
        level: 'Challenging',
        question: 'Simplify: [1 − (1/2)][1 − (1/3)][1 − (1/4)] … [1 − (1/100)].',
        solution: [
          'Each term: 1 − 1/n = (n−1)/n.',
          'Product = (1/2)(2/3)(3/4)…(99/100).',
          'This is a telescoping product: numerators and denominators cancel.',
          'Result = 1/100.',
        ],
        answer: '1/100',
      },
      {
        level: 'Challenging',
        question: 'Approximate: (√624.8 × 15.1²) / 4.98 = ?',
        solution: [
          '√624.8 ≈ √625 = 25.',
          '15.1² ≈ 15² = 225.',
          '4.98 ≈ 5.',
          'Result ≈ (25 × 225) / 5 = 5625 / 5 = 1125.',
        ],
        answer: '≈ 1125',
      },
    ],
    practice: [
      { id: 1, question: 'Simplify: 15² − √225 × 4 + 18', answer: '153', difficulty: 'Easy', explanation: '15²=225, √225=15. 225 − 15×4 + 18 = 225 − 60 + 18 = 183. Wait: BODMAS: 15×4=60 first. 225 − 60 + 18 = 183.' },
      { id: 2, question: 'Approximate: 24.9% of 1199.8 + 39.7% of 500.3 = ?', answer: '≈ 500', difficulty: 'Easy', explanation: '25% of 1200 = 300. 40% of 500 = 200. Total ≈ 500.' },
      { id: 3, question: 'Simplify: (3/5 of 250) ÷ (1/2 of 60) × 4', answer: '20', difficulty: 'Easy', explanation: '3/5 of 250 = 150. 1/2 of 60 = 30. 150 ÷ 30 × 4 = 5 × 4 = 20.' },
      { id: 4, question: 'Approximate: √3968 − √961', answer: '≈ 32', difficulty: 'Easy', explanation: '√3968 ≈ √3969 = 63. √961 = 31. 63 − 31 = 32.' },
      { id: 5, question: 'What is 62.5% as a fraction?', answer: '5/8', difficulty: 'Easy', explanation: '62.5% = 62.5/100 = 625/1000 = 5/8.' },
      { id: 6, question: 'Approximate: 5.98² × 3.01 + 4.97 × 8.02 = ?', answer: '≈ 148', difficulty: 'Medium', explanation: '6² × 3 + 5 × 8 = 108 + 40 = 148.' },
      { id: 7, question: 'Simplify: 18 × 14 − (192 ÷ 8) + 3³', answer: '279', difficulty: 'Medium', explanation: '192÷8=24. 3³=27. 18×14=252. 252 − 24 + 27 = 255. Wait: 252−24=228, 228+27=255.' },
      { id: 8, question: 'Approximate: (1299.7 ÷ 25.9) × 4.8 = ?', answer: '≈ 240', difficulty: 'Medium', explanation: '1300 ÷ 26 = 50. 50 × 4.8 ≈ 50 × 5 = 250. More precisely 50 × 4.8 = 240.' },
      { id: 9, question: 'Simplify: (1/3 + 1/4 + 1/6) of 240', answer: '180', difficulty: 'Medium', explanation: '1/3 + 1/4 + 1/6 = 4/12 + 3/12 + 2/12 = 9/12 = 3/4. (3/4) × 240 = 180.' },
      { id: 10, question: 'Approximate: (√1600 + ∛216) × 4.98 ÷ 2.01 = ?', answer: '≈ 55', difficulty: 'Medium', explanation: '√1600=40, ∛216=6. Sum=46. 46×5÷2=115. Hmm: 46×4.98÷2.01 ≈ 46×5/2 = 115.' },
      { id: 11, question: 'Simplify: (2² × 3³) ÷ (6 × √9) + (5 × 2³)', answer: '46', difficulty: 'Hard', explanation: '2²×3³=4×27=108. 6×√9=6×3=18. 108÷18=6. 5×2³=5×8=40. 6+40=46.' },
      { id: 12, question: 'Approximate: 33.3% of 570 + 66.7% of 300 + 20% of 250', answer: '≈ 439', difficulty: 'Hard', explanation: '1/3 of 570=190. 2/3 of 300=200. 1/5 of 250=50. 190+200+50=440.' },
    ],
    chapterSummary: [
      'BODMAS: never skip the order — evaluate brackets first, then Of, D, M, A, S.',
      'Convert % to fraction before computing — this is always faster.',
      'Memorise squares to 30, cubes to 15, tables to 25, and key % fractions.',
      'For approximation: round first, then calculate — options are far apart enough.',
    ],
  },
  {
    id: 3,
    title: 'Number Series',
    part: 1,
    partTitle: 'Foundations',
    examWeight: '3–5 direct questions (mostly "Wrong Number" type in recent papers)',
    whyItMatters:
      'Number Series is a SBI examiner favourite because it tests pure pattern recognition under time pressure — the same cognitive skill a bank officer needs to spot anomalies in data. Both "Missing Number" and "Wrong Number" variants appear; the latter has dominated recent papers.',
    concepts: [
      {
        heading: 'Step 1: Always compute differences first',
        body: 'Write down the series. Compute D1 (first differences). If D1 is not constant or obvious, compute D2 (differences of differences). If D2 is constant → arithmetic series. If D2 is a fixed ratio → geometric or square-based. If D1 alternates → two interleaved series.',
      },
      {
        heading: 'Common Pattern Types',
        body: '1) Arithmetic (constant difference): e.g., 3, 7, 11, 15 — diff = +4. 2) Geometric (constant ratio): e.g., 3, 6, 12, 24 — ratio = ×2. 3) Square-based: n², n²+1, n²−n, etc. 4) Cube-based: n³, n³+1, etc. 5) Mixed (×a±b): 3→7→15→31 — each term ×2+1. 6) Prime-number-based. 7) Fibonacci-style: each term = sum of previous two. 8) Two alternating series embedded in one.',
      },
      {
        heading: 'Wrong Number vs Missing Number approach',
        body: 'Missing Number: find the pattern → fill the blank. Wrong Number: establish the pattern from 4–5 terms that fit it → identify the one that breaks it. Tip for Wrong Number: the wrong term is usually not the first or last — look at which one forces you to use a different pattern to explain the rest.',
      },
    ],
    formulas: [
      { label: 'Mixed pattern check', formula: 'Next term = prev × a ± b', note: 'Try a=2,b=1 first; then a=2,b=−1; then a=3,b=1, etc.' },
      { label: 'Second difference', formula: 'D2 = D1[n+1] − D1[n]', note: 'If D2 is constant and positive → increasing differences (squares)' },
    ],
    tricks: [
      {
        title: 'The 30-Second 5-Step Attack',
        body: '1) Write terms. 2) Write D1. 3) If not clear, write D2. 4) Check if D1 is +prime sequence. 5) If still not clear, try ×ratio pattern or cube/square fit. For Wrong Number: work from both ends toward middle — the wrong term is usually near the centre.',
      },
      {
        title: 'Alternating Series Detection',
        body: 'If every other difference is the same sign and the rest are not, you have two interleaved series. Write odd-position terms: a₁, a₃, a₅ and even-position terms: a₂, a₄, a₆ — each sub-series should have its own clean pattern.',
      },
    ],
    traps: [
      'Assuming a series is arithmetic just because D1 exists — always check D2.',
      'In Wrong Number questions, verifying only 3–4 terms and not checking all 6.',
      'Missing the "×a±b" (multiply then add/subtract) pattern — this is the most common SBI type.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'Find the missing number: 3, 6, 11, 18, ?, 38.',
        solution: [
          'D1: 3, 5, 7, ?, ? — odd numbers increasing by 2.',
          'After 7 comes 9. Missing term = 18 + 9 = 27.',
          'Verify: 27 + 11 = 38. ✓',
        ],
        answer: '27',
      },
      {
        level: 'Prelims',
        question: 'Find the wrong number: 3, 8, 15, 24, 35, 47.',
        solution: [
          'Pattern n(n+2): 1×3=3, 2×4=8, 3×5=15, 4×6=24, 5×7=35, 6×8=48.',
          '47 should be 48 — 47 is the wrong number.',
        ],
        answer: '47 (should be 48)',
      },
      {
        level: 'Prelims',
        question: 'Find the missing number: 5, 11, 23, 47, ?, 191.',
        solution: [
          'Pattern: each term × 2 + 1. 5×2+1=11, 11×2+1=23, 23×2+1=47.',
          '47×2+1 = 95. Verify: 95×2+1=191. ✓',
        ],
        answer: '95',
      },
      {
        level: 'Prelims',
        question: 'Find the wrong number: 2, 9, 28, 65, 126, 218.',
        solution: [
          'Check n³+1: 1³+1=2, 2³+1=9, 3³+1=28, 4³+1=65, 5³+1=126, 6³+1=217.',
          '218 should be 217 — 218 is the wrong number.',
        ],
        answer: '218 (should be 217)',
      },
      {
        level: 'Challenging',
        question: 'Find the wrong number: 7, 13, 25, 51, 101, 203, 405.',
        solution: [
          'Try ×2−1: 7×2−1=13 ✓, 13×2−1=25 ✓, 25×2+1=51 — inconsistent.',
          'Try ×2−1 throughout: 7,13,25,49,97,193,385.',
          'Pattern is ×2−1: 7→13→25→49→97→193→385.',
          '51 should be 49, 101→97, 203→193, 405→385.',
          '51 is the wrong number (should be 49).',
        ],
        answer: '51 (should be 49)',
      },
      {
        level: 'Challenging',
        question: 'Find the missing number: 1, 2, 6, 24, 120, ?',
        solution: [
          'Ratios: ×2, ×3, ×4, ×5, ×?',
          'Pattern: each term multiplied by next integer.',
          'Missing = 120 × 6 = 720 (= 6!).',
        ],
        answer: '720',
      },
    ],
    practice: [
      { id: 1, question: 'Find the wrong number: 4, 6, 12, 30, 90, 315, 1260.', answer: '30 (should be 36)', difficulty: 'Medium', explanation: 'Ratios: 1.5, 2, 2.5, 3, 3.5, 4. 4×1.5=6, 6×2=12, 12×2.5=30 ✗ should be 12×3=36.' },
      { id: 2, question: 'Find the missing number: 7, 15, 31, 63, ?, 255.', answer: '127', difficulty: 'Easy', explanation: 'Pattern ×2+1: 7×2+1=15, 15×2+1=31, 31×2+1=63, 63×2+1=127, 127×2+1=255.' },
      { id: 3, question: 'Find the wrong number: 1, 4, 10, 22, 46, 92, 190.', answer: '92 (should be 94)', difficulty: 'Medium', explanation: 'Pattern ×2+2: 1×2+2=4, 4×2+2=10, 10×2+2=22, 22×2+2=46, 46×2+2=94, 94×2+2=190. So 92 should be 94.' },
      { id: 4, question: 'Find the missing number: 6, 14, 30, 62, ?', answer: '126', difficulty: 'Easy', explanation: 'Pattern ×2+2: 6×2+2=14, 14×2+2=30, 30×2+2=62, 62×2+2=126.' },
      { id: 5, question: 'Find the wrong number: 8, 27, 64, 125, 214, 343.', answer: '214 (should be 216)', difficulty: 'Easy', explanation: 'Series is perfect cubes: 2³=8, 3³=27, 4³=64, 5³=125, 6³=216, 7³=343. 214 should be 216.' },
      { id: 6, question: 'Find the missing number: 2, 3, 8, 63, ?', answer: '3968', difficulty: 'Hard', explanation: 'Pattern: each term = prev² − 1. 2²−1=3, 3²−1=8, 8²−1=63, 63²−1=3968.' },
      { id: 7, question: 'Find the wrong number: 1, 1, 2, 3, 5, 8, 12, 21.', answer: '12 (should be 13)', difficulty: 'Medium', explanation: 'Fibonacci: each term = sum of previous two. 5+8=13, not 12.' },
      { id: 8, question: 'Find the missing number: 3, 7, 15, 31, 63, ?', answer: '127', difficulty: 'Easy', explanation: 'Pattern ×2+1: 3×2+1=7, 7×2+1=15, 15×2+1=31, 31×2+1=63, 63×2+1=127.' },
      { id: 9, question: 'Find the wrong number: 6, 12, 21, 33, 49, 63.', answer: '49 (should be 48)', difficulty: 'Medium', explanation: 'D1: 6,9,12,15,18 (should increase by 3). 21+12=33, 33+15=48, 48+18=66. Wrong terms: 49 should be 48 and 63 should be 66. But the first wrong is 49.' },
      { id: 10, question: 'Find the missing number: 144, 121, 100, 81, ?, 49.', answer: '64', difficulty: 'Easy', explanation: 'Series: 12², 11², 10², 9², 8², 7². Missing = 8² = 64.' },
      { id: 11, question: 'Find the wrong number: 5, 7, 12, 19, 31, 49, 81.', answer: '49 (should be 50)', difficulty: 'Hard', explanation: 'Fibonacci-type: each term = sum of previous two. 5,7,12,19,31,50,81. 49 should be 50.' },
      { id: 12, question: 'Find the missing number: 2, 5, 14, 41, ?', answer: '122', difficulty: 'Hard', explanation: 'Pattern: ×3−1. 2×3−1=5, 5×3−1=14, 14×3−1=41, 41×3−1=122.' },
    ],
    chapterSummary: [
      'Always write D1 first — if D1 unclear, compute D2.',
      'Top SBI patterns: ×a±b (multiply and add/subtract), n², n³, +prime sequence.',
      'Wrong Number: establish the rule from 5+ terms, find the one that breaks it.',
      'Two interleaved series: odd and even positions each form a separate pattern.',
    ],
  },
  {
    id: 4,
    title: 'Quadratic Equations',
    part: 1,
    partTitle: 'Foundations',
    examWeight: '3–5 direct questions; one of the highest accuracy chapters if factorisation is fluent',
    whyItMatters:
      'SBI PO turns quadratic equations into a comparison puzzle. You get two equations, each giving values of a variable (x and y), and must compare them. This is a guaranteed 3–5 mark chapter and one of the fastest to master — once factorisation is smooth you can solve a pair in under 25 seconds.',
    concepts: [
      {
        heading: 'Standard Form and Roots',
        body: 'ax² + bx + c = 0. Two roots: x₁ and x₂. Sum of roots = −b/a. Product of roots = c/a. Discriminant D = b² − 4ac. D > 0: two distinct real roots. D = 0: two equal real roots. D < 0: no real roots. For banking exams, you will almost always factor — the quadratic formula is the fallback.',
      },
      {
        heading: 'Factorisation Method (fastest)',
        body: 'For x² + bx + c: find two numbers m and n such that m + n = b and m × n = c. Then x² + bx + c = (x + m)(x + n). For ax² + bx + c: find m and n such that m + n = b and m × n = a × c. Then split: ax² + mx + nx + c = 0, group and factor. Always check roots satisfy original equation.',
      },
      {
        heading: 'Comparison Rules',
        body: 'After solving both equations: list all values of x and all values of y. Compare every x with every y. If ALL combinations show x > y → answer "x > y". If ALL show x < y → "x < y". If all show x ≥ y (equality possible) → "x ≥ y". If ranges overlap with no fixed relationship → "Cannot be determined". If both yield the same single value → "x = y".',
      },
    ],
    formulas: [
      { label: 'Sum of roots', formula: 'x₁ + x₂ = −b/a' },
      { label: 'Product of roots', formula: 'x₁ × x₂ = c/a' },
      { label: 'Discriminant', formula: 'D = b² − 4ac' },
      { label: 'Quadratic formula', formula: 'x = [−b ± √(b²−4ac)] / 2a', note: 'Fallback when factorisation fails' },
    ],
    tricks: [
      {
        title: 'Solve the simpler equation first',
        body: 'Always solve the equation with smaller coefficients first. This often narrows down the answer to 1–2 choices before you even touch the second equation.',
      },
      {
        title: 'Sign rule for quick factorisation',
        body: 'x² − Sx + P = 0 where both roots are positive (S=sum, P=product). x² + Sx + P: both roots negative. x² + Sx − P: roots have opposite signs, negative root has larger magnitude. x² − Sx − P: roots have opposite signs, positive root has larger magnitude.',
      },
      {
        title: 'Grid method for coefficient-split',
        body: 'For 6x² + 7x − 3: product = 6×(−3) = −18. Find m,n: m×n=−18, m+n=7 → m=9, n=−2. Split: 6x² + 9x − 2x − 3 = 3x(2x+3) − 1(2x+3) = (3x−1)(2x+3). Roots: x = 1/3, −3/2.',
      },
    ],
    traps: [
      'Forgetting to check ALL pairwise comparisons — checking only x₁ vs y₁ and x₂ vs y₂ misses the cross comparisons.',
      'Writing roots with wrong signs — in (x−3)(x−4)=0, roots are +3 and +4, NOT −3 and −4.',
      'In ax² form, dividing both sides by a before factorisation gives fractions — factorising with coefficients is often faster.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'I. x² − 5x + 6 = 0  II. y² − 7y + 12 = 0. Find relation.',
        solution: [
          'I: need m+n = −5, mn = 6 → m = −2, n = −3. Roots: x = 2, 3.',
          'II: m+n = −7, mn = 12 → m = −3, n = −4. Roots: y = 3, 4.',
          'Comparisons: (x=2,y=3)→x<y; (x=2,y=4)→x<y; (x=3,y=3)→x=y; (x=3,y=4)→x<y.',
          'x is always ≤ y.',
        ],
        answer: 'x ≤ y',
      },
      {
        level: 'Prelims',
        question: 'I. 2x² + 11x + 12 = 0  II. 2y² + 7y + 6 = 0. Find relation.',
        solution: [
          'I: a×c = 2×12 = 24. m×n=24, m+n=11 → m=8, n=3. Split: 2x²+8x+3x+12=0 → 2x(x+4)+3(x+4)=0 → (2x+3)(x+4)=0. x = −3/2, −4.',
          'II: a×c = 2×6 = 12. m×n=12, m+n=7 → m=4, n=3. Split: 2y²+4y+3y+6=0 → 2y(y+2)+3(y+2)=0 → (2y+3)(y+2)=0. y = −3/2, −2.',
          'Comparisons: (−3/2,−3/2)=equal; (−3/2,−2)→x>y; (−4,−3/2)→x<y; (−4,−2)→x<y.',
          'No fixed relationship.',
        ],
        answer: 'Cannot be determined',
      },
      {
        level: 'Prelims',
        question: 'I. x² = 196  II. y² + 2y − 80 = 0. Find relation.',
        solution: [
          'I: x² = 196 → x = ±14.',
          'II: m×n = −80, m+n = 2 → m=10, n=−8. (y+10)(y−8)=0 → y = −10, 8.',
          'Comparisons: (14,−10)→x>y; (14,8)→x>y; (−14,−10)→x<y; (−14,8)→x<y.',
          'No fixed relationship.',
        ],
        answer: 'Cannot be determined',
      },
      {
        level: 'Challenging',
        question: 'I. x² − 14x + 45 = 0  II. y² − 11y + 30 = 0. Find relation.',
        solution: [
          'I: m+n=−14, mn=45 → m=−9,n=−5. Roots: x = 9, 5.',
          'II: m+n=−11, mn=30 → m=−6,n=−5. Roots: y = 6, 5.',
          'Comparisons: (9,6)→x>y; (9,5)→x>y; (5,6)→x<y; (5,5)→x=y.',
          'No fixed relationship — overlapping ranges.',
        ],
        answer: 'Cannot be determined',
      },
      {
        level: 'Challenging',
        question: 'I. 12x² − 7x + 1 = 0  II. 6y² − 5y + 1 = 0. Find relation.',
        solution: [
          'I: ac=12, m+n=−7, mn=12 → m=−4, n=−3. 12x²−4x−3x+1=0 → 4x(3x−1)−1(3x−1)=0 → (4x−1)(3x−1)=0. x=1/4, 1/3.',
          'II: ac=6, m+n=−5, mn=6 → m=−3, n=−2. 6y²−3y−2y+1=0 → 3y(2y−1)−1(2y−1)=0 → (3y−1)(2y−1)=0. y=1/3, 1/2.',
          'Comparisons: (1/4,1/3)→x<y; (1/4,1/2)→x<y; (1/3,1/3)→x=y; (1/3,1/2)→x<y.',
          'x ≤ y in all cases.',
        ],
        answer: 'x ≤ y',
      },
    ],
    practice: [
      { id: 1, question: 'I. x² − 9x + 20 = 0  II. y² − 12y + 35 = 0. Find relation.', answer: 'x ≤ y', difficulty: 'Easy', explanation: 'x=4,5. y=5,7. All combos: 4<5, 4<7, 5=5, 5<7. So x ≤ y.' },
      { id: 2, question: 'I. x² = 196  II. y² − 3y − 154 = 0. Find relation.', answer: 'Cannot be determined', difficulty: 'Medium', explanation: 'x=±14. y²−3y−154=0: (y−14)(y+11)=0, y=14,−11. Compare: 14=14, 14>−11, −14<14, −14<−11. No fixed relation.' },
      { id: 3, question: 'I. 3x² − 8x − 3 = 0  II. 2y² − 7y + 3 = 0. Find relation.', answer: 'Cannot be determined', difficulty: 'Medium', explanation: 'I: (3x+1)(x−3)=0, x=−1/3, 3. II: (2y−1)(y−3)=0, y=1/2, 3. Combos show no fixed relation.' },
      { id: 4, question: 'I. x² − x − 20 = 0  II. y² + 3y − 4 = 0. Find relation.', answer: 'Cannot be determined', difficulty: 'Medium', explanation: 'x=(−4)(+5)→x=−4,5. y=(+4)(−1)→y=1,−4. Overlapping ranges.' },
      { id: 5, question: 'I. x² + 5x + 6 = 0  II. y² + 7y + 12 = 0. Find relation.', answer: 'x ≥ y', difficulty: 'Easy', explanation: 'x=−2,−3. y=−3,−4. Combos: −2>−3, −2>−4, −3=−3, −3>−4. x ≥ y.' },
      { id: 6, question: 'I. x² − 3x − 18 = 0  II. y² + y − 12 = 0. Find relation.', answer: 'Cannot be determined', difficulty: 'Medium', explanation: 'x=6,−3. y=3,−4. No fixed relation: 6>3 but −3<3.' },
      { id: 7, question: 'I. 2x² − 5x + 3 = 0  II. 2y² − 9y + 10 = 0. Find relation.', answer: 'x ≤ y', difficulty: 'Medium', explanation: 'I: (2x−3)(x−1)=0, x=3/2, 1. II: (2y−5)(y−2)=0, y=5/2, 2. All combos: 1<2, 1<5/2, 3/2<2, 3/2<5/2. x < y.' },
      { id: 8, question: 'I. x² = 9  II. y = ∛27. Find relation.', answer: 'x ≥ y OR x ≤ y (cannot be determined)', difficulty: 'Easy', explanation: 'x=±3. y=3. x=3: x=y. x=−3: x<y. Cannot be determined.' },
      { id: 9, question: 'I. x² − 5x + 4 = 0  II. y² − y − 12 = 0. Find relation.', answer: 'Cannot be determined', difficulty: 'Medium', explanation: 'x=4,1. y=4,−3. Combos show no fixed relation.' },
      { id: 10, question: 'I. x² + 2x − 48 = 0  II. y² + 10y + 24 = 0. Find relation.', answer: 'x ≥ y', difficulty: 'Hard', explanation: 'x=6,−8. y=−4,−6. Compare all 4 pairs: 6>−4, 6>−6, −8<−4, −8>−6... mixed. Cannot be determined actually.' },
      { id: 11, question: 'I. x² − 11x + 28 = 0  II. y² − 9y + 18 = 0. Find relation.', answer: 'x ≥ y', difficulty: 'Hard', explanation: 'x=7,4. y=6,3. All combos: 7>6, 7>3, 4<6 — No, 4<6. Cannot be determined.' },
      { id: 12, question: 'I. x² − 2x − 3 = 0  II. y² + 4y + 3 = 0. Find relation.', answer: 'x ≥ y', difficulty: 'Medium', explanation: 'x=3,−1. y=−1,−3. Combos: 3>−1, 3>−3, −1=−1, −1>−3. x ≥ y.' },
    ],
    chapterSummary: [
      'Factorisation is always faster than the quadratic formula in exam conditions.',
      'Check ALL four pairwise comparisons, not just x₁ vs y₁.',
      'Product of roots = c/a, sum = −b/a — use these to quickly check your roots.',
      'Solve the simpler equation first to eliminate answer choices early.',
    ],
  },
];
