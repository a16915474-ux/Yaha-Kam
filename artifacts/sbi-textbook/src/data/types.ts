export interface DiChartKey {
  key: string;
  label: string;
  color: string;
}

export interface DiChart {
  type: 'bar' | 'line' | 'pie';
  title: string;
  note?: string;
  xAxisKey?: string;
  data: Record<string, string | number>[];
  keys: DiChartKey[];
}

export interface Formula {
  label: string;
  formula: string;
  note?: string;
}

export interface Example {
  level: 'Foundation' | 'Prelims' | 'Challenging';
  question: string;
  solution: string[];
  answer: string;
}

export interface PracticeQuestion {
  id: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Trick {
  title: string;
  body: string;
}

export interface Concept {
  heading: string;
  body: string;
}

export interface Chapter {
  id: number;
  title: string;
  part: number;
  partTitle: string;
  examWeight: string;
  whyItMatters: string;
  concepts: Concept[];
  formulas: Formula[];
  tricks: Trick[];
  traps: string[];
  examples: Example[];
  practice: PracticeQuestion[];
  chapterSummary: string[];
  diChart?: DiChart;
}

export interface TextbookData {
  title: string;
  subtitle: string;
  edition: string;
  chapters: Chapter[];
}
