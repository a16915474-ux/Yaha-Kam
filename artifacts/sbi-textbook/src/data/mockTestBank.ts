// Local, offline question bank used by Mock Test and the Question Generator.
// Combines: (1) quant practice questions with a clean numeric answer, turned
// into MCQs with generated distractors, and (2) the hand-authored English &
// Reasoning MCQ banks. Everything runs client-side — no network call needed,
// so these features work with no backend and no "internet required" errors.

import { textbookData } from './index';
import { englishPracticeMcq, reasoningPracticeMcq } from './practiceMcq';

export type Subject = 'quant' | 'english' | 'reasoning';

export interface BankQuestion {
  id: string;
  subject: Subject;
  question: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuantPool(): BankQuestion[] {
  const pool: BankQuestion[] = [];
  for (const chapter of textbookData.chapters) {
    for (const pq of chapter.practice) {
      const clean = pq.answer.trim();
      const match = /^(-?\d+(?:\.\d+)?)\s*%?$/.exec(clean);
      if (!match) continue;
      const value = parseFloat(match[1]);
      const isPct = clean.endsWith('%');
      if (Number.isNaN(value)) continue;

      // Generate 3 plausible numeric distractors deterministically.
      const offsets = [
        Math.max(1, Math.round(Math.abs(value) * 0.1) || 2),
        Math.max(2, Math.round(Math.abs(value) * 0.2) || 3),
        Math.max(3, Math.round(Math.abs(value) * 0.35) || 5),
      ];
      const distractorSet = new Set<string>();
      const fmt = (v: number) => `${Number.isInteger(v) ? v : Math.round(v * 100) / 100}${isPct ? '%' : ''}`;
      const signs = [1, -1, 1];
      offsets.forEach((off, i) => {
        let candidate = value + off * signs[i % signs.length] * (i % 2 === 0 ? 1 : -1);
        if (candidate === value) candidate += off + 1;
        distractorSet.add(fmt(candidate));
      });
      // Ensure exactly 3 unique distractors distinct from the correct answer.
      let extra = 1;
      while (distractorSet.size < 3) {
        const candidate = fmt(value + extra * 7);
        if (candidate !== fmt(value)) distractorSet.add(candidate);
        extra++;
      }
      const distractors = Array.from(distractorSet).slice(0, 3);
      const correctFormatted = fmt(value);
      const allOptions = seededShuffle([correctFormatted, ...distractors], pq.id + chapter.id * 100);
      const letters: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
      const options = {} as Record<'A' | 'B' | 'C' | 'D', string>;
      let correctAnswer: 'A' | 'B' | 'C' | 'D' = 'A';
      allOptions.forEach((opt, idx) => {
        options[letters[idx]] = opt;
        if (opt === correctFormatted) correctAnswer = letters[idx];
      });

      pool.push({
        id: `quant-${chapter.id}-${pq.id}`,
        subject: 'quant',
        question: pq.question,
        options,
        correctAnswer,
        explanation: pq.explanation,
        topic: chapter.title,
        difficulty: pq.difficulty,
      });
    }
  }
  return pool;
}

let cachedBank: BankQuestion[] | null = null;

export function getQuestionBank(): BankQuestion[] {
  if (cachedBank) return cachedBank;
  const quant = buildQuantPool();
  const english: BankQuestion[] = englishPracticeMcq.map(q => ({
    id: q.id,
    subject: 'english',
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    topic: q.topicTitle,
    difficulty: q.difficulty,
  }));
  const reasoning: BankQuestion[] = reasoningPracticeMcq.map(q => ({
    id: q.id,
    subject: 'reasoning',
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    topic: q.topicTitle,
    difficulty: q.difficulty,
  }));
  cachedBank = [...quant, ...english, ...reasoning];
  return cachedBank;
}

export function getBankBySubject(subject: Subject): BankQuestion[] {
  return getQuestionBank().filter(q => q.subject === subject);
}

function shuffleRandom<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Builds a mock test with as close to `totalQuestions` as the bank allows.
 * Prefers matching difficulty, falls back to any difficulty within the
 * selected subjects, and never returns duplicate questions. If the bank has
 * fewer eligible questions than requested, it returns everything available
 * (the caller is expected to surface that to the user).
 */
export function buildMockTest(subjects: Subject[], totalQuestions: number, difficulty: string): BankQuestion[] {
  const bySubject = getQuestionBank().filter(q => subjects.includes(q.subject));
  const preferred = bySubject.filter(q => difficulty === 'Mixed' || q.difficulty === difficulty);

  const perSubjectTarget = Math.ceil(totalQuestions / subjects.length);
  const seen = new Set<string>();
  let selected: BankQuestion[] = [];

  const takeFrom = (source: BankQuestion[], perSubjectCap: number | null) => {
    for (const s of subjects) {
      if (selected.length >= totalQuestions) break;
      const subjPool = shuffleRandom(source.filter(q => q.subject === s && !seen.has(q.id)));
      const cap = perSubjectCap ?? (totalQuestions - selected.length);
      for (const q of subjPool.slice(0, cap)) {
        if (selected.length >= totalQuestions) break;
        seen.add(q.id);
        selected.push(q);
      }
    }
  };

  // Pass 1: preferred difficulty, roughly even split across subjects.
  takeFrom(preferred, perSubjectTarget);
  // Pass 2: preferred difficulty, fill any remaining slots regardless of split.
  if (selected.length < totalQuestions) takeFrom(preferred, null);
  // Pass 3: any difficulty within the selected subjects, fill remaining slots.
  if (selected.length < totalQuestions) takeFrom(bySubject, null);

  return shuffleRandom(selected);
}

export function pickQuestion(subject: Subject, topic: string, difficulty: string): BankQuestion | null {
  const pool = getBankBySubject(subject);
  const topicLower = topic.trim().toLowerCase();
  let matches = pool.filter(q =>
    (difficulty === 'any' || q.difficulty === difficulty) &&
    (q.topic.toLowerCase().includes(topicLower) || topicLower.includes(q.topic.toLowerCase().split(' ')[0]))
  );
  if (matches.length === 0) matches = pool.filter(q => difficulty === 'any' || q.difficulty === difficulty);
  if (matches.length === 0) matches = pool;
  if (matches.length === 0) return null;
  return matches[Math.floor(Math.random() * matches.length)];
}
