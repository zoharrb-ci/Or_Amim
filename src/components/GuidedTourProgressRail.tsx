import { Award, Check, ChevronDown, ChevronUp, Compass, Lock, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { VIRTUE_STATIONS } from '../data/newContent';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION, THREE_FAITHS_STATIONS } from '../i18n/translations';
import type { LanguageCode, StationId, ThreeFaithsStation, VirtueId } from '../types';
import { HelpGuidanceButton } from './HelpGuidanceButton';

interface GuidedTourProgressRailProps {
  language: LanguageCode;
  completedStations: ReadonlyArray<StationId>;
  completedVirtues: ReadonlyArray<VirtueId>;
  canOpenIntegrationGate: boolean;
  onOpenGuidedTour: () => void;
  onNavigateToStation: (stationId: ThreeFaithsStation['id']) => void;
  onNavigateToVirtue: (virtueId: VirtueId) => void;
  onOpenGate: () => void;
  onOpenExplorer?: () => void;
  onOpenFullGuide?: () => void;
}

const RAIL_COPY = {
  title: { he: 'סיור מודרך', ar: 'جولة موجّهة', en: 'Guided Tour' },
  progressLabel: { he: 'התקדמות', ar: 'التقدّم', en: 'Progress' },
  nextCue: { he: 'הבא', ar: 'التالي', en: 'Next' },
  virtuesStep: { he: 'תחנות סגולה', ar: 'محطات الفضيلة', en: 'Virtue Stops' },
  gateStep: { he: 'שער הסיום', ar: 'بوابة الختام', en: 'Final Gate' },
  openGuideBtn: { he: 'מסלול הסיור', ar: 'مسار الجولة', en: 'Tour Steps' },
  deepDiveBtn: { he: 'העמקה בספרייה', ar: 'تعمّق في المكتبة', en: 'Explore Library' },
  collapse: { he: 'מזעור סרגל התקדמות', ar: 'تصغير شريط التقدّم', en: 'Collapse progress bar' },
  expand: { he: 'הרחבת סרגל התקדמות', ar: 'توسيع شريط التقدّم', en: 'Expand progress bar' },
};

/**
 * Persistent vertical progress bar docked along the viewport edge during 3D exploration.
 * Highlights the active next mission clearly and lets learners jump directly between missions.
 */
