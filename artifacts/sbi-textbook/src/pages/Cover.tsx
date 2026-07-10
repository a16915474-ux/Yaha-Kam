import React from 'react';
import { Link } from 'wouter';
import { BookOpen, ChevronRight, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CoverPage() {
  return (
    <div className="min-h-screen w-full bg-[#1e2a4a] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,_#f59e0b_0%,_transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_0%_100%,_#3b82f6_0%,_transparent_50%)]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col md:flex-row items-center bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[600px] border border-gray-100">
        
        {/* Left Side: Visual/Graphic */}
        <div className="w-full md:w-5/12 bg-[#1e2a4a] text-white p-12 flex flex-col justify-between items-start h-full min-h-[600px] relative border-r-8 border-amber-500">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl" />
          
          <div className="z-10">
            <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-8 border border-white/20">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold tracking-wider text-amber-400 uppercase">Textbook Series</span>
            </div>
            
            <h1 className="font-serif text-6xl md:text-7xl font-bold leading-tight mb-4">
              SBI PO
            </h1>
            <h2 className="text-3xl font-light text-blue-100 tracking-wide mb-6">
              Prelims
            </h2>
            <div className="w-16 h-1 bg-amber-500 mb-6" />
            <p className="text-blue-200/80 font-medium text-lg max-w-xs">
              Complete Quantitative Aptitude Textbook
            </p>
          </div>

          <div className="mt-12 z-10">
            <p className="text-sm text-blue-300 font-mono tracking-widest uppercase">
              July 2026 Edition
            </p>
          </div>
        </div>

        {/* Right Side: Action/Info */}
        <div className="w-full md:w-7/12 bg-white p-10 md:p-16 flex flex-col justify-center h-full min-h-[600px]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-md"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6 font-serif">
              Master Quant. <br/> Clear the Cutoff.
            </h3>
            
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              A deeply focused, meticulously crafted resource for the State Bank of India Probationary Officer preliminary examination. Learn the concepts, master the tricks, and avoid the traps.
            </p>

            <ul className="space-y-4 mb-12">
              {[
                "20 Comprehensive Chapters",
                "Foundation to Challenging Examples",
                "Shortcuts, Tricks, and Common Traps",
                "Print-Ready Layout"
              ].map((feature, i) => (
                <li key={i} className="flex items-center text-gray-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mr-3 text-emerald-600">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <Link href="/toc" className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#1e2a4a] text-white font-semibold rounded-lg hover:bg-[#151f38] transition-colors shadow-lg hover:shadow-xl active:scale-95 group">
              Open Textbook
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
