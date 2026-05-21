import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, Sparkles, CheckCircle2, Lightbulb, Tag } from 'lucide-react';
import { Dimension, DimensionDetail } from '../types';
import { DIMENSION_DETAILS } from '../questions';

interface DimensionCardProps {
  dimensionKey: Dimension;
  score: number;
}

export const DimensionCard: React.FC<DimensionCardProps> = ({ dimensionKey, score }) => {
  const [isOpen, setIsOpen] = useState(false);
  const details: DimensionDetail = DIMENSION_DETAILS[dimensionKey];

  // Determine Level and corresponding content
  let level: 'low' | 'medium' | 'high' = 'medium';
  let levelText = '中等分层';
  let levelBadgeColor = 'bg-slate-50 text-slate-600 border-slate-200';
  let levelTextColor = 'text-slate-800';
  let traitGroup = details.mediumTraits;

  if (score >= 3.8) {
    level = 'high';
    levelText = '显著/高分';
    levelBadgeColor = 'bg-indigo-50 text-indigo-700 border-indigo-200';
    levelTextColor = 'text-indigo-950';
    traitGroup = details.highTraits;
  } else if (score < 2.5) {
    level = 'low';
    levelText = '低分/随和';
    levelBadgeColor = 'bg-amber-50 text-amber-700 border-amber-200';
    levelTextColor = 'text-amber-950';
    traitGroup = details.lowTraits;
  }

  // Dimension specific custom colors
  const colorMap: Record<Dimension, { border: string; bg: string; text: string; fill: string; progress: string }> = {
    E: { border: 'border-rose-100', bg: 'bg-rose-50/50', text: 'text-rose-700', fill: 'bg-rose-500', progress: 'from-rose-400 to-rose-600' },
    A: { border: 'border-emerald-100', bg: 'bg-emerald-50/50', text: 'text-emerald-700', fill: 'bg-emerald-500', progress: 'from-emerald-400 to-emerald-600' },
    C: { border: 'border-blue-100', bg: 'bg-blue-50/50', text: 'text-blue-700', fill: 'bg-blue-500', progress: 'from-blue-400 to-blue-600' },
    N: { border: 'border-purple-100', bg: 'bg-purple-50/50', text: 'text-purple-700', fill: 'bg-purple-500', progress: 'from-purple-400 to-purple-600' },
    O: { border: 'border-cyan-100', bg: 'bg-cyan-50/50', text: 'text-cyan-700', fill: 'bg-cyan-500', progress: 'from-cyan-400 to-cyan-600' },
  };

  const style = colorMap[dimensionKey];

  return (
    <div
      className={`bg-white rounded-2xl border ${style.border} transition-all duration-300 hover:shadow-md overflow-hidden`}
    >
      {/* Header section (Always visible) */}
      <div
        className="p-5 md:p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-xl ${style.bg} ${style.text} font-bold text-lg flex items-center justify-center w-12 h-12 shrink-0`}>
            {dimensionKey}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-sans font-bold text-gray-800 text-base md:text-lg">
                {details.name}
              </h3>
              <span className="text-gray-400 text-xs font-mono">({details.englishName})</span>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${levelBadgeColor}`}>
                {levelText}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1 lines-clamp-1 md:line-clamp-2 max-w-2xl">
              {details.description}
            </p>
          </div>
        </div>

        {/* Scoring circle or indicator */}
        <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-3 md:pt-0 border-gray-100">
          <div className="flex flex-col items-start md:items-end">
            <span className="text-xs text-gray-400 font-sans">维度平均分</span>
            <span className="font-mono text-xl md:text-2xl font-bold text-gray-800">
              {score.toFixed(2)}{' '}
              <span className="text-xs font-normal text-gray-400 font-sans">/ 5 分</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className={`w-20 md:w-32 h-2 bg-gray-100 rounded-full overflow-hidden hidden sm:block`}>
              <div
                className={`h-full rounded-full bg-gradient-to-r ${style.progress}`}
                style={{ width: `${(score / 5) * 100}%` }}
              ></div>
            </div>
            <button
              className={`p-2.5 rounded-xl hover:bg-gray-50 text-gray-400 transition-colors ${isOpen ? style.text : ''}`}
              aria-label="Toggle details"
            >
              {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Accordion expand block */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="border-t border-gray-50 overflow-hidden"
          >
            <div className="p-5 md:p-6 bg-gray-50/50 space-y-6">
              {/* Context Summary */}
              <div className="bg-white p-4 md:p-5 rounded-xl border border-gray-100/80">
                <div className="flex items-center gap-2 mb-2 text-indigo-700">
                  <Sparkles size={16} />
                  <span className="font-sans font-bold text-sm">性格表现分析</span>
                </div>
                <p className={`text-sm tracking-wide leading-relaxed ${levelTextColor}`}>
                  {traitGroup.description}
                </p>
              </div>

              {/* Sub components measured / Facets */}
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs font-sans text-gray-400 flex items-center gap-1.5 shrink-0 mr-1">
                  <Tag size={13} />
                  评估子维度:
                </span>
                {details.subTraits.map((t, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 bg-white border border-gray-100 text-gray-500 rounded-md">
                    {t}
                  </span>
                ))}
              </div>

              {/* Strengths & suggestions grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Section strengths */}
                <div className="bg-white p-5 rounded-xl border border-gray-100 flex flex-col h-full">
                  <h4 className="font-sans font-extrabold text-sm text-emerald-800 flex items-center gap-2 mb-3">
                    <CheckCircle2 size={16} strokeWidth={2.5} className="text-emerald-500" />
                    潜在核心优势
                  </h4>
                  <ul className="space-y-2.5 flex-grow">
                    {traitGroup.strengths.map((str, i) => (
                      <li key={i} className="text-xs text-gray-600 flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                        {str}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Section suggestions */}
                <div className="bg-white p-5 rounded-xl border border-gray-100 flex flex-col h-full">
                  <h4 className="font-sans font-extrabold text-sm text-amber-800 flex items-center gap-2 mb-3">
                    <Lightbulb size={16} strokeWidth={2.5} className="text-amber-500" />
                    成长调适建议
                  </h4>
                  <ul className="space-y-2.5 flex-grow">
                    {traitGroup.suggestions.map((sug, i) => (
                      <li key={i} className="text-xs text-gray-600 flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                        {sug}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
