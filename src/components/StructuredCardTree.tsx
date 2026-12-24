import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  EyeOff,
  HeartHandshake,
  Minimize2,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { COMPLEXITY_BAND_SHORT_LABELS } from '../game/complexity';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { ComplexityBand, LanguageCode } from '../types';

export type TreeStepIndex = 1 | 2 | 3;

export interface StructuredCardTreeProps {
  language: LanguageCode;
  complexityBand: ComplexityBand;
  theme?: 'dark' | 'light';
  accentColorHex?: string;
  /** Controlled active step (optional). */
  activeStep?: TreeStepIndex;
  onActiveStepChange?: (step: TreeStepIndex) => void;
  /** Default open step when uncontrolled (defaults to 1). */
  initialOpenStep?: TreeStepIndex;
  /** Stage 1: Visual core summary (up to ~2 lines). */
  coreSummary: React.ReactNode;
  coreTitle?: string;
  /** Stage 2: Timeline / community context + ethical visibility badge. */
  contextBody: React.ReactNode;
  contextTitle?: string;
  visibilityBadgeKind?: 'public' | 'ethical_boundary';
  visibilityBadgeLabel?: string;
  /** Stage 3: Focused mission tailored to complexity band (optional somatic action). */
  missionBody: React.ReactNode;
  missionTitle?: string;
  somaticCue?: string;
  /** Called when the user clicks "Next" on step 3. */
  onFinishStep?: () => void;
  finishButtonLabel?: string;
  /** Optional controlled reading-focus toggle (defaults to global ReadingSupportContext). */
  focusBlurEnabled?: boolean;
  onFocusBlurChange?: (enabled: boolean) => void;
  /** When true, another frame outside the tree holds active reading/answer focus. */
  dimEntireTree?: boolean;
  /** Called whenever the user clicks a branch to bring focus back into the tree. */
  onTreeFocus?: () => void;
  className?: string;
}

const TREE_COPY = {
  collapseAll: {
    he: 'צמצם הכל',
    ar: 'طي الكل',
    en: 'Collapse all',
  },
  openNext: {
    he: 'פתח שלב הבא',
    ar: 'افتح الخطوة التالية',
    en: 'Open next step',
  },
  focusOn: {
    he: 'מיקוד קריאה פעיל',
    ar: 'تركيز القراءة مفعّل',
    en: 'Reading focus on',
  },
  focusOff: {
    he: 'הצג הכול חד',
    ar: 'إظهار الكل',
    en: 'Show all sharp',
  },
  readHereBadge: {
    he: 'כאן קוראים / משיבים',
    ar: 'هنا نقرأ / نجيب',
    en: 'Read / answer here',
  },
  prevBtn: {
    he: 'הקודם',
    ar: 'السابق',
    en: 'Back',
  },
  nextBtn: {
    he: 'הבא',
    ar: 'التالي',
    en: 'Next',
  },
  stepCounter: {
    he: (cur: number, total: number) => `שלב ${cur} מתוך ${total}`,
    ar: (cur: number, total: number) => `الخطوة ${cur} من ${total}`,
    en: (cur: number, total: number) => `Step ${cur} of ${total}`,
  },
  doneReadingPrompt: {
    he: 'סיימתם לקרוא? לחצו על „הבא”',
    ar: 'انتهيتم من القراءة؟ اضغطوا «التالي»',
    en: 'Finished reading? Click "Next"',
  },
  doneMissionPrompt: {
    he: 'סיימתם לקרוא? לחצו על „הבא” למענה',
    ar: 'انتهيتم من القراءة؟ اضغطوا «التالي» للإجابة',
    en: 'Finished reading? Click "Next" to answer',
  },
  stepTitles: {
    1: {
      he: '1. תמצית חזותית',
      ar: '1. خلاصة بصرية',
      en: '1. Visual Core',
    },
    2: {
      he: '2. ציר זמן והקשר קהילתי',
      ar: '2. الخط الزمني والسياق المجتمعي',
      en: '2. Timeline & Community Context',
    },
    3: {
      he: '3. משימה ממוקדת',
      ar: '3. مهمة مركّزة',
      en: '3. Focused Mission',
    },
  },
  publicBadge: {
    he: 'גלוי / ציבורי',
    ar: 'علني / عام',
    en: 'Public Knowledge',
  },
  ethicalBadge: {
    he: 'כלל כבוד (ציבורי בלבד)',
    ar: 'حد أخلاقي (علني فقط)',
    en: 'Ethical Boundary (Public Only)',
  },
  optionalNote: {
    he: 'ללא חובת פתיחה או השלמה של כל הענפים',
    ar: 'دون إلزام بفتح أو إكمال جميع الفروع',
    en: 'Optional — explore branches at your own pace',
  },
  somaticLabel: {
    he: 'פעולה גופנית קצרה (לא חובה)',
    ar: 'حركة جسدية قصيرة (اختياري)',
    en: 'Short embodied cue (optional)',
  },
};

