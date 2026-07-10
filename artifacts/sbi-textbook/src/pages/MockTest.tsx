import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'wouter';
import { ChevronLeft, Timer, CheckCircle2, XCircle, AlertCircle, RotateCcw, Home, BookmarkCheck, ChevronDown, ChevronRight } from 'lucide-react';
import { buildMockTest, type BankQuestion, type Subject as BankSubject } from '@/data/mockTestBank';

type Subject = BankSubject;
type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Mixed';
type Step = 'setup' | 'loading' | 'test' | 'results';

type Question = BankQuestion;

const subjectLabels: Record<Subject, string> = { quant: 'Quantitative', english: 'English', reasoning: 'Reasoning' };
const subjectColors: Record<Subject, string> = { quant: 'bg-orange-100 text-orange-800', english: 'bg-blue-100 text-blue-800', reasoning: 'bg-violet-100 text-violet-800' };
const diffColors: Record<string, string> = { Easy: 'bg-emerald-100 text-emerald-800', Medium: 'bg-amber-100 text-amber-800', Hard: 'bg-rose-100 text-rose-800', Mixed: 'bg-slate-100 text-slate-800' };

export default function MockTestPage() {
  const [step, setStep] = useState<Step>('setup');
  const [subjects, setSubjects] = useState<Subject[]>(['quant', 'english', 'reasoning']);
  const [difficulty, setDifficulty] = useState<Difficulty>('Mixed');
  const [totalQuestions, setTotalQuestions] = useState(20);
  const [timeLimit, setTimeLimit] = useState(20);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [markedForReview, setMarkedForReview] = useState<Set<number>>(new Set());
  const [timeLeft, setTimeLeft] = useState(0);
  const [error, setError] = useState('');
  const [showExplanation, setShowExplanation] = useState<Set<number>>(new Set());
  const [submitDialog, setSubmitDialog] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback((seconds: number) => {
    setTimeLeft(seconds);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setStep('results');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  const generateTest = async () => {
    if (subjects.length === 0) { setError('Please select at least one subject.'); return; }
    setError('');
    setStep('loading');
    // Question generation runs fully offline from the local question bank —
    // the short delay below is just to give the loading screen a purpose.
    await new Promise(resolve => setTimeout(resolve, 400));
    try {
      const data = buildMockTest(subjects, totalQuestions, difficulty);
      if (!data || data.length === 0) throw new Error('No questions available for this selection');
      setQuestions(data);
      setAnswers({});
      setMarkedForReview(new Set());
      setCurrent(0);
      setShowExplanation(new Set());
      setStep('test');
      if (timeLimit > 0) startTimer(timeLimit * 60);
    } catch (e) {
      setError('Could not build a test for this selection. Try different subjects or difficulty.');
      setStep('setup');
    }
  };

  const submitTest = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setSubmitDialog(false);
    setStep('results');
  };

  const toggleSubject = (s: Subject) => {
    setSubjects(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const toggleMark = () => {
    setMarkedForReview(prev => {
      const next = new Set(prev);
      next.has(current) ? next.delete(current) : next.add(current);
      return next;
    });
  };

  // Results calculation
  const correct = questions.filter((q, i) => answers[i] === q.correctAnswer).length;
  const wrong = questions.filter((q, i) => answers[i] !== undefined && answers[i] !== q.correctAnswer).length;
  const skipped = questions.length - correct - wrong;
  const score = correct - wrong * 0.25;
  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const unanswered = questions.filter((_, i) => answers[i] === undefined).length;

  const timerColor = timeLeft < 120 ? 'text-rose-600' : timeLeft < 300 ? 'text-amber-600' : 'text-slate-700';
  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  // ─── SETUP SCREEN ───────────────────────────────────────────
  if (step === 'setup') return (
    <div className="min-h-screen bg-[#f0f4f8] flex flex-col">
      <header className="bg-[#1e2a4a] text-white px-6 py-4 flex items-center">
        <Link href="/" className="flex items-center text-white/70 hover:text-white mr-4"><ChevronLeft className="w-5 h-5" /></Link>
        <h1 className="font-serif font-bold text-xl">Mock Test</h1>
      </header>
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-lg max-w-xl w-full p-8">
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Configure Your Test</h2>
          <p className="text-slate-500 mb-8">We'll build a fresh set of questions from the question bank based on your settings.</p>

          {error && <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-sm">{error}</div>}

          {/* Subjects */}
          <div className="mb-7">
            <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Subjects</label>
            <div className="grid grid-cols-3 gap-3">
              {(['quant', 'english', 'reasoning'] as Subject[]).map(s => (
                <button key={s} onClick={() => toggleSubject(s)}
                  className={`py-3 rounded-xl border-2 font-semibold text-sm transition-all ${subjects.includes(s) ? 'border-[#1e2a4a] bg-[#1e2a4a] text-white' : 'border-slate-200 text-slate-600 hover:border-slate-400'}`}>
                  {subjectLabels[s]}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div className="mb-7">
            <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Difficulty</label>
            <div className="grid grid-cols-4 gap-2">
              {(['Easy', 'Medium', 'Hard', 'Mixed'] as Difficulty[]).map(d => (
                <button key={d} onClick={() => setDifficulty(d)}
                  className={`py-2.5 rounded-lg border-2 font-semibold text-sm transition-all ${difficulty === d ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-slate-200 text-slate-600 hover:border-slate-400'}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Questions */}
          <div className="mb-7">
            <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Questions</label>
            <div className="grid grid-cols-3 gap-3">
              {[10, 20, 30].map(n => (
                <button key={n} onClick={() => setTotalQuestions(n)}
                  className={`py-3 rounded-xl border-2 font-bold transition-all ${totalQuestions === n ? 'border-[#1e2a4a] bg-[#1e2a4a] text-white' : 'border-slate-200 text-slate-600 hover:border-slate-400'}`}>
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Time */}
          <div className="mb-8">
            <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Time Limit</label>
            <div className="grid grid-cols-4 gap-2">
              {[10, 20, 30, 0].map(t => (
                <button key={t} onClick={() => setTimeLimit(t)}
                  className={`py-2.5 rounded-lg border-2 font-semibold text-sm transition-all ${timeLimit === t ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-slate-200 text-slate-600 hover:border-slate-400'}`}>
                  {t === 0 ? 'No Limit' : `${t} min`}
                </button>
              ))}
            </div>
          </div>

          <button onClick={generateTest} className="w-full py-4 bg-[#1e2a4a] text-white font-bold text-lg rounded-xl hover:bg-[#2a3a5e] transition-colors">
            Start Mock Test →
          </button>
        </div>
      </div>
    </div>
  );

  // ─── LOADING ────────────────────────────────────────────────
  if (step === 'loading') return (
    <div className="min-h-screen bg-[#1e2a4a] flex items-center justify-center">
      <div className="text-center text-white px-6">
        <div className="w-16 h-16 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-6" />
        <h2 className="text-2xl font-serif font-bold mb-2">Generating {totalQuestions} Questions</h2>
        <p className="text-slate-300">Putting together your personalised test...</p>
      </div>
    </div>
  );

  // ─── TEST SCREEN ─────────────────────────────────────────────
  if (step === 'test') {
    const q = questions[current];
    const optionKeys = ['A', 'B', 'C', 'D'];
    const answered = Object.keys(answers).length;
    const isMarked = markedForReview.has(current);

    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        {/* Top Bar */}
        <header className="bg-[#1e2a4a] text-white px-4 py-3 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="font-bold text-sm">Q {current + 1} / {questions.length}</span>
            <span className={`text-xs px-2 py-0.5 rounded font-bold ${subjectColors[q.subject]}`}>{subjectLabels[q.subject]}</span>
            <span className={`text-xs px-2 py-0.5 rounded font-bold ${diffColors[q.difficulty]}`}>{q.difficulty}</span>
          </div>
          <div className="flex items-center gap-3">
            {timeLimit > 0 && (
              <div className={`font-mono font-bold text-sm flex items-center gap-1 bg-white/10 px-3 py-1 rounded-lg ${timerColor} text-white`}>
                <Timer className="w-4 h-4" />
                {formatTime(timeLeft)}
              </div>
            )}
            <button onClick={() => setSubmitDialog(true)} className="bg-amber-500 text-white font-bold text-sm px-4 py-1.5 rounded-lg hover:bg-amber-600 transition-colors">
              Submit
            </button>
          </div>
        </header>

        <div className="flex flex-1 max-w-5xl mx-auto w-full gap-4 p-4">
          {/* Main Question */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-4">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Topic: {q.topic}</div>
              <p className="text-lg font-medium text-slate-900 leading-relaxed mb-6">{q.question}</p>
              <div className="space-y-3">
                {optionKeys.map(key => {
                  const selected = answers[current] === key;
                  return (
                    <button key={key} onClick={() => setAnswers(prev => ({ ...prev, [current]: key }))}
                      className={`w-full text-left flex items-start p-4 rounded-xl border-2 transition-all font-medium ${selected ? 'border-[#1e2a4a] bg-[#1e2a4a] text-white' : 'border-slate-200 hover:border-slate-400 bg-white text-slate-800'}`}>
                      <span className={`font-bold mr-3 shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs ${selected ? 'border-white text-white' : 'border-slate-400 text-slate-600'}`}>{key}</span>
                      {q.options[key as 'A' | 'B' | 'C' | 'D']}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button onClick={() => setCurrent(p => Math.max(0, p - 1))} disabled={current === 0}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg font-semibold text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40">
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <button onClick={toggleMark}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm border transition-all ${isMarked ? 'bg-amber-100 border-amber-400 text-amber-800' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                <BookmarkCheck className="w-4 h-4" />
                {isMarked ? 'Marked' : 'Mark for Review'}
              </button>
              <button onClick={() => setCurrent(p => Math.min(questions.length - 1, p + 1))} disabled={current === questions.length - 1}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg font-semibold text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40">
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Question Palette */}
          <div className="w-52 shrink-0 hidden md:block">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sticky top-20">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Question Palette</div>
              <div className="grid grid-cols-5 gap-1.5 mb-4">
                {questions.map((_, i) => {
                  const isAnswered = answers[i] !== undefined;
                  const isCurrent = i === current;
                  const isRev = markedForReview.has(i);
                  return (
                    <button key={i} onClick={() => setCurrent(i)}
                      className={`w-7 h-7 text-xs font-bold rounded flex items-center justify-center transition-all ring-2 ${isCurrent ? 'ring-[#1e2a4a]' : 'ring-transparent'} ${isRev ? 'bg-amber-400 text-white' : isAnswered ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {i + 1}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2"><span className="w-4 h-4 bg-emerald-500 rounded" /><span>Answered ({answered})</span></div>
                <div className="flex items-center gap-2"><span className="w-4 h-4 bg-amber-400 rounded" /><span>Marked ({markedForReview.size})</span></div>
                <div className="flex items-center gap-2"><span className="w-4 h-4 bg-slate-100 border rounded" /><span>Not Answered</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Submit dialog */}
        {submitDialog && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Submit Test?</h3>
              <p className="text-slate-600 mb-6">{unanswered > 0 ? `${unanswered} question${unanswered > 1 ? 's' : ''} unanswered. Skipped questions score 0 (no penalty).` : 'All questions answered. Ready to submit?'}</p>
              <div className="flex gap-3">
                <button onClick={() => setSubmitDialog(false)} className="flex-1 py-3 border-2 border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50">Go Back</button>
                <button onClick={submitTest} className="flex-1 py-3 bg-[#1e2a4a] rounded-xl font-bold text-white hover:bg-[#2a3a5e]">Submit</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ─── RESULTS ──────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#f0f4f8]">
      <header className="bg-[#1e2a4a] text-white px-6 py-4 flex items-center justify-between">
        <h1 className="font-serif font-bold text-xl">Test Results</h1>
        <div className="flex gap-3">
          <button onClick={() => { setStep('setup'); setQuestions([]); }} className="flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg font-semibold text-sm transition-colors">
            <RotateCcw className="w-4 h-4" /> New Test
          </button>
          <Link href="/" className="flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg font-semibold text-sm">
            <Home className="w-4 h-4" /> Home
          </Link>
        </div>
      </header>

      <div className="max-w-3xl mx-auto p-6">
        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-6 text-center">
          <div className="text-6xl font-bold font-serif text-[#1e2a4a] mb-1">{score.toFixed(2)}</div>
          <div className="text-slate-400 mb-6">out of {questions.length} &nbsp;•&nbsp; {pct}%</div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              <div className="text-3xl font-bold text-emerald-700">{correct}</div>
              <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mt-1">Correct</div>
              <div className="text-xs text-emerald-500">+{correct} marks</div>
            </div>
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-4">
              <div className="text-3xl font-bold text-rose-700">{wrong}</div>
              <div className="text-xs font-bold text-rose-600 uppercase tracking-wider mt-1">Wrong</div>
              <div className="text-xs text-rose-500">−{(wrong * 0.25).toFixed(2)} marks</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-3xl font-bold text-slate-600">{skipped}</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Skipped</div>
              <div className="text-xs text-slate-400">No penalty</div>
            </div>
          </div>

          <div className="text-sm text-slate-500 bg-slate-50 rounded-lg p-3">
            Score formula: Correct × 1 − Wrong × 0.25 = <span className="font-bold text-slate-800">{score.toFixed(2)}</span>
          </div>
        </div>

        {/* Answer Review */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold font-serif text-slate-900">Answer Review</h2>
          {questions.map((q, i) => {
            const userAns = answers[i];
            const isCorrect = userAns === q.correctAnswer;
            const isSkipped = userAns === undefined;
            return (
              <div key={i} className={`bg-white rounded-xl shadow-sm border-2 overflow-hidden ${isCorrect ? 'border-emerald-200' : isSkipped ? 'border-slate-200' : 'border-rose-200'}`}>
                <div className={`px-5 py-3 flex items-center justify-between ${isCorrect ? 'bg-emerald-50' : isSkipped ? 'bg-slate-50' : 'bg-rose-50'}`}>
                  <div className="flex items-center gap-2">
                    {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : isSkipped ? <AlertCircle className="w-5 h-5 text-slate-400" /> : <XCircle className="w-5 h-5 text-rose-600" />}
                    <span className="font-bold text-sm">Q{i + 1}</span>
                    <span className={`text-xs px-2 py-0.5 rounded font-bold ${subjectColors[q.subject]}`}>{subjectLabels[q.subject]}</span>
                    <span className="text-xs text-slate-500">{q.topic}</span>
                  </div>
                  <button onClick={() => setShowExplanation(prev => { const n = new Set(prev); n.has(i) ? n.delete(i) : n.add(i); return n; })}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1">
                    {showExplanation.has(i) ? 'Hide' : 'Explanation'} <ChevronDown className={`w-3 h-3 transition-transform ${showExplanation.has(i) ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                <div className="p-5">
                  <p className="text-slate-800 font-medium mb-3">{q.question}</p>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {(['A', 'B', 'C', 'D'] as string[]).map(key => {
                      const isUser = userAns === key;
                      const isRight = q.correctAnswer === key;
                      return (
                        <div key={key} className={`flex items-start p-2.5 rounded-lg text-sm border ${isRight ? 'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold' : isUser && !isRight ? 'border-rose-400 bg-rose-50 text-rose-900' : 'border-slate-100 bg-slate-50 text-slate-600'}`}>
                          <span className="font-bold mr-2 shrink-0">{key}.</span>
                          {q.options[key as 'A' | 'B' | 'C' | 'D']}
                          {isRight && <CheckCircle2 className="w-4 h-4 ml-auto text-emerald-600 shrink-0" />}
                          {isUser && !isRight && <XCircle className="w-4 h-4 ml-auto text-rose-600 shrink-0" />}
                        </div>
                      );
                    })}
                  </div>
                  {showExplanation.has(i) && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-3 text-sm text-amber-900">
                      <span className="font-bold block mb-1">Explanation:</span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
