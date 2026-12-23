import { BookOpenCheck, Volume2, X } from 'lucide-react';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import type { SpeechSpeed } from '../types';
import { ShofarNarrationButton } from './ShofarNarrationButton';

interface HebrewJuniorReadingBarProps {
  /** 'offer' renders the friendly prompt inviting niqqud + narration; 'inline' fits cleanly inside modals */
  variant?: 'offer' | 'inline';
  /** Surface styling to match dark HUD panels or warm parchment modals */
  theme?: 'dark' | 'light';
  /** Optional narration clip for the current card/modal */
  narrationId?: string;
  narrationText?: string;
  narrationLabel?: string;
  /** Optional dismiss handler for the floating/welcome offer banner */
  onDismiss?: () => void;
  className?: string;
}

export function TurtleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Shell */}
      <path
        d="M5 14c0-3.3 2.9-6 6.5-6S18 10.7 18 14H5Z"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Shell pattern */}
      <path
        d="M9.5 8.6 11.5 11.5h2l1.8-2.6M11.5 11.5v2.5M13.5 11.5v2.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Head */}
      <path
        d="M18 13.5h2a1.5 1.5 0 0 1 1.5 1.5v.3H18"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19.6" cy="14.2" r="0.55" fill="currentColor" />
      {/* Tail & Legs */}
      <path
        d="M5 14l-1.8 1M7.5 14v2.6M15.5 14v2.6M6.2 16.6h2.6M14.2 16.6h2.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SteadyPaceIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="5" fill="currentColor" />
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.55" />
    </svg>
  );
}

export function RabbitIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Ears */}
      <path
        d="M15 9.2c-.8-3-.3-5.4.8-5.7 1.1-.3 1.9 2.2 1.6 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M17.2 9.4c.5-2.6 1.5-4.3 2.4-3.9.9.4.8 2.8-.6 5.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Body */}
      <path
        d="M6.5 15.8c0-3 2.6-5.2 6-5.2 1.9 0 3.4.5 4.5 1.3"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Head */}
      <ellipse
        cx="17.8"
        cy="12.6"
        rx="2.6"
        ry="2.3"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="18.6" cy="12.2" r="0.55" fill="currentColor" />
      {/* Tail & Legs */}
      <circle cx="5.2" cy="14.2" r="1.4" fill="currentColor" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M7.5 16.5l1.2 2h3.2M15.8 14.9l1.3 3.6h2.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SPEED_OPTIONS: Array<{
  id: SpeechSpeed;
  label: string;
  labelNiqqud: string;
  title: string;
}> = [
  { id: 'slow', label: 'איטי', labelNiqqud: 'אִטִּי', title: 'מהירות איטית (צב)' },
  { id: 'normal', label: 'רגיל', labelNiqqud: 'רָגִיל', title: 'מהירות רגילה' },
  { id: 'fast', label: 'מהיר', labelNiqqud: 'מָהִיר', title: 'מהירות מהירה (ארנב)' },
];

