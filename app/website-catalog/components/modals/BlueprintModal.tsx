import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Send, X } from 'lucide-react';
import { ClientCaseStudy } from '../../types';

interface BlueprintModalProps {
  open: boolean;
  project: ClientCaseStudy;
  onClose: () => void;
  onRequestRfp: () => void;
}

export function BlueprintModal({
  open,
  project,
  onClose,
  onRequestRfp,
}: BlueprintModalProps) {
  const architectureItems = [
    { label: 'RUNTIME ARCHITECTURE', value: project.architecture.runtime },
    { label: 'DATABASE & PERSISTENCE', value: project.architecture.database },
    { label: 'SECURITY & AUDITABILITY', value: project.architecture.security },
    { label: 'SCALABILITY PROFILE', value: project.architecture.scalability },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-4 sm:p-8 shadow-2xl z-10 space-y-5 sm:space-y-6 max-h-[88vh] overflow-y-auto text-slate-900"
          >
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center space-x-2 font-mono text-xs text-blue-600 mb-1 font-bold">
                  <span>SYSTEM BLUEPRINT</span>
                  <span>•</span>
                  <span>
                    {project.category === 'RMS' && project.subcategory
                      ? `RMS • ${project.subcategory}`
                      : project.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-display text-slate-900">{project.title}</h3>
                {project.mockUrl && (
                  <p className="text-xs font-mono text-slate-500 mt-0.5">{project.mockUrl}</p>
                )}
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Architecture Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              {architectureItems.map((item) => (
                <div key={item.label} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] uppercase text-slate-400 block font-semibold">
                    {item.label}
                  </span>
                  <span className="text-slate-800 font-bold mt-1 block">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Full Deliverables */}
            <div className="space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 font-bold">
                CORE SPECIFICATIONS &amp; MODULE DELIVERABLES
              </h4>
              <div className="space-y-2">
                {project.deliverables.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-2.5 text-xs text-slate-800 p-2.5 rounded-lg bg-slate-50 border border-slate-100 font-medium"
                  >
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-xs">
              <button
                onClick={onRequestRfp}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-md shadow-blue-600/20 flex items-center space-x-2"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Request System RFP</span>
              </button>

              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900 font-semibold"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
