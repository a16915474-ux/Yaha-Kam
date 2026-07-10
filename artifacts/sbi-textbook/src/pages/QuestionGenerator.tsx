import React, { useState } from 'react';
import { Link } from 'wouter';
import { ChevronLeft, Zap, ChevronDown, ChevronUp, CheckCircle2, RefreshCw, Bookmark, BookmarkCheck } from 'lucide-react';
import { pickQuestion } from '@/data/mockTestBank';

type Subject = 'quant' | 'english' | 'reasoning';
type Difficulty = 'Easy' | 'Medium' | 'Hard';

const topicSuggestions: Record<Subject, string[]> = {
  quant: ['Percentage', 'Ratio & Proportion', 'Profit, Loss & Discount', 'Simple & Compound Interest', 'Time & Work', 'Time, Speed & Distance', 'Mixture & Alligation', 'Averages', 'Number Series', 'Quadratic Equations', 'Simplification', 'Mensuration', 'Permutation & Combination', 'Probability', 'Data Interpretation — Bar Graph', 'Data Interpretation — Pie Chart', 'Data Interpretation — Line Graph', 'Data Interpretation — Table', 'Data Sufficiency', 'Number System'],
  english: ['Reading Comprehension', 'Cloze Test', 'Para Jumbles', 'Error Detection', 'Fill in the Blanks', 'Vocabulary — Synonyms & Antonyms', 'Idioms & Phrases'],
  reasoning: ['Puzzles & Seating Arrangement', 'Blood Relations', 'Syllogism', 'Coding-Decoding', 'Inequality', 'Direction Sense', 'Input-Output Machine', 'Alphanumeric Series', 'Data Sufficiency'],
};

const qtypeSuggestions: Record<Subject, string[]> = {
  quant: ['Pipe & cistern variant', 'Upstream & downstream', 'Partnership', 'Discount on marked price', 'Population growth', 'Train crossing bridge', 'Work & wages', 'Age-related', 'Percentage increase/decrease'],
  english: ['Inference question', 'Main idea', 'Vocabulary in context', 'Tone of the author', 'Connector-based blank', 'Grammar error', 'Antonym-based'],
  reasoning: ['Linear arrangement', 'Circular arrangement', 'Floor puzzle', 'Two-statement syllogism', 'Coded relation', 'Shadow-based direction', 'Number-word mixed series'],
};

interface GeneratedQuestion {
  question: string;
  options: Record<string, string>;
  correctAnswer: string;
  explanation: string;
  topic: string;
  difficulty: string;
  questionType: string;
}

interface SavedQuestion extends GeneratedQuestion { savedAt: string; subject: Subject; }

