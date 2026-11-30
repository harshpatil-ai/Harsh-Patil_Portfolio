import React from 'react';
import { LayoutGrid } from 'lucide-react';
import { THEMES, type ThemeId } from '../data/portfolioData';

export const ThemeSwitcherBar: React.FC<{
  activeTheme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  onBackToSelector: () => void;
}> = ({ activeTheme, onSelectTheme, onBackToSelector }) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-1.5rem)]">
      <div className="flex items-center gap-1.5 px-2.5 py-2 rounded-2xl bg-[#111118]/92 backdrop-blur-md border border-white/15 shadow-2xl overflow-x-auto">
        <button
          type="button"
          onClick={onBackToSelector}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-white/10 hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>All 5 Designs</span>
        </button>

        <div className="w-px h-5 bg-white/15 shrink-0" />

        {THEMES.map((theme, idx) => {
          const isActive = activeTheme === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onSelectTheme(theme.id)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#EA580C] text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-white/30 shrink-0"
                style={{ backgroundColor: theme.paletteSwatches[0] }}
              />
              <span>
                {idx + 1}. {theme.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
