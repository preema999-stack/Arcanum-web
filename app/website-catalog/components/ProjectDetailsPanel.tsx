import React from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { ClientCaseStudy } from '../types';

interface ProjectDetailsPanelProps {
  project: ClientCaseStudy;
  displayNumber: string;
  onOpenRfp: () => void;
}

export function ProjectDetailsPanel({
  project,
  displayNumber,
  onOpenRfp,
}: ProjectDetailsPanelProps) {
  return (
    <div className="lg:col-span-5 space-y-3 sm:space-y-4">
      {/* Index & Category Stamp */}
      <div className="flex items-center space-x-2.5 sm:space-x-3 font-mono text-xs flex-wrap gap-y-1">
        <span className="text-2xl sm:text-3xl font-black text-blue-600 font-display">
          {displayNumber}
        </span>
        <div className="h-4 sm:h-5 w-px bg-slate-300" />
        <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold border border-blue-200 uppercase text-[9px] sm:text-[10px] tracking-wider">
          {project.category === 'RMS' && project.subcategory
            ? `RMS • ${project.subcategory}`
            : project.category}
        </span>

        {project.isCurrentlyBuilding && (
          <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white font-bold text-[9px] sm:text-[10px] flex items-center space-x-1.5 shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            <span>CURRENTLY BUILDING</span>
          </span>
        )}
      </div>

      {/* Title & Tagline */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-slate-900 font-display leading-[1.15]">
          {project.title}
        </h1>
        <p className="font-mono text-xs sm:text-sm text-blue-700 mt-1 font-semibold">
          {project.tagline}
        </p>
      </div>

      {/* Minimal Content Description & Tech Stack */}
      <div className="space-y-3 pt-1">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
          {project.summary}
        </p>

        {/* Clean Tech Stack */}
        <div className="pt-1">
          <span className="text-[10px] font-mono uppercase font-bold text-slate-400 tracking-wider block mb-1.5">
            TECH STACK
          </span>
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
            {project.techStack.map((tech, ti) => (
              <span
                key={ti}
                className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 text-[10px] sm:text-[11px] font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* CTAs */}
      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 font-mono text-xs w-full">
        <button
          onClick={onOpenRfp}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all flex items-center justify-center space-x-2 shadow-md shadow-blue-600/20"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Request Proposal</span>
        </button>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-bold transition-colors flex items-center justify-center space-x-1.5 shadow-2xs group"
          >
            <span>Live Website</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        )}
      </div>
    </div>
  );
}
