import { CheckCircle2, ChevronRight, MapPin } from 'lucide-react';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { LanguageCode } from '../types';
import type { TreeStepIndex } from './StructuredCardTree';

interface MissionPositionIndicatorProps {
  language: LanguageCode;
  spaceLabel: string;
  branchLabel: string;
  currentStep: TreeStepIndex;
  totalSteps?: number;
  completedCount?: number;
  totalCount?: number;
  theme?: 'dark' | 'light';
  variant?: 'bar' | 'pill';
  onJumpToStep?: (step: TreeStepIndex) => void;
  className?: string;
}

const COPY = {
  stepLabel: { he: 'שלב', ar: 'خطوة', en: 'Step' },
  ownPace: {
    he: 'בקצב אישי',
    ar: 'بوتيرتك الخاصة',
    en: 'self-paced',
  },
  completed: {
    he: 'הושלמו',
    ar: 'مكتملة',
    en: 'done',
  },
  jumpHint: {
    he: 'קפיצה חופשית לשלב',
    ar: 'انتقال حر للخطوة',
    en: 'Jump to step',
  },
};

export function MissionPositionIndicator({
  language,
  spaceLabel,
  branchLabel,
  currentStep,
  totalSteps = 3,
  completedCount,
  totalCount,
  theme = 'dark',
  variant = 'bar',
  onJumpToStep,
  className = '',
}: MissionPositionIndicatorProps) {
  const dir = LANGUAGE_DIRECTION[language];
  const isLight = theme === 'light';

  if (variant === 'pill') {
    return (
      <div
        dir={dir}
        className={`inline-flex items-center gap-1.5 rounded-xl border border-amber-400/25 bg-slate-900/70 px-2.5 py-1.5 text-[11px] text-stone-200 whitespace-nowrap shrink-0 ${className}`}
        title={`${spaceLabel} › ${branchLabel} › ${COPY.stepLabel[language]} ${currentStep}/${totalSteps}`}
      >
        <MapPin className="w-3 h-3 text-amber-300 shrink-0" aria-hidden="true" />
        <span className="max-w-[110px] truncate font-semibold text-amber-100">
          {spaceLabel}
        </span>
        <ChevronRight className="w-3 h-3 text-stone-500 rtl:rotate-180 shrink-0" aria-hidden="true" />
        <span className="font-mono tabular-nums text-sky-200">
          {currentStep}/{totalSteps}
        </span>
        {completedCount !== undefined && totalCount !== undefined && (
          <span className="inline-flex items-center gap-1 text-emerald-300 font-mono tabular-nums border-s border-white/15 ps-1.5">
            <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
            {completedCount}/{totalCount}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      dir={dir}
      aria-label={`${spaceLabel} > ${branchLabel} > ${COPY.stepLabel[language]} ${currentStep}/${totalSteps}`}
      className={`rounded-xl border px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs ${
        isLight
          ? 'border-stone-300 bg-stone-100/90 text-stone-800'
          : 'border-white/12 bg-slate-950/65 text-stone-200'
      } ${className}`}
    >
      {/* Breadcrumb trail: [Space] > [Branch] > [Step X/3] */}
      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
        <span
          className={`inline-flex items-center gap-1 font-bold ${
            isLight ? 'text-stone-900' : 'text-amber-200'
          }`}
        >
          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate max-w-[180px]">{spaceLabel}</span>
        </span>
        <ChevronRight
          className={`w-3.5 h-3.5 rtl:rotate-180 shrink-0 ${
            isLight ? 'text-stone-400' : 'text-stone-500'
          }`}
          aria-hidden="true"
        />
        <span className={`truncate max-w-[180px] ${isLight ? 'text-stone-700' : 'text-stone-300'}`}>
          {branchLabel}
        </span>
        <ChevronRight
          className={`w-3.5 h-3.5 rtl:rotate-180 shrink-0 ${
            isLight ? 'text-stone-400' : 'text-stone-500'
          }`}
          aria-hidden="true"
        />
        <span className={`font-mono tabular-nums font-bold ${isLight ? 'text-sky-800' : 'text-sky-300'}`}>
          {COPY.stepLabel[language]} {currentStep}/{totalSteps}
        </span>
      </div>

      {/* Interactive step pills (free jumping — never locked) + personal-pace counter */}
      <div className="flex items-center gap-2 shrink-0">
        {onJumpToStep && (
          <div className="inline-flex items-center gap-1" role="group" aria-label={COPY.jumpHint[language]}>
            {([1, 2, 3] as TreeStepIndex[]).map((step) => {
              const active = step === currentStep;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => onJumpToStep(step)}
                  aria-current={active ? 'step' : undefined}
                  title={`${COPY.jumpHint[language]} ${step}`}
                  className={`w-6 h-6 rounded-lg font-mono text-[11px] font-bold transition cursor-pointer ${
                    active
                      ? isLight
                        ? 'bg-stone-900 text-amber-200'
                        : 'bg-amber-400 text-slate-950'
                      : isLight
                        ? 'bg-white border border-stone-300 text-stone-600 hover:bg-stone-200'
                        : 'bg-white/5 border border-white/15 text-stone-300 hover:bg-white/15'
                  }`}
                >
                  {step}
                </button>
              );
            })}
          </div>
        )}

        {completedCount !== undefined && totalCount !== undefined && (
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-semibold tabular-nums ${
              isLight ? 'text-emerald-800' : 'text-emerald-300'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {completedCount}/{totalCount} · {COPY.ownPace[language]}
            </span>
          </span>
        )}
      </div>
    </div>
  );
}
