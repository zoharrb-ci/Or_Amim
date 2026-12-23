import { Languages } from 'lucide-react';
import {
  CEFR_LEVEL_META,
  ENGLISH_CEFR_LEVELS,
} from '../i18n/englishCefr';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import type { EnglishCefrLevel } from '../types';

interface EnglishCefrSelectorProps {
  /**
   * - 'menu': Full onboarding selector card shown before explanation cards in English mode.
   * - 'compact': Tight segmented switcher for TopBar, BottomDock, and modal headers.
   * - 'badge': Minimal inline level badge + click-to-cycle switcher.
   */
  variant?: 'menu' | 'compact' | 'badge';
  theme?: 'dark' | 'light';
  value?: EnglishCefrLevel;
  onChange?: (level: EnglishCefrLevel) => void;
  className?: string;
}

export function EnglishCefrSelector({
  variant = 'compact',
  theme = 'dark',
  value,
  onChange,
  className = '',
}: EnglishCefrSelectorProps) {
  const ctx = useReadingSupport();
  const activeLevel = value ?? ctx.cefrLevel;
  const handleSelect = (lvl: EnglishCefrLevel) => {
    if (onChange) onChange(lvl);
    else ctx.setCefrLevel(lvl);
  };
  const isLight = theme === 'light';

  if (variant === 'menu') {
    const meta = CEFR_LEVEL_META[activeLevel];
    return (
      <div
        dir="ltr"
        role="group"
        aria-label="Choose your English reading level (CEFR)"
        className={`rounded-2xl border p-3.5 sm:p-4 space-y-2.5 text-left ${
          isLight
            ? 'bg-sky-50/80 border-sky-300/70 text-stone-900'
            : 'bg-slate-900/80 border-sky-400/35 text-stone-100'
        } ${className}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Languages
              className={`w-4 h-4 shrink-0 ${isLight ? 'text-sky-700' : 'text-sky-300'}`}
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-bold">
              Choose Your English Level (CEFR)
            </span>
          </div>
          <span
            className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${
              isLight
                ? 'bg-white text-sky-900 border-sky-300'
                : meta.badgeClass
            }`}
          >
            {meta.code} · {meta.title}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
          {ENGLISH_CEFR_LEVELS.map((lvl) => {
            const item = CEFR_LEVEL_META[lvl];
            const selected = activeLevel === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => handleSelect(lvl)}
                aria-pressed={selected}
                className={`rounded-xl border px-2 py-2 text-left transition-colors cursor-pointer last:col-span-2 sm:last:col-span-1 ${
                  selected
                    ? 'bg-amber-400 border-amber-200 text-slate-950 shadow-sm'
                    : isLight
                      ? 'bg-white border-stone-200 text-stone-800 hover:bg-sky-100/70'
                      : 'bg-slate-950/70 border-white/12 text-stone-200 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-extrabold">{item.code}</span>
                  <span className={`text-[10px] font-semibold truncate ${selected ? 'text-slate-900' : 'opacity-75'}`}>
                    {item.title.split('-')[0]}
                  </span>
                </div>
                <p className={`text-[10px] leading-snug mt-0.5 ${selected ? 'text-slate-900/90' : 'opacity-75'}`}>
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
        <p className={`text-[11px] ${isLight ? 'text-stone-600' : 'text-stone-300/90'}`}>
          Switch levels anytime — nothing is locked and there are no penalties.
        </p>
      </div>
    );
  }

  if (variant === 'badge') {
    const nextIdx = (ENGLISH_CEFR_LEVELS.indexOf(activeLevel) + 1) % ENGLISH_CEFR_LEVELS.length;
    const nextLevel = ENGLISH_CEFR_LEVELS[nextIdx];
    const meta = CEFR_LEVEL_META[activeLevel];
    return (
      <button
        type="button"
        dir="ltr"
        onClick={() => handleSelect(nextLevel)}
        title={`English level: ${meta.code} (${meta.title}). Click to switch to ${nextLevel}.`}
        className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
          isLight
            ? 'bg-sky-50 border-sky-400/50 text-sky-900 hover:bg-sky-100'
            : `${meta.badgeClass} hover:brightness-110`
        } ${className}`}
      >
        <span>EN</span>
        <span>{meta.code}</span>
      </button>
    );
  }

  return (
    <div
      dir="ltr"
      role="group"
      aria-label="English CEFR level"
      className={`inline-flex items-center gap-0.5 rounded-xl p-0.5 border ${
        isLight
          ? 'bg-stone-100 border-stone-300'
          : 'bg-slate-950/70 border-white/10'
      } ${className}`}
    >
      {ENGLISH_CEFR_LEVELS.map((lvl) => {
        const selected = activeLevel === lvl;
        const meta = CEFR_LEVEL_META[lvl];
        return (
          <button
            key={lvl}
            type="button"
            onClick={() => handleSelect(lvl)}
            aria-pressed={selected}
            title={`${meta.code} — ${meta.title}: ${meta.description}`}
            className={`rounded-lg px-1.5 py-0.5 text-[10px] font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
              selected
                ? 'bg-amber-400 text-slate-950'
                : isLight
                  ? 'text-stone-700 hover:text-stone-950'
                  : 'text-stone-300 hover:text-white'
            }`}
          >
            {lvl}
          </button>
        );
      })}
    </div>
  );
}
