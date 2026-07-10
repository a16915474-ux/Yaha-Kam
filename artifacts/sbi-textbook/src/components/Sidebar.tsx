import React from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronLeft, X, Beaker, Zap, BookOpen, Brain, Calculator } from 'lucide-react';
import { textbookData, parts } from '@/data/index';
import { englishTopics } from '@/data/english';
import { reasoningTopics } from '@/data/reasoning';

export function Sidebar({ open, setOpen }: { open: boolean, setOpen: (o: boolean) => void }) {
  const [location] = useLocation();

  return (
    <aside className={`
      fixed md:sticky top-0 left-0 z-50 md:z-0
      w-72 h-[100dvh] bg-[#1e2a4a] text-white flex flex-col
      transition-transform duration-300 ease-in-out
      ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      no-print
    `}>
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <Link href="/toc" className="font-serif font-bold text-lg flex items-center text-white hover:text-amber-400 transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1" />
          SBI PO Prelims
        </Link>
        <button onClick={() => setOpen(false)} className="md:hidden text-white/70 hover:text-white">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
        
        {/* Calls to Action */}
        <div className="px-4 mb-6 space-y-2">
          <Link href="/mock-test" className={`flex items-center px-4 py-3 rounded-lg font-bold transition-colors ${location === '/mock-test' ? 'bg-amber-500 text-[#1e2a4a]' : 'bg-white/10 hover:bg-white/20 text-white'}`}>
            <Beaker className="w-5 h-5 mr-3" />
            Mock Test
          </Link>
          <Link href="/question-generator" className={`flex items-center px-4 py-3 rounded-lg font-bold transition-colors ${location === '/question-generator' ? 'bg-amber-500 text-[#1e2a4a]' : 'bg-white/10 hover:bg-white/20 text-white'}`}>
            <Zap className="w-5 h-5 mr-3 text-amber-400" />
            Question Generator
          </Link>
        </div>

        {/* Quant */}
        <div className="mb-6">
          <div className="px-6 mb-2 text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center">
            <Calculator className="w-4 h-4 mr-2" />
            Quant Sections
          </div>
          {parts.map(part => {
            return (
              <div key={part.id} className="mb-2">
                <div className="px-6 mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Part {part.id}: {part.title}
                </div>
                <div className="space-y-1">
                  {textbookData.chapters.filter(c => c.part === part.id).map(c => (
                    <Link 
                      key={c.id} 
                      href={`/chapter/${c.id}`}
                      className={`
                        block px-6 py-1.5 text-sm transition-colors border-l-4
                        ${location === `/chapter/${c.id}`
                          ? 'border-amber-500 bg-white/10 text-white font-medium' 
                          : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'}
                      `}
                    >
                      <span className="opacity-60 mr-2">{c.id}.</span>
                      {c.title}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* English */}
        <div className="mb-6">
          <div className="px-6 mb-2 text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center">
            <BookOpen className="w-4 h-4 mr-2" />
            English Language
          </div>
          <div className="space-y-1">
            {englishTopics.map((t, idx) => (
              <Link 
                key={t.id} 
                href={`/english/${t.id}`}
                className={`
                  block px-6 py-2 text-sm transition-colors border-l-4
                  ${location === `/english/${t.id}`
                    ? 'border-blue-500 bg-white/10 text-white font-medium' 
                    : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'}
                `}
              >
                <span className="opacity-60 mr-2">{idx + 1}.</span>
                {t.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Reasoning */}
        <div className="mb-6">
          <div className="px-6 mb-2 text-xs font-bold uppercase tracking-wider text-violet-400 flex items-center">
            <Brain className="w-4 h-4 mr-2" />
            Reasoning Ability
          </div>
          <div className="space-y-1">
            {reasoningTopics.map((t, idx) => (
              <Link 
                key={t.id} 
                href={`/reasoning/${t.id}`}
                className={`
                  block px-6 py-2 text-sm transition-colors border-l-4
                  ${location === `/reasoning/${t.id}`
                    ? 'border-violet-500 bg-white/10 text-white font-medium' 
                    : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'}
                `}
              >
                <span className="opacity-60 mr-2">{idx + 1}.</span>
                {t.title}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </aside>
  );
}