export default function QuestionGeneratorPage() {
  const [subject, setSubject] = useState<Subject>('quant');
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [questionType, setQuestionType] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [question, setQuestion] = useState<GeneratedQuestion | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [savedQuestions, setSavedQuestions] = useState<SavedQuestion[]>(() => {
    try { return JSON.parse(localStorage.getItem('saved-questions') || '[]'); } catch { return []; }
  });
  const [isSaved, setIsSaved] = useState(false);
  const [showSaved, setShowSaved] = useState(false);

  const generate = async () => {
    if (!topic.trim()) { setError('Please enter a topic.'); return; }
    setError('');
    setLoading(true);
    setQuestion(null);
    setShowAnswer(false);
    setIsSaved(false);
    // Runs fully offline against the local question bank.
    await new Promise(resolve => setTimeout(resolve, 300));
    try {
      const picked = pickQuestion(subject, topic, difficulty);
      if (!picked) throw new Error('No matching question found');
      setQuestion({
        question: picked.question,
        options: picked.options,
        correctAnswer: picked.correctAnswer,
        explanation: picked.explanation,
        topic: picked.topic,
        difficulty: picked.difficulty,
        questionType: questionType || '',
      });
    } catch (e) {
      setError('No question found for this topic yet. Try a different topic or difficulty.');
    } finally {
      setLoading(false);
    }
  };

  const saveQuestion = () => {
    if (!question) return;
    const sq: SavedQuestion = { ...question, savedAt: new Date().toLocaleString(), subject };
    const updated = [sq, ...savedQuestions];
    setSavedQuestions(updated);
    localStorage.setItem('saved-questions', JSON.stringify(updated));
    setIsSaved(true);
  };

  const deleteSaved = (idx: number) => {
    const updated = savedQuestions.filter((_, i) => i !== idx);
    setSavedQuestions(updated);
    localStorage.setItem('saved-questions', JSON.stringify(updated));
  };

  const subjectColor: Record<Subject, string> = { quant: 'bg-orange-500', english: 'bg-blue-500', reasoning: 'bg-violet-500' };
  const diffBtnClass = (d: Difficulty) => difficulty === d ? 'bg-amber-500 text-white border-amber-500' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400';

  return (
    <div className="min-h-screen bg-[#f0f4f8]">
      <header className="bg-[#1e2a4a] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-white/70 hover:text-white"><ChevronLeft className="w-5 h-5" /></Link>
          <h1 className="font-serif font-bold text-xl flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" /> Question Generator
          </h1>
        </div>
        <button onClick={() => setShowSaved(p => !p)} className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg font-semibold text-sm transition-colors">
          <Bookmark className="w-4 h-4" /> Saved ({savedQuestions.length})
        </button>
      </header>

      <div className="max-w-3xl mx-auto p-6">
        {/* Saved Questions Panel */}
        {showSaved && savedQuestions.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
            <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><BookmarkCheck className="w-5 h-5 text-amber-500" /> Saved Questions</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {savedQuestions.map((sq, idx) => (
                <div key={idx} className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded font-bold text-white ${subjectColor[sq.subject]}`}>{sq.subject}</span>
                      <span className="text-xs text-slate-400">{sq.savedAt}</span>
                    </div>
                    <button onClick={() => deleteSaved(idx)} className="text-xs text-rose-500 hover:text-rose-700 font-semibold">Remove</button>
                  </div>
                  <p className="text-sm text-slate-800 font-medium">{sq.question}</p>
                  <p className="text-xs text-emerald-700 mt-1 font-semibold">Answer: {sq.correctAnswer}. {sq.options[sq.correctAnswer]}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Generator Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-6">
          <h2 className="text-xl font-serif font-bold text-slate-900 mb-6">Generate a Question</h2>

          {/* Subject */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Subject</label>
            <div className="grid grid-cols-3 gap-3">
              {(['quant', 'english', 'reasoning'] as Subject[]).map(s => (
                <button key={s} onClick={() => { setSubject(s); setTopic(''); setQuestionType(''); }}
                  className={`py-2.5 rounded-lg border-2 font-semibold text-sm capitalize transition-all ${subject === s ? 'border-[#1e2a4a] bg-[#1e2a4a] text-white' : 'border-slate-200 text-slate-600 hover:border-slate-400'}`}>
                  {s === 'quant' ? 'Quantitative' : s === 'english' ? 'English' : 'Reasoning'}
                </button>
              ))}
            </div>
          </div>

          {/* Topic */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Topic *</label>
            <input
              type="text" value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g. Percentage, Syllogism, Cloze Test..."
              className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-[#1e2a4a] transition-colors"
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {topicSuggestions[subject].map(t => (
                <button key={t} onClick={() => setTopic(t)}
                  className={`text-xs px-2.5 py-1 rounded-full border font-medium transition-all ${topic === t ? 'border-[#1e2a4a] bg-[#1e2a4a] text-white' : 'border-slate-200 text-slate-500 hover:border-slate-400'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Difficulty</label>
            <div className="flex gap-3">
              {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map(d => (
                <button key={d} onClick={() => setDifficulty(d)}
                  className={`flex-1 py-2.5 rounded-lg border-2 font-bold text-sm transition-all ${diffBtnClass(d)}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Question Type */}
          <div className="mb-8">
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Question Type <span className="text-slate-400 font-normal normal-case text-xs">(optional)</span></label>
            <input
              type="text" value={questionType} onChange={e => setQuestionType(e.target.value)} placeholder="e.g. upstream/downstream, inference, circular arrangement..."
              className="w-full border-2 border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-[#1e2a4a] transition-colors mb-2"
            />
            <div className="flex flex-wrap gap-2">
              {qtypeSuggestions[subject].map(t => (
                <button key={t} onClick={() => setQuestionType(t)}
                  className={`text-xs px-2.5 py-1 rounded-full border font-medium transition-all ${questionType === t ? 'border-amber-500 bg-amber-50 text-amber-800' : 'border-slate-200 text-slate-500 hover:border-slate-400'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {error && <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-sm">{error}</div>}

          <button onClick={generate} disabled={loading}
            className="w-full py-4 bg-amber-500 text-white font-bold text-lg rounded-xl hover:bg-amber-600 transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
            {loading ? <><RefreshCw className="w-5 h-5 animate-spin" /> Generating...</> : <><Zap className="w-5 h-5" /> Generate Question</>}
          </button>
        </div>

        {/* Generated Question */}
        {question && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-[#1e2a4a] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2.5 py-1 rounded font-bold text-white ${subjectColor[subject]}`}>{subject}</span>
                <span className="text-xs text-white/70">{question.topic}</span>
                <span className={`text-xs px-2 py-0.5 rounded font-bold ${question.difficulty === 'Easy' ? 'bg-emerald-400 text-white' : question.difficulty === 'Hard' ? 'bg-rose-400 text-white' : 'bg-amber-400 text-white'}`}>{question.difficulty}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={saveQuestion} disabled={isSaved}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${isSaved ? 'bg-amber-400 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}>
                  {isSaved ? <><BookmarkCheck className="w-4 h-4" /> Saved</> : <><Bookmark className="w-4 h-4" /> Save</>}
                </button>
                <button onClick={generate}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 rounded-lg text-sm font-semibold text-white transition-colors">
                  <RefreshCw className="w-4 h-4" /> New
                </button>
              </div>
            </div>

            <div className="p-6">
              {question.questionType && (
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">{question.questionType}</div>
              )}
              <p className="text-lg font-medium text-slate-900 leading-relaxed mb-6">{question.question}</p>

              <div className="space-y-3 mb-6">
                {['A', 'B', 'C', 'D'].map(key => {
                  const isCorrect = showAnswer && question.correctAnswer === key;
                  return (
                    <div key={key} className={`flex items-start p-4 rounded-xl border-2 transition-all ${isCorrect ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 bg-slate-50'}`}>
                      <span className={`font-bold mr-3 shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs ${isCorrect ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-400 text-slate-500'}`}>{key}</span>
                      <span className={`font-medium ${isCorrect ? 'text-emerald-900' : 'text-slate-800'}`}>{question.options[key]}</span>
                      {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 ml-auto shrink-0" />}
                    </div>
                  );
                })}
              </div>

              <button onClick={() => setShowAnswer(p => !p)}
                className="w-full py-3 border-2 border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2 transition-colors">
                {showAnswer ? <><ChevronUp className="w-4 h-4" /> Hide Answer & Explanation</> : <><ChevronDown className="w-4 h-4" /> Show Answer & Explanation</>}
              </button>

              {showAnswer && (
                <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span className="font-bold text-slate-900">Correct Answer: {question.correctAnswer}. {question.options[question.correctAnswer]}</span>
                  </div>
                  <div className="text-slate-700 text-sm leading-relaxed">
                    <span className="font-bold text-slate-900 block mb-2">Step-by-Step Explanation:</span>
                    {question.explanation}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
