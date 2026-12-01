import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Laptop, Smartphone, Tablet, X } from 'lucide-react';
import { ClientCaseStudy, LightboxView } from '../../types';

interface LightboxModalProps {
  open: boolean;
  project: ClientCaseStudy;
  isLaptopOnly: boolean;
  hasTabletView: boolean;
  lightboxView: LightboxView;
  activeDesktopImage: string;
  activeLayoutIndex: number;
  onSelectLightboxView: (view: LightboxView) => void;
  onSelectLayoutIndex: (index: number) => void;
  onClose: () => void;
}

const VIEW_TABS: {
  view: LightboxView;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
    { view: 'desktop', label: 'Desktop', Icon: Laptop },
    { view: 'tablet', label: 'Tablet', Icon: Tablet },
    { view: 'mobile', label: 'Mobile', Icon: Smartphone },
  ];

export function LightboxModal({
  open,
  project,
  isLaptopOnly,
  hasTabletView,
  lightboxView,
  activeDesktopImage,
  activeLayoutIndex,
  onSelectLightboxView,
  onSelectLayoutIndex,
  onClose,
}: LightboxModalProps) {
  const displayUrl = project.mockUrl ? project.mockUrl.replace(/^https?:\/\//, '') : project.title;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-slate-950/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-6xl max-h-[92vh] bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Modal Top Header */}
            <div className="px-3 sm:px-6 py-3 border-b border-slate-200 bg-slate-50/90 backdrop-blur-md flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center space-x-2.5 min-w-0">
                <div className="h-2 sm:h-2.5 w-2 sm:w-2.5 rounded-full bg-blue-600 shrink-0" />
                <span className="font-extrabold text-sm sm:text-base text-slate-900 font-display truncate">
                  {project.title}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold border border-blue-200 hidden sm:inline shrink-0">
                  HD INSPECTOR
                </span>
              </div>

              {/* Device Selector Tabs */}
              {isLaptopOnly ? (
                <div className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 font-mono text-[11px] font-bold shadow-2xs">
                  <Laptop className="h-3.5 w-3.5 text-blue-600" />
                  <span>Laptop View Only</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1 bg-white p-1 rounded-xl border border-slate-200 shadow-2xs font-mono text-xs">
                  {VIEW_TABS.filter(({ view }) => hasTabletView || view !== 'tablet').map(({ view, label, Icon }) => (
                    <button
                      key={view}
                      onClick={() => onSelectLightboxView(view)}
                      className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg transition-all font-semibold ${lightboxView === view
                          ? 'bg-blue-600 text-white shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Close Button */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={onClose}
                  className="p-1.5 sm:p-2 rounded-xl bg-slate-200/70 hover:bg-slate-300 text-slate-700 transition-colors"
                  title="Close Inspector"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Content Canvas */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-6 bg-slate-100/60 flex items-start justify-center">
              {lightboxView === 'desktop' && (
                <div className="w-full max-w-5xl space-y-3">
                  {project.layouts && project.layouts.length > 1 && (
                    <div className="flex items-center justify-center">
                      <div className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-200 shadow-xs font-mono text-xs">
                        {project.layouts.map((layout, idx) => (
                          <button
                            key={layout.label}
                            onClick={() => onSelectLayoutIndex(idx)}
                            className={`px-3 py-1 rounded-lg transition-all font-semibold ${activeLayoutIndex === idx
                                ? 'bg-blue-600 text-white shadow-2xs'
                                : 'text-slate-600 hover:text-slate-900'
                              }`}
                          >
                            {layout.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="w-full bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">
                    <div className="h-6 bg-slate-100 border-b border-slate-200 px-3 flex items-center space-x-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400" />
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      <span className="text-[10px] font-mono text-slate-500 ml-2">{displayUrl}</span>
                    </div>
                    {project.videoSrc ? (
                      <video
                        src={project.videoSrc}
                        controls
                        autoPlay
                        loop
                        className="w-full h-auto block"
                      />
                    ) : (
                      <img
                        src={activeDesktopImage}
                        alt={project.title}
                        className="w-full h-auto block object-top"
                      />
                    )}
                  </div>
                </div>
              )}

              {lightboxView === 'tablet' && (
                <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border-2 border-slate-300 overflow-hidden p-2 bg-slate-50">
                  <img
                    src={project.tabletImageSrc || project.imageSrc}
                    alt={`${project.title} Tablet`}
                    className="w-full h-auto block rounded-xl border border-slate-200 object-top"
                  />
                </div>
              )}

              {lightboxView === 'mobile' && (
                <div className="w-full max-w-sm bg-white rounded-[32px] shadow-xl border-4 border-slate-300 overflow-hidden p-2 bg-slate-50">
                  <img
                    src={project.mobileImageSrc || project.imageSrc}
                    alt={`${project.title} Mobile`}
                    className="w-full h-auto block rounded-[24px] border border-slate-200 object-top"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
