import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'wouter';
import { textbookData, parts, Chapter } from '@/data/index';
import type { DiChart } from '@/data/types';
import { 
  Printer, ChevronLeft, ChevronRight, Menu, X, 
  Lightbulb, AlertTriangle, Calculator, FileText,
  Target, Info, CheckCircle2, ChevronDown, BarChart2
} from 'lucide-react';
import * as Collapsible from '@radix-ui/react-collapsible';
import * as Tabs from '@radix-ui/react-tabs';
import { Sidebar } from '@/components/Sidebar';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

// ── DI Chart Section ─────────────────────────────────────────────────────────
function DiChartSection({ chart }: { chart: DiChart }) {
  const PIE_COLORS = ['#1e2a4a', '#f97316', '#10b981', '#8b5cf6', '#ef4444', '#0ea5e9', '#facc15', '#64748b'];

  return (
    <section className="mb-16 no-print">
      <h2 className="text-2xl font-bold font-serif text-slate-900 mb-3 flex items-center border-b border-orange-200 pb-2">
        <BarChart2 className="w-6 h-6 mr-3 text-orange-500" />
        Sample Data Chart — Study This Graph
      </h2>
      <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
          <div>
            <p className="font-bold text-orange-900 text-lg leading-snug">{chart.title}</p>
            {chart.note && (
              <p className="text-orange-700 text-sm mt-1 italic">📌 {chart.note}</p>
            )}
          </div>
          <span className="shrink-0 text-xs font-bold uppercase tracking-wider bg-orange-200 text-orange-800 px-3 py-1 rounded-full self-start">
            {chart.type === 'bar' ? 'Bar Graph' : chart.type === 'line' ? 'Line Graph' : 'Pie Chart'}
          </span>
        </div>

        {/* BAR CHART */}
        {chart.type === 'bar' && (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={chart.data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#fed7aa" />
              <XAxis dataKey={chart.xAxisKey || 'name'} tick={{ fontSize: 12, fontWeight: 600, fill: '#7c3a00' }} />
              <YAxis tick={{ fontSize: 11, fill: '#7c3a00' }} />
              <Tooltip
                contentStyle={{ background: '#fff7ed', border: '1px solid #fdba74', borderRadius: 8, fontSize: 13 }}
                formatter={(value: number, name: string) => [value.toLocaleString(), name]}
              />
              <Legend wrapperStyle={{ fontSize: 13, fontWeight: 600 }} />
              {chart.keys.map((k) => (
                <Bar key={k.key} dataKey={k.key} name={k.label} fill={k.color} radius={[3, 3, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        )}

        {/* LINE CHART */}
        {chart.type === 'line' && (
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={chart.data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#fed7aa" />
              <XAxis dataKey={chart.xAxisKey || 'name'} tick={{ fontSize: 12, fontWeight: 600, fill: '#7c3a00' }} />
              <YAxis tick={{ fontSize: 11, fill: '#7c3a00' }} />
              <Tooltip
                contentStyle={{ background: '#fff7ed', border: '1px solid #fdba74', borderRadius: 8, fontSize: 13 }}
                formatter={(value: number, name: string) => [value.toLocaleString(), name]}
              />
              <Legend wrapperStyle={{ fontSize: 13, fontWeight: 600 }} />
              {chart.keys.map((k) => (
                <Line
                  key={k.key}
                  type="monotone"
                  dataKey={k.key}
                  name={k.label}
                  stroke={k.color}
                  strokeWidth={3}
                  dot={{ r: 5, fill: k.color, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 7 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )}

        {/* PIE CHART */}
        {chart.type === 'pie' && (
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chart.data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  innerRadius={40}
                  paddingAngle={2}
                  label={({ name, value }: { name: string; value: number }) => `${name} ${value}%`}
                  labelLine={true}
                >
                  {chart.data.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#fff7ed', border: '1px solid #fdba74', borderRadius: 8, fontSize: 13 }}
                  formatter={(value: number, name: string, entry: any) => [
                    `${value}% (${entry.payload.count} students)`, name
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Legend table */}
            <div className="w-full lg:w-auto shrink-0">
              <table className="text-sm border-collapse">
                <thead>
                  <tr>
                    <th className="text-left pr-4 pb-2 text-orange-800 font-bold">Stream</th>
                    <th className="text-right pr-4 pb-2 text-orange-800 font-bold">%</th>
                    <th className="text-right pb-2 text-orange-800 font-bold">Count</th>
                  </tr>
                </thead>
                <tbody>
                  {chart.data.map((row, idx) => (
                    <tr key={idx} className="border-t border-orange-100">
                      <td className="py-1.5 pr-4 flex items-center gap-2">
                        <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: PIE_COLORS[idx % PIE_COLORS.length] }} />
                        {row.name as string}
                      </td>
                      <td className="text-right pr-4 font-mono font-semibold text-slate-700">{row.value as number}%</td>
                      <td className="text-right font-mono font-semibold text-slate-700">{(row.count as number).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <p className="mt-4 text-xs text-orange-700 font-medium">
          💡 Tip: Practice reading this graph before attempting the worked examples below. Jot down the values on paper first.
        </p>
      </div>
    </section>
  );
}

const partColors: Record<number, { bg: string, text: string, border: string, badge: string }> = {
  1: { bg: 'bg-blue-50', text: 'text-blue-900', border: 'border-blue-200', badge: 'bg-blue-100 text-blue-700' },
  2: { bg: 'bg-emerald-50', text: 'text-emerald-900', border: 'border-emerald-200', badge: 'bg-emerald-100 text-emerald-700' },
  3: { bg: 'bg-violet-50', text: 'text-violet-900', border: 'border-violet-200', badge: 'bg-violet-100 text-violet-700' },
  4: { bg: 'bg-orange-50', text: 'text-orange-900', border: 'border-orange-200', badge: 'bg-orange-100 text-orange-700' },
  5: { bg: 'bg-rose-50', text: 'text-rose-900', border: 'border-rose-200', badge: 'bg-rose-100 text-rose-700' },
};

function normalizeAnswer(s: string): string {
  return s
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9.]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .join(' ');
}

function PracticeQuestionCard({ pq, index }: { pq: import('@/data/types').PracticeQuestion; index: number }) {
  const [userAnswer, setUserAnswer] = useState('');
  const [checked, setChecked] = useState<'correct' | 'wrong' | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const diffColors = {
    'Easy': 'bg-emerald-100 text-emerald-800',
    'Medium': 'bg-amber-100 text-amber-800',
    'Hard': 'bg-rose-100 text-rose-800',
  };

  const checkAnswer = () => {
    if (!userAnswer.trim()) return;
    const norm = normalizeAnswer(userAnswer);
    const target = normalizeAnswer(pq.answer);
    // Exact match, or the target contains the user's answer as a whole word
    // (handles cases like target "5 numbers" vs typed "5"), never the reverse
    // (which would let a long, mostly-wrong guess match a short answer).
    const escaped = norm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wholeWordRe = new RegExp('(^|\\s)' + escaped + '(\\s|$)');
    const isCorrect = norm.length > 0 && (norm === target || wholeWordRe.test(target));
    setChecked(isCorrect ? 'correct' : 'wrong');
    setShowExplanation(true);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm print-break-inside-avoid">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <span className="bg-slate-800 text-white font-bold w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">
            {index + 1}
          </span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wide ${diffColors[pq.difficulty]}`}>
            {pq.difficulty}
          </span>
        </div>
      </div>

      <div className="text-lg text-slate-900 mb-6 font-medium">
        {pq.question}
      </div>

      {pq.options && pq.options.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 no-print">
          {pq.options.map((opt, oIdx) => {
            const letter = String.fromCharCode(65 + oIdx);
            const isSelected = userAnswer === opt;
            const isRightOpt = checked && normalizeAnswer(opt) === normalizeAnswer(pq.answer);
            const isWrongSelected = checked === 'wrong' && isSelected;
            return (
              <button
                key={oIdx}
                onClick={() => { if (!checked) setUserAnswer(opt); }}
                disabled={!!checked}
                className={`text-left border-2 rounded-lg p-3 transition-all ${
                  isRightOpt ? 'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold'
                  : isWrongSelected ? 'border-rose-400 bg-rose-50 text-rose-900'
                  : isSelected ? 'border-slate-800 bg-slate-50 text-slate-900'
                  : 'border-slate-200 text-slate-700 bg-slate-50/50 hover:border-slate-400'
                }`}
                data-testid={`button-option-${pq.id}-${oIdx}`}
              >
                <span className="font-bold text-slate-400 mr-2">{letter}.</span>
                {opt}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mb-4 no-print">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => { setUserAnswer(e.target.value); setChecked(null); }}
              onKeyDown={(e) => { if (e.key === 'Enter') checkAnswer(); }}
              placeholder="Type your answer here..."
              disabled={!!checked}
              className="flex-1 border-2 border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:border-slate-500 transition-colors disabled:bg-slate-50"
              data-testid={`input-answer-${pq.id}`}
            />
          </div>
        </div>
      )}

      {!checked && (
        <button
          onClick={checkAnswer}
          disabled={!userAnswer.trim()}
          className="no-print px-5 py-2.5 bg-[#1e2a4a] text-white font-bold text-sm rounded-lg hover:bg-[#2a3a5e] transition-colors disabled:opacity-40 mb-2"
          data-testid={`button-check-${pq.id}`}
        >
          Check Answer
        </button>
      )}

      {checked && (
        <div className={`no-print flex items-center gap-2 font-bold mb-4 ${checked === 'correct' ? 'text-emerald-600' : 'text-rose-600'}`}>
          {checked === 'correct' ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          {checked === 'correct' ? 'Correct!' : 'Not quite — see the answer below.'}
        </div>
      )}

      <Collapsible.Root open={showExplanation} onOpenChange={setShowExplanation}>
        <Collapsible.Trigger className="no-print flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 group">
          <ChevronDown className={`w-4 h-4 mr-1 transition-transform ${showExplanation ? 'rotate-180' : ''}`} />
          {showExplanation ? 'Hide' : 'Show'} Answer & Explanation
        </Collapsible.Trigger>
        <Collapsible.Content className="practice-answer mt-4 pt-4 border-t border-slate-100 data-[state=closed]:hidden">
          <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
            <div className="flex items-center mb-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-2" />
              <span className="font-bold text-slate-900">Correct Answer: {pq.answer}</span>
            </div>
            <div className="text-slate-700 text-sm leading-relaxed">
              <span className="font-semibold text-slate-900 block mb-1">Explanation:</span>
              {pq.explanation}
            </div>
          </div>
        </Collapsible.Content>
      </Collapsible.Root>
    </div>
  );
}

export default function ChapterPage() {
  const params = useParams();
  const chapterId = parseInt(params.id || '1', 10);
  const chapter = textbookData.chapters.find((c) => c.id === chapterId);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar on navigation
  useEffect(() => {
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  }, [chapterId]);

  if (!chapter) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800">Chapter not found</h2>
          <Link href="/toc" className="mt-4 inline-block text-blue-600 hover:underline">
            Return to Table of Contents
          </Link>
        </div>
      </div>
    );
  }

  const prevChapter = textbookData.chapters.find(c => c.id === chapterId - 1);
  const nextChapter = textbookData.chapters.find(c => c.id === chapterId + 1);
  const partStyle = partColors[chapter.part] || partColors[1];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white text-slate-900">
      
      {/* Mobile Header (No Print) */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-200 bg-white sticky top-0 z-30 no-print">
        <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-slate-600" data-testid="button-open-menu">
          <Menu className="w-6 h-6" />
        </button>
        <div className="font-serif font-bold text-sm truncate px-4">
          Ch {chapter.id}: {chapter.title}
        </div>
        <button onClick={handlePrint} className="p-2 -mr-2 text-slate-600" data-testid="button-print-mobile">
          <Printer className="w-5 h-5" />
        </button>
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden no-print" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* Main Content */}
      <main className="flex-1 min-w-0 max-w-4xl mx-auto w-full">
        {/* Desktop Top Nav (No Print) */}
        <div className="hidden md:flex items-center justify-between p-6 border-b border-slate-100 no-print">
          <div className="text-sm font-medium text-slate-500 flex items-center">
            <Link href="/toc" className="hover:text-slate-900 transition-colors">Contents</Link>
            <ChevronRight className="w-4 h-4 mx-2 text-slate-300" />
            <span>Part {chapter.part}: {chapter.partTitle}</span>
          </div>
          <button 
            onClick={handlePrint}
            className="flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-50 px-4 py-2 rounded-md border border-slate-200 transition-colors"
            data-testid="button-print-desktop"
          >
            <Printer className="w-4 h-4 mr-2" />
            Print / PDF
          </button>
        </div>

        {/* Chapter Content Wrapper */}
        <article className="p-6 md:p-12 lg:p-16 chapter-content font-serif-body">
          
          {/* Header Area */}
          <header className="mb-12 print-break-inside-avoid">
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-6 ${partStyle.badge}`}>
              Part {chapter.part} • {chapter.partTitle}
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">
              <span className="text-slate-400 mr-4 font-light">{chapter.id}.</span>
              {chapter.title}
            </h1>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 text-sm">
                <Target className="w-4 h-4 mr-2 text-amber-500" />
                <span className="font-semibold text-slate-700 mr-2">Exam Weight:</span>
                <span className="text-slate-600">{chapter.examWeight}</span>
              </div>
            </div>

            <div className={`p-6 rounded-xl border ${partStyle.border} ${partStyle.bg}`}>
              <h3 className={`font-bold flex items-center mb-2 ${partStyle.text}`}>
                <Info className="w-5 h-5 mr-2" />
                Why It Matters
              </h3>
              <p className="text-slate-700 leading-relaxed">
                {chapter.whyItMatters}
              </p>
            </div>
          </header>

          {/* DI Chart Section — only for Data Interpretation chapters */}
          {chapter.diChart && <DiChartSection chart={chapter.diChart} />}

          {/* Concepts Section */}
          {chapter.concepts.length > 0 && (
            <section className="mb-16 print-break-before">
              <h2 className="text-2xl font-bold font-serif text-slate-900 mb-6 flex items-center border-b border-slate-200 pb-2">
                <FileText className="w-6 h-6 mr-3 text-[#1e2a4a]" />
                Core Concepts
              </h2>
              <div className="space-y-6">
                {chapter.concepts.map((concept, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm print-break-inside-avoid">
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                      <h3 className="font-bold text-lg text-slate-800">{concept.heading}</h3>
                    </div>
                    <div className="p-6 prose prose-slate max-w-none prose-p:leading-relaxed">
                      <p>{concept.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Formulas Section */}
          {chapter.formulas.length > 0 && (
            <section className="mb-16 print-break-before">
              <h2 className="text-2xl font-bold font-serif text-slate-900 mb-6 flex items-center border-b border-slate-200 pb-2">
                <Calculator className="w-6 h-6 mr-3 text-amber-500" />
                Key Formulas
              </h2>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 md:p-8 print-break-inside-avoid">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {chapter.formulas.map((f, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-lg shadow-sm border border-amber-100">
                      <div className="text-sm font-bold text-slate-500 mb-2">{f.label}</div>
                      <div className="font-mono text-lg text-slate-900 font-medium tracking-tight bg-slate-50 p-3 rounded border border-slate-100">
                        {f.formula}
                      </div>
                      {f.note && <div className="mt-3 text-sm text-slate-600 italic">Note: {f.note}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Tricks & Traps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Tricks */}
            {chapter.tricks.length > 0 && (
              <section className="print-break-inside-avoid">
                <h2 className="text-2xl font-bold font-serif text-slate-900 mb-6 flex items-center border-b border-slate-200 pb-2">
                  <Lightbulb className="w-6 h-6 mr-3 text-emerald-500" />
                  Speed Tricks
                </h2>
                <div className="space-y-4">
                  {chapter.tricks.map((trick, idx) => (
                    <div key={idx} className="bg-emerald-50 border border-emerald-200 rounded-lg p-5">
                      <h4 className="font-bold text-emerald-900 mb-2 flex items-start">
                        <span className="text-emerald-500 mr-2">⚡</span>
                        {trick.title}
                      </h4>
                      <p className="text-emerald-800 text-sm leading-relaxed">
                        {trick.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Traps */}
            {chapter.traps.length > 0 && (
              <section className="print-break-inside-avoid">
                <h2 className="text-2xl font-bold font-serif text-slate-900 mb-6 flex items-center border-b border-slate-200 pb-2">
                  <AlertTriangle className="w-6 h-6 mr-3 text-rose-500" />
                  Common Traps
                </h2>
                <div className="bg-rose-50 border border-rose-200 rounded-lg p-6">
                  <ul className="space-y-3">
                    {chapter.traps.map((trap, idx) => (
                      <li key={idx} className="flex items-start text-rose-900">
                        <span className="mr-3 text-rose-500 mt-0.5">⚠️</span>
                        <span className="text-sm font-medium leading-relaxed">{trap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </div>

          {/* Solved Examples Section */}
          {chapter.examples.length > 0 && (
            <section className="mb-16 print-break-before">
              <h2 className="text-2xl font-bold font-serif text-slate-900 mb-6 border-b border-slate-200 pb-2">
                Solved Examples
              </h2>
              
              <Tabs.Root defaultValue="all" className="w-full">
                <Tabs.List className="flex border-b border-slate-200 mb-6 no-print overflow-x-auto hide-scrollbar">
                  <Tabs.Trigger value="all" className="px-4 py-2 font-medium text-slate-500 data-[state=active]:text-[#1e2a4a] data-[state=active]:border-b-2 data-[state=active]:border-[#1e2a4a] whitespace-nowrap">
                    All Levels
                  </Tabs.Trigger>
                  <Tabs.Trigger value="Foundation" className="px-4 py-2 font-medium text-slate-500 data-[state=active]:text-blue-600 data-[state=active]:border-b-2 data-[state=active]:border-blue-600 whitespace-nowrap">
                    Foundation
                  </Tabs.Trigger>
                  <Tabs.Trigger value="Prelims" className="px-4 py-2 font-medium text-slate-500 data-[state=active]:text-amber-600 data-[state=active]:border-b-2 data-[state=active]:border-amber-600 whitespace-nowrap">
                    Prelims Level
                  </Tabs.Trigger>
                  <Tabs.Trigger value="Challenging" className="px-4 py-2 font-medium text-slate-500 data-[state=active]:text-rose-600 data-[state=active]:border-b-2 data-[state=active]:border-rose-600 whitespace-nowrap">
                    Challenging
                  </Tabs.Trigger>
                </Tabs.List>

                <div className="space-y-8">
                  {chapter.examples.map((ex, idx) => {
                    const levelColors: Record<string, string> = {
                      'Foundation': 'bg-blue-100 text-blue-800 border-blue-200',
                      'Prelims': 'bg-amber-100 text-amber-800 border-amber-200',
                      'Challenging': 'bg-rose-100 text-rose-800 border-rose-200',
                    };

                    const ExampleCard = () => (
                      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm print-break-inside-avoid">
                        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                          <h3 className="font-bold text-slate-800">Example {idx + 1}</h3>
                          <span className={`text-xs font-bold px-2 py-1 rounded border uppercase tracking-wide ${levelColors[ex.level] || levelColors['Foundation']}`}>
                            {ex.level}
                          </span>
                        </div>
                        <div className="p-6">
                          <div className="font-medium text-slate-900 mb-6 text-lg">
                            Q: {ex.question}
                          </div>
                          
                          <div className="pl-4 border-l-2 border-slate-200 space-y-4">
                            <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Solution Steps</div>
                            {ex.solution.map((step, sIdx) => (
                              <div key={sIdx} className="flex text-slate-700">
                                <span className="font-mono text-slate-400 mr-3 select-none">{sIdx + 1}.</span>
                                <span>{step}</span>
                              </div>
                            ))}
                          </div>
                          
                          <div className="mt-8 bg-slate-50 border border-slate-200 p-4 rounded-lg flex items-center justify-between">
                            <span className="font-bold text-slate-600">Final Answer:</span>
                            <span className="font-mono font-bold text-xl text-[#1e2a4a] bg-white px-3 py-1 rounded border border-slate-300 shadow-sm">
                              {ex.answer}
                            </span>
                          </div>
                        </div>
                      </div>
                    );

                    return (
                      <React.Fragment key={idx}>
                        <div className="hidden print:block">
                          <ExampleCard />
                        </div>
                        <Tabs.Content value="all" className="print:hidden"><ExampleCard /></Tabs.Content>
                        <Tabs.Content value={ex.level} className="print:hidden"><ExampleCard /></Tabs.Content>
                      </React.Fragment>
                    );
                  })}
                </div>
              </Tabs.Root>
            </section>
          )}

          {/* Practice Questions */}
          {chapter.practice.length > 0 && (
            <section className="mb-16 print-break-before">
              <h2 className="text-2xl font-bold font-serif text-slate-900 mb-6 border-b border-slate-200 pb-2">
                Practice Questions
              </h2>
              
              <div className="space-y-6">
                {chapter.practice.map((pq, idx) => (
                  <PracticeQuestionCard key={pq.id} pq={pq} index={idx} />
                ))}
              </div>
            </section>
          )}

          {/* Chapter Summary */}
          {chapter.chapterSummary.length > 0 && (
            <section className="mb-12 print-break-inside-avoid">
              <div className="bg-[#1e2a4a] text-white rounded-xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold font-serif mb-6 flex items-center">
                  <Target className="w-6 h-6 mr-3 text-amber-400" />
                  Chapter Summary
                </h2>
                <ul className="space-y-4">
                  {chapter.chapterSummary.map((point, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 mr-4 flex-shrink-0" />
                      <span className="text-slate-200 leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Navigation Footer (No Print) */}
          <footer className="no-print mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevChapter ? (
              <Link 
                href={`/chapter/${prevChapter.id}`}
                className="flex-1 flex flex-col items-start p-4 rounded-lg border border-slate-200 hover:border-[#1e2a4a] hover:bg-slate-50 transition-colors w-full sm:w-auto"
              >
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center">
                  <ChevronLeft className="w-4 h-4 mr-1" /> Previous Chapter
                </span>
                <span className="font-semibold text-slate-900 line-clamp-1">{prevChapter.title}</span>
              </Link>
            ) : <div className="flex-1" />}
            
            {nextChapter ? (
              <Link 
                href={`/chapter/${nextChapter.id}`}
                className="flex-1 flex flex-col items-end text-right p-4 rounded-lg border border-slate-200 hover:border-[#1e2a4a] hover:bg-slate-50 transition-colors w-full sm:w-auto"
              >
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center">
                  Next Chapter <ChevronRight className="w-4 h-4 ml-1" />
                </span>
                <span className="font-semibold text-slate-900 line-clamp-1">{nextChapter.title}</span>
              </Link>
            ) : <div className="flex-1" />}
          </footer>

        </article>
      </main>
    </div>
  );
}
