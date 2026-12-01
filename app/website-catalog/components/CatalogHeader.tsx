import React from 'react';
import { Globe, Maximize2, Minimize2, Send } from 'lucide-react';

interface CatalogHeaderProps {
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenRfp: () => void;
}

export function CatalogHeader({
  isFullscreen,
  onToggleFullscreen,
  onOpenRfp,
}: CatalogHeaderProps) {
  return (
    <header className="h-16 bg-white/95 border-b border-slate-200/80 px-3 sm:px-8 lg:px-12 flex items-center justify-between shrink-0 z-40 backdrop-blur-xl shadow-xs">
      {/* Brand */}
      <div className="flex items-center space-x-3 sm:space-x-6 min-w-0">
        <div className="flex items-center space-x-2.5 sm:space-x-3.5 min-w-0">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
            <img src="/logo.png" alt="Arcanum Logo" className="h-full w-full object-contain" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-2">
              <span className="font-extrabold tracking-tight text-sm sm:text-base font-display text-slate-900">
                ARCANUM
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono px-1.5 sm:px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold border border-blue-200 whitespace-nowrap">
                CATALOG
              </span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 hidden sm:block font-medium">
              INDEPENDENT SYSTEMS &amp; WEBSITE CATALOG
            </span>
          </div>
        </div>
      </div>

      {/* Navigation & Controls */}
      <div className="flex items-center space-x-2 sm:space-x-3 font-mono text-xs shrink-0">
        <button
          onClick={onToggleFullscreen}
          className="flex items-center space-x-1.5 p-2 sm:px-3 sm:py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors shadow-sm font-semibold"
          title={isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen Presentation'}
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-3.5 w-3.5 text-blue-600" />
              <span className="hidden md:inline">Exit Full Screen</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5 text-blue-600" />
              <span className="hidden md:inline">Full Screen</span>
            </>
          )}
        </button>

        <a
          href="mailto:info@arcanum.ae"
          className="hidden sm:flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors shadow-sm font-semibold"
        >
          <Globe className="h-3.5 w-3.5 text-blue-600" />
          <span>info@arcanum.ae</span>
        </a>

        <button
          onClick={onOpenRfp}
          className="px-3 sm:px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md shadow-blue-600/25 transition-all flex items-center space-x-1.5 text-xs"
        >
          <Send className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Request Proposal</span>
          <span className="sm:hidden">Proposal</span>
        </button>
      </div>
    </header>
  );
}
