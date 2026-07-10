import type { Chapter } from './types';

export const part4Chapters: Chapter[] = [
  {
    id: 16,
    title: 'Data Interpretation — Bar Graph',
    part: 4,
    partTitle: 'Data Interpretation',
    examWeight: '4–5 questions per set; guaranteed in every Prelims paper',
    whyItMatters:
      'Bar Graph DI is where all earlier chapters converge — percentage, ratio, average, and simplification show up together. A bar graph is simply a number waiting to be read off a picture. Master the fast reading technique and the standard question types, and this set becomes your highest-scoring 5 minutes.',
    diChart: {
      type: 'bar',
      title: 'Employees in 6 Companies (2023 vs 2024)',
      note: 'Y-axis = Number of Employees. Q and U decreased in 2024.',
      xAxisKey: 'company',
      data: [
        { company: 'P', '2023': 420, '2024': 480 },
        { company: 'Q', '2023': 560, '2024': 520 },
        { company: 'R', '2023': 380, '2024': 450 },
        { company: 'S', '2023': 490, '2024': 590 },
        { company: 'T', '2023': 340, '2024': 400 },
        { company: 'U', '2023': 590, '2024': 510 },
      ],
      keys: [
        { key: '2023', label: 'Year 2023', color: '#1e2a4a' },
        { key: '2024', label: 'Year 2024', color: '#f97316' },
      ],
    },
    concepts: [
      {
        heading: 'How to Read a Bar Graph in Under 60 Seconds',
        body: '1) Read the TITLE — what is being measured? 2) Read both AXIS LABELS — x-axis categories, y-axis units (thousands? millions? actual?). 3) Read the SCALE — does the y-axis start at 0? A truncated y-axis exaggerates differences. 4) If multiple bars per category, note which color/pattern represents what. 5) Quickly JOT DOWN all values as a mini-table before attempting any question — this eliminates graph re-reading.',
      },
      {
        heading: 'The 5 Standard Bar Graph Question Types',
        body: '1) Absolute value read-off: direct read from graph. 2) Percentage change year-on-year: (new−old)/old×100. 3) Average across categories/years: sum/count. 4) Ratio between two categories: just read and simplify. 5) Percentage contribution: (one bar) / (total of all bars) × 100. Knowing these 5 types means you can identify what formula to reach for before finishing the question.',
      },
      {
        heading: 'Sample Bar Graph Data (use for practice)',
        body: 'Employees in 6 companies P,Q,R,S,T,U for 2023 and 2024. P: 420,480. Q: 560,520. R: 380,450. S: 490,590. T: 340,400. U: 590,510. Totals: 2023=2780, 2024=2950.',
      },
    ],
    formulas: [
      { label: 'Percentage change', formula: '(New − Old) / Old × 100' },
      { label: 'Average', formula: 'Sum / Count' },
      { label: '% contribution', formula: '(Part / Total) × 100' },
      { label: 'Ratio', formula: 'Simplify A:B by dividing by HCF' },
    ],
    tricks: [
      {
        title: 'Pre-Read the Questions FIRST',
        body: 'Before reading the graph, scan all 5 questions. This tells you which specific values you need — don\'t read all bars, read only the relevant ones. Saves 30–40 seconds per DI set.',
      },
      {
        title: 'Approximate When Options Are Far Apart',
        body: 'If the % change options are 12%, 45%, 18%, 22%, you don\'t need an exact answer — a rough calculation is enough. Only compute precisely when options are within 1–2 units of each other.',
      },
    ],
    traps: [
      'Misreading the y-axis scale — if it says "in thousands", multiply by 1000.',
      'Using the wrong year\'s data — especially when the question says "from 2023 to 2024" vs "in 2024".',
      'Not noting the truncated y-axis — makes small differences look huge.',
    ],
    examples: [
      {
        level: 'Prelims',
        question: '% increase in employees of Company R from 2023 to 2024?',
        solution: ['2023=380, 2024=450. Change=70.', '% increase = (70/380)×100 ≈ 18.4%.'],
        answer: '≈18.4%',
      },
      {
        level: 'Prelims',
        question: 'Average employees across all 6 companies in 2024?',
        solution: ['Sum = 480+520+450+590+400+510 = 2950.', 'Average = 2950/6 ≈ 492.'],
        answer: '≈492',
      },
      {
        level: 'Prelims',
        question: 'Ratio of total employees (2023) in P,Q to total (2024) in S,T?',
        solution: ['P+Q (2023) = 420+560 = 980.', 'S+T (2024) = 590+400 = 990.', 'Ratio = 980:990 = 98:99.'],
        answer: '98:99',
      },
      {
        level: 'Challenging',
        question: 'Which company had the highest % growth from 2023 to 2024?',
        solution: [
          'P: 60/420=14.3%. Q: −40/560=−7.1%. R: 70/380=18.4%.',
          'S: 100/490=20.4%. T: 60/340=17.6%. U: −80/590=−13.6%.',
          'Highest growth: Company S at ≈20.4%.',
        ],
        answer: 'Company S (≈20.4%)',
      },
    ],
    practice: [
      { id: 1, question: 'Total employees in all 6 companies in 2023?', answer: '2780', difficulty: 'Easy', explanation: '420+560+380+490+340+590=2780.' },
      { id: 2, question: 'By what % did employees of Company T increase from 2023 to 2024?', answer: '≈17.6%', difficulty: 'Easy', explanation: '(400−340)/340×100=60/340×100≈17.6%.' },
      { id: 3, question: 'Which company recorded a decrease in employees from 2023 to 2024?', answer: 'Q (−40) and U (−80)', difficulty: 'Easy', explanation: 'Q: 560→520 (−40). U: 590→510 (−80).' },
      { id: 4, question: '% of total 2024 employees that Company S represents?', answer: '≈20%', difficulty: 'Medium', explanation: '590/2950×100≈20%.' },
      { id: 5, question: 'What is ratio of P\'s 2023 employees to U\'s 2024 employees?', answer: '42:51 = 14:17', difficulty: 'Medium', explanation: '420:510 = 42:51 = 14:17.' },
      { id: 6, question: 'Average employees of companies that increased in 2024?', answer: '480', difficulty: 'Medium', explanation: 'Companies that increased: P(480),R(450),S(590),T(400). Avg = (480+450+590+400)/4 = 1920/4 = 480.' },
      { id: 7, question: 'Combined 2024 employees of Q and U vs combined 2023 of P and R?', answer: 'Q+U(2024)=1030, P+R(2023)=800; 2024 combo is higher', difficulty: 'Medium', explanation: 'Q+U(2024)=520+510=1030. P+R(2023)=420+380=800.' },
      { id: 8, question: 'Ratio of increase in R to increase in S from 2023 to 2024?', answer: '70:100 = 7:10', difficulty: 'Easy', explanation: 'R: +70. S: +100. Ratio=7:10.' },
      { id: 9, question: 'Total employees across all companies and both years?', answer: '5730', difficulty: 'Easy', explanation: '2780+2950=5730.' },
      { id: 10, question: 'In 2023, what % of total employees work in companies P or S?', answer: '32.7%', difficulty: 'Medium', explanation: '(420+490)/2780×100=910/2780×100≈32.7%.' },
      { id: 11, question: 'If each 2024 employee earns Rs.25,000 per month, what is S\'s annual payroll?', answer: 'Rs.17.7 crore', difficulty: 'Hard', explanation: '590×25000×12=17,70,00,000=17.7 crore.' },
      { id: 12, question: 'Which company had less than 10% change (positive or negative) in 2024 vs 2023?', answer: 'P (14.3%) — none below 10%. Closest is Q at 7.1%', difficulty: 'Hard', explanation: 'Q: |−40/560|=7.1%. This is the only one below 10%.' },
    ],
    chapterSummary: [
      'Pre-read all 5 questions before reading the graph — only read bars you need.',
      '5 standard types: read-off, % change, average, ratio, % contribution.',
      'Scale trap: y-axis may be in thousands — always check units.',
      'Approximate when options are far apart; compute precisely only when close.',
    ],
  },
  {
    id: 17,
    title: 'Data Interpretation — Line Graph',
    part: 4,
    partTitle: 'Data Interpretation',
    examWeight: '4–5 questions per set; common in recent papers paired with bar graphs',
    whyItMatters:
      'A line graph tells the story of CHANGE over time. Where a bar graph is a snapshot, a line graph is a film. The slope between two points matters as much as the point values themselves — steep slope = fast change, flat line = stagnation.',
    diChart: {
      type: 'line',
      title: 'Sales of Company A & Company B (Rs. in Lakh)',
      note: 'A dipped in 2021; B overtook A in 2021 only. Both recovered strongly.',
      xAxisKey: 'year',
      data: [
        { year: '2019', 'Company A': 45, 'Company B': 38 },
        { year: '2020', 'Company A': 52, 'Company B': 44 },
        { year: '2021', 'Company A': 48, 'Company B': 55 },
        { year: '2022', 'Company A': 65, 'Company B': 58 },
        { year: '2023', 'Company A': 72, 'Company B': 62 },
        { year: '2024', 'Company A': 80, 'Company B': 75 },
      ],
      keys: [
        { key: 'Company A', label: 'Company A', color: '#1e2a4a' },
        { key: 'Company B', label: 'Company B', color: '#f97316' },
      ],
    },
    concepts: [
      {
        heading: 'Reading a Line Graph',
        body: 'When multiple lines: trace each line SEPARATELY. Note where lines intersect (they had equal values at that point). Steep slope = rapid change. Flat = stable. "Year-on-year change" questions need the DIFFERENCE between adjacent points. "Overall growth" needs FIRST and LAST points only. Never average multiple points unless specifically asked.',
      },
      {
        heading: 'Sample Line Graph Data',
        body: 'Sales of Company A and B (Rs. in lakh), 2019–2024. A: 45,52,48,65,72,80. B: 38,44,55,58,62,75. Year: 2019,2020,2021,2022,2023,2024.',
      },
      {
        heading: 'CAGR — Compound Annual Growth Rate',
        body: 'CAGR = [(End value / Start value)^(1/n) − 1] × 100, where n = number of years. For approximation in MCQs: simple growth rate = (end−start)/start × 100 is usually close enough. Use CAGR only when the question explicitly asks for it.',
      },
    ],
    formulas: [
      { label: 'YoY % change', formula: '(Current − Previous) / Previous × 100' },
      { label: 'CAGR', formula: '[(End/Start)^(1/n) − 1] × 100' },
      { label: 'Absolute difference', formula: 'Value of A − Value of B at same year' },
    ],
    tricks: [
      {
        title: 'Identify the "which year" question type',
        body: 'Questions asking "in which year was growth highest/lowest" require computing YoY % for each year. Scan differences visually first — the year with the biggest absolute jump (after normalising for base) is usually the answer. Eyeball first, calculate only to confirm.',
      },
    ],
    traps: [
      'Answering "highest absolute increase" when the question asks "highest percentage increase" — these can be different years.',
      'When lines cross, misidentifying which line is above after the crossing point.',
      'Forgetting that a fall and then rise can still show overall growth over a period.',
    ],
    examples: [
      {
        level: 'Prelims',
        question: '% increase in sales of Company B from 2021 to 2023?',
        solution: ['B(2021)=55, B(2023)=62. Change=7.', '% = (7/55)×100 ≈ 12.7%.'],
        answer: '≈12.7%',
      },
      {
        level: 'Prelims',
        question: 'In which year is the difference between A and B sales maximum?',
        solution: [
          'Differences: 2019:7, 2020:8, 2021:−7, 2022:7, 2023:10, 2024:5.',
          'Max absolute diff = 10 in 2023.',
        ],
        answer: '2023',
      },
      {
        level: 'Challenging',
        question: 'In which year did Company B show the highest YoY % growth?',
        solution: [
          '2020: (44−38)/38=15.8%. 2021: (55−44)/44=25%. 2022: (58−55)/55=5.5%.',
          '2023: (62−58)/58=6.9%. 2024: (75−62)/62=21%.',
          'Highest: 2021 at 25%.',
        ],
        answer: '2021 (≈25%)',
      },
    ],
    practice: [
      { id: 1, question: 'Total combined sales of A and B in 2022?', answer: '123 lakh', difficulty: 'Easy', explanation: '65+58=123.' },
      { id: 2, question: 'By what % did Company A\'s sales grow from 2019 to 2024?', answer: '≈77.8%', difficulty: 'Easy', explanation: '(80−45)/45×100=35/45×100≈77.8%.' },
      { id: 3, question: 'In which year did Company B show highest YoY % growth?', answer: '2021 (≈25%)', difficulty: 'Medium', explanation: 'See example above.' },
      { id: 4, question: 'Average sales of A over 6 years?', answer: '≈60.3 lakh', difficulty: 'Easy', explanation: '(45+52+48+65+72+80)/6=362/6≈60.3.' },
      { id: 5, question: 'Year when Company A\'s sales fell compared to previous year?', answer: '2021 (52→48)', difficulty: 'Easy', explanation: 'A: 45,52,48→fell in 2021.' },
      { id: 6, question: 'Ratio of B\'s 2019 sales to A\'s 2024 sales?', answer: '38:80 = 19:40', difficulty: 'Easy', explanation: '38:80=19:40.' },
      { id: 7, question: 'By how much did combined sales grow from 2019 to 2024?', answer: '72 lakh', difficulty: 'Medium', explanation: '(80+75)−(45+38)=155−83=72.' },
      { id: 8, question: 'In how many years did BOTH companies show growth over previous year?', answer: '4 years (2020, 2022, 2023, 2024)', difficulty: 'Medium', explanation: '2020: A 52>45✓, B 44>38✓. 2021: A drops to 48 ✗. 2022: A 65>48✓, B 58>55✓. 2023: A 72>65✓, B 62>58✓. 2024: A 80>72✓, B 75>62✓. Both grew in 4 years: 2020, 2022, 2023, 2024.' },
      { id: 9, question: 'Which company had more total sales over the 6 years?', answer: 'Company A (362 lakh) vs B (332 lakh)', difficulty: 'Easy', explanation: 'A: 45+52+48+65+72+80=362. B: 38+44+55+58+62+75=332.' },
      { id: 10, question: '% of A\'s 2023 sales that exceed B\'s 2023 sales?', answer: '≈16.1%', difficulty: 'Medium', explanation: '(72−62)/62×100≈16.1%.' },
      { id: 11, question: 'Combined average annual growth of A from 2019 to 2024 (simple)?', answer: '≈15.6% p.a.', difficulty: 'Hard', explanation: 'Total growth=77.8% over 5 years. Simple avg per year ≈ 77.8/5≈15.6%.' },
      { id: 12, question: 'If B grows at same rate in 2025 as it did from 2023 to 2024, what will B\'s 2025 sales be?', answer: '≈88.7 lakh', difficulty: 'Hard', explanation: '2023→2024: 75/62≈1.2097. 2025: 75×1.2097≈88.7.' },
    ],
    chapterSummary: [
      'Trace multiple lines separately — don\'t let your eye jump between them.',
      'YoY % growth ≠ highest absolute increase — calculate both if unsure.',
      'Overall growth question: use FIRST and LAST points only.',
      'Intersection = equal values at that year — note it in your mini-table.',
    ],
  },
  {
    id: 18,
    title: 'Data Interpretation — Pie Chart',
    part: 4,
    partTitle: 'Data Interpretation',
    examWeight: '4–5 questions per set; often appears as a PAIR of two pie charts',
    whyItMatters:
      'A pie chart shows how a whole splits into parts. The critical skill — especially with two linked pie charts — is keeping track of WHICH TOTAL each percentage applies to. Confusing the two bases causes wrong answers even when calculations are correct.',
    diChart: {
      type: 'pie',
      title: 'Student Distribution by Stream — Pie 1 (Total = 2400 Students)',
      note: 'Pie 2 (not shown): 1000 Girls — Engg 26%, Com 20%, Arts 18%, Sci 22%, Med 14%, Law 0%.',
      xAxisKey: 'name',
      data: [
        { name: 'Engineering', value: 25, count: 600 },
        { name: 'Commerce',    value: 22, count: 528 },
        { name: 'Arts',        value: 15, count: 360 },
        { name: 'Science',     value: 18, count: 432 },
        { name: 'Medical',     value: 12, count: 288 },
        { name: 'Law',         value: 8,  count: 192 },
      ],
      keys: [
        { key: 'value', label: '% Share', color: '#1e2a4a' },
      ],
    },
    concepts: [
      {
        heading: 'Core Formula',
        body: 'Value of slice = (% share / 100) × Total. Degrees in slice = (% share / 100) × 360. When two pie charts are linked: Pie 1 might show % of Total Students, Pie 2 might show % of Total Girls. The TWO TOTALS are DIFFERENT numbers. Write "Pie 1 = % of ___" and "Pie 2 = % of ___" before touching any question.',
      },
      {
        heading: 'Sample Dual Pie Chart Data',
        body: 'Pie 1: 2400 total students. Engineering 25%, Commerce 22%, Arts 15%, Science 18%, Medical 12%, Law 8%. Pie 2: 1000 total girls. Engineering 26%, Commerce 20%, Arts 18%, Science 22%, Medical 14%, Law 0%. Boys in each stream = Pie1 value − Pie2 value.',
      },
      {
        heading: 'Angle Questions',
        body: 'Sector angle = (% / 100) × 360°. If Engineering is 25%: angle = 90°. Commerce 22%: angle = 79.2°. Angle-based questions are rare in Prelims but appear in some sets — keep the formula ready.',
      },
    ],
    formulas: [
      { label: 'Slice value', formula: '(% / 100) × Total' },
      { label: 'Boys in stream', formula: 'Total students in stream − Girls in stream' },
      { label: 'Sector angle', formula: '(% / 100) × 360' },
    ],
    tricks: [
      {
        title: 'ALWAYS Write the Two Bases First',
        body: '"Pie 1 total = 2400 students. Pie 2 total = 1000 girls." This one act of writing prevents the most common dual-pie mistake in the exam.',
      },
      {
        title: 'Pre-compute All Stream Values as a Table',
        body: 'Don\'t compute values per question. Spend 60 seconds computing all 6 stream values for both pies and write them as a table. Then all 5 questions become simple arithmetic.',
      },
    ],
    traps: [
      'Using Pie1% × Total1 to get girls in a stream — girls are Pie2% × Total2.',
      'Forgetting to subtract girls from total to get boys.',
      'In angle questions, computing (value/Total)×100 instead of ×360.',
    ],
    examples: [
      {
        level: 'Prelims',
        question: 'Total students in Engineering?',
        solution: ['25% of 2400 = 600.'],
        answer: '600',
      },
      {
        level: 'Prelims',
        question: 'Number of boys in Commerce?',
        solution: ['Commerce students (Pie1) = 22% of 2400 = 528.', 'Commerce girls (Pie2) = 20% of 1000 = 200.', 'Boys = 528 − 200 = 328.'],
        answer: '328',
      },
      {
        level: 'Challenging',
        question: 'What % of Science students are girls?',
        solution: ['Science total = 18% of 2400 = 432.', 'Science girls = 22% of 1000 = 220.', '% girls = (220/432)×100 ≈ 50.9%.'],
        answer: '≈51%',
      },
    ],
    practice: [
      { id: 1, question: 'Total students in Arts and Science combined?', answer: '792', difficulty: 'Easy', explanation: '(15+18)% of 2400 = 33% of 2400 = 792.' },
      { id: 2, question: 'Boys in Engineering?', answer: '340', difficulty: 'Easy', explanation: 'Eng students=600. Eng girls=26%×1000=260. Boys=340.' },
      { id: 3, question: '% of Science girls in total girls?', answer: '22%', difficulty: 'Easy', explanation: 'Given directly from Pie 2: 22%.' },
      { id: 4, question: 'Ratio of Medical boys to Law boys?', answer: '148:192 = 37:48', difficulty: 'Medium', explanation: 'Medical total=288, girls=140, boys=148. Law total=192, girls=0, boys=192. Ratio=148:192=37:48.' },
      { id: 5, question: 'Which stream has most boys?', answer: 'Engineering (340)', difficulty: 'Medium', explanation: 'Eng=340, Com=328, Arts=180−180=0+180... Arts: 15%×2400=360, girls=18%×1000=180, boys=180. Science: 432−220=212. Medical:148. Law:192. Highest=Engineering 340.' },
      { id: 6, question: 'Total number of boys across all streams?', answer: '1400', difficulty: 'Medium', explanation: 'Total students=2400, total girls=1000. Boys=1400.' },
      { id: 7, question: '% of total students that are Law students?', answer: '8%', difficulty: 'Easy', explanation: 'Given directly from Pie1: 8%.' },
      { id: 8, question: 'Ratio of girls in Commerce to girls in Science?', answer: '200:220 = 10:11', difficulty: 'Easy', explanation: '200:220=10:11.' },
      { id: 9, question: 'If pass rate in Engineering is 80%, how many Engineering students passed?', answer: '480', difficulty: 'Medium', explanation: '80% of 600 = 480.' },
      { id: 10, question: 'How many more boys than girls are there in Medical?', answer: '8', difficulty: 'Medium', explanation: 'Medical boys=148, girls=140. Difference=8.' },
      { id: 11, question: 'Angle of Arts sector in Pie 1?', answer: '54°', difficulty: 'Medium', explanation: '15/100×360=54°.' },
      { id: 12, question: 'If 10% of Engineering boys fail, how many pass?', answer: '306', difficulty: 'Hard', explanation: '340 boys, 10% fail=34, pass=306.' },
    ],
    chapterSummary: [
      'Write both totals first: "Pie1=___, Pie2=___" — prevents the #1 dual-pie mistake.',
      'Boys = Pie1_value − Pie2_value for each stream.',
      'Pre-compute all stream values as a table — saves time across all 5 questions.',
      'Sector angle = (% / 100) × 360.',
    ],
  },
  {
    id: 19,
    title: 'Data Interpretation — Table & Caselet',
    part: 4,
    partTitle: 'Data Interpretation',
    examWeight: '4–5 questions per set; Caselet slightly less frequent in Prelims than Mains',
    whyItMatters:
      'Tabular DI is the most number-friendly format — exact figures, no estimation needed. Caselet DI hides numbers in a paragraph. Both test the same core skill: extract the right number, combine correctly, compute accurately.',
    diChart: {
      type: 'bar',
      title: 'Factory Production Jan–May (Thousands of Units)',
      note: 'Item C is consistently highest. Item D is lowest every month.',
      xAxisKey: 'month',
      data: [
        { month: 'Jan', 'Item A': 120, 'Item B': 90,  'Item C': 200, 'Item D': 75,  'Item E': 145 },
        { month: 'Feb', 'Item A': 140, 'Item B': 110, 'Item C': 180, 'Item D': 80,  'Item E': 165 },
        { month: 'Mar', 'Item A': 130, 'Item B': 105, 'Item C': 220, 'Item D': 70,  'Item E': 170 },
        { month: 'Apr', 'Item A': 160, 'Item B': 95,  'Item C': 210, 'Item D': 90,  'Item E': 170 },
        { month: 'May', 'Item A': 150, 'Item B': 130, 'Item C': 225, 'Item D': 85,  'Item E': 180 },
      ],
      keys: [
        { key: 'Item A', label: 'Item A', color: '#1e2a4a' },
        { key: 'Item B', label: 'Item B', color: '#f97316' },
        { key: 'Item C', label: 'Item C', color: '#10b981' },
        { key: 'Item D', label: 'Item D', color: '#8b5cf6' },
        { key: 'Item E', label: 'Item E', color: '#ef4444' },
      ],
    },
    concepts: [
      {
        heading: 'Tabular DI Strategy',
        body: '1) Scan column and row headers. 2) Build row-sums and column-sums immediately on rough paper — 80% of questions ask exactly for these or their ratios. 3) Don\'t over-read: compute only what\'s asked. 4) Watch for units in headers — "in thousands" means multiply all values by 1000.',
      },
      {
        heading: 'Sample Table',
        body: 'Factory production (thousands of units) Jan–May. Item A: 120,140,130,160,150. Item B: 90,110,105,95,130. Item C: 200,180,220,210,225. Item D: 75,80,70,90,85. Item E: 145,165,170,170,180. Monthly totals: Jan=630,Feb=675,Mar=695,Apr=725,May=770.',
      },
      {
        heading: 'Caselet DI Approach',
        body: '1) Read once carefully, underlining every number. 2) Extract all values into a structured table before solving. 3) Watch for conditional statements: "among graduates, 60% were male" — this applies to graduates only, not to all employees. 4) Use a tree diagram for two-level categorisation problems.',
      },
    ],
    formulas: [
      { label: 'Percentage increase', formula: '(New − Old) / Old × 100' },
      { label: 'Ratio of totals', formula: 'Total_A : Total_B (simplify)' },
      { label: 'Average monthly', formula: 'Annual total / 12 (or relevant period)' },
    ],
    tricks: [
      {
        title: 'Row and Column Sums First',
        body: 'Always compute row sums and column sums when you first see the table. It costs 90 seconds but answers 3 of the 5 questions directly.',
      },
      {
        title: 'Caselet Tree Diagram',
        body: 'For "800 employees: 45% graduates, rest postgraduates; 60% male among graduates, 40% female among postgraduates" — draw a tree. Level 1: Grad(360)/Postgrad(440). Level 2: Male grad(216)/Female grad(144), Male postgrad(264)/Female postgrad(176).',
      },
    ],
    traps: [
      'In caselets, applying "60% male" to the entire group instead of to the subgroup (graduates).',
      'In table questions, adding across the wrong axis — confusing rows and columns.',
      'Forgetting to multiply by the unit (thousands) stated in the header.',
    ],
    examples: [
      {
        level: 'Prelims',
        question: 'Total production of Item C over the five months?',
        solution: ['C: 200+180+220+210+225 = 1035 (thousand units).'],
        answer: '1035 thousand units',
      },
      {
        level: 'Prelims',
        question: '% increase in production of Item A from Jan to Apr?',
        solution: ['Jan=120, Apr=160. % = (40/120)×100 ≈ 33.3%.'],
        answer: '≈33.3%',
      },
      {
        level: 'Prelims',
        question: 'Caselet: 800 employees, 45% graduates. Among graduates, 60% male. Male graduates?',
        solution: ['Graduates = 360. Male = 60% of 360 = 216.'],
        answer: '216',
      },
      {
        level: 'Challenging',
        question: 'In which month was total production of all items highest?',
        solution: [
          'Monthly totals: Jan=630, Feb=675, Mar=695, Apr=725, May=770.',
          'Highest: May (770 thousand units).',
        ],
        answer: 'May',
      },
    ],
    practice: [
      { id: 1, question: 'Average monthly production of Item E?', answer: '166 thousand', difficulty: 'Easy', explanation: '(145+165+170+170+180)/5 = 830/5 = 166 thousand units.' },
      { id: 2, question: 'Total production of Item B over 5 months?', answer: '530 thousand', difficulty: 'Easy', explanation: '90+110+105+95+130=530.' },
      { id: 3, question: 'Ratio of Item B total to Item D total over 5 months?', answer: '53:40', difficulty: 'Medium', explanation: 'B=530, D=75+80+70+90+85=400. Ratio=530:400=53:40.' },
      { id: 4, question: 'Caselet: 800 employees, 45% graduates. Among postgraduates, 40% female. How many female postgraduates?', answer: '176', difficulty: 'Easy', explanation: 'Postgraduates=440. Female=40%×440=176.' },
      { id: 5, question: 'Caselet: Total females?', answer: '320', difficulty: 'Easy', explanation: 'Female graduates=360−216=144. Female postgrads=176. Total=320.' },
      { id: 6, question: '% of total 800 employees that are female?', answer: '40%', difficulty: 'Easy', explanation: '320/800×100=40%.' },
      { id: 7, question: 'Which item had highest production in April?', answer: 'Item C (210 thousand)', difficulty: 'Easy', explanation: 'Apr: A=160, B=95, C=210, D=90, E=170. Highest=C.' },
      { id: 8, question: '% change in Item A production from Jan to May?', answer: '25% increase', difficulty: 'Easy', explanation: '(150−120)/120×100=25%.' },
      { id: 9, question: 'In which month was Item D production lowest?', answer: 'March (70 thousand)', difficulty: 'Easy', explanation: 'D: 75,80,70,90,85. Lowest=March=70.' },
      { id: 10, question: 'What is ratio of total production in Jan to total in May?', answer: '630:770 = 63:77 = 9:11', difficulty: 'Medium', explanation: '630:770=63:77=9:11.' },
      { id: 11, question: 'Item E grew consistently. By what % did it grow from Jan to May?', answer: '≈24.1%', difficulty: 'Medium', explanation: '(180−145)/145×100=35/145×100≈24.1%.' },
      { id: 12, question: 'If Item C production increases by 10% in June, what will it be?', answer: '247.5 thousand', difficulty: 'Medium', explanation: 'May=225. June=225×1.1=247.5.' },
    ],
    chapterSummary: [
      'Compute row and column sums immediately — most questions use them directly.',
      'Caselet: extract all numbers to a structured table BEFORE solving any question.',
      'Watch for "among graduates" vs "among all employees" — conditional % applies to subset only.',
      'Check headers for units — "in thousands" is easy to miss and costs you the answer.',
    ],
  },
];
