import React from 'react';
import { Filter, Laptop, Layers, Smartphone, Tablet } from 'lucide-react';
import { FILTER_TABS } from '../data/catalogProjects';
import { CatalogFilter, DeviceMode, RmsSubFilter } from '../types';

interface CatalogFilterBarProps {
  selectedFilter: CatalogFilter;
  onSelectFilter: (filter: CatalogFilter) => void;
  rmsSubFilter: RmsSubFilter;
  onSelectRmsSubFilter: (subFilter: RmsSubFilter) => void;
  isLaptopOnly: boolean;
  hasTabletView: boolean;
  effectiveDeviceMode: DeviceMode;
  onSelectDeviceMode: (mode: DeviceMode) => void;
}

const RMS_SUB_TABS: { label: string; value: RmsSubFilter }[] = [
  { label: 'All RMS (2)', value: 'All' },
  { label: 'RMS Core', value: 'RMS' },
  { label: 'POS Terminal', value: 'POS' },
];

const DEVICE_BUTTONS: {
  mode: DeviceMode;
  label: string;
  title: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { mode: 'trio', label: 'Trio', title: 'Tri-Device Studio Composition', Icon: Layers },
  { mode: 'macbook', label: 'Laptop', title: 'MacBook Pro Mockup', Icon: Laptop },
  { mode: 'ipad', label: 'Tablet', title: 'iPad Pro Mockup', Icon: Tablet },
  { mode: 'iphone', label: 'Phone', title: 'iPhone 16 Pro Mockup', Icon: Smartphone },
];

export function CatalogFilterBar({
  selectedFilter,
  onSelectFilter,
  rmsSubFilter,
  onSelectRmsSubFilter,
  isLaptopOnly,
  hasTabletView,
  effectiveDeviceMode,
  onSelectDeviceMode,
}: CatalogFilterBarProps) {
  return (
    <div className="relative z-30 bg-white/90 border-b border-slate-200 px-3 sm:px-8 lg:px-12 py-2 flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 font-mono text-xs backdrop-blur-md shrink-0">
      {/* Disciplines Filter Row */}
      <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar w-full md:w-auto py-0.5">
        <span className="text-[10px] uppercase tracking-wider text-slate-400 mr-1 flex items-center space-x-1 font-semibold shrink-0">
          <Filter className="h-3 w-3" />
          <span>CATEGORY:</span>
        </span>
        {FILTER_TABS.map((tab) => {
          const isSelected = selectedFilter === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => onSelectFilter(tab.value)}
              className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg border transition-all text-xs shrink-0 font-medium whitespace-nowrap ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-700 font-bold shadow-sm'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}

        {selectedFilter === 'RMS' && (
          <div className="flex items-center space-x-1 pl-2 border-l border-slate-200 ml-1 shrink-0">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold shrink-0">
              IN RMS:
            </span>
            {RMS_SUB_TABS.map((sub) => {
              const isSubSelected = rmsSubFilter === sub.value;
              return (
                <button
                  key={sub.value}
                  onClick={() => onSelectRmsSubFilter(sub.value)}
                  className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold transition-all shrink-0 ${
                    isSubSelected
                      ? 'bg-blue-100 text-blue-800 border-blue-300 font-bold'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Device Switcher HUD */}
      <div className="flex items-center justify-between md:justify-end space-x-2 shrink-0 pt-1.5 md:pt-0 border-t border-slate-100 md:border-t-0 w-full md:w-auto">
        <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold shrink-0">
          VIEW:
        </span>
        {isLaptopOnly ? (
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 font-mono text-[11px] font-bold shadow-2xs">
            <Laptop className="h-3.5 w-3.5 text-blue-600" />
            <span>Laptop View</span>
          </div>
        ) : (
          <div className="flex items-center p-0.5 sm:p-1 rounded-xl bg-slate-100 border border-slate-200">
            {DEVICE_BUTTONS.filter(({ mode }) => hasTabletView || mode !== 'ipad').map(({ mode, label, title, Icon }) => (
              <button
                key={mode}
                onClick={() => onSelectDeviceMode(mode)}
                className={`flex items-center space-x-1 px-2 sm:px-2.5 py-1 rounded-lg transition-all ${
                  effectiveDeviceMode === mode
                    ? 'bg-white text-blue-600 font-bold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title={title}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="text-[10px] sm:text-[11px]">{label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
