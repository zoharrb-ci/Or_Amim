import { CheckCircle2, Compass, Eye } from 'lucide-react';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { LanguageCode } from '../types';

interface MissionObjectiveHeaderProps {
  language: LanguageCode;
  whyHere: string;
  whatWeDo: string;
  whatWeFound: string;
  progressCurrent: number;
  progressTotal: number;
  progressLabel: string;
  accentColorHex: string;
  completed?: boolean;
}

const LABELS = {
  why: { he: 'למה כאן', ar: 'لماذا هنا', en: 'Why here' },
  do: { he: 'מה עושים', ar: 'ماذا نفعل', en: 'What we do' },
  found: { he: 'מה גילינו', ar: 'ماذا اكتشفنا', en: 'What we found' },
};

/**
 * Shared objective header rendered at the top of both StationModal and VirtueStationModal.
 * Uses unboxed quiet metadata and hairline dividers for single-elevation calm clarity.
 */
export function MissionObjectiveHeader({
  language,
  whyHere,
  whatWeDo,
  whatWeFound,
  progressCurrent,
  progressTotal,
  progressLabel,
  accentColorHex,
  completed = false,
}: MissionObjectiveHeaderProps) {
  const dir = LANGUAGE_DIRECTION[language];
  const pct =
    progressTotal > 0 ? Math.min(100, Math.round((progressCurrent / progressTotal) * 100)) : 0;

  return (
    <section
      dir={dir}
      aria-label={`${LABELS.why[language]} · ${LABELS.do[language]} · ${LABELS.found[language]}`}
      className="rounded-xl border border-stone-200 bg-white px-3.5 py-3 space-y-2.5"
    >
      <div className="flex items-center justify-between gap-3 border-b border-stone-200/80 pb-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-800 whitespace-nowrap">
          {completed ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
          ) : (
            <Compass className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
          )}
          <span>{progressLabel}</span>
        </span>
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-20 h-1.5 rounded-full bg-stone-200 overflow-hidden" aria-hidden="true">
            <div
              className="h-full rounded-full transition-transform duration-200 origin-left rtl:origin-right"
              style={{
                width: '100%',
                transform: `scaleX(${pct / 100})`,
                backgroundColor: completed ? '#059669' : accentColorHex,
              }}
            />
          </div>
          <span className="text-xs font-bold text-stone-700 tabular-nums whitespace-nowrap">
            {progressCurrent}/{progressTotal}
          </span>
        </div>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs leading-snug">
        <div className="space-y-0.5">
          <dt className="font-bold text-stone-500">{LABELS.why[language]}</dt>
          <dd className="text-stone-900 font-medium">{whyHere}</dd>
        </div>
        <div className="space-y-0.5 sm:border-s sm:border-stone-200 sm:ps-2.5">
          <dt className="font-bold text-stone-500">{LABELS.do[language]}</dt>
          <dd className="text-stone-900 font-medium">{whatWeDo}</dd>
        </div>
        <div className="space-y-0.5 sm:border-s sm:border-stone-200 sm:ps-2.5">
          <dt className="font-bold text-stone-500 inline-flex items-center gap-1">
            <Eye className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{LABELS.found[language]}</span>
          </dt>
          <dd className={completed ? 'text-emerald-800 font-semibold' : 'text-stone-700'}>
            {whatWeFound}
          </dd>
        </div>
      </dl>
    </section>
  );
}
