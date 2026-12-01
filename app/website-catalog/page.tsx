'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CatalogFilterBar } from './components/CatalogFilterBar';
import { CatalogFooter } from './components/CatalogFooter';
import { CatalogHeader } from './components/CatalogHeader';
import { DeviceMockupCanvas } from './components/DeviceMockupCanvas';
import { BlueprintModal } from './components/modals/BlueprintModal';
import { LightboxModal } from './components/modals/LightboxModal';
import { RfpModal } from './components/modals/RfpModal';
import { ProjectCarouselBar } from './components/ProjectCarouselBar';
import { ProjectDetailsPanel } from './components/ProjectDetailsPanel';
import { LUXURY_PORTFOLIO_PROJECTS } from './data/catalogProjects';
import { CatalogFilter, DeviceMode, LightboxView, RmsSubFilter } from './types';

export type { ClientCaseStudy } from './types';

export default function StandaloneLightWebsiteCatalogPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeLayoutIndex, setActiveLayoutIndex] = useState(0);
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('trio');
  const [selectedFilter, setSelectedFilter] = useState<CatalogFilter>('All');
  const [rmsSubFilter, setRmsSubFilter] = useState<RmsSubFilter>('All');
  const [rfpModalOpen, setRfpModalOpen] = useState(false);
  const [blueprintModalOpen, setBlueprintModalOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxView, setLightboxView] = useState<LightboxView>('desktop');
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Force Pure Light Mode on Body while in website-catalog
  useEffect(() => {
    const origBg = document.body.style.backgroundColor;
    const origColor = document.body.style.color;
    document.body.style.backgroundColor = '#f8fafc';
    document.body.style.color = '#0f172a';
    document.documentElement.classList.add('light');

    return () => {
      document.body.style.backgroundColor = origBg;
      document.body.style.color = origColor;
      document.documentElement.classList.remove('light');
    };
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const filteredProjects = useMemo(() => {
    let list = LUXURY_PORTFOLIO_PROJECTS;
    if (selectedFilter !== 'All') {
      list = list.filter((p) => p.category.toLowerCase() === selectedFilter.toLowerCase());
    }
    if (selectedFilter === 'RMS' && rmsSubFilter !== 'All') {
      list = list.filter((p) => p.subcategory?.toLowerCase() === rmsSubFilter.toLowerCase());
    }
    return list;
  }, [selectedFilter, rmsSubFilter]);

  const activeProject =
    filteredProjects[activeIndex] || filteredProjects[0] || LUXURY_PORTFOLIO_PROJECTS[0];
  const activeDisplayNumber = String(activeIndex + 1).padStart(2, '0');
  const activeDesktopImage =
    activeProject.layouts?.[activeLayoutIndex]?.imageSrc || activeProject.imageSrc;

  useEffect(() => {
    setActiveLayoutIndex(0);
  }, [activeProject.id]);

  // For ERP and RMS systems (ARC RMS & ARC POS), consoles are strictly workstation / laptop interfaces
  const isLaptopOnly =
    activeProject.category === 'ERP' ||
    activeProject.category === 'RMS' ||
    activeProject.id === 'arc-rms' ||
    activeProject.id === 'arc-pos';
  const hasTabletView = activeProject.category !== 'Project Management';
  const effectiveDeviceMode: DeviceMode = isLaptopOnly
    ? 'macbook'
    : !hasTabletView && deviceMode === 'ipad'
      ? 'trio'
      : deviceMode;

  const handleCycleView = () => {
    if (isLaptopOnly) {
      if (activeProject.layouts && activeProject.layouts.length > 1) {
        setActiveLayoutIndex((prev) => (prev + 1) % activeProject.layouts!.length);
      }
      return;
    }
    const availableViews: DeviceMode[] = hasTabletView
      ? ['trio', 'macbook', 'ipad', 'iphone']
      : ['trio', 'macbook', 'iphone'];
    const currentIdx = availableViews.indexOf(effectiveDeviceMode);
    const nextView = availableViews[(currentIdx + 1) % availableViews.length];
    setDeviceMode(nextView);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    if ((e.target as HTMLElement)?.closest('[data-no-swipe]')) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  return (
    <div className="relative min-h-screen lg:h-screen w-full bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-600/15 selection:text-blue-900 flex flex-col antialiased overflow-x-hidden lg:overflow-hidden">
      {/* Subtle Warm Studio Background Gradient */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[550px] bg-gradient-to-b from-blue-50/60 via-slate-100/40 to-transparent pointer-events-none rounded-full blur-3xl z-0" />

      <CatalogHeader
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        onOpenRfp={() => setRfpModalOpen(true)}
      />

      <CatalogFilterBar
        selectedFilter={selectedFilter}
        onSelectFilter={(filter) => {
          setSelectedFilter(filter);
          setRmsSubFilter('All');
          setActiveIndex(0);
        }}
        rmsSubFilter={rmsSubFilter}
        onSelectRmsSubFilter={(sub) => {
          setRmsSubFilter(sub);
          setActiveIndex(0);
        }}
        isLaptopOnly={isLaptopOnly}
        hasTabletView={hasTabletView}
        effectiveDeviceMode={effectiveDeviceMode}
        onSelectDeviceMode={setDeviceMode}
      />

      <main
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 flex-1 w-full px-3 sm:px-8 lg:px-12 xl:px-16 flex flex-col justify-between py-3 sm:py-5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 xl:gap-14 items-center my-0 lg:my-auto w-full">
          <ProjectDetailsPanel
            project={activeProject}
            displayNumber={activeDisplayNumber}
            onOpenRfp={() => setRfpModalOpen(true)}
          />

          <DeviceMockupCanvas
            project={activeProject}
            isLaptopOnly={isLaptopOnly}
            hasTabletView={hasTabletView}
            effectiveDeviceMode={effectiveDeviceMode}
            activeDesktopImage={activeDesktopImage}
            activeLayoutIndex={activeLayoutIndex}
            onSelectLayoutIndex={setActiveLayoutIndex}
            onSelectDeviceMode={setDeviceMode}
            onCycleView={handleCycleView}
            onOpenLightbox={(view) => {
              setLightboxView(view);
              setLightboxOpen(true);
            }}
          />
        </div>

        <ProjectCarouselBar
          projects={filteredProjects}
          activeIndex={activeIndex}
          activeDisplayNumber={activeDisplayNumber}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelectIndex={setActiveIndex}
        />
      </main>

      <CatalogFooter />

      <BlueprintModal
        open={blueprintModalOpen}
        project={activeProject}
        onClose={() => setBlueprintModalOpen(false)}
        onRequestRfp={() => {
          setBlueprintModalOpen(false);
          setRfpModalOpen(true);
        }}
      />

      <RfpModal
        open={rfpModalOpen}
        projectTitle={activeProject.title}
        onClose={() => setRfpModalOpen(false)}
      />

      <LightboxModal
        open={lightboxOpen}
        project={activeProject}
        isLaptopOnly={isLaptopOnly}
        hasTabletView={hasTabletView}
        lightboxView={lightboxView}
        activeDesktopImage={activeDesktopImage}
        activeLayoutIndex={activeLayoutIndex}
        onSelectLightboxView={setLightboxView}
        onSelectLayoutIndex={setActiveLayoutIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
