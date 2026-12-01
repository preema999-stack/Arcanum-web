import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ClientCaseStudy } from '../types';

interface ProjectCarouselBarProps {
  projects: ClientCaseStudy[];
  activeIndex: number;
  activeDisplayNumber: string;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex: (index: number) => void;
}

export function ProjectCarouselBar({
  projects,
  activeIndex,
  activeDisplayNumber,
  onPrev,
  onNext,
  onSelectIndex,
}: ProjectCarouselBarProps) {
  return (
    <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-200 flex flex-col lg:flex-row items-center gap-2.5 sm:gap-3 font-mono text-xs w-full">
      <div className="flex items-center justify-between w-full lg:w-auto space-x-2 shrink-0">
        <div className="flex items-center space-x-1.5">
          <button
            onClick={onPrev}
            className="p-2 sm:p-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 transition-colors shadow-sm"
            title="Previous Project"
          >
            <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
          <button
            onClick={onNext}
            className="p-2 sm:p-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 transition-colors shadow-sm"
            title="Next Project"
          >
            <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
        <span className="text-slate-700 px-1 font-bold whitespace-nowrap text-[11px] sm:text-xs">
          PROJECT {activeDisplayNumber} OF {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      {/* Thumbnail Quick Selector Strip */}
      <div
        data-no-swipe
        className="w-full flex-1 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-1"
      >
        {projects.map((p, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={p.id}
              onClick={() => onSelectIndex(idx)}
              className={`h-9 sm:h-11 px-2.5 sm:px-3 rounded-xl border flex items-center justify-center space-x-1.5 transition-all font-medium shrink-0 text-center ${
                isCurrent
                  ? p.isCurrentlyBuilding
                    ? 'bg-amber-500 text-white border-amber-600 shadow-sm ring-2 ring-amber-400/30'
                    : 'bg-blue-600 text-white border-blue-700 shadow-sm ring-2 ring-blue-400/30'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              <span
                className={`text-[10px] sm:text-[11px] font-bold shrink-0 ${
                  isCurrent ? 'text-white' : 'text-blue-600'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs font-semibold whitespace-nowrap">
                {p.title}
              </span>
              {p.isCurrentlyBuilding && (
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300 animate-pulse shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