export function StructuredCardTree({
  language,
  complexityBand,
  theme = 'dark',
  accentColorHex = '#f59e0b',
  activeStep: controlledStep,
  onActiveStepChange,
  initialOpenStep = 1,
  coreSummary,
  coreTitle,
  contextBody,
  contextTitle,
  visibilityBadgeKind = 'public',
  visibilityBadgeLabel,
  missionBody,
  missionTitle,
  somaticCue,
  onFinishStep,
  finishButtonLabel,
  focusBlurEnabled: controlledFocusBlur,
  onFocusBlurChange,
  dimEntireTree = false,
  onTreeFocus,
  className = '',
}: StructuredCardTreeProps) {
  const dir = LANGUAGE_DIRECTION[language];
  const isLight = theme === 'light';
  const isYoungest = complexityBand === 'under_9';
  const { readingFocusEnabled, setReadingFocusEnabled } = useReadingSupport();

  const focusBlurEnabled = controlledFocusBlur ?? readingFocusEnabled;
  const setFocusBlur = (val: boolean) => {
    setReadingFocusEnabled(val);
    onFocusBlurChange?.(val);
  };

  const [internalActiveStep, setInternalActiveStep] = useState<TreeStepIndex>(initialOpenStep);
  const activeStep = controlledStep ?? internalActiveStep;

  const [openSet, setOpenSet] = useState<Set<TreeStepIndex>>(
    () => new Set<TreeStepIndex>([initialOpenStep]),
  );

  // Sync controlled step into openSet so jumping from MissionPositionIndicator opens that branch.
  useEffect(() => {
    if (!controlledStep) return;
    setInternalActiveStep(controlledStep);
    setOpenSet((prev) => {
      if (focusBlurEnabled) {
        return new Set<TreeStepIndex>([controlledStep]);
      }
      if (prev.has(controlledStep)) return prev;
      const next = new Set(prev);
      next.add(controlledStep);
      return next;
    });
  }, [controlledStep, focusBlurEnabled]);

  const activateStep = (step: TreeStepIndex) => {
    onTreeFocus?.();
    setInternalActiveStep(step);
    setOpenSet((prev) => {
      if (focusBlurEnabled) {
        return new Set<TreeStepIndex>([step]);
      }
      const next = new Set(prev);
      next.add(step);
      return next;
    });
    onActiveStepChange?.(step);
  };

  const toggleNode = (step: TreeStepIndex) => {
    onTreeFocus?.();
    const shouldClose = openSet.has(step) && (!focusBlurEnabled || activeStep === step);
    if (shouldClose) {
      setOpenSet((prev) => {
        const next = new Set(prev);
        next.delete(step);
        return next;
      });
      return;
    }

    setInternalActiveStep(step);
    onActiveStepChange?.(step);
    setOpenSet((prev) => {
      if (focusBlurEnabled) {
        return new Set<TreeStepIndex>([step]);
      }
      const next = new Set(prev);
      next.add(step);
      return next;
    });
  };

  const handleCollapseAll = () => {
    setOpenSet(new Set());
  };

  const handleOpenNext = () => {
    if (activeStep < 3) {
      activateStep((activeStep + 1) as TreeStepIndex);
    } else if (onFinishStep) {
      onFinishStep();
    } else {
      activateStep(1);
    }
  };

  const nodes: Array<{
    step: TreeStepIndex;
    title: string;
    icon: React.ReactNode;
    badge?: React.ReactNode;
    body: React.ReactNode;
  }> = [
    {
      step: 1,
      title: coreTitle ?? TREE_COPY.stepTitles[1][language],
      icon: <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />,
      body: <div className="text-sm leading-relaxed">{coreSummary}</div>,
    },
    {
      step: 2,
      title: contextTitle ?? TREE_COPY.stepTitles[2][language],
      icon: <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />,
      badge:
        visibilityBadgeKind === 'ethical_boundary' ? (
          <span
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold border whitespace-nowrap ${
              isLight
                ? 'bg-emerald-100 border-emerald-500/40 text-emerald-900'
                : 'bg-emerald-500/18 border-emerald-400/40 text-emerald-200'
            }`}
          >
            <ShieldAlert className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{visibilityBadgeLabel ?? TREE_COPY.ethicalBadge[language]}</span>
          </span>
        ) : (
          <span
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold border whitespace-nowrap ${
              isLight
                ? 'bg-sky-100 border-sky-500/35 text-sky-900'
                : 'bg-sky-500/15 border-sky-400/35 text-sky-200'
            }`}
          >
            <Eye className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{visibilityBadgeLabel ?? TREE_COPY.publicBadge[language]}</span>
          </span>
        ),
      body: <div className="space-y-3">{contextBody}</div>,
    },
    {
      step: 3,
      title: missionTitle ?? TREE_COPY.stepTitles[3][language],
      icon: <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />,
      badge: (
        <span
          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold border whitespace-nowrap ${
            isLight
              ? 'bg-amber-100 border-amber-500/40 text-amber-900'
              : 'bg-amber-500/15 border-amber-400/35 text-amber-200'
          }`}
        >
          {COMPLEXITY_BAND_SHORT_LABELS[complexityBand][language]}
        </span>
      ),
      body: (
        <div className="space-y-3">
          {somaticCue && (
            <div
              className={`rounded-xl border px-3 py-2 text-xs flex items-start gap-2 ${
                isLight
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                  : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100'
              }`}
            >
              <HeartHandshake className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold">{TREE_COPY.somaticLabel[language]}</p>
                <p className="mt-0.5 opacity-90">{somaticCue}</p>
              </div>
            </div>
          )}
          {missionBody}
        </div>
      ),
    },
  ];

  const hasOpenNode = openSet.size > 0;
  const shouldDimWhole = dimEntireTree && focusBlurEnabled;

  return (
    <div
      dir={dir}
      onClick={() => {
        if (dimEntireTree) onTreeFocus?.();
      }}
      className={`space-y-2.5 transition-all duration-200 ${
        shouldDimWhole ? 'opacity-45 blur-[1.5px] hover:opacity-85 hover:blur-0' : ''
      } ${className}`}
    >
      {/* Compact tree toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`text-xs font-bold tabular-nums ${
            isLight ? 'text-stone-700' : 'text-amber-200/90'
          }`}
        >
          {TREE_COPY.stepCounter[language](activeStep, 3)}
          {!isYoungest && (
            <span className={`ms-2 font-normal text-[11px] ${isLight ? 'text-stone-500' : 'text-stone-400'}`}>
              · {TREE_COPY.optionalNote[language]}
            </span>
          )}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setFocusBlur(!focusBlurEnabled);
            }}
            aria-pressed={focusBlurEnabled}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer whitespace-nowrap ${
              focusBlurEnabled
                ? isLight
                  ? 'border-amber-600/50 bg-amber-100 text-amber-950'
                  : 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                : isLight
                  ? 'border-stone-300 bg-white text-stone-600 hover:bg-stone-100'
                  : 'border-white/15 bg-white/[0.04] text-stone-400 hover:bg-white/10'
            }`}
          >
            {focusBlurEnabled ? (
              <Eye className="w-3 h-3" aria-hidden="true" />
            ) : (
              <EyeOff className="w-3 h-3" aria-hidden="true" />
            )}
            <span>
              {focusBlurEnabled ? TREE_COPY.focusOn[language] : TREE_COPY.focusOff[language]}
            </span>
          </button>
          {!isYoungest && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCollapseAll();
                }}
                disabled={!hasOpenNode}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer disabled:opacity-40 whitespace-nowrap ${
                  isLight
                    ? 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                    : 'border-white/15 bg-white/[0.04] text-stone-300 hover:bg-white/10'
                }`}
              >
                <Minimize2 className="w-3 h-3" aria-hidden="true" />
                <span>{TREE_COPY.collapseAll[language]}</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenNext();
                }}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer whitespace-nowrap ${
                  isLight
                    ? 'border-stone-900 bg-stone-900 text-amber-100 hover:bg-stone-800'
                    : 'border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
                }`}
              >
                <span>{TREE_COPY.openNext[language]}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Vertical tree connector */}
      <div
        className={`relative space-y-2.5 ps-4 border-s-2 ${
          isLight ? 'border-stone-300' : 'border-white/15'
        }`}
      >
        {nodes.map((node) => {
          const isOpen = openSet.has(node.step);
          const isFocused = !dimEntireTree && isOpen && activeStep === node.step;
          const isBlurredOther =
            focusBlurEnabled && hasOpenNode && !dimEntireTree && !isFocused;

          return (
            <section
              key={node.step}
              data-tree-step={node.step}
              data-focused={isFocused ? 'true' : 'false'}
              className={`relative rounded-xl border transition-all duration-200 ${
                isFocused
                  ? isLight
                    ? 'bg-white border-2 shadow-lg ring-4 ring-amber-400/25'
                    : 'bg-[#142035] border-2 shadow-xl ring-4 ring-amber-400/20'
                  : isLight
                    ? 'bg-white border-stone-200'
                    : 'bg-white/[0.03] border-white/12'
              } ${
                isBlurredOther
                  ? isYoungest
                    ? 'opacity-65 hover:opacity-100'
                    : 'opacity-50 blur-[1px] hover:opacity-90 hover:blur-0'
                  : ''
              }`}
              style={isFocused ? { borderColor: accentColorHex } : undefined}
            >
              {/* Branch dot on connector */}
              <span
                aria-hidden="true"
                className="absolute -start-[21px] top-4 w-2.5 h-2.5 rounded-full border-2 transition-transform"
                style={{
                  borderColor:
                    isOpen || isFocused ? accentColorHex : isLight ? '#a8a29e' : '#57534e',
                  backgroundColor: isFocused
                    ? accentColorHex
                    : isLight
                      ? '#fafaf9'
                      : '#0b111c',
                  transform: isFocused ? 'scale(1.2)' : 'scale(1)',
                }}
              />

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleNode(node.step);
                }}
                className={`w-full px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-start cursor-pointer rounded-xl ${
                  isLight ? 'hover:bg-stone-50' : 'hover:bg-white/[0.04]'
                }`}
              >
                <span
                  className={`inline-flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold ${
                    isLight ? 'text-stone-900' : 'text-stone-100'
                  }`}
                >
                  <span style={{ color: accentColorHex }}>{node.icon}</span>
                  <span>{node.title}</span>
                  {isFocused && (
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        isLight
                          ? 'bg-amber-100 text-amber-950 border border-amber-400/60'
                          : 'bg-amber-400/20 text-amber-200 border border-amber-300/45'
                      }`}
                    >
                      {TREE_COPY.readHereBadge[language]}
                    </span>
                  )}
                </span>
                <span className="inline-flex items-center gap-2 ms-auto">
                  {!isYoungest && node.badge}
                  {isOpen ? (
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 ${isLight ? 'text-stone-600' : 'text-stone-300'}`}
                      aria-hidden="true"
                    />
                  ) : (
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 rtl:rotate-180 ${
                        isLight ? 'text-stone-500' : 'text-stone-400'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </span>
              </button>

              {isOpen && (
                <div
                  className={`px-3.5 pb-3.5 pt-2.5 border-t space-y-3 ${
                    isLight
                      ? 'border-stone-200 text-stone-800'
                      : 'border-white/10 text-stone-200'
                  }`}
                >
                  {node.body}

                  {/* Guided Back / Next step navigation footer */}
                  {isFocused && (
                    <div
                      className={`pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 ${
                        isLight ? 'border-amber-200/80' : 'border-amber-400/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {node.step > 1 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              activateStep((node.step - 1) as TreeStepIndex);
                            }}
                            className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                              isLight
                                ? 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                                : 'border-white/15 bg-white/5 text-stone-200 hover:bg-white/12'
                            }`}
                          >
                            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                            <span>{TREE_COPY.prevBtn[language]}</span>
                          </button>
                        )}
                        <span
                          className={`text-xs font-semibold ${
                            isLight ? 'text-stone-700' : 'text-amber-100/90'
                          }`}
                        >
                          {node.step < 3
                            ? TREE_COPY.doneReadingPrompt[language]
                            : TREE_COPY.doneMissionPrompt[language]}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (node.step < 3) {
                            activateStep((node.step + 1) as TreeStepIndex);
                          } else if (onFinishStep) {
                            onFinishStep();
                          } else {
                            handleCollapseAll();
                          }
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold shadow transition cursor-pointer whitespace-nowrap ${
                          isLight
                            ? 'bg-stone-900 text-amber-200 hover:bg-stone-800'
                            : 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                        }`}
                      >
                        <span>
                          {node.step === 3 && finishButtonLabel
                            ? finishButtonLabel
                            : TREE_COPY.nextBtn[language]}
                        </span>
                        <ArrowRight
                          className="w-3.5 h-3.5 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
