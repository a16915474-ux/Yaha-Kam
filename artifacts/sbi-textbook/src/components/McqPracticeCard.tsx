import React, { useState } from 'react';
import { CheckCircle2, XCircle, ChevronDown } from 'lucide-react';
import * as Collapsible from '@radix-ui/react-collapsible';
import type { McqQuestion } from '@/data/practiceMcq';

const diffColors: Record<string, string> = {
  Easy: 'bg-emerald-100 text-emerald-800',
  Medium: 'bg-amber-100 text-amber-800',
  Hard: 'bg-rose-100 text-rose-800',
};

export function McqPracticeCard({ q, index, accentColor = '#1e2a4a' }: { q: McqQuestion; index: number; accentColor?: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const optionKeys: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];

  const select = (key: string) => {
    if (selected) return;
    setSelected(key);
    setShowExplanation(true);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-center mb-4">
        <span className="bg-slate-800 text-white font-bold w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">
          {index + 1}
        </span>
        <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wide ${diffColors[q.difficulty]}`}>
          {q.difficulty}
        </span>
      </div>

      <div className="text-lg text-slate-900 mb-6 font-medium leading-relaxed">{q.question}</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {optionKeys.map((key) => {
          const isSelected = selected === key;
          const isRight = selected && key === q.correctAnswer;
          const isWrongSelected = selected && isSelected && key !== q.correctAnswer;
          return (
            <button
              key={key}
              onClick={() => select(key)}
              disabled={!!selected}
              data-testid={`button-mcq-${q.id}-${key}`}
              className={`text-left border-2 rounded-lg p-3 transition-all flex items-start ${
                isRight ? 'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold'
                : isWrongSelected ? 'border-rose-400 bg-rose-50 text-rose-900'
                : 'border-slate-200 text-slate-700 bg-slate-50/50 hover:border-slate-400'
              }`}
            >
              <span className="font-bold mr-2 shrink-0">{key}.</span>
              <span className="flex-1">{q.options[key]}</span>
              {isRight && <CheckCircle2 className="w-4 h-4 ml-2 text-emerald-600 shrink-0" />}
              {isWrongSelected && <XCircle className="w-4 h-4 ml-2 text-rose-600 shrink-0" />}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className={`flex items-center gap-2 font-bold mb-4 ${selected === q.correctAnswer ? 'text-emerald-600' : 'text-rose-600'}`}>
          {selected === q.correctAnswer ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
          {selected === q.correctAnswer ? 'Correct!' : `Not quite — correct answer is ${q.correctAnswer}.`}
        </div>
      )}

      <Collapsible.Root open={showExplanation} onOpenChange={setShowExplanation}>
        <Collapsible.Trigger className="flex items-center text-sm font-semibold hover:opacity-80" style={{ color: accentColor }}>
          <ChevronDown className={`w-4 h-4 mr-1 transition-transform ${showExplanation ? 'rotate-180' : ''}`} />
          {showExplanation ? 'Hide' : 'Show'} Explanation
        </Collapsible.Trigger>
        <Collapsible.Content className="mt-4 pt-4 border-t border-slate-100 data-[state=closed]:hidden">
          <div className="bg-slate-50 rounded-lg p-5 border border-slate-200 text-sm text-slate-700 leading-relaxed">
            <span className="font-semibold text-slate-900 block mb-1">Explanation:</span>
            {q.explanation}
          </div>
        </Collapsible.Content>
      </Collapsible.Root>
    </div>
  );
}