export function SpeedTurtleToRabbitControl({
  value,
  onChange,
  theme = 'dark',
  niqqud = false,
}: {
  value: SpeechSpeed;
  onChange: (next: SpeechSpeed) => void;
  theme?: 'dark' | 'light';
  niqqud?: boolean;
}) {
  const isLight = theme === 'light';
  const activeIdx = SPEED_OPTIONS.findIndex((o) => o.id === value);

  const trackWrap = isLight
    ? 'bg-stone-100 border-stone-300 text-stone-700'
    : 'bg-slate-950/75 border-white/15 text-stone-300';

  const activeBtn = isLight
    ? 'bg-amber-500 text-slate-950 shadow-sm border-amber-600/40'
    : 'bg-amber-400 text-slate-950 shadow-[0_0_12px_rgba(251,191,36,0.35)] border-amber-200';

  const inactiveBtn = isLight
    ? 'text-stone-600 hover:bg-stone-200/80 border-transparent'
    : 'text-stone-300 hover:bg-white/10 border-transparent';

  return (
    <div
      dir="rtl"
      role="radiogroup"
      aria-label={niqqud ? 'מְהִירוּת הַקְרָאָה' : 'מהירות הקראה'}
      className={`inline-flex items-center gap-1.5 rounded-xl border px-2 py-1 ${trackWrap}`}
    >
      <span
        className={`inline-flex items-center gap-1 text-[11px] font-bold pl-1.5 border-l ${
          isLight
            ? 'text-amber-900 border-stone-300'
            : 'text-amber-200 border-white/15'
        }`}
      >
        <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{niqqud ? 'הַקְרָאָה' : 'הקראה'}</span>
      </span>

      <div className="inline-flex items-center gap-1">
        {SPEED_OPTIONS.map((opt, idx) => {
          const active = opt.id === value;
          const passed = idx <= activeIdx;
          return (
            <div key={opt.id} className="inline-flex items-center gap-1">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className={`h-0.5 w-2.5 sm:w-3.5 rounded-full transition-colors ${
                    passed
                      ? isLight
                        ? 'bg-amber-500'
                        : 'bg-amber-400'
                      : isLight
                        ? 'bg-stone-300'
                        : 'bg-white/20'
                  }`}
                />
              )}
              <button
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={opt.title}
                title={opt.title}
                onClick={() => onChange(opt.id)}
                className={`inline-flex items-center justify-center rounded-lg border px-1.5 py-1 transition-all cursor-pointer ${
                  active ? activeBtn : inactiveBtn
                }`}
              >
                {opt.id === 'slow' ? (
                  <TurtleIcon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                ) : opt.id === 'normal' ? (
                  <SteadyPaceIcon className="w-3.5 h-3.5" />
                ) : (
                  <RabbitIcon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                )}
                <span className="sr-only">{niqqud ? opt.labelNiqqud : opt.label}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Reading support offer & controls specifically tailored for Hebrew ages 7–11.
 * Provides:
 *  - Niqqud (vowel marks) toggle
 *  - Read-aloud narration button (optional per card)
 *  - 3-speed selector between Turtle (slow) and Rabbit (fast) icons
 */
export function HebrewJuniorReadingBar({
  variant = 'inline',
  theme = 'dark',
  narrationId,
  narrationText,
  narrationLabel,
  onDismiss,
  className = '',
}: HebrewJuniorReadingBarProps) {
  const {
    isHeJunior,
    niqqudEnabled,
    toggleNiqqud,
    setNiqqudEnabled,
    speechSpeed,
    setSpeechSpeed,
  } = useReadingSupport();

  if (!isHeJunior) return null;

  const isLight = theme === 'light';
  const showN = niqqudEnabled;

  const containerCls = isLight
    ? 'bg-amber-50/90 border-amber-300/70 text-stone-900'
    : 'bg-sky-950/65 border-sky-300/35 text-stone-100';

  const niqqudBtnCls = niqqudEnabled
    ? isLight
      ? 'bg-emerald-600 text-white border-emerald-700'
      : 'bg-emerald-400 text-slate-950 border-emerald-200 font-bold'
    : isLight
      ? 'bg-white text-stone-800 border-stone-300 hover:bg-amber-100/70'
      : 'bg-slate-900/80 text-stone-200 border-white/20 hover:bg-white/10';

  const speedLabel =
    speechSpeed === 'slow'
      ? showN
        ? 'צָב · אִטִּי'
        : 'צב · איטי'
      : speechSpeed === 'fast'
        ? showN
          ? 'אַרְנָב · מָהִיר'
          : 'ארנב · מהיר'
        : showN
          ? 'רָגִיל'
          : 'רגיל';

  if (variant === 'offer') {
    return (
      <div
        dir="rtl"
        role="region"
        aria-label="עזרי קריאה לעברית 7–11"
        className={`relative rounded-2xl border p-3 sm:p-3.5 shadow-lg ${containerCls} ${className}`}
      >
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={showN ? 'סְגוֹר אֶת סַרְגֵּל הַנִּקּוּד וְהַקְּרִיאָה' : 'סגור את סרגל הניקוד וההקראה'}
            className={`absolute top-2 left-2 z-10 inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
              isLight
                ? 'bg-white/90 border-stone-300 text-stone-700 hover:bg-stone-200/80'
                : 'bg-slate-900/90 border-white/25 text-stone-100 hover:bg-white/15 hover:text-white'
            }`}
          >
            <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{showN ? 'סְגוֹר' : 'סגור'}</span>
          </button>
        )}
        <div className={`flex flex-wrap items-center justify-between gap-2.5 ${onDismiss ? 'pl-16' : ''}`}>
          <div className="flex items-start gap-2 min-w-0">
            <BookOpenCheck
              className={`w-4 h-4 shrink-0 mt-0.5 ${isLight ? 'text-amber-700' : 'text-amber-300'}`}
              aria-hidden="true"
            />
            <div className="space-y-0.5">
              <p className="text-xs sm:text-sm font-bold leading-snug">
                {showN
                  ? 'רוֹצִים עֶזְרָה בַּקְּרִיאָה? נִקּוּד וְהַקְרָאָה מֻפְעָלִים!'
                  : 'רוצים עזרה בקריאה? אפשר להוסיף ניקוד והקראה'}
              </p>
              <p className={`text-[11px] leading-snug ${isLight ? 'text-stone-600' : 'text-stone-300'}`}>
                {showN
                  ? 'בַּחֲרוּ מְהִירוּת הַקְרָאָה בֵּין צָב (אִטִּי) לְאַרְנָב (מָהִיר).'
                  : 'בחרו מהירות הקראה בין צב (איטי) לארנב (מהיר).'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => (niqqudEnabled ? toggleNiqqud() : setNiqqudEnabled(true))}
              aria-pressed={niqqudEnabled}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${niqqudBtnCls}`}
            >
              <span className="font-display text-sm leading-none" aria-hidden="true">
                {niqqudEnabled ? 'נִ' : 'נ'}
              </span>
              <span>
                {niqqudEnabled
                  ? 'נִקּוּד פָּעִיל'
                  : 'הוספת ניקוד'}
              </span>
            </button>

            {narrationId && narrationText && (
              <ShofarNarrationButton
                id={narrationId}
                text={narrationText}
                label={narrationLabel ?? (showN ? 'הַקְרָאָה' : 'הקראה')}
                language="he"
                compact
              />
            )}

            <div className="inline-flex items-center gap-1.5">
              <SpeedTurtleToRabbitControl
                value={speechSpeed}
                onChange={setSpeechSpeed}
                theme={theme}
                niqqud={showN}
              />
              <span
                className={`text-[10px] font-bold whitespace-nowrap ${
                  isLight ? 'text-stone-600' : 'text-amber-200'
                }`}
              >
                {speedLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-2.5 py-2 ${containerCls} ${className}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={toggleNiqqud}
          aria-pressed={niqqudEnabled}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${niqqudBtnCls}`}
        >
          <span className="font-display text-sm leading-none" aria-hidden="true">
            {niqqudEnabled ? 'אֶ' : 'א'}
          </span>
          <span>{niqqudEnabled ? 'נִקּוּד: פָּעִיל' : 'הוספת ניקוד'}</span>
        </button>

        {narrationId && narrationText && (
          <ShofarNarrationButton
            id={narrationId}
            text={narrationText}
            label={narrationLabel ?? (showN ? 'הַקְרָאָה' : 'הקראה')}
            language="he"
            compact
            className={
              isLight
                ? '!bg-amber-600/15 !border-amber-500/45 !text-amber-950 hover:!bg-amber-600/25'
                : ''
            }
          />
        )}
      </div>

      <div className="inline-flex items-center gap-1.5">
        <span className={`text-[11px] font-semibold ${isLight ? 'text-stone-600' : 'text-stone-300'}`}>
          {showN ? 'מְהִירוּת:' : 'מהירות:'}
        </span>
        <SpeedTurtleToRabbitControl
          value={speechSpeed}
          onChange={setSpeechSpeed}
          theme={theme}
          niqqud={showN}
        />
        <span
          className={`text-[11px] font-bold whitespace-nowrap min-w-[56px] ${
            isLight ? 'text-amber-900' : 'text-amber-200'
          }`}
        >
          {speedLabel}
        </span>
      </div>
    </div>
  );
}
