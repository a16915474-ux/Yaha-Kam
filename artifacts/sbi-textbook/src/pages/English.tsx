import React from 'react';
import { Link } from 'wouter';
import { englishTopics } from '@/data/english';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { TopNav } from '@/components/TopNav';

export default function EnglishPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans pb-24">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center text-slate-500 hover:text-slate-900 font-medium transition-colors">
            <ChevronLeft className="w-5 h-5 mr-1" />
            Home
          </Link>
          <div className="font-serif font-bold text-slate-800 text-lg flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-blue-500" />
            English Language
          </div>
          <div className="w-20" />
        </div>
      </header>

      <TopNav />

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
            English Language
          </h1>
          <p className="text-xl text-slate-600">
            Master reading comprehension, grammar, and vocabulary for the SBI PO Prelims.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {englishTopics.map((topic, index) => (
            <motion.div 
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative group hover:border-blue-300 transition-colors"
            >
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-blue-500" />
              <div className="p-6 pl-8">
                <div className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-blue-100 text-blue-700">
                  Topic {index + 1}
                </div>
                <h2 className="text-xl font-bold text-slate-900 font-serif mb-2">
                  {topic.title}
                </h2>
                <p className="text-slate-500 text-sm mb-4 line-clamp-2">
                  {topic.description}
                </p>
                <div className="mb-4">
                  <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded">
                    Weight: {topic.examWeight}
                  </span>
                </div>
                <Link href={`/english/${topic.id}`} className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-800 transition-colors">
                  Study Topic <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
