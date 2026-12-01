import React from 'react';

export function CatalogFooter() {
  return (
    <footer className="min-h-[44px] py-2 border-t border-slate-200/90 bg-white/95 px-3 sm:px-8 lg:px-12 shrink-0 font-sans flex flex-col sm:flex-row items-center justify-between text-[10px] sm:text-[11px] font-mono text-slate-500 gap-1 sm:gap-0">
      <div className="flex items-center space-x-2 sm:space-x-3 flex-wrap justify-center sm:justify-start">
        <span className="font-extrabold text-slate-900 font-display text-xs">ARCANUM SHOWCASE</span>
        <span className="text-slate-300 hidden sm:inline">•</span>
        <a href="mailto:info@arcanum.ae" className="text-blue-600 hover:underline">
          info@arcanum.ae
        </a>
        <span className="text-slate-300">•</span>
        <a href="tel:+971503911730" className="hover:text-blue-600 transition-colors">
          +971 503911730
        </a>
        <span className="hidden md:inline text-slate-300">•</span>
        <span className="hidden md:inline">Dubai, UAE</span>
      </div>
      <div className="flex items-center space-x-2 sm:space-x-3">
        <span className="hidden sm:inline">
          © {new Date().getFullYear()} Arcanum Information Technology
        </span>
        <span className="text-slate-300 hidden sm:inline">•</span>
        <span className="text-blue-600 font-semibold">Independent Systems Catalog</span>
      </div>
    </footer>
  );
}
