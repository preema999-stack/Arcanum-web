import React from 'react';
import { ChevronRight, Lock, Maximize2, Sparkles } from 'lucide-react';
import { ClientCaseStudy, DeviceMode, LightboxView } from '../types';

interface DeviceMockupCanvasProps {
  project: ClientCaseStudy;
  isLaptopOnly: boolean;
  hasTabletView: boolean;
  effectiveDeviceMode: DeviceMode;
  activeDesktopImage: string;
  activeLayoutIndex: number;
  onSelectLayoutIndex: (index: number) => void;
  onSelectDeviceMode: (mode: DeviceMode) => void;
  onCycleView: () => void;
  onOpenLightbox: (view: LightboxView) => void;
}

export function DeviceMockupCanvas({
  project,
  isLaptopOnly,
  hasTabletView,
  effectiveDeviceMode,
  activeDesktopImage,
  activeLayoutIndex,
  onSelectLayoutIndex,
  onSelectDeviceMode,
  onCycleView,
  onOpenLightbox,
}: DeviceMockupCanvasProps) {
  const displayUrl = project.mockUrl ? project.mockUrl.replace(/^https?:\/\//, '') : project.title;
  const canCycleViews = !isLaptopOnly || Boolean(project.layouts && project.layouts.length > 1);

  return (
    <div className="lg:col-span-7 flex flex-col justify-center items-center relative py-2 sm:py-6 w-full overflow-hidden">
      {/* Soft Pedestal Shadow */}
      <div className="absolute inset-x-4 sm:inset-x-12 bottom-6 h-12 bg-slate-400/20 blur-2xl rounded-full pointer-events-none" />

      {/* Right-side Next View / Layout Cycle Button */}
      {canCycleViews && (
        <button
          type="button"
          onClick={onCycleView}
          className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-40 p-2 sm:p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-blue-600 border border-slate-200 shadow-lg backdrop-blur-sm transition-all hover:scale-105 active:scale-95"
          title={isLaptopOnly ? 'Next Layout' : 'Next Device View'}
          aria-label={isLaptopOnly ? 'Next Layout' : 'Next Device View'}
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      )}

      {/* OPTION A: TRI-DEVICE STUDIO COMPOSITION (Silver Metallic) */}
      {effectiveDeviceMode === 'trio' && (
        <div className="relative w-full max-w-[680px] flex flex-col items-center justify-center py-2 sm:py-4 px-1 sm:px-2">
          <div className="relative w-full flex items-center justify-center">
            {/* 1. Center: Silver MacBook Pro Mockup */}
            <div
              onClick={() => onSelectDeviceMode('macbook')}
              className="w-full max-w-[280px] xs:max-w-[330px] sm:max-w-[440px] lg:max-w-[500px] z-10 transition-transform duration-300 cursor-pointer hover:scale-[1.01]"
              title="Click to focus on Laptop View"
            >
              <div className="rounded-t-xl sm:rounded-t-2xl border-2 border-slate-300 bg-slate-100 shadow-2xl p-1.5 sm:p-2.5 pb-0">
                <div className="h-2 sm:h-3 flex items-center justify-center mb-1">
                  <div className="h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-slate-400 ring-1 ring-slate-300" />
                </div>
                <div className="relative aspect-[2/1] rounded sm:rounded-lg overflow-hidden bg-slate-900 border border-slate-200 shadow-inner">
                  {project.videoSrc ? (
                    <video
                      key={project.id}
                      src={project.videoSrc}
                      poster={project.imageSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  ) : (
                    <img
                      src={activeDesktopImage}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  )}
                  <div className="absolute top-0 inset-x-0 h-5 sm:h-6 bg-slate-100/90 border-b border-slate-200 px-1.5 sm:px-2 flex items-center justify-between text-[8px] sm:text-[9px] font-mono text-slate-500 backdrop-blur-md z-10">
                    <div className="flex items-center space-x-1">
                      <span className="h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-rose-400 inline-block" />
                      <span className="h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-amber-400 inline-block" />
                      <span className="h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-emerald-400 inline-block" />
                    </div>
                    {project.mockUrl ? (
                      <div className="flex items-center space-x-1 bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-600 max-w-[130px] sm:max-w-[180px] truncate">
                        <Lock className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{displayUrl}</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1 bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-700 font-sans font-medium max-w-[130px] sm:max-w-[180px] truncate">
                        <span className="truncate">{project.title}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1 sm:space-x-1.5">
                      {project.videoSrc && (
                        <span className="text-[7px] sm:text-[8px] text-emerald-600 font-bold hidden sm:inline flex items-center space-x-0.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>Live Video</span>
                        </span>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenLightbox('desktop');
                        }}
                        className="text-[7px] sm:text-[8px] text-blue-600 hover:text-blue-800 font-bold flex items-center space-x-0.5 sm:space-x-1 bg-white hover:bg-slate-50 px-1 sm:px-1.5 py-0.5 rounded border border-slate-200 transition-colors shadow-2xs"
                        title="Inspect high-resolution view"
                      >
                        <Maximize2 className="h-2 w-2 text-blue-600" />
                        <span className="hidden xs:inline">Inspect HD</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-2.5 sm:h-3.5 bg-gradient-to-b from-slate-200 to-slate-300 rounded-b-xl border-t border-slate-300 shadow-md relative flex items-center justify-center">
                <div className="h-0.5 sm:h-1 w-10 sm:w-14 bg-slate-400/80 rounded-b" />
              </div>
            </div>

            {/* 2. Left Foreground: Silver iPad Pro Mockup */}
            {hasTabletView && (
              <div
                onClick={() => onSelectDeviceMode('ipad')}
                className="absolute left-0 sm:-left-4 md:-left-6 bottom-0 w-[96px] xs:w-[112px] sm:w-[185px] md:w-[235px] z-20 transition-transform hover:scale-105 duration-300 cursor-pointer"
                title="Click to focus on iPad View"
              >
                <div className="rounded-xl sm:rounded-2xl border-2 border-slate-300 bg-slate-100 p-1 sm:p-2 shadow-2xl ring-1 ring-slate-200/50">
                  <div className="relative aspect-[16/10] rounded-lg sm:rounded-xl overflow-hidden bg-white border border-slate-200">
                    <img
                      src={project.tabletImageSrc || project.imageSrc}
                      alt="Tablet View"
                      className={`w-full h-full object-cover ${
                        project.category === 'RMS' ? 'bg-[#141416]' : 'bg-slate-50'
                      } object-top`}
                    />
                    <div className="absolute top-1 left-1 text-[6px] sm:text-[7px] font-mono text-slate-700 bg-white/95 px-1 py-0.5 rounded shadow-2xs border border-slate-200 font-semibold">
                      iPad
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Right Foreground: Silver iPhone 16 Pro Mockup */}
            <div
              onClick={() => onSelectDeviceMode('iphone')}
              className="absolute right-0 sm:-right-2 md:-right-4 bottom-1 sm:bottom-4 w-[52px] xs:w-[60px] sm:w-[100px] md:w-[125px] z-30 transition-transform hover:scale-105 duration-300 cursor-pointer"
              title="Click to focus on Phone View"
            >
              <div className="rounded-2xl sm:rounded-3xl border-2 border-slate-300 bg-slate-100 p-1 sm:p-1.5 shadow-2xl ring-1 ring-slate-200/50">
                <div className="relative aspect-[9/16] rounded-xl sm:rounded-2xl overflow-hidden bg-white border border-slate-200">
                  <img
                    src={project.mobileImageSrc || project.imageSrc}
                    alt="Mobile View"
                    className={`w-full h-full object-cover ${
                      project.category === 'RMS' ? 'bg-[#141416]' : 'bg-slate-50'
                    } object-top`}
                  />
                </div>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-slate-400 font-mono text-center mt-2.5 flex items-center justify-center space-x-1 sm:hidden">
            <Sparkles className="h-3 w-3 text-blue-500" />
            <span>Tap any device to focus full view</span>
          </p>
        </div>
      )}

      {/* OPTION B: SOLO SILVER MACBOOK PRO FOCUS */}
      {effectiveDeviceMode === 'macbook' && (
        <div className="w-full max-w-[340px] xs:max-w-[380px] sm:max-w-[540px] lg:max-w-[660px] px-1 sm:px-2 mx-auto">
          {project.layouts && project.layouts.length > 1 && (
            <div className="flex items-center justify-center gap-1.5 mb-2.5">
              <div className="inline-flex items-center p-1 rounded-xl bg-white/90 border border-slate-200 shadow-xs font-mono text-[10px] sm:text-[11px]">
                {project.layouts.map((layout, idx) => (
                  <button
                    key={layout.label}
                    onClick={() => onSelectLayoutIndex(idx)}
                    className={`px-2.5 py-1 rounded-lg transition-all font-semibold ${
                      activeLayoutIndex === idx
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
          <div className="rounded-t-xl sm:rounded-t-2xl border-2 border-slate-300 bg-slate-100 p-1.5 sm:p-2.5 pb-0 shadow-2xl">
            <div className="h-2.5 sm:h-3 flex items-center justify-center mb-1">
              <div className="h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-slate-400 ring-1 ring-slate-300" />
            </div>
            <div className="relative h-auto overflow-hidden rounded sm:rounded-lg bg-white border border-slate-200 shadow-inner group">
              <div className="sticky top-0 inset-x-0 h-5 sm:h-6 bg-slate-100/95 border-b border-slate-200 px-1.5 sm:px-2 flex items-center justify-between text-[8px] sm:text-[9px] font-mono text-slate-500 backdrop-blur-md z-20">
                <div className="flex items-center space-x-1">
                  <span className="h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-rose-400 inline-block" />
                  <span className="h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-amber-400 inline-block" />
                  <span className="h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-emerald-400 inline-block" />
                </div>
                {project.mockUrl ? (
                  <div className="flex items-center space-x-1 bg-white px-1.5 sm:px-2 py-0.5 rounded border border-slate-200 text-slate-600 max-w-[140px] xs:max-w-[180px] sm:max-w-none truncate">
                    <Lock className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{displayUrl}</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1 bg-white px-1.5 sm:px-2 py-0.5 rounded border border-slate-200 text-slate-700 font-sans font-medium max-w-[140px] xs:max-w-[180px] sm:max-w-none truncate">
                    <span className="truncate">{project.title}</span>
                  </div>
                )}
                <div className="flex items-center space-x-1.5">
                  {project.videoSrc && (
                    <span className="text-[7px] sm:text-[8px] text-emerald-600 font-bold flex items-center space-x-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Video Walkthrough</span>
                    </span>
                  )}
                  <button
                    onClick={() => onOpenLightbox('desktop')}
                    className="text-[7px] sm:text-[8px] text-blue-600 hover:text-blue-800 font-bold flex items-center space-x-1 bg-white hover:bg-slate-50 px-1.5 sm:px-2 py-0.5 rounded border border-slate-200 transition-colors shadow-2xs"
                    title="Inspect high-resolution desktop view"
                  >
                    <Maximize2 className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-blue-600" />
                    <span>Inspect HD</span>
                  </button>
                </div>
              </div>
              {project.videoSrc ? (
                <video
                  key={project.id}
                  src={project.videoSrc}
                  poster={project.imageSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  className="w-full h-auto block object-cover object-top"
                />
              ) : (
                <img
                  src={activeDesktopImage}
                  alt={project.title}
                  onClick={canCycleViews ? onCycleView : undefined}
                  title={canCycleViews ? 'Click to switch view' : undefined}
                  className={`w-full h-auto block object-top ${canCycleViews ? 'cursor-pointer' : ''}`}
                />
              )}
            </div>
          </div>
          <div className="h-3 sm:h-4 bg-gradient-to-b from-slate-200 to-slate-300 rounded-b-xl sm:rounded-b-2xl border-t border-slate-300 shadow-lg flex items-center justify-center">
            <div className="h-1 sm:h-1.5 w-14 sm:w-20 bg-slate-400/80 rounded-b" />
          </div>
        </div>
      )}

      {/* OPTION C: SOLO SILVER IPAD PRO FOCUS */}
      {effectiveDeviceMode === 'ipad' && (
        <div className="w-full max-w-[340px] xs:max-w-[400px] sm:max-w-[540px] lg:max-w-[640px] px-1 sm:px-2 mx-auto">
          <div className="rounded-2xl sm:rounded-3xl border-2 border-slate-300 bg-slate-100 p-2 sm:p-3 shadow-2xl">
            <div className="flex items-center justify-between px-1.5 sm:px-2 py-1 mb-1 text-[9px] sm:text-[10px] font-mono text-slate-600">
              <div className="flex items-center space-x-1">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span className="font-semibold text-slate-700">iPad Pro</span>
              </div>
              {project.mockUrl ? (
                <div className="flex items-center space-x-1 bg-white px-2 py-0.5 rounded-full border border-slate-200 text-slate-600 shadow-2xs text-[8px] sm:text-[9px] max-w-[140px] xs:max-w-[170px] truncate">
                  <Lock className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{displayUrl}</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1 bg-white px-2 py-0.5 rounded-full border border-slate-200 text-slate-700 shadow-2xs text-[8px] sm:text-[9px] max-w-[140px] xs:max-w-[170px] truncate font-sans font-medium">
                  <span className="truncate">{project.title}</span>
                </div>
              )}
              <button
                onClick={() => onOpenLightbox('tablet')}
                className="text-[8px] sm:text-[9px] text-blue-600 hover:text-blue-800 font-bold flex items-center space-x-1 bg-white hover:bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200 transition-colors shadow-2xs"
                title="Inspect high-resolution tablet view"
              >
                <Maximize2 className="h-2.5 w-2.5 text-blue-600" />
                <span>Inspect HD</span>
              </button>
            </div>

            <div className="relative aspect-[16/10] rounded-xl sm:rounded-2xl overflow-y-auto overscroll-contain no-scrollbar bg-white border border-slate-200 shadow-inner">
              <img
                src={project.tabletImageSrc || project.imageSrc}
                alt={project.title}
                onClick={onCycleView}
                title="Click to switch view"
                className="w-full h-auto min-h-full block object-top cursor-pointer"
              />
            </div>

            <div className="h-2 flex items-center justify-center pt-1">
              <div className="h-0.5 sm:h-1 w-16 sm:w-24 bg-slate-300 rounded-full" />
            </div>
          </div>
        </div>
      )}

      {/* OPTION D: SOLO IPHONE 16 PRO FOCUS */}
      {effectiveDeviceMode === 'iphone' && (
        <div className="w-full max-w-[280px] xs:max-w-[305px] sm:max-w-[325px] lg:max-w-[340px] px-1 sm:px-2 mx-auto">
          <div className="rounded-[36px] sm:rounded-[44px] border-4 border-slate-300 bg-slate-100 p-2 sm:p-2.5 shadow-2xl">
            <div className="h-5 sm:h-6 flex items-center justify-between px-2.5 sm:px-3 mb-1 text-[9px] sm:text-[10px] font-mono text-slate-700 font-bold">
              <span>9:41</span>
              <div className="h-2.5 sm:h-3 w-12 sm:w-16 bg-slate-900 rounded-full" />
              <div className="flex items-center space-x-1.5">
                <span className="text-[8px] sm:text-[9px]">5G</span>
                <button
                  onClick={() => onOpenLightbox('mobile')}
                  className="text-[8px] sm:text-[9px] text-blue-600 hover:text-blue-800 font-bold flex items-center space-x-0.5 bg-white hover:bg-slate-50 px-1.5 py-0.5 rounded-full border border-slate-200 transition-colors shadow-2xs"
                  title="Inspect high-resolution mobile view"
                >
                  <Maximize2 className="h-2 w-2 text-blue-600" />
                  <span>HD</span>
                </button>
              </div>
            </div>

            <div className="relative h-[390px] xs:h-[430px] sm:h-[480px] lg:h-[540px] rounded-[24px] sm:rounded-[30px] overflow-y-auto overscroll-contain no-scrollbar bg-white border border-slate-200 shadow-inner">
              <img
                src={project.mobileImageSrc || project.imageSrc}
                alt={project.title}
                onClick={onCycleView}
                title="Click to switch view"
                className="w-full h-auto min-h-full block object-top cursor-pointer"
              />
            </div>

            <div className="h-2 flex items-center justify-center pt-1">
              <div className="h-0.5 sm:h-1 w-16 sm:w-24 bg-slate-400 rounded-full" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
