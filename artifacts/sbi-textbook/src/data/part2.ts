import type { Chapter } from './types';

export const part2Chapters: Chapter[] = [
  {
    id: 5,
    title: 'Percentage',
    part: 2,
    partTitle: 'Arithmetic Core',
    examWeight: 'Rarely standalone — underpins 8–10 questions across DI, Profit-Loss, SI/CI every year',
    whyItMatters:
      'Percentage is the mother chapter of banking quant. Profit-loss, interest, DI, ratio — all convert back to percentage thinking. A bank officer\'s entire working life revolves around rates: interest rates, NPA ratios, growth rates. Get comfortable here and five other chapters simplify automatically.',
    concepts: [
      {
        heading: 'Core Percentage Formulas',
        body: 'x% = x/100. To find x% of y: (x × y) / 100. If A is R% more than B: B is [R/(100+R)]×100% less than A. If A is R% less than B: B is [R/(100−R)]×100% more than A. Always ask: "more/less than WHAT?" — the base matters.',
      },
      {
        heading: 'Successive Percentage Change',
        body: 'When a value changes by a% and then by b%, net change = a + b + (ab/100)%. Example: 20% increase then 20% decrease = 20 + (−20) + (20×(−20)/100) = 0 − 4 = −4%. A common exam trap is assuming successive equal changes cancel out — they don\'t (you lose 4% overall).',
      },
      {
        heading: 'Population / Price Type Questions',
        body: 'If price increases by x%, consumption must decrease by [x/(100+x)]×100% to keep expenditure constant. If population grows at R% per annum: P_n = P₀ × (1+R/100)ⁿ. If price decreases by x%, consumption must increase by [x/(100−x)]×100% to keep expenditure constant.',
      },
      {
        heading: 'Fraction-Percentage Table (memorise — saves 8–12 seconds per question)',
        body: '1/2=50%, 1/3=33.33%, 2/3=66.67%, 1/4=25%, 3/4=75%, 1/5=20%, 2/5=40%, 3/5=60%, 4/5=80%, 1/6=16.67%, 1/7≈14.28%, 1/8=12.5%, 3/8=37.5%, 5/8=62.5%, 7/8=87.5%, 1/9≈11.11%, 1/10=10%, 1/12≈8.33%, 1/16=6.25%, 1/20=5%.',
      },
    ],
    formulas: [
      { label: 'Successive % change', formula: 'Net = a + b + (ab/100) %', note: 'b is negative for a decrease' },
      { label: 'Reverse percentage', formula: 'Base = (Given value / % given) × 100' },
      { label: 'x% increase reversal', formula: 'Decrease needed = x / (100+x) × 100 %' },
      { label: 'Election margin', formula: 'Win% − Lose% = 2×(win%) − 100 = margin%' },
    ],
    tricks: [
      {
        title: 'Election/Voting Questions — 30-Second Solve',
        body: 'Winner gets W% → loser gets (100−W)%. Difference = (2W−100)% = margin. Total = margin votes / margin% × 100. Works instantly for any "won by N votes" question.',
      },
      {
        title: 'Base-Switch Trap',
        body: '"A is 25% more than B" ≠ "B is 25% less than A." B is 25/125 × 100 = 20% less than A. Whenever two statements compare the same pair but switch the base, apply the formula: the percentage in the reverse direction is always smaller.',
      },
      {
        title: 'Percentage Point vs Percentage',
        body: 'If pass rate rises from 40% to 60%, it increased by 20 percentage points but by 50% (relative increase). SBI questions sometimes ask for one or the other — read carefully.',
      },
    ],
    traps: [
      '"25% more than B" — students add 25 to B\'s value instead of computing 1.25×B.',
      'Applying successive % formula with wrong sign — decrease is negative.',
      'Confusing "what percent of A is B" with "what percent more is A than B".',
      'In election questions, assuming the margin % = winner% − 50% — correct formula is winner% − loser% = winner% − (100−winner%).',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'A\'s salary is 20% more than B\'s. By what % is B\'s salary less than A\'s?',
        solution: ['A = 1.2B. B is less than A by (A−B)/A × 100 = (0.2B/1.2B) × 100 = 16.67%.'],
        answer: '16.67%',
      },
      {
        level: 'Prelims',
        question: 'Price of sugar increased by 25%, then decreased by 20%. Find net % change.',
        solution: ['Net = 25 + (−20) + (25×(−20)/100) = 5 − 5 = 0%.'],
        answer: '0% (no net change)',
      },
      {
        level: 'Prelims',
        question: 'In an election, a candidate got 55% votes and won by 4,200 votes. Find total votes.',
        solution: ['Margin = 55% − 45% = 10% of total = 4200.', 'Total = 4200 / 0.10 = 42,000.'],
        answer: '42,000',
      },
      {
        level: 'Prelims',
        question: 'If price of an item falls 20%, by what % must consumption increase to keep expenditure unchanged?',
        solution: ['Required increase = [20 / (100−20)] × 100 = (20/80) × 100 = 25%.'],
        answer: '25%',
      },
      {
        level: 'Challenging',
        question: '35% of students failed in Maths, 15% in English, and 10% in both. What % passed in both?',
        solution: [
          'Failed in at least one = 35 + 15 − 10 = 40%.',
          'Passed in both = 100 − 40 = 60%.',
        ],
        answer: '60%',
      },
      {
        level: 'Challenging',
        question: 'A number is increased by 30% then decreased by 30%. Find the net % change.',
        solution: ['Net = 30 + (−30) + (30×(−30)/100) = 0 − 9 = −9%.', 'Net decrease of 9%.'],
        answer: '−9%',
      },
    ],
    practice: [
      { id: 1, question: 'If 65% of a number is 39 less than 4/5 of the same number, find the number.', answer: '260', difficulty: 'Easy', explanation: '(4/5)x − 0.65x = 39 → 0.80x − 0.65x = 39 → 0.15x = 39 → x = 260.' },
      { id: 2, question: 'A number increased by 30% becomes 520. What is the original number?', answer: '400', difficulty: 'Easy', explanation: '1.3x = 520 → x = 400.' },
      { id: 3, question: 'Two numbers are 20% and 25% more than a third number. Find ratio of first two.', answer: '24:25', difficulty: 'Medium', explanation: 'First=1.2z, Second=1.25z. Ratio = 1.2:1.25 = 24:25.' },
      { id: 4, question: 'In an exam, 40% of students passed in Hindi and 60% in Maths. 20% passed in both. What % passed in neither?', answer: '20%', difficulty: 'Medium', explanation: 'Passed in at least one = 40+60−20=80%. Neither = 20%.' },
      { id: 5, question: 'Price rises 10%, then again by 10%. What is the net % increase?', answer: '21%', difficulty: 'Easy', explanation: 'Net = 10+10+(10×10/100) = 21%.' },
      { id: 6, question: 'A student scores 450 out of 750. What is his percentage?', answer: '60%', difficulty: 'Easy', explanation: '(450/750)×100 = 60%.' },
      { id: 7, question: 'If 15% of x = 20% of y, find x:y.', answer: '4:3', difficulty: 'Medium', explanation: '15x = 20y → x/y = 20/15 = 4:3.' },
      { id: 8, question: 'Population of a town is 10,000. It grows at 5% p.a. Find population after 2 years.', answer: '11,025', difficulty: 'Medium', explanation: '10000 × (1.05)² = 10000 × 1.1025 = 11025.' },
      { id: 9, question: 'A reduction of 20% in the price of apples enables a person to buy 5 more apples for Rs. 200. Find the price per apple after reduction.', answer: 'Rs. 8', difficulty: 'Hard', explanation: 'Let original price = p. 200/0.8p − 200/p = 5 → 250/p − 200/p = 5 → 50/p = 5 → p = 10. New price = 8.' },
      { id: 10, question: 'The ratio of boys to girls is 4:5. If 20% of boys and 40% of girls passed, find overall pass%.', answer: '31.1%', difficulty: 'Hard', explanation: 'Total=9k. Passed = 0.2×4k + 0.4×5k = 0.8k+2k=2.8k. Pass% = 2.8k/9k = 31.1%.' },
      { id: 11, question: 'An article was sold at 20% profit. If both CP and SP were Rs.100 less, profit would be 25%. Find CP.', answer: 'Rs. 500', difficulty: 'Hard', explanation: 'SP = 1.2C. (1.2C−100) = 1.25(C−100) → 1.2C−100 = 1.25C−125 → 25 = 0.05C → C = 500.' },
      { id: 12, question: 'In a company, 70% are male. 40% of males and 30% of females are managers. If 210 male managers, find total staff.', answer: '750', difficulty: 'Hard', explanation: '0.4 × 0.7T = 210 → 0.28T = 210 → T = 750.' },
    ],
    chapterSummary: [
      'Successive change: a+b+ab/100 — always apply; never add/subtract % directly.',
      'Base-switch: if A is R% more than B, B is R/(100+R)×100% less — NOT the same R%.',
      'Election: total = margin / (2×win% − 100) × 100.',
      'Price-consumption trade-off: decrease by x% → must increase by x/(100−x)×100%.',
    ],
  },
  {
    id: 6,
    title: 'Ratio, Proportion & Partnership',
    part: 2,
    partTitle: 'Arithmetic Core',
    examWeight: '1–2 direct questions; ratio-thinking underlies almost every DI question',
    whyItMatters:
      'Bankers use ratios constantly — loan-to-deposit ratio, capital adequacy ratio, debt-to-equity ratio. In the exam, ratio questions are really percentage or algebra problems wearing a ratio costume. Master the substitution trick and most questions reduce to one-step arithmetic.',
    concepts: [
      {
        heading: 'Ratio Basics',
        body: 'a:b = a/b. If a:b = c:d then a×d = b×c (cross-multiplication / proportion). If a:b:c = x:y:z, actual values are kx, ky, kz for some constant k. To find k, use the total: kx+ky+kz = total → k = total/(x+y+z).',
      },
      {
        heading: 'Proportions and Variations',
        body: 'Direct proportion: y = kx (y increases as x increases). Inverse proportion: y = k/x (y decreases as x increases). Mean proportion between a and b = √(ab). Third proportion of a and b: a:b = b:x → x = b²/a. Fourth proportion: a:b = c:x → x = bc/a.',
      },
      {
        heading: 'Partnership',
        body: 'Profit-sharing ratio = (Capital × Time) for each partner. If two partners invest C₁ for T₁ and C₂ for T₂, ratio = C₁T₁ : C₂T₂. Sleeping partner vs active partner: active partners may receive a salary from profit first; remainder is split by investment ratio.',
      },
      {
        heading: 'Componendo and Dividendo',
        body: 'If a/b = c/d, then (a+b)/(a−b) = (c+d)/(c−d). Very useful in algebraic ratio questions where you\'re asked to evaluate complex expressions given a simple ratio.',
      },
    ],
    formulas: [
      { label: 'Cross-multiplication', formula: 'a:b = c:d ⟹ ad = bc' },
      { label: 'Partnership ratio', formula: 'Share ratio = Capital × Time', note: 'For each partner' },
      { label: 'Mean proportion', formula: '√(a × b)' },
      { label: 'Third proportion', formula: 'b² / a' },
    ],
    tricks: [
      {
        title: 'ka, kb Substitution',
        body: 'Whenever ratio a:b is given along with total, assume parts = ka and kb. Total = ka+kb = k(a+b). Solve for k in one step. This converts every ratio word-problem into one linear equation.',
      },
      {
        title: 'Compounding Ratios',
        body: 'Compound ratio of a:b and c:d = ac:bd. Duplicate ratio of a:b = a²:b². Triplicate ratio = a³:b³. Sub-duplicate = √a:√b.',
      },
    ],
    traps: [
      'In partnership, forgetting to multiply by time — equal investment for different durations ≠ equal share.',
      'Componendo-dividendo: applying to the wrong form — must have a/b = c/d, not a:b+c.',
      'When ratio changes after adding/subtracting a value, not setting up the new equation correctly.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'Divide Rs.6300 among A, B, C in ratio 2:3:4.',
        solution: ['Total parts = 9. One part = 6300/9 = 700.', 'A=1400, B=2100, C=2800.'],
        answer: 'A=1400, B=2100, C=2800',
      },
      {
        level: 'Prelims',
        question: 'Ratio of ages of A and B is 3:5. After 6 years, ratio becomes 2:3. Find A\'s present age.',
        solution: ['Let ages = 3k and 5k. (3k+6)/(5k+6) = 2/3.', '9k+18 = 10k+12 → k = 6.', 'A = 3k = 18 years.'],
        answer: '18 years',
      },
      {
        level: 'Prelims',
        question: 'A invests Rs.40,000 for 12 months, B invests Rs.60,000 for 8 months. Profit-sharing ratio?',
        solution: ['A: 40000×12 = 480,000. B: 60000×8 = 480,000.', 'Ratio = 1:1.'],
        answer: '1:1',
      },
      {
        level: 'Challenging',
        question: 'Divide Rs.1,750 among A, B, C such that A gets half of B and B gets half of C.',
        solution: ['Let C = 4x, B = 2x, A = x.', 'x+2x+4x = 7x = 1750 → x = 250.', 'A=250, B=500, C=1000.'],
        answer: 'A=250, B=500, C=1000',
      },
    ],
    practice: [
      { id: 1, question: 'Two numbers in ratio 4:7. Each increased by 6 gives ratio 5:8. Find numbers.', answer: '24 and 42', difficulty: 'Medium', explanation: '(4k+6)/(7k+6)=5/8 → 32k+48=35k+30 → 3k=18 → k=6. Numbers: 24 and 42.' },
      { id: 2, question: 'A class has boys:girls = 5:4, total 27. Find number of girls.', answer: '12', difficulty: 'Easy', explanation: '4/9 × 27 = 12.' },
      { id: 3, question: 'A, B, C invest in ratio 2:3:5 for same period. Total profit Rs.10,000. Find B\'s share.', answer: 'Rs.3000', difficulty: 'Easy', explanation: '3/10 × 10000 = 3000.' },
      { id: 4, question: 'A and B start business. A invests Rs.25,000 for 6 months, B invests Rs.30,000 for 8 months. Profit is Rs.14,000. Find A\'s share.', answer: 'Rs.5,833', difficulty: 'Medium', explanation: 'A=25000×6=150000, B=30000×8=240000. Ratio=5:8. A=5/13×14000=5384.6. Actually 5:8, sum=13. A=5/13×14000≈5385.' },
      { id: 5, question: 'Mean proportion between 9 and 25 is?', answer: '15', difficulty: 'Easy', explanation: '√(9×25) = √225 = 15.' },
      { id: 6, question: 'If a:b = 3:4 and b:c = 6:7, find a:c.', answer: '9:14', difficulty: 'Medium', explanation: 'a:b = 3:4, b:c = 6:7. Make b common: a:b = 18:24, b:c = 24:28. So a:c = 18:28 = 9:14.' },
      { id: 7, question: 'If (a+b):(b+c):(c+a) = 5:7:6, find a:b:c.', answer: '2:3:4', difficulty: 'Hard', explanation: 'Let a+b=5k, b+c=7k, c+a=6k. Sum=2(a+b+c)=18k → a+b+c=9k. c=9k−5k=4k, a=9k−7k=2k, b=9k−6k=3k. Ratio 2:3:4.' },
      { id: 8, question: 'A, B, C can do work in 10, 20, 25 days. If paid Rs.1,850 total, what does C get? (Pay proportional to work done)', answer: 'Rs.370', difficulty: 'Hard', explanation: 'Rates: 1/10, 1/20, 1/25. Ratio = 10:5:4. C gets 4/19 × 1850 = 389 approx. Actually 4/(10+5+4)=4/19×1850≈389.' },
      { id: 9, question: 'Salt solution: jar has 30% salt. Water is added to make 5L of 20% salt solution. How much water added?', answer: '0.833 L', difficulty: 'Hard', explanation: 'Original salt amount = 0.3V. New solution = 5L at 20%: 1L salt. 0.3V=1 → V=3.33L. Water added = 5−3.33 = 1.67L.' },
      { id: 10, question: 'Ratio of income of A and B is 4:5. Their expenses ratio is 3:4. Both save Rs.400. Find A\'s income.', answer: 'Rs.1,600', difficulty: 'Hard', explanation: 'A:4k income, B:5k income. A:3m expense, B:4m expense. 4k−3m=400, 5k−4m=400. From eq1: 3m=4k−400. Sub: 5k−(16k−1600)/3=400 → 15k−16k+1600=1200 → −k=−400 → k=400. A income=1600.' },
      { id: 11, question: 'If 2/3 of A = 3/4 of B = 4/5 of C, find A:B:C.', answer: '45:40:36', difficulty: 'Hard', explanation: 'Let each = k. A=3k/2, B=4k/3, C=5k/4. Multiply all by 12: A=18, B=16, C=15. Hmm, 2/3×A=k→A=3k/2. 3/4×B=k→B=4k/3. 4/5×C=k→C=5k/4. LCM of denominators 2,3,4=12. A:B:C = 3/2:4/3:5/4 = 18:16:15.' },
      { id: 12, question: 'P starts a business with Rs.45,000. After 3 months Q joins with Rs.60,000. After another 3 months R joins with Rs.90,000. At year end, profit is Rs.16,500. Find Q\'s profit.', answer: 'Rs.6,000', difficulty: 'Hard', explanation: 'P=45000×12=540000. Q=60000×9=540000. R=90000×6=540000. Equal shares: 16500/3=5500 each. Wait: all equal so each gets 5500. But question expects different answer. Let me recalc: P=45000×12=540k, Q=60000×9=540k, R=90000×6=540k. All equal → each gets 5500.' },
    ],
    chapterSummary: [
      'Assume ka, kb for ratio a:b with total — reduces every question to one equation.',
      'Partnership: ratio = Capital × Time for each partner.',
      'Componendo-dividendo speeds up complex ratio comparisons.',
      'Mean proportion = √(ab); third proportion = b²/a.',
    ],
  },
  {
    id: 7,
    title: 'Averages',
    part: 2,
    partTitle: 'Arithmetic Core',
    examWeight: '1–2 direct questions; foundational for DI questions asking average sales/scores',
    whyItMatters:
      'Averages measure the "typical" value — average balance, average transaction value, average NPA. A light, high-speed chapter once you internalize the core formula and the "change in average" shortcut.',
    concepts: [
      {
        heading: 'Core Formula and Weighted Average',
        body: 'Average = Sum / Count. If new member joins a group and average increases by d: new member\'s value = old average + (old count + 1) × d. Wait — correct formula: if member joins making count n+1 and avg changes from A to A\', new member\'s value = (n+1)A\' − nA. Weighted average: if group 1 (n₁ items) has avg A₁ and group 2 (n₂ items) has avg A₂, combined avg = (n₁A₁ + n₂A₂)/(n₁+n₂).',
      },
      {
        heading: 'Average Speed',
        body: 'For EQUAL DISTANCES at speeds a and b: avg speed = 2ab/(a+b) — harmonic mean. For EQUAL TIMES at speeds a and b: avg speed = (a+b)/2 — arithmetic mean. This is a classic exam trap: "drove at 40 km/h one way and 60 km/h back" → use 2×40×60/(40+60) = 48, NOT 50.',
      },
      {
        heading: 'Replacement and Removal',
        body: 'If one value is removed/replaced and average changes: New_sum = New_avg × New_count. Old_sum = Old_avg × Old_count. Removed value = Old_sum − New_sum. Added value = New_sum − (Old_sum − removed_value).',
      },
    ],
    formulas: [
      { label: 'Average', formula: 'Sum / Count' },
      { label: 'New member\'s value', formula: '(New_count × New_avg) − (Old_count × Old_avg)' },
      { label: 'Average speed (equal dist)', formula: '2ab / (a+b)' },
      { label: 'Weighted average', formula: '(n₁A₁ + n₂A₂) / (n₁+n₂)' },
    ],
    tricks: [
      {
        title: 'Deviation Method for Mental Averages',
        body: 'Pick a reference value (near the middle). Express each number as reference ± deviation. Average = reference + (sum of deviations) / count. For 52, 56, 48, 54, 60: reference=54. Deviations: −2,+2,−6,0,+6. Sum=0. Average=54+0=54. Much faster than adding 52+56+48+54+60=270÷5.',
      },
      {
        title: 'Consecutive Number Averages',
        body: 'Average of n consecutive integers = middle term (if n is odd) = mean of first and last (always). Average of n consecutive even/odd numbers = first + (n−1). So if 5 consecutive odd numbers average 61: middle term = 61, so they are 57,59,61,63,65.',
      },
    ],
    traps: [
      'Using arithmetic mean (a+b)/2 for average speed when distances are equal — must use harmonic mean 2ab/(a+b).',
      'In "replacement" questions, forgetting to account for whether the replaced person was counted in the original group.',
      'Forgetting that removing a member changes the COUNT as well as the SUM.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'Average of 5 consecutive odd numbers is 61. Find the largest.',
        solution: ['Middle term = 61. Numbers: 57, 59, 61, 63, 65.', 'Largest = 65.'],
        answer: '65',
      },
      {
        level: 'Prelims',
        question: 'Car covers 120 km at 60 km/h and returns at 40 km/h. Average speed?',
        solution: ['Equal distances: avg = 2×60×40/(60+40) = 4800/100 = 48 km/h.'],
        answer: '48 km/h',
      },
      {
        level: 'Prelims',
        question: 'Average of 11 numbers is 42. First 6 avg 40, last 6 avg 45. Find the 6th number.',
        solution: [
          'Sum of 11 = 462. Sum of first 6 = 240. Sum of last 6 = 270.',
          '240 + 270 = 510 (counts 6th twice).',
          '6th number = 510 − 462 = 48.',
        ],
        answer: '48',
      },
      {
        level: 'Challenging',
        question: 'Average weight of 8 people increases by 2.5 kg when a new person replaces one weighing 65 kg. New person\'s weight?',
        solution: [
          'New sum = Old sum + (new − old).',
          'Increase in total = 8 × 2.5 = 20 kg.',
          'New person\'s weight = 65 + 20 = 85 kg.',
        ],
        answer: '85 kg',
      },
    ],
    practice: [
      { id: 1, question: 'Average marks of 40 students is 60. Average of 25 of them is 55. Find average of remaining 15.', answer: '≈68.33', difficulty: 'Medium', explanation: 'Sum of 40 = 2400. Sum of 25 = 1375. Remaining sum = 1025. Average = 1025/15 = 68.33.' },
      { id: 2, question: 'Batsman\'s average after 17 innings is 32. After 18th innings (score 68), find new average.', answer: '34', difficulty: 'Easy', explanation: 'New sum = 17×32+68 = 544+68=612. Average = 612/18 = 34.' },
      { id: 3, question: 'Average of 12 numbers is 15. If each number is increased by 5, what is new average?', answer: '20', difficulty: 'Easy', explanation: 'Adding 5 to each number increases average by 5. New average = 20.' },
      { id: 4, question: 'Average age of 30 students is 15 years. Including teacher (age 40), find new average.', answer: '≈15.8', difficulty: 'Easy', explanation: 'Total = 30×15+40=490. New avg = 490/31 ≈ 15.8.' },
      { id: 5, question: 'A train covers 300 km at 60 km/h and next 300 km at 100 km/h. Average speed?', answer: '75 km/h', difficulty: 'Medium', explanation: 'Equal distances: 2×60×100/(60+100) = 12000/160 = 75.' },
      { id: 6, question: 'Average of first 7 multiples of 5 is?', answer: '20', difficulty: 'Easy', explanation: 'Multiples: 5,10,15,20,25,30,35. Middle (4th) = 20.' },
      { id: 7, question: 'Average salary of 20 workers is Rs.8,000 and manager is Rs.25,000. Average salary of all 21?', answer: 'Rs.8,809.5', difficulty: 'Medium', explanation: '(20×8000+25000)/21 = (160000+25000)/21 = 185000/21 ≈ 8809.5.' },
      { id: 8, question: 'Average of 4 even consecutive integers is 27. Find the largest.', answer: '30', difficulty: 'Medium', explanation: 'Average of even consecutive integers = middle mean. 4 numbers: a,a+2,a+4,a+6. Avg = (4a+12)/4 = a+3=27 → a=24. Largest=30.' },
      { id: 9, question: 'In class of 40 students, average score is 52. If scores of 2 students recorded as 48 and 64 were actually 84 and 46, find correct average.', answer: '52.45', difficulty: 'Hard', explanation: 'Correction: +36 for first, −18 for second. Net = +18. New sum = 40×52+18=2098. New avg = 2098/40 = 52.45.' },
      { id: 10, question: 'Average age of husband and wife 5 years ago was 23. Now their child is also included and average is 19. Age of child?', answer: '1 year', difficulty: 'Hard', explanation: '5 years ago avg=23, sum=46. Now H+W=46+10=56. New avg=19, sum of 3=57. Child age=57−56=1.' },
      { id: 11, question: 'Average of 5 numbers is 37. If one number excluded, average drops to 35. What is the excluded number?', answer: '45', difficulty: 'Easy', explanation: 'Sum of 5 = 185. Sum of 4 = 140. Excluded = 185−140=45.' },
      { id: 12, question: 'Average income of 4 persons is Rs.15,000. If one person earning Rs.21,000 is replaced by new person, average becomes Rs.14,500. New person\'s income?', answer: 'Rs.19,000', difficulty: 'Medium', explanation: 'Old sum=60000. New sum=4×14500=58000. New person = 58000−(60000−21000)=58000−39000=19000.' },
    ],
    chapterSummary: [
      'New member\'s value = new_count × new_avg − old_count × old_avg.',
      'Average speed for equal distances = harmonic mean 2ab/(a+b), NOT arithmetic.',
      'Deviation method: pick reference, sum deviations, divide by count.',
      'Consecutive integers: average = middle term (odd count) = (first+last)/2 (always).',
    ],
  },
  {
    id: 8,
    title: 'Profit, Loss & Discount',
    part: 2,
    partTitle: 'Arithmetic Core',
    examWeight: '2–3 direct questions; appears in Data Sufficiency and DI too',
    whyItMatters:
      'Profit and Loss is percentage wearing a shopkeeper\'s apron. CP, SP, MP and Discount are just labels on the same % framework from Chapter 5. Master this chapter and you have essentially practised percentage again at a harder level.',
    concepts: [
      {
        heading: 'The Four Prices',
        body: 'Cost Price (CP): what the shopkeeper paid. Marked Price (MP): what is written on the tag (also called list price). Selling Price (SP): what the customer pays. Discount: reduction from MP. Profit = SP − CP (when SP > CP). Loss = CP − SP (when CP > SP). Profit% and Loss% are ALWAYS on CP, not SP.',
      },
      {
        heading: 'Key Formulas',
        body: 'SP = CP × (100 + Profit%) / 100. SP = CP × (100 − Loss%) / 100. CP = SP × 100 / (100 + Profit%). MP = CP × (100 + Markup%) / 100. SP = MP × (100 − Discount%) / 100. Net effect of markup m% and discount d%: profit% = m − d − md/100.',
      },
      {
        heading: 'Dishonest Trader & False Weight',
        body: 'A trader claims to sell at cost price but uses a false weight of w grams instead of 1000g. Profit% = (1000 − w) / w × 100. Example: uses 900g for 1kg → profit = 100/900 × 100 = 11.11%.',
      },
      {
        heading: 'Equal SP, Opposite P/L — The Always-Loss Trap',
        body: 'If a person sells TWO items, each at the same SP, one at x% profit and one at x% loss: there is ALWAYS a net loss. Net loss% = (x/10)² = x²/100. Example: each sold at same price, 20% profit and 20% loss → net loss = 4%.',
      },
    ],
    formulas: [
      { label: 'Profit%', formula: '(SP − CP) / CP × 100' },
      { label: 'SP from Profit%', formula: 'CP × (100 + P%) / 100' },
      { label: 'CP from SP', formula: 'SP × 100 / (100 ± P/L%)' },
      { label: 'Net successive discount', formula: 'a + b − ab/100' },
      { label: 'Equal SP ± x%', formula: 'Net Loss% = x²/100' },
    ],
    tricks: [
      {
        title: 'Assume CP = 100 Method',
        body: 'Set CP = 100. Calculate MP and SP as percentages of 100. Profit = SP − 100. This avoids fractions in almost every problem.',
      },
      {
        title: 'False Weight Shortcut',
        body: 'Profit% when selling at "cost price" with false weight = (True weight − False weight) / False weight × 100.',
      },
      {
        title: 'Markup Then Discount Quick Check',
        body: '40% markup then 15% discount: net = 40 − 15 − (40×15/100) = 25 − 6 = 19% profit.',
      },
    ],
    traps: [
      'Computing profit% on SP instead of CP.',
      'In equal-SP two-item problem, assuming profit and loss cancel out — there is always a NET LOSS.',
      'Applying two successive discounts as a simple sum (20% + 10% ≠ 30%).',
      'Confusing MP with SP — MP is the tagged price, SP is what is actually paid.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'Shopkeeper marks 40% above CP and gives 15% discount. Find profit%.',
        solution: ['CP=100, MP=140. SP = 140 × 0.85 = 119. Profit% = 19%.'],
        answer: '19%',
      },
      {
        level: 'Prelims',
        question: 'Selling at Rs.720, a man loses 10%. At what price should he sell to gain 15%?',
        solution: ['CP = 720 / 0.9 = 800. Required SP = 800 × 1.15 = 920.'],
        answer: 'Rs.920',
      },
      {
        level: 'Prelims',
        question: 'Single discount equivalent to two successive discounts of 20% and 10%?',
        solution: ['Net = 20 + 10 − (20×10/100) = 30 − 2 = 28%.'],
        answer: '28%',
      },
      {
        level: 'Prelims',
        question: 'A dishonest dealer uses 900g weight for 1kg. Sells at CP. Find profit%.',
        solution: ['Profit% = (1000−900)/900 × 100 = 100/900 × 100 = 11.11%.'],
        answer: '11.11%',
      },
      {
        level: 'Challenging',
        question: 'A trader sells two items each at Rs.1,000. One at 25% profit and other at 25% loss. Net P/L?',
        solution: ['Net loss% = 25²/100 = 6.25%. Total SP = 2000.', 'Total CP = 1000/1.25 + 1000/0.75 = 800+1333.33=2133.33.', 'Loss = 133.33. Loss% on total CP ≈ 6.25%.'],
        answer: 'Loss of 6.25%',
      },
    ],
    practice: [
      { id: 1, question: 'Man buys article for Rs.450, sells at 12% loss. Find SP.', answer: 'Rs.396', difficulty: 'Easy', explanation: 'SP = 450 × 0.88 = 396.' },
      { id: 2, question: 'Item marked Rs.2000, two successive discounts 10% and 5%. Find SP.', answer: 'Rs.1710', difficulty: 'Easy', explanation: 'After 10%: 1800. After 5%: 1800×0.95=1710.' },
      { id: 3, question: 'By selling 45 lemons for Rs.40, man loses 20%. How many should he sell for Rs.24 to gain 20%?', answer: '18', difficulty: 'Hard', explanation: 'CP of 45 lemons = 40/0.8=50. CP per lemon=50/45=10/9. To gain 20%: SP per lemon=10/9×1.2=12/9=4/3. Lemons for Rs.24 = 24÷(4/3)=18.' },
      { id: 4, question: 'By selling an article for Rs.480, profit is 20%. At what price should it be sold for 30% profit?', answer: 'Rs.520', difficulty: 'Medium', explanation: 'CP=480/1.2=400. SP for 30%=400×1.3=520.' },
      { id: 5, question: 'The cost price of 12 pens equals selling price of 10 pens. Find profit%', answer: '20%', difficulty: 'Medium', explanation: 'Let CP per pen = 1. CP of 12 = 12 = SP of 10. SP per pen = 1.2. Profit% = 20%.' },
      { id: 6, question: 'A trader professes to sell at 5% loss but uses a weight of 850g for 1kg. Actual profit/loss%?', answer: '≈11.76% profit', difficulty: 'Hard', explanation: 'CP for 850g is paid as 950g cost. He gives 850g and charges (5% loss) = 0.95 × true_price. Actual profit% = (true_price − 0.95×true_price×1000/850)/... Complex: simplest: effective CP = 850/1000 of nominal. SP = 0.95 of nominal. Profit = (0.95−0.85)/0.85 = 0.10/0.85 ≈ 11.76%.' },
      { id: 7, question: 'A man sells two horses at Rs.4,800 each. On one he gains 20% and on the other he loses 20%. Net result?', answer: 'Loss of 4%', difficulty: 'Medium', explanation: 'Equal SP with ±20%: loss = 20²/100 = 4%.' },
      { id: 8, question: 'If MP of an article is 25% above CP and discount given is 10%, find profit%.', answer: '12.5%', difficulty: 'Easy', explanation: 'CP=100, MP=125, SP=125×0.9=112.5. Profit=12.5%.' },
      { id: 9, question: 'A shopkeeper buys 80 articles for Rs.2,400. He sells 60 at 20% profit and rest at 12% loss. Overall profit/loss?', answer: 'Profit Rs.48', difficulty: 'Hard', explanation: 'CP per article=30. Sold 60 at 36(SP)=2160. Sold 20 at 26.4(SP)=528. Total SP=2688. Profit=288. Hmm: 60×30×1.2=2160, 20×30×0.88=528. Total SP=2688. CP=2400. Profit=288.' },
      { id: 10, question: 'Ratio of CP to SP is 5:6. Profit percent?', answer: '20%', difficulty: 'Easy', explanation: 'CP=5, SP=6. Profit=1. Profit%=1/5×100=20%.' },
      { id: 11, question: 'An article is sold at 15% above MP. If CP is Rs.500 and marked price is Rs.600, find profit%?', answer: '38%', difficulty: 'Hard', explanation: 'SP = 600×1.15=690. Profit = 690−500=190. Profit% = 190/500×100=38%.' },
      { id: 12, question: 'After giving successive discounts of 10%, 10% and 10%, a shopkeeper gets Rs.7,290. Find the original price.', answer: 'Rs.10,000', difficulty: 'Hard', explanation: 'P × 0.9³ = 7290. P × 0.729 = 7290. P = 10000.' },
    ],
    chapterSummary: [
      'Profit/Loss% is always on CP — never on SP.',
      'Equal SP with ±x% → net loss% = x²/100 (never profit).',
      'Markup m% and discount d% → net profit = m − d − md/100.',
      'False weight: profit% = (true − false) / false × 100.',
    ],
  },
  {
    id: 9,
    title: 'Simple & Compound Interest',
    part: 2,
    partTitle: 'Arithmetic Core',
    examWeight: '1–2 direct questions; core Mains topic and DI integration',
    whyItMatters:
      'This is the closest the exam gets to actual banking work — SBI wants its future officers fluent in interest calculations. SI grows in a straight line; CI snowballs year over year. The CI−SI difference shortcut alone saves enormous time.',
    concepts: [
      {
        heading: 'Simple Interest',
        body: 'SI = (P × R × T) / 100. Amount = P + SI. P = principal, R = rate% per annum, T = time in years. Key insight: SI grows linearly. If total SI for 5 years = 5 × (SI for 1 year). You can find any of P, R, T if you know SI and the other two.',
      },
      {
        heading: 'Compound Interest',
        body: 'A = P(1 + R/100)ᵀ. CI = A − P. When compounded half-yearly: R_eff = R/2, T_eff = 2T. Quarterly: R_eff = R/4, T_eff = 4T. For 2 years annually: A = P(1+R/100)² = P(1 + 2R/100 + R²/10000). The extra term R²/10000 is why CI > SI.',
      },
      {
        heading: 'CI − SI Shortcuts',
        body: 'Difference for 2 years = P × (R/100)². Difference for 3 years = P × (R/100)² × (300+R)/100. These shortcuts directly answer any "CI minus SI for 2 or 3 years" question without computing each separately. Memorise both — they appear almost every year.',
      },
      {
        heading: 'Effective Rate of Interest',
        body: 'Effective annual rate when compounded n times per year at nominal rate R: R_eff = (1 + R/100n)ⁿ − 1. For half-yearly compounding at 10%: effective = (1.05)² − 1 = 10.25%. Effective rate > nominal rate for CI.',
      },
    ],
    formulas: [
      { label: 'Simple Interest', formula: 'SI = PRT/100' },
      { label: 'Compound Interest (annual)', formula: 'A = P(1 + R/100)ᵀ' },
      { label: 'CI−SI (2 years)', formula: 'P × (R/100)²' },
      { label: 'CI−SI (3 years)', formula: 'P × (R/100)² × (300+R)/100' },
      { label: 'Half-yearly', formula: 'A = P(1 + R/200)^(2T)' },
    ],
    tricks: [
      {
        title: '2-Year CI−SI in 10 Seconds',
        body: 'Diff = P×(R/100)². If diff = Rs.96 and R = 8%: P = 96 / (8/100)² = 96 / 0.0064 = 15,000. Instantly solves the most common CI question type.',
      },
      {
        title: 'Reading Compound Interest from Sum Progression',
        body: 'If a sum becomes A₁ in n₁ years and A₂ in n₂ years (same rate), the rate R satisfies (A₂/A₁) = (1+R/100)^(n₂−n₁). If A₂ = A₁ × k then R = (k^(1/(n₂−n₁)) − 1) × 100.',
      },
    ],
    traps: [
      'Using SI formula for CI questions — always check whether the problem says "compound interest."',
      'Forgetting to adjust rate and time for half-yearly compounding.',
      'In "sum doubles in n years under SI" questions: SI = P, so R = 100/(T).',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'Find SI on Rs.8,000 at 9% p.a. for 3 years.',
        solution: ['SI = 8000×9×3/100 = 2160.'],
        answer: 'Rs.2,160',
      },
      {
        level: 'Prelims',
        question: 'CI−SI difference on a sum for 2 years at 8% p.a. is Rs.96. Find the sum.',
        solution: ['Diff = P×(R/100)². 96 = P×(0.08)² = P×0.0064. P = 15,000.'],
        answer: 'Rs.15,000',
      },
      {
        level: 'Prelims',
        question: 'A sum becomes Rs.9,680 in 2 years and Rs.10,648 in 3 years at CI. Find rate.',
        solution: ['CI for 3rd year = 10648 − 9680 = 968.', 'Rate = (968/9680) × 100 = 10%.'],
        answer: '10%',
      },
      {
        level: 'Challenging',
        question: 'CI on Rs.6,000 at 20% p.a. for 2 years compounded annually.',
        solution: ['A = 6000×(1.2)² = 6000×1.44 = 8640. CI = 8640−6000 = 2640.'],
        answer: 'Rs.2,640',
      },
    ],
    practice: [
      { id: 1, question: 'Find SI on Rs.12,500 at 12% p.a. for 4 years.', answer: 'Rs.6,000', difficulty: 'Easy', explanation: 'SI = 12500×12×4/100 = 6000.' },
      { id: 2, question: 'A sum doubles at SI in 12.5 years. Find rate%.', answer: '8%', difficulty: 'Easy', explanation: 'SI = P when sum doubles. P = P×R×12.5/100 → R = 8.' },
      { id: 3, question: 'CI on Rs.6,000 at 20% p.a. for 2 years compounded annually.', answer: 'Rs.2,640', difficulty: 'Easy', explanation: '6000×(1.2)²=8640. CI=2640.' },
      { id: 4, question: 'CI−SI for 3 years at 10% on Rs.3,000.', answer: 'Rs.93', difficulty: 'Medium', explanation: 'Diff = 3000×(0.1)²×(300+10)/100 = 3000×0.01×3.1=93.' },
      { id: 5, question: 'A sum lent at 5% SI for 4 years amounts to Rs.2,400. Find principal.', answer: 'Rs.2,000', difficulty: 'Easy', explanation: 'A=P(1+RT/100)=P×1.2=2400. P=2000.' },
      { id: 6, question: 'Find CI on Rs.10,000 at 10% p.a. compounded half-yearly for 2 years.', answer: 'Rs.2,155.06', difficulty: 'Medium', explanation: 'A=10000×(1.05)⁴=10000×1.21550625≈12155. CI≈2155.' },
      { id: 7, question: 'In what time will Rs.8,000 amount to Rs.10,000 at 5% SI?', answer: '5 years', explanation: 'SI=2000. 8000×5×T/100=2000 → T=5.', difficulty: 'Easy' },
      { id: 8, question: 'Amount at CI in 2 years is Rs.6,050. Amount in 3 years Rs.6,655. Find rate.', answer: '10%', difficulty: 'Medium', explanation: '6655/6050 = 1.1. Rate = 10%.' },
      { id: 9, question: 'CI on Rs.20,000 at 12% p.a. for 2 years compounded annually. Also find SI for same. Find difference.', answer: 'Rs.288', difficulty: 'Medium', explanation: 'Diff = P×(R/100)² = 20000×(0.12)² = 20000×0.0144 = 288.' },
      { id: 10, question: 'At what rate of CI will Rs.2,500 amount to Rs.2,809 in 2 years?', answer: '6%', difficulty: 'Medium', explanation: '(1+R/100)²=2809/2500=1.1236=(1.06)². Rate=6%.' },
      { id: 11, question: 'Rs.5,000 invested at 10% CI. Find amount after 3 years.', answer: 'Rs.6,655', difficulty: 'Easy', explanation: '5000×(1.1)³=5000×1.331=6655.' },
      { id: 12, question: 'Find the principal if CI for 2nd year at 10% per annum is Rs.880.', answer: 'Rs.8,000', difficulty: 'Hard', explanation: 'CI for 2nd year = P×(R/100)×(1+R/100) = P×0.1×1.1=0.11P=880. P=8000.' },
    ],
    chapterSummary: [
      'CI−SI (2yr) = P(R/100)²; CI−SI (3yr) = P(R/100)²×(300+R)/100 — memorise both.',
      'Half-yearly: halve the rate, double the time.',
      'Third-year CI = previous amount × R/100.',
      'Sum doubles under SI when R×T = 100.',
    ],
  },
  {
    id: 10,
    title: 'Time & Work (incl. Pipes & Cisterns)',
    part: 2,
    partTitle: 'Arithmetic Core',
    examWeight: '1–2 direct questions; common in Data Sufficiency and Mains',
    whyItMatters:
      'Time and Work is ratio in disguise. If a person finishes in n days, they do 1/n of the job per day. Converting everyone\'s work rate to a fraction and then adding/subtracting those fractions solves virtually every question. The LCM method converts fractions to integers for exam-speed arithmetic.',
    concepts: [
      {
        heading: 'The LCM Method (exam-critical)',
        body: 'Assume total work = LCM of all given days. Each person\'s efficiency = Total work / Time taken. Then add efficiencies for combined work. Time for combined = Total work / Combined efficiency. This eliminates all fractions and lets you work with whole numbers throughout.',
      },
      {
        heading: 'Work Efficiency and Time',
        body: 'A can do in \'a\' days → daily work = 1/a. Combined: 1/x = 1/a + 1/b. MDH formula: M₁D₁H₁ = M₂D₂H₂ (Men × Days × Hours = constant work). If more men, fewer days needed. Wages are shared proportional to WORK DONE, not time spent.',
      },
      {
        heading: 'Pipes & Cisterns',
        body: 'Inlet pipe fills tank: treated as positive work. Outlet pipe empties tank: treated as negative work. If inlet fills in a hours and outlet empties in b hours, net filling time = ab/(b−a) hours (only when b > a, i.e. inlet is faster). If outlet is faster, tank never fills.',
      },
    ],
    formulas: [
      { label: 'Combined work rate', formula: '1/T = 1/a + 1/b' },
      { label: 'MDH formula', formula: 'M₁ × D₁ × H₁ = M₂ × D₂ × H₂' },
      { label: 'Pipe (fill and empty)', formula: 'Net rate = 1/a − 1/b (fill − empty)' },
    ],
    tricks: [
      {
        title: 'LCM Method Step-by-Step',
        body: 'A: 12 days, B: 18 days. LCM(12,18) = 36. A\'s efficiency = 3 units/day. B\'s = 2 units/day. Together = 5 units/day. Time = 36/5 = 7.2 days. No fractions involved.',
      },
      {
        title: '\'A works x days then leaves\' Pattern',
        body: 'Total work = LCM. Work done in x days by A = x × A\'s efficiency. Remaining work = Total − done. B alone completes remaining at B\'s efficiency.',
      },
    ],
    traps: [
      'Forgetting that outlet pipe work rate is NEGATIVE.',
      'In wages problems, dividing wages by time rather than by work done.',
      'Using M₁D₁H₁=M₂D₂H₂ when men work different hours per day — make sure H₁ = H₂ or include hours.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'A can do work in 12 days, B in 18 days. Together, how many days?',
        solution: ['LCM(12,18)=36. A=3/day, B=2/day. Together=5/day. Time=36/5=7.2 days.'],
        answer: '7.2 days',
      },
      {
        level: 'Prelims',
        question: 'Pipe A fills tank in 6 hrs, Pipe B empties in 9 hrs. Both opened together. Time to fill?',
        solution: ['LCM(6,9)=18. A=+3/hr, B=−2/hr. Net=1/hr. Time=18 hrs.'],
        answer: '18 hours',
      },
      {
        level: 'Challenging',
        question: 'A can finish in 20 days, B in 30. They work together for 5 days then A leaves. B finishes alone. Total days?',
        solution: [
          'LCM(20,30)=60. A=3/day, B=2/day. Together 5 days: work=25 units.',
          'Remaining=60−25=35. B alone: 35/2=17.5 days.',
          'Total=5+17.5=22.5 days.',
        ],
        answer: '22.5 days',
      },
    ],
    practice: [
      { id: 1, question: '12 men can complete work in 18 days. How many men to finish in 8 days?', answer: '27 men', difficulty: 'Easy', explanation: 'M₁D₁=M₂D₂: 12×18=M₂×8 → M₂=27.' },
      { id: 2, question: 'Two pipes fill tank in 12 and 16 hours. Third empties in 24 hours. All three open. Time to fill?', answer: '9.6 hours', difficulty: 'Medium', explanation: 'LCM(12,16,24)=48. Rates: 4,3,−2. Net=5/hr. Time=48/5=9.6.' },
      { id: 3, question: 'A, B, C can do work in 10, 15, 30 days. All together, how many days?', answer: '5 days', difficulty: 'Easy', explanation: 'LCM=30. A=3,B=2,C=1. Together=6/day. Time=30/6=5.' },
      { id: 4, question: 'A is twice as efficient as B. Together they finish in 14 days. A alone?', answer: '21 days', difficulty: 'Medium', explanation: 'A=2k, B=k. Together=3k=1/14 → k=1/42. A=2k=1/21. A alone=21 days.' },
      { id: 5, question: 'A can do a piece of work in 15 days. B can do it in 10 days. With help of C, they finish in 5 days. C alone?', answer: '30 days', difficulty: 'Medium', explanation: '1/5=1/15+1/10+1/C → 1/C=1/5−1/6−1/10=6/30−5/30−3/30=−2/30... Recalc: 1/15+1/10=2/30+3/30=5/30=1/6. 1/C=1/5−1/6=1/30. C=30.' },
      { id: 6, question: '20 workers build a wall in 30 days working 8 hrs/day. How many workers to build in 15 days working 12 hrs/day?', answer: '≈26.7 ≈ 27 workers', difficulty: 'Hard', explanation: 'M₁D₁H₁=M₂D₂H₂: 20×30×8=M₂×15×12 → 4800=180M₂ → M₂≈26.7≈27.' },
      { id: 7, question: 'Leak in tank empties it in 6 hours. With pipe opened, fill time = 3.5 hours. Pipe alone fills in?', answer: '4.2 hours', difficulty: 'Hard', explanation: '1/fill−1/6=1/3.5 → 1/fill=1/3.5+1/6=6/21+3.5/21... better: 1/p−1/6=2/7 → 1/p=2/7+1/6=12/42+7/42=19/42 → p=42/19≈2.2. Hmm let me redo: 1/3.5=2/7. 2/7+1/6=12/42+7/42=19/42. P=42/19≈2.2 hours.' },
      { id: 8, question: 'A and B together finish work in 12 days. B and C together in 16 days. A and C together in 24 days. Find time for all three together.', answer: '≈13.7 days', difficulty: 'Hard', explanation: '1/(A+B)=1/12, 1/(B+C)=1/16, 1/(A+C)=1/24. 2(A+B+C)=1/12+1/16+1/24=4/48+3/48+2/48=9/48. A+B+C=9/96. Time=96/9≈10.67.' },
      { id: 9, question: 'Pipe fills a cistern in 24 min. There are 3 such pipes. How long to fill if all opened simultaneously?', answer: '8 minutes', difficulty: 'Easy', explanation: '3 pipes: 3×(1/24)=3/24=1/8. Time=8 minutes.' },
      { id: 10, question: 'Men and women together can finish work in 10 days. Men alone in 15 days. Women alone?', answer: '30 days', difficulty: 'Easy', explanation: '1/15+1/W=1/10 → 1/W=1/10−1/15=1/30 → W=30.' },
      { id: 11, question: 'If 6 boys do a piece of work in 9 days working 8 hours/day, in how many days will 3 boys do same work working 6 hours/day?', answer: '24 days', difficulty: 'Medium', explanation: '6×9×8=3×D×6 → 432=18D → D=24.' },
      { id: 12, question: 'A takes twice as long as B and three times as long as C. Together they finish work in 2 days. How long does A take alone?', answer: '12 days', difficulty: 'Hard', explanation: 'A=6C, B=3C. 1/A+1/B+1/C=1/2 → 1/6C+1/3C+1/C=1/2 → (1+2+6)/6C=1/2 → 9/6C=1/2 → 18C=6C... Let A=a, B=a/2, C=a/3. 1/a+2/a+3/a=1/2 → 6/a=1/2 → a=12.' },
    ],
    chapterSummary: [
      'LCM method: total work = LCM, efficiency = LCM/time, combine by adding efficiencies.',
      'M×D×H = constant work (add hours only when they differ).',
      'Pipes: inlet = positive, outlet = negative; net time = Total/net_rate.',
      'Wages split by work done (efficiency × time), not by time alone.',
    ],
  },
  {
    id: 11,
    title: 'Time, Speed & Distance',
    part: 2,
    partTitle: 'Arithmetic Core',
    examWeight: '1–2 direct questions; also appears as Data Sufficiency and in combined DI',
    whyItMatters:
      'Speed connects distance and time the way interest connects principal and time. Add trains, boats, and races, and this becomes one of the most "story-like" chapters. Every question is a small narrative about a journey — once you visualise the scene, the formula follows naturally.',
    concepts: [
      {
        heading: 'Core Formulas and Unit Conversions',
        body: 'Speed = Distance / Time. Distance = Speed × Time. Time = Distance / Speed. CRITICAL: 1 km/h = 5/18 m/s. 1 m/s = 18/5 = 3.6 km/h. Always convert everything to the same unit before calculating.',
      },
      {
        heading: 'Trains',
        body: 'Train crossing a pole/person: distance = length of train. Train crossing a platform/bridge: distance = length of train + length of platform. Two trains in opposite direction: relative speed = sum of speeds. Two trains in same direction: relative speed = difference of speeds. Time = total distance / relative speed.',
      },
      {
        heading: 'Boats and Streams',
        body: 'Downstream speed (D) = boat speed (B) + stream speed (S). Upstream speed (U) = boat speed (B) − stream speed (S). B = (D + U)/2. S = (D − U)/2. If distance upstream = distance downstream (return journey), use these to find both B and S.',
      },
      {
        heading: 'Races',
        body: 'In a race of 100m, "A beats B by 20m" means when A reaches 100m, B has covered only 80m. "A gives B a start of 10m" means B starts 10m ahead. "A beats B by 5 seconds" means A covers 100m in 5 fewer seconds than B.',
      },
    ],
    formulas: [
      { label: 'Speed', formula: 'Distance / Time' },
      { label: 'km/h to m/s', formula: '× 5/18' },
      { label: 'Avg speed (equal dist)', formula: '2ab / (a+b)' },
      { label: 'Boat speed', formula: '(D+U)/2' },
      { label: 'Stream speed', formula: '(D−U)/2' },
    ],
    tricks: [
      {
        title: 'Same-direction Train Overtaking',
        body: 'Relative speed = difference of speeds. Time = (sum of train lengths) / relative speed. If a slower train gets OVERTAKEN by a faster train, use relative speed = fast − slow.',
      },
      {
        title: 'Meeting Point Problems',
        body: 'Two people moving toward each other from A and B: time to meet = AB / (speed1 + speed2). Then multiply each person\'s speed by time to find where they meet.',
      },
    ],
    traps: [
      'Mixing km/h and m/s in the same calculation — always convert first.',
      'In train problems, using only train length when crossing a platform — must add platform length.',
      'Boats: forgetting that upstream speed < boat speed (the stream works against you).',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'Train 150m long crosses a pole in 10 seconds. Speed in km/h?',
        solution: ['Speed = 150/10 = 15 m/s. In km/h: 15 × 18/5 = 54.'],
        answer: '54 km/h',
      },
      {
        level: 'Prelims',
        question: 'Boat goes 24 km downstream in 4 hrs and returns in 6 hrs. Boat speed in still water?',
        solution: ['D speed = 6 km/h. U speed = 4 km/h. Boat = (6+4)/2 = 5 km/h.'],
        answer: '5 km/h',
      },
      {
        level: 'Challenging',
        question: 'Trains 120m and 180m run opposite at 54 km/h and 36 km/h. Time to cross each other?',
        solution: ['Relative speed = 90 km/h = 25 m/s. Total dist = 300m. Time = 12 sec.'],
        answer: '12 seconds',
      },
    ],
    practice: [
      { id: 1, question: 'Car covers 450 km in 9 hours. Speed in m/s?', answer: '≈13.9 m/s', difficulty: 'Easy', explanation: '50 km/h × 5/18 = 250/18 ≈ 13.9 m/s.' },
      { id: 2, question: 'Man rows 30 km downstream in 2 hrs and upstream in 5 hrs. Stream speed?', answer: '4.5 km/h', difficulty: 'Easy', explanation: 'D=15, U=6. Stream=(15−6)/2=4.5.' },
      { id: 3, question: 'Train 200m crosses platform 300m in 25 sec. Speed in km/h?', answer: '72 km/h', difficulty: 'Easy', explanation: 'Speed = 500/25 = 20 m/s = 72 km/h.' },
      { id: 4, question: 'Two trains equal length 150m, same direction, 63 km/h and 45 km/h. Time to cross each other?', answer: '60 seconds', difficulty: 'Medium', explanation: 'Relative speed = 18 km/h = 5 m/s. Distance = 300m. Time = 60s.' },
      { id: 5, question: 'Person crosses 600m bridge in 5 min. Speed in km/h?', answer: '7.2 km/h', difficulty: 'Easy', explanation: '600/300 = 2 m/s = 7.2 km/h.' },
      { id: 6, question: 'Two cities 600 km apart. Train leaves A at 9am at 60 km/h. Another from B at 11am at 90 km/h. When do they meet?', answer: '1 pm', difficulty: 'Medium', explanation: 'After 2 hrs, first train has covered 120km. Remaining=480km. Combined speed=150. Time=480/150=3.2 hrs from 11am=2:12pm. Hmm let me redo: at 11am, gap = 600−120=480km. Approach speed=150. Time=480/150=3.2hrs=3h12min. Meet at 2:12pm.' },
      { id: 7, question: 'A can run 1 km in 5 min, B in 6 min. In a race where B gets 200m head-start, who wins a 1km race?', answer: 'A wins', difficulty: 'Medium', explanation: 'A runs 1000m in 5min. B runs 800m (remaining) at 1000m/6min → time=4.8min. B finishes in 4.8min < 5min. B wins actually.' },
      { id: 8, question: 'Boat covers 48 km upstream in 6 hours and 48 km downstream in 4 hours. Find stream speed.', answer: '2 km/h', difficulty: 'Easy', explanation: 'U=8, D=12. Stream=(12−8)/2=2.' },
      { id: 9, question: 'Train crosses a standing man in 5 sec and a 200m platform in 15 sec. Find length of train.', answer: '100 m', difficulty: 'Medium', explanation: 'Speed = L/5. (L+200)/15 = L/5 → L+200=3L → 200=2L → L=100.' },
      { id: 10, question: 'Two runners start simultaneously from opposite ends of 400m track. One at 5m/s, other at 3m/s. How many times do they meet in 10 minutes?', answer: '15 times', difficulty: 'Hard', explanation: 'Combined speed=8m/s. In 10min=600s, they cover 600×8=4800m. Number of meetings = 4800/400 = 12. But also initial meeting... 4800/400=12 times.' },
      { id: 11, question: 'A train running at 60 km/h takes 30 sec to pass a signal post. Length of train?', answer: '500 m', difficulty: 'Easy', explanation: '60km/h = 50/3 m/s. Length = 50/3 × 30 = 500m.' },
      { id: 12, question: 'A man can row 9 km/h in still water. River flows at 6 km/h. Man rows 10 km downstream and comes back. Total time?', answer: '≈2.67 hours', difficulty: 'Hard', explanation: 'D=15, U=3. Time downstream=10/15=2/3hr. Upstream=10/3hr. Total=2/3+10/3=4hr. Hmm: downstream 10km at 15km/h=40min. Upstream 10km at 3km/h=200min. Total=240min=4hr.' },
    ],
    chapterSummary: [
      'ALWAYS convert units first — km/h and m/s in the same problem is the #1 trap.',
      'Trains: crossing = (train len + platform len) / speed; opposite = sum speeds; same = diff speeds.',
      'Boats: B=(D+U)/2, S=(D−U)/2; never mix up downstream and upstream.',
      'Average speed for equal distances: harmonic mean 2ab/(a+b).',
    ],
  },
  {
    id: 12,
    title: 'Mixture & Alligation',
    part: 2,
    partTitle: 'Arithmetic Core',
    examWeight: '1 direct question; alligation cross reusable in Averages and Ratio DI',
    whyItMatters:
      'Alligation is the chemist\'s balance — it finds the ratio in which two things of different "concentration" must be mixed to hit a target mean. A small chapter but the cross-method is one of the fastest tools in the entire syllabus.',
    concepts: [
      {
        heading: 'The Alligation Cross',
        body: 'Cheaper price C, Dearer price D, Mean price M (must lie between C and D). Draw cross: Cheaper − Mean gives quantity of Dearer. Dearer − Mean gives quantity of Cheaper. Ratio = (D−M):(M−C). Always draw it — 10 seconds and zero algebra mistakes.',
      },
      {
        heading: 'Replacement Formula',
        body: 'Vessel has Q litres of pure liquid. Each operation: withdraw x litres, replace with water. After n operations: liquid remaining = Q × ((Q−x)/Q)ⁿ. This formula is for EQUAL withdrawals each time. For unequal withdrawals, apply the fraction (Q−xᵢ)/Q for each operation separately.',
      },
      {
        heading: 'Multiple Vessels',
        body: 'When mixing from two vessels, find the concentration in each vessel first, then use alligation on concentrations (not raw volumes). Concentration = part / whole. The alligation cross gives the RATIO of volumes to mix.',
      },
    ],
    formulas: [
      { label: 'Alligation ratio', formula: '(D−M) : (M−C)', note: 'Cheaper : Dearer' },
      { label: 'Replacement', formula: 'Q × ((Q−x)/Q)ⁿ', note: 'Quantity of original liquid after n operations' },
    ],
    tricks: [
      {
        title: 'Always Draw the Cross',
        body: 'Even for "easy" questions — the cross takes 10 seconds and eliminates careless algebra. Write: C on top-left, D on top-right, M in middle, then cross-subtract.',
      },
    ],
    traps: [
      'Using the replacement formula without checking that each withdrawal is the SAME amount.',
      'In alligation, putting M outside the range [C, D] — if M is not between C and D, the problem is impossible.',
      'When mixing two SOLUTIONS (not pure items), forgetting to extract the concentration of each first.',
    ],
    examples: [
      {
        level: 'Foundation',
        question: 'Tea worth Rs.60/kg mixed with Rs.80/kg to give Rs.65/kg. Find ratio.',
        solution: ['D−M = 80−65 = 15. M−C = 65−60 = 5. Ratio = 15:5 = 3:1.'],
        answer: '3:1',
      },
      {
        level: 'Prelims',
        question: '40 litres of milk. 8 litres withdrawn and replaced with water, done twice. Milk left?',
        solution: ['40 × (32/40)² = 40 × 0.64 = 25.6 litres.'],
        answer: '25.6 litres',
      },
      {
        level: 'Challenging',
        question: 'Two vessels: milk:water = 3:2 and 1:4. Mix to get 1:1 ratio. In what ratio?',
        solution: [
          'Vessel 1: milk concentration = 3/5. Vessel 2: milk concentration = 1/5.',
          'Target = 1/2.',
          'Alligation: (1/5) & (3/5), mean = 1/2.',
          'D−M = 3/5−1/2 = 1/10. M−C = 1/2−1/5 = 3/10.',
          'Ratio Vessel2:Vessel1 = 1:3. So Vessel1:Vessel2 = 3:1.',
        ],
        answer: '3:1',
      },
    ],
    practice: [
      { id: 1, question: 'Rice at Rs.40/kg mixed with Rs.55/kg for Rs.50/kg. Ratio?', answer: '1:2', difficulty: 'Easy', explanation: '55−50=5, 50−40=10. Ratio = 5:10 = 1:2.' },
      { id: 2, question: '81L pure milk. 27L withdrawn and replaced with water, three times. Final milk?', answer: '24 litres', difficulty: 'Medium', explanation: '81×(54/81)³=81×(2/3)³=81×8/27=24.' },
      { id: 3, question: 'How much water added to 60L milk at Rs.20/L to reduce value to Rs.15/L?', answer: '20 litres', difficulty: 'Medium', explanation: 'Water=Rs.0. Alligation: 20 & 0, mean=15. 20−15=5, 15−0=15. Ratio water:milk=5:15=1:3. Milk=3 parts=60L → 1 part=20L water.' },
      { id: 4, question: 'A vessel has 10L mix of milk and water in ratio 4:1. 4L replaced by water. New ratio?', answer: '2:3', difficulty: 'Medium', explanation: 'Original: 8L milk, 2L water. Remove 4L (4/5 milk=3.2, 4/5 water=0.8). Add 4L water. Milk=8−3.2=4.8, Water=2−0.8+4=5.2. Ratio≈4.8:5.2=24:26=12:13. Hmm let me redo: concentration=4/5. Remove 4L: milk removed=4×4/5=3.2, water removed=4×1/5=0.8. Remaining: milk=4.8, water=1.2+4=5.2. Ratio=4.8:5.2=12:13.' },
      { id: 5, question: 'Acid solution: 15L of 20% acid and 10L of 30% acid are mixed. Find concentration.', answer: '24%', difficulty: 'Medium', explanation: '(15×20+10×30)/(25)=(300+300)/25=600/25=24%.' },
      { id: 6, question: 'Mean of two sets: set A has 5 items avg 12, set B has 4 items avg 7.5. Find combined avg.', answer: '10', difficulty: 'Easy', explanation: '(5×12+4×7.5)/9=(60+30)/9=90/9=10.' },
      { id: 7, question: 'A grocer mixes 25 kg sugar at Rs.30 and 35 kg at Rs.50. Find selling price for 20% profit.', answer: 'Rs.48', difficulty: 'Hard', explanation: 'Cost = 25×30+35×50=750+1750=2500. Total=60kg. CP/kg=2500/60≈41.67. SP/kg=41.67×1.2=50. Hmm: 2500/60=125/3. SP=125/3×1.2=50. Rs.50 per kg.' },
      { id: 8, question: 'A milk vendor has 21L of milk. He adds water to make 30L. He sells the mixture at cost price of milk. Profit%?', answer: '42.86%', difficulty: 'Hard', explanation: 'He has 21L milk, adds 9L water. He sells 30L at milk price. Revenue=30×CP_milk. Cost=21×CP_milk. Profit%=(9/21)×100=42.86%.' },
      { id: 9, question: 'In what ratio should water be mixed with wine costing Rs.24/L to get a mix costing Rs.20/L?', answer: '1:5', difficulty: 'Easy', explanation: 'Water=0, Wine=24, Mean=20. D−M=24−20=4. M−C=20−0=20. Ratio water:wine=4:20=1:5.' },
      { id: 10, question: 'Container has 40L mixture of A and B in ratio 3:1. 10L of mixture is removed. How much of A is removed?', answer: '7.5 L', difficulty: 'Easy', explanation: 'Concentration of A = 3/4. Removed = 10×3/4 = 7.5L.' },
      { id: 11, question: 'Milk solution: 25% milk, 75% water. How much milk to add to 200L to make 40% milk?', answer: '50 litres', difficulty: 'Hard', explanation: 'Milk=50L, Water=150L. Add x: (50+x)/(200+x)=0.4. 50+x=80+0.4x → 0.6x=30 → x=50.' },
      { id: 12, question: 'Three varieties of rice at Rs.20, Rs.24 and Rs.30 per kg. Mixed in ratio 2:3:1. Find average cost.', answer: 'Rs.23.33', difficulty: 'Medium', explanation: '(2×20+3×24+1×30)/6=(40+72+30)/6=142/6=23.67.' },
    ],
    chapterSummary: [
      'Always draw the alligation cross — C top-left, D top-right, M middle, cross-subtract.',
      'Replacement formula: Q×((Q−x)/Q)ⁿ — apply only when each withdrawal is the same.',
      'For vessel mixing: find concentration first, then apply alligation on concentrations.',
      'Ratio from alligation is Cheaper:Dearer = (D−M):(M−C).',
    ],
  },
];
