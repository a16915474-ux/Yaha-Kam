import React, { useState } from 'react';
import { useParams, Link } from 'wouter';
import { englishTopics } from '@/data/english';
import { getEnglishPracticeForTopic } from '@/data/practiceMcq';
import { McqPracticeCard } from '@/components/McqPracticeCard';
import { Sidebar } from '@/components/Sidebar';
import {
  ChevronLeft, ChevronRight, Menu, Printer,
  BookOpen, Lightbulb, AlertTriangle, Target, CheckCircle2, ChevronDown, PenLine
} from 'lucide-react';
import * as Collapsible from '@radix-ui/react-collapsible';

export default function EnglishTopicPage() {
  const params = useParams();
  const topic = englishTopics.find(t => t.id === params.id);
  const topicIdx = englishTopics.findIndex(t => t.id === params.id);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedExamples, setExpandedExamples] = useState<Set<number>>(new Set());

  if (!topic) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800">Topic not found</h2>
          <Link href="/english" className="mt-4 inline-block text-blue-600 hover:underline">Back to English</Link>
        </div>
      </div>
    );
  }

  const prevTopic = topicIdx > 0 ? englishTopics[topicIdx - 1] : null;
  const nextTopic = topicIdx < englishTopics.length - 1 ? englishTopics[topicIdx + 1] : null;
  const practiceQuestions = getEnglishPracticeForTopic(topic.id);

  const toggleExample = (idx: number) => {
    setExpandedExamples(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white text-slate-900">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-200 bg-white sticky top-0 z-30 no-print">
        <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-slate-600">
          <Menu className="w-6 h-6" />
        </button>
        <div className="font-bold text-sm truncate px-2 text-blue-700">English: {topic.title}</div>
        <button onClick={() => window.print()} className="p-2 -mr-2 text-slate-600">
          <Printer className="w-5 h-5" />
        </button>
      </div>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden no-print" onClick={() => setSidebarOpen(false)} />}
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <main className="flex-1 min-w-0 max-w-4xl mx-auto w-full">
        {/* Desktop Top Bar */}
        <div className="hidden md:flex items-center justify-between p-6 border-b border-slate-100 no-print">
          <div className="text-sm font-medium text-slate-500 flex items-center">
            <Link href="/english" className="hover:text-slate-900 transition-colors">English Language</Link>
            <ChevronRight className="w-4 h-4 mx-2 text-slate-300" />
            <span className="text-blue-700">{topic.title}</span>
          </div>
          <button onClick={() => window.print()} className="flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-50 px-4 py-2 rounded-md border border-slate-200 transition-colors">
            <Printer className="w-4 h-4 mr-2" />
            Print / PDF
          </button>
        </div>

        <article className="p-6 md:p-12 lg:p-16">
          {/* Header */}
          <header className="mb-12">
            <div className="inline-block px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-6 bg-blue-100 text-blue-700">
              English Language • Topic {topicIdx + 1}
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight flex items-center">
              <BookOpen className="w-10 h-10 mr-4 text-blue-500 shrink-0" />
              {topic.title}
            </h1>
            <div className="flex items-center bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 text-sm mb-6 w-fit">
              <Target className="w-4 h-4 mr-2 text-amber-500" />
              <span className="font-semibold text-slate-700 mr-2">Exam Weight:</span>
              <span className="text-slate-600">{topic.examWeight}</span>
            </div>
            <div className="p-6 rounded-xl border border-blue-200 bg-blue-50">
              <p className="text-slate-700 leading-relaxed">{topic.description}</p>
            </div>
          </header>

          {/* Key Concepts */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold font-serif text-slate-900 mb-6 flex items-center border-b border-slate-200 pb-2">
              <BookOpen className="w-6 h-6 mr-3 text-blue-600" />
              Key Concepts
            </h2>
            <div className="space-y-5">
              {topic.keyConcepts.map((c, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-blue-50 px-6 py-4 border-b border-blue-100">
                    <h3 className="font-bold text-lg text-blue-900">{c.heading}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-700 leading-relaxed">{c.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Tips + Traps */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
            <section>
              <h2 className="text-2xl font-bold font-serif text-slate-900 mb-5 flex items-center border-b border-slate-200 pb-2">
                <Lightbulb className="w-6 h-6 mr-3 text-emerald-500" />
                Tips & Shortcuts
              </h2>
              <div className="space-y-3">
                {topic.tips.map((tip, idx) => (
                  <div key={idx} className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                    <p className="text-emerald-800 text-sm leading-relaxed flex items-start">
                      <span className="text-emerald-500 mr-2 mt-0.5 shrink-0">⚡</span>
                      {tip}
                    </p>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <h2 className="text-2xl font-bold font-serif text-slate-900 mb-5 flex items-center border-b border-slate-200 pb-2">
                <AlertTriangle className="w-6 h-6 mr-3 text-rose-500" />
                Common Traps
              </h2>
              <div className="bg-rose-50 border border-rose-200 rounded-lg p-5">
                <ul className="space-y-3">
                  {topic.traps.map((trap, idx) => (
                    <li key={idx} className="flex items-start text-rose-900 text-sm">
                      <span className="mr-2 text-rose-500 mt-0.5 shrink-0">⚠️</span>
                      <span className="leading-relaxed">{trap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Worked Examples */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold font-serif text-slate-900 mb-6 border-b border-slate-200 pb-2">
              Worked Examples
            </h2>
            <div className="space-y-6">
              {topic.examples.map((ex, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex items-center">
                    <span className="font-bold text-slate-700 mr-3">{ex.type === 'passage' ? '📄 Passage' : ex.type === 'question' ? `Q${idx + 1}` : ex.type}</span>
                    {ex.type === 'passage' && <span className="text-xs text-slate-400 font-medium">Read, then answer questions below</span>}
                  </div>
                  <div className="p-6">
                    {ex.type === 'passage' ? (
                      /* Passage block — just read text, no answer */
                      <p className="text-slate-800 leading-relaxed italic border-l-4 border-blue-200 pl-4">{ex.content}</p>
                    ) : (
                      /* Question block — content IS the question, answer is collapsible */
                      <>
                        <p className="text-slate-800 leading-relaxed font-medium mb-4">{ex.content}</p>
                        {ex.answer && (
                          <Collapsible.Root open={expandedExamples.has(idx)} onOpenChange={() => toggleExample(idx)}>
                            <Collapsible.Trigger className="flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800">
                              <ChevronDown className={`w-4 h-4 mr-1 transition-transform ${expandedExamples.has(idx) ? 'rotate-180' : ''}`} />
                              {expandedExamples.has(idx) ? 'Hide Answer' : 'Show Answer'}
                            </Collapsible.Trigger>
                            <Collapsible.Content>
                              <div className="mt-3 bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                                <div className="flex items-center mb-2">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2" />
                                  <span className="font-bold text-emerald-900 text-sm">Answer: {ex.answer}</span>
                                </div>
                                {ex.explanation && (
                                  <p className="text-emerald-800 text-sm leading-relaxed mt-1">{ex.explanation}</p>
                                )}
                              </div>
                            </Collapsible.Content>
                          </Collapsible.Root>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Practice Questions */}
          {practiceQuestions.length > 0 && (
            <section className="mb-14 no-print">
              <h2 className="text-2xl font-bold font-serif text-slate-900 mb-6 flex items-center border-b border-slate-200 pb-2">
                <PenLine className="w-6 h-6 mr-3 text-blue-600" />
                Practice Questions
              </h2>
              <div className="space-y-6">
                {practiceQuestions.map((q, idx) => (
                  <McqPracticeCard key={q.id} q={q} index={idx} accentColor="#2563eb" />
                ))}
              </div>
            </section>
          )}

          {/* Chapter Summary */}
          <section className="mb-12">
            <div className="bg-[#1e2a4a] text-white rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold font-serif mb-6 flex items-center">
                <Target className="w-6 h-6 mr-3 text-amber-400" />
                Quick Revision — Key Takeaways
              </h2>
              <ul className="space-y-4">
                {topic.chapterSummary.map((point, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 mr-4 shrink-0" />
                    <span className="text-slate-200 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Navigation */}
          <footer className="no-print mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevTopic ? (
              <Link href={`/english/${prevTopic.id}`} className="flex-1 flex flex-col items-start p-4 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-colors w-full sm:w-auto">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center"><ChevronLeft className="w-4 h-4 mr-1" /> Previous Topic</span>
                <span className="font-semibold text-slate-900">{prevTopic.title}</span>
              </Link>
            ) : <div className="flex-1" />}
            {nextTopic ? (
              <Link href={`/english/${nextTopic.id}`} className="flex-1 flex flex-col items-end text-right p-4 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-colors w-full sm:w-auto">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center">Next Topic <ChevronRight className="w-4 h-4 ml-1" /></span>
                <span className="font-semibold text-slate-900">{nextTopic.title}</span>
              </Link>
            ) : <div className="flex-1" />}
          </footer>
        </article>
      </main>
    </div>
  );
}
