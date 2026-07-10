import React from 'react';
import { Link } from 'wouter';
import { textbookData, parts } from '@/data/index';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { TopNav } from '@/components/TopNav';

const partColorMap: Record<string, string> = {
  blue: 'bg-blue-500 border-blue-200 text-blue-900',
  emerald: 'bg-emerald-500 border-emerald-200 text-emerald-900',
  violet: 'bg-violet-500 border-violet-200 text-violet-900',
  orange: 'bg-orange-500 border-orange-200 text-orange-900',
  rose: 'bg-rose-500 border-rose-200 text-rose-900',
};

const badgeColorMap: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  violet: 'bg-violet-100 text-violet-700',
  orange: 'bg-orange-100 text-orange-700',
  rose: 'bg-rose-100 text-rose-700',
};

export default function TOCPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans pb-24">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center text-slate-500 hover:text-slate-900 font-medium transition-colors">
            <ChevronLeft className="w-5 h-5 mr-1" />
            Cover
          </Link>
          <div className="font-serif font-bold text-slate-800 text-lg flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-amber-500" />
            Table of Contents
          </div>
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
      </header>

      <TopNav />

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
            {textbookData.title}
          </h1>
          <p className="text-xl text-slate-600">
            {textbookData.subtitle}
          </p>
        </div>

        <div className="space-y-12">
          {parts.map((part, partIndex) => {
            const partChapters = textbookData.chapters.filter(c => c.part === part.id);
            const stripeColor = partColorMap[part.color] || 'bg-slate-500';
            const badgeColor = badgeColorMap[part.color] || 'bg-slate-100 text-slate-700';

            return (
              <motion.div 
                key={part.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: partIndex * 0.1 }}
                className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative"
              >
                {/* Color Stripe */}
                <div className={`absolute left-0 top-0 bottom-0 w-2 ${stripeColor.split(' ')[0]}`} />
                
                <div className="pl-8 p-6 sm:p-8">
                  <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-100 pb-4">
                    <div>
                      <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${badgeColor}`}>
                        Part {part.id}
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 font-serif">
                        {part.title}
                      </h2>
                      <p className="text-slate-500 mt-1">
                        {part.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {partChapters.map((chapter) => (
                      <Link 
                        key={chapter.id} 
                        href={`/chapter/${chapter.id}`}
                        className="group flex items-start p-4 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-sm mr-4 group-hover:bg-[#1e2a4a] group-hover:text-white transition-colors">
                          {chapter.id}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-900 group-hover:text-[#1e2a4a] transition-colors leading-tight">
                            {chapter.title}
                          </h3>
                          <div className="mt-2 flex items-center text-xs text-slate-500 font-medium">
                            <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                              Weight: {chapter.examWeight}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-amber-500 transition-colors ml-2 mt-1 flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