export function GuidedTourProgressRail({
  language,
  completedStations,
  completedVirtues,
  canOpenIntegrationGate,
  onOpenGuidedTour,
  onNavigateToStation,
  onNavigateToVirtue,
  onOpenGate,
  onOpenExplorer,
  onOpenFullGuide,
}: GuidedTourProgressRailProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { formatHebrew, isUnder9 } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);
  const dir = LANGUAGE_DIRECTION[language];
  const isRtl = dir === 'rtl';

  const nextStationId =
    THREE_FAITHS_STATIONS.find((s) => !completedStations.includes(s.id))?.id ?? null;
  const nextVirtue =
    VIRTUE_STATIONS.find((v) => !completedVirtues.includes(v.id)) ?? VIRTUE_STATIONS[0];
  const allVirtuesDone = completedVirtues.length >= VIRTUE_STATIONS.length;

  const totalSteps = isUnder9 ? THREE_FAITHS_STATIONS.length + 1 : THREE_FAITHS_STATIONS.length + 2;
  const doneSteps =
    completedStations.length +
    (!isUnder9 && allVirtuesDone ? 1 : 0) +
    (canOpenIntegrationGate && completedStations.length >= 4 ? 1 : 0);
  const progressPct = Math.round((doneSteps / totalSteps) * 100);

  return (
    <aside
      dir={dir}
      aria-label={RAIL_COPY.title[language]}
      className={`no-print fixed top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col pointer-events-auto transition-all ${
        isRtl ? 'right-3' : 'left-3'
      }`}
    >
      <div className="hud-surface-strong rounded-2xl border border-amber-400/30 shadow-2xl overflow-hidden w-[188px]">
        {/* Header */}
        <div className="px-2.5 py-2 border-b hairline-divider flex items-center justify-between gap-1 bg-slate-950/60">
          <button
            type="button"
            onClick={onOpenGuidedTour}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200 hover:text-amber-100 cursor-pointer truncate"
            title={`${RAIL_COPY.openGuideBtn[language]} (G)`}
          >
            <Compass className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
            <span className="truncate">{fmt(RAIL_COPY.title[language])}</span>
          </button>
          <div className="flex items-center gap-0.5 shrink-0">
            {!isUnder9 && (
              <HelpGuidanceButton
                topic="guided_tour"
                language={language}
                onOpenFullGuide={onOpenFullGuide}
                className="!p-1 !rounded-lg !border-transparent !bg-transparent hover:!bg-white/10"
              />
            )}
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? RAIL_COPY.expand[language] : RAIL_COPY.collapse[language]}
              className="p-1 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              {collapsed ? (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsed compact indicator */}
        {collapsed ? (
          <button
            type="button"
            onClick={onOpenGuidedTour}
            className="w-full px-3 py-2 flex items-center justify-between text-[11px] font-bold text-stone-200 hover:bg-white/5 cursor-pointer"
          >
            <span>{fmt(RAIL_COPY.progressLabel[language])}</span>
            <span className="tabular-nums text-amber-300">
              {completedStations.length}/4
            </span>
          </button>
        ) : (
          <div className="p-2.5 space-y-2.5">
            {/* Vertical Progress Rail */}
            <div className="relative">
              {/* Vertical background track */}
              <div
                aria-hidden="true"
                className={`absolute top-3 bottom-3 w-[3px] rounded-full bg-white/15 ${
                  isRtl ? 'right-[11px]' : 'left-[11px]'
                }`}
              />
              {/* Vertical filled progress bar */}
              <div
                aria-hidden="true"
                className={`absolute top-3 w-[3px] rounded-full bg-gradient-to-b from-amber-300 via-emerald-400 to-sky-400 transition-all duration-300 ${
                  isRtl ? 'right-[11px]' : 'left-[11px]'
                }`}
                style={{ height: `calc((100% - 24px) * ${progressPct / 100})` }}
              />

              <ol className="relative space-y-1.5">
                {THREE_FAITHS_STATIONS.map((st) => {
                  const done = completedStations.includes(st.id);
                  const isNext = nextStationId === st.id;
                  return (
                    <li key={st.id}>
                      <button
                        type="button"
                        onClick={() => onNavigateToStation(st.id)}
                        className={`w-full flex items-center gap-2 rounded-xl px-1 py-1 text-start transition-colors cursor-pointer ${
                          isNext
                            ? 'bg-amber-500/20 text-amber-100 ring-1 ring-amber-400/55'
                            : done
                              ? 'text-emerald-200 hover:bg-white/8'
                              : 'text-stone-300 hover:bg-white/8'
                        }`}
                      >
                        <span
                          className={`relative z-10 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold shrink-0 ${
                            done
                              ? 'bg-emerald-500 border-emerald-200 text-slate-950'
                              : isNext
                                ? 'bg-amber-400 border-amber-100 text-slate-950'
                                : 'bg-slate-900 border-white/30 text-stone-300'
                          }`}
                        >
                          {done ? <Check className="w-3 h-3" aria-hidden="true" /> : st.order}
                        </span>
                        <span className="text-[11px] font-semibold leading-tight truncate flex-1">
                          {fmt(st.title[language])}
                        </span>
                        {isNext && (
                          <span className="text-[10px] font-bold text-amber-300 shrink-0">
                            {RAIL_COPY.nextCue[language]}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}

                {/* Virtue Stops Node (shown for 9-14 / 14+ to keep under-9 calm & focused) */}
                {!isUnder9 && (
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateToVirtue(nextVirtue.id)}
                      className={`w-full flex items-center gap-2 rounded-xl px-1 py-1 text-start transition-colors cursor-pointer ${
                        allVirtuesDone
                          ? 'text-emerald-200 hover:bg-white/8'
                          : 'text-stone-300 hover:bg-white/8'
                      }`}
                    >
                      <span
                        className={`relative z-10 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          allVirtuesDone
                            ? 'bg-emerald-500 border-emerald-200 text-slate-950'
                            : 'bg-slate-900 border-sky-400/60 text-sky-300'
                        }`}
                      >
                        {allVirtuesDone ? (
                          <Check className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-[11px] font-semibold leading-tight truncate flex-1">
                        {fmt(RAIL_COPY.virtuesStep[language])}
                      </span>
                      <span className="text-[10px] font-bold tabular-nums text-sky-300 shrink-0">
                        {completedVirtues.length}/{VIRTUE_STATIONS.length}
                      </span>
                    </button>
                  </li>
                )}

                {/* Final Gate Node */}
                <li>
                  <button
                    type="button"
                    onClick={onOpenGate}
                    className={`w-full flex items-center gap-2 rounded-xl px-1 py-1 text-start transition-colors cursor-pointer ${
                      canOpenIntegrationGate
                        ? 'bg-emerald-500/20 text-emerald-100 ring-1 ring-emerald-400/55'
                        : 'text-stone-400 hover:bg-white/5'
                    }`}
                  >
                    <span
                      className={`relative z-10 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        canOpenIntegrationGate
                          ? 'bg-emerald-400 border-emerald-100 text-slate-950'
                          : 'bg-slate-900 border-white/25 text-stone-400'
                      }`}
                    >
                      {canOpenIntegrationGate ? (
                        <Award className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                      )}
                    </span>
                    <span className="text-[11px] font-semibold leading-tight truncate flex-1">
                      {fmt(RAIL_COPY.gateStep[language])}
                    </span>
                    {canOpenIntegrationGate && !nextStationId && (
                      <span className="text-[10px] font-bold text-emerald-300 shrink-0">
                        {RAIL_COPY.nextCue[language]}
                      </span>
                    )}
                  </button>
                </li>
              </ol>
            </div>

            {/* Minimal Route Actions: Tour Steps + Deep-Dive link to UnifiedExplorerModal */}
            <div className="pt-2 border-t hairline-divider space-y-1.5">
              <button
                type="button"
                onClick={onOpenGuidedTour}
                className="w-full py-1.5 px-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/45 text-amber-100 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                {fmt(RAIL_COPY.openGuideBtn[language])} (G)
              </button>
              {!isUnder9 && onOpenExplorer && (
                <button
                  type="button"
                  onClick={onOpenExplorer}
                  className="w-full py-1 px-2 rounded-lg text-[11px] font-medium text-sky-200 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {fmt(RAIL_COPY.deepDiveBtn[language])}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
