import type { TextbookData } from './types';
import { part1Chapters } from './part1';
import { part2Chapters } from './part2';
import { part3Chapters } from './part3';
import { part4Chapters } from './part4';
import { part5Chapters } from './part5';

export const textbookData: TextbookData = {
  title: 'SBI PO Prelims',
  subtitle: 'Complete Quantitative Aptitude Textbook',
  edition: 'July 2026 Edition',
  chapters: [
    ...part1Chapters,
    ...part2Chapters,
    ...part3Chapters,
    ...part4Chapters,
    ...part5Chapters,
  ],
};

export type { Chapter, TextbookData, Formula, Example, PracticeQuestion, Trick, Concept } from './types';

export const parts = [
  { id: 1, title: 'Foundations', subtitle: 'Number System, Simplification, Series & Quadratic Equations', color: 'blue', chapters: [1, 2, 3, 4] },
  { id: 2, title: 'Arithmetic Core', subtitle: 'Percentage, Ratio, Averages, Profit-Loss, Interest, Time-Work, Speed & Mixtures', color: 'emerald', chapters: [5, 6, 7, 8, 9, 10, 11, 12] },
  { id: 3, title: 'Advanced Arithmetic & Logic', subtitle: 'Permutation-Combination, Probability, Mensuration & Data Sufficiency', color: 'violet', chapters: [13, 14, 15] },
  { id: 4, title: 'Data Interpretation', subtitle: 'Bar Graphs, Line Graphs, Pie Charts, Tables & Caselets', color: 'orange', chapters: [16, 17, 18, 19] },
  { id: 5, title: 'Strategy', subtitle: 'Previous-Year Pattern & Final Strategy', color: 'rose', chapters: [20] },
];
