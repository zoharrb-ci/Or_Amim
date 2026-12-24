import { Eye, EyeOff } from 'lucide-react';
import {
  COMPLEXITY_BANDS,
  COMPLEXITY_BAND_FULL_LABELS,
  COMPLEXITY_BAND_SHORT_LABELS,
} from '../game/complexity';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { UI_TRANSLATIONS } from '../i18n/translations';
import type { ComplexityBand, LanguageCode } from '../types';

interface AgeBandSelectorProps {
  language: LanguageCode;
  value: ComplexityBand;
  onChange: (band: ComplexityBand) => void;
  theme?: 'dark' | 'light';
  size?: 'xs' | 'sm' | 'md';
  fullWidth?: boolean;
  className?: string;
}

export function AgeBandSelector({
  language,
  value,
  onChange,
  theme = 'dark',
  size = 'sm',
  fullWidth = false,
  className = '',
}: AgeBandSelectorProps) {
  const isLight = theme === 'light';

  const containerClasses = isLight
    ? 'bg-stone-100 border-stone-300'
    : 'bg-slate-950/75 border-white/15';

  const sizeClasses =
    size === 'xs'
      ? 'px-2 py-0.5 text-[10px] rounded-md'
      : size === 'md'
        ? 'px-3 py-2 text-xs sm:text-sm rounded-xl'
        : 'px-2.5 py-1 text-[11px] rounded-lg';

  return (
    <div
      role="group"
      aria-label={UI_TRANSLATIONS.ageTierLabel[language]}
      className={`border p-0.5 ${
        fullWidth ? 'grid grid-cols-3 gap-1 rounded-2xl p-1' : 'inline-flex items-center gap-0.5 rounded-xl'
      } ${containerClasses} ${className}`}
    >
      {COMPLEXITY_BANDS.map((band) => {
        const active = value === band;
        return (
          <button
            key={band}
            type="button"
            onClick={() => onChange(band)}
            aria-pressed={active}
            title={COMPLEXITY_BAND_FULL_LABELS[band][language]}
            className={`font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${sizeClasses} ${
              active
                ? isLight
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'bg-sky-400 text-slate-950 shadow-sm'
                : isLight
                  ? 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/70'
                  : 'text-stone-300 hover:text-white hover:bg-white/10'
            }`}
          >
            {COMPLEXITY_BAND_SHORT_LABELS[band][language]}
          </button>
        );
      })}
    </div>
  );
}

const FOCUS_COPY = {
  on: {
    he: 'מיקוד קריאה',
    ar: 'تركيز القراءة',
    en: 'Reading Focus',
  },
  onTitle: {
    he: 'מיקוד קריאה פעיל — מציג שלב אחד בכל פעם להפחתת עומס',
    ar: 'تركيز القراءة مفعّل — يعرض خطوة واحدة في كل مرة لتقليل العبء',
    en: 'Reading focus is on — shows one stage at a time for calmer reading',
  },
  offTitle: {
    he: 'מיקוד קריאה כבוי — מציג הכול יחד. לחצו להפעלה',
    ar: 'تركيز القراءة متوقف — يعرض الكل معاً. اضغطوا للتفعيل',
    en: 'Reading focus is off — shows everything at once. Click to turn on',
  },
  statusOn: {
    he: 'פעיל',
    ar: 'مفعّل',
    en: 'On',
  },
  statusOff: {
    he: 'כבוי',
    ar: 'متوقف',
    en: 'Off',
  },
};

interface ReadingFocusToggleProps {
  language: LanguageCode;
  theme?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

export function ReadingFocusToggle({
  language,
  theme = 'dark',
  compact = false,
  className = '',
}: ReadingFocusToggleProps) {
  const { readingFocusEnabled, toggleReadingFocus } = useReadingSupport();
  const isLight = theme === 'light';

  return (
    <button
      type="button"
      onClick={toggleReadingFocus}
      aria-pressed={readingFocusEnabled}
      title={readingFocusEnabled ? FOCUS_COPY.onTitle[language] : FOCUS_COPY.offTitle[language]}
      className={`inline-flex items-center gap-1.5 rounded-xl border font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
        compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
      } ${
        readingFocusEnabled
          ? isLight
            ? 'border-amber-600/50 bg-amber-100 text-amber-950 hover:bg-amber-200/80'
            : 'border-amber-400/55 bg-amber-500/20 text-amber-100 hover:bg-amber-500/30'
          : isLight
            ? 'border-stone-300 bg-white text-stone-600 hover:bg-stone-100'
            : 'border-white/15 bg-white/[0.05] text-stone-300 hover:bg-white/10'
      } ${className}`}
    >
      {readingFocusEnabled ? (
        <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{FOCUS_COPY.on[language]}</span>
      {!compact && (
        <span className="opacity-80">
          · {readingFocusEnabled ? FOCUS_COPY.statusOn[language] : FOCUS_COPY.statusOff[language]}
        </span>
      )}
    </button>
  );
}
