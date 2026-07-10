import React from 'react';
import { Link, useLocation } from 'wouter';
import { BookOpen, Brain, Calculator, Beaker, Zap } from 'lucide-react';

export function TopNav() {
  const [location] = useLocation();
  
  const navItems = [
    { href: '/toc', label: 'Quant', icon: Calculator, activeColor: 'text-amber-600 border-amber-600', hoverColor: 'hover:text-amber-600 hover:bg-amber-50' },
    { href: '/english', label: 'English', icon: BookOpen, activeColor: 'text-blue-600 border-blue-600', hoverColor: 'hover:text-blue-600 hover:bg-blue-50' },
    { href: '/reasoning', label: 'Reasoning', icon: Brain, activeColor: 'text-violet-600 border-violet-600', hoverColor: 'hover:text-violet-600 hover:bg-violet-50' },
  ];

  return (
    <div className="bg-white border-b border-slate-200 overflow-x-auto hide-scrollbar sticky top-16 z-10 shadow-sm no-print">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between min-w-max">
        <div className="flex space-x-2">
          {navItems.map(item => {
            const isActive = location === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className={`
                flex items-center px-4 py-4 border-b-2 font-medium transition-colors whitespace-nowrap
                ${isActive ? item.activeColor : 'border-transparent text-slate-500 ' + item.hoverColor}
              `}>
                <Icon className="w-4 h-4 mr-2" />
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="flex space-x-3 py-3 ml-8">
          <Link href="/mock-test" className="flex items-center px-4 py-2 bg-[#1e2a4a] text-white rounded-md text-sm font-bold hover:bg-[#2a3b69] transition-colors">
            <Beaker className="w-4 h-4 mr-2 text-amber-400" />
            Mock Test
          </Link>
          <Link href="/question-generator" className="flex items-center px-4 py-2 bg-amber-100 text-amber-900 rounded-md text-sm font-bold hover:bg-amber-200 transition-colors border border-amber-200">
            <Zap className="w-4 h-4 mr-2 text-amber-600" />
            Question Gen
          </Link>
        </div>
      </div>
    </div>
  );
}
