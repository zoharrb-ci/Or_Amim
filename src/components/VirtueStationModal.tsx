import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Navigation,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import {
  complexityBandToLegacyTier,
  normalizeComplexityBand,
} from '../game/complexity';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type {
  AgeTier,
  ChallengeOption,
  ComplexityBand,
  LanguageCode,
  VirtueId,
  VirtueStation,
} from '../types';
import { AgeBandSelector, ReadingFocusToggle } from './AgeBandSelector';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
import { HelpGuidanceButton } from './HelpGuidanceButton';
import { MissionConnectivityPanel } from './MissionConnectivityPanel';
import { MissionObjectiveHeader } from './MissionObjectiveHeader';
import type { KnowledgeNodeTarget } from '../data/knowledgeLinks';
import type { NextMissionCue } from './StationModal';

interface VirtueStationModalProps {
  virtue: VirtueStation;
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  isCompleted: boolean;
  nextMission?: NextMissionCue | null;
  onAgeTierChange?: (tier: AgeTier) => void;
  onComplexityBandChange?: (band: ComplexityBand) => void;
  onGoToNextMission?: () => void;
  onOpenGuidedTour?: () => void;
  onNavigateKnowledgeTarget?: (target: KnowledgeNodeTarget) => void;
  onComplete: (virtueId: VirtueId) => void;
  onClose: () => void;
}

type VirtueStage = 'practice' | 'choose' | 'complete';

const VIRTUE_COPY = {
  ringBadge: {
    he: (n: number) => `טבעת ${n} מתוך 4 בכיפת היכל העדות`,
    ar: (n: number) => `الحلقة ${n} من 4 في قبة قاعة الطوائف`,
    en: (n: number) => `Ring ${n} of 4 in the Hall Dome`,
  },
  stages: {
    practice: { he: '1. תרגול קצר', ar: '1. تمرين قصير', en: '1. Short Practice' },
    choose: { he: '2. בחירה והארה', ar: '2. الاختيار والإضاءة', en: '2. Choose & Light' },
  },
  practiceTitle: {
    he: 'תרגול קצר לפני הבחירה',
    ar: 'تمرين قصير قبل الاختيار',
    en: 'Brief Practice Before Choosing',
  },
  nextToChoose: {
    he: 'הבא: לבחירה',
    ar: 'التالي: إلى الاختيار',
    en: 'Next: Choose',
  },
  backToPractice: {
    he: 'חזרה לתרגול',
    ar: 'العودة إلى التمرين',
    en: 'Back to Practice',
  },
  hintToggle: {
    he: 'רמז',
    ar: 'تلميح',
    en: 'Hint',
  },
  reflectionTitle: {
    he: 'שאלת התבוננות אישית',
    ar: 'سؤال تأمل شخصي',
    en: 'Personal Reflection Prompt',
  },
  completeButton: {
    he: 'הארת הטבעת בכיפת ההיכל',
    ar: 'إضاءة الحلقة في قبة القاعة',
    en: 'Illuminate Dome Ring',
  },
  completedBadge: {
    he: 'הטבעת דולקת בכיפת ההיכל',
    ar: 'الحلقة مضاءة الآن في قبة القاعة',
    en: 'Ring Lit in the Hall Dome',
  },
  celebrateTitle: {
    he: 'נהדר! הטבעת דולקת בכיפת ההיכל',
    ar: 'رائع! الحلقة مضاءة الآن في قبة القاعة',
    en: 'Wonderful! The Dome Ring Is Lit',
  },
  nextMissionPrefix: {
    he: 'למשימה הבאה:',
    ar: 'إلى المهمة التالية:',
    en: 'Next Mission:',
  },
  openGuidedTour: {
    he: 'למסלול הסיור המודרך',
    ar: 'إلى مسار الجولة الموجّهة',
    en: 'Guided Tour Roadmap',
  },
  continueFree: {
    he: 'המשך טיול חופשי',
    ar: 'متابعة التجول الحر',
    en: 'Continue Exploring',
  },
  close: {
    he: 'סגירה',
    ar: 'إغلاق',
    en: 'Close',
  },
};

export function VirtueStationModal({
  virtue,
  language,
  ageTier,
  complexityBand: complexityBandProp,
  isCompleted,
  nextMission = null,
  onAgeTierChange,
  onComplexityBandChange,
  onGoToNextMission,
  onOpenGuidedTour,
  onNavigateKnowledgeTarget,
  onComplete,
  onClose,
}: VirtueStationModalProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [stage, setStage] = useState<VirtueStage>('practice');

  const { formatHebrew, t, readingFocusEnabled } = useReadingSupport();
  const activeBand = complexityBandProp ?? normalizeComplexityBand(ageTier);
  const isYoungest = activeBand === 'under_9';
  const useStagedFlow = isYoungest || readingFocusEnabled;

  const handleSelectBand = (band: ComplexityBand) => {
    if (onComplexityBandChange) {
      onComplexityBandChange(band);
    } else if (onAgeTierChange) {
      onAgeTierChange(complexityBandToLegacyTier(band));
    }
  };

  useEffect(() => {
    setSelectedOptionId(null);
    setShowHint(false);
    setStage('practice');
  }, [virtue.id, ageTier]);

  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);
  const dir = LANGUAGE_DIRECTION[language];
  const challenge = virtue.challenges[ageTier];
  const narrationText =
    stage === 'practice'
      ? `${virtue.title.he}. ${virtue.practicePrompt.he}`
      : `${challenge.prompt.he}`;

  const selectedOption: ChallengeOption | undefined = useMemo(
    () => challenge.options.find((opt) => opt.id === selectedOptionId),
    [challenge, selectedOptionId],
  );

  const canComplete = Boolean(selectedOption?.isUnityAligned) || isCompleted;

  const handleConfirm = () => {
    if (!canComplete) return;
    onComplete(virtue.id);
    setStage('complete');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(virtue.title)}
      dir={dir}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#070c16]/80 p-3 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-enter max-h-[90vh] w-full max-w-xl overflow-y-auto subtle-scroll rounded-2xl border-2 bg-stone-50 p-5 sm:p-6 text-stone-900 shadow-2xl space-y-4"
        style={{ borderColor: virtue.colorHex }}
      >
        {/* Header with unified 3-tier AgeBandSelector + ReadingFocusToggle */}
        <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-3.5">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-0.5 text-xs font-bold text-white whitespace-nowrap"
                style={{ backgroundColor: virtue.colorHex }}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{VIRTUE_COPY.ringBadge[language](virtue.ringIndex + 1)}</span>
              </span>
              {(onComplexityBandChange || onAgeTierChange) && (
                <AgeBandSelector
                  language={language}
                  value={activeBand}
                  onChange={handleSelectBand}
                  theme="light"
                  size="xs"
                />
              )}
              <ReadingFocusToggle language={language} theme="light" compact />
              {language === 'en' && <EnglishCefrSelector variant="badge" theme="light" />}
            </div>
            <h2 className="font-display text-2xl font-bold text-stone-900">
              {fmt(t(virtue.title))}
            </h2>
            {!isYoungest && (
              <p className="text-sm text-stone-600">{fmt(t(virtue.subtitle))}</p>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {!isYoungest && (
              <HelpGuidanceButton topic="virtue_mission" language={language} theme="light" />
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={VIRTUE_COPY.close[language]}
              className="p-1.5 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-200 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Fixed Objective Header aligned with StationModal */}
        <MissionObjectiveHeader
          language={language}
          whyHere={fmt(t(virtue.ringLabel))}
          whatWeDo={fmt(
            language === 'ar'
              ? 'تمرين قصير ثم اختيار يضيء الحلقة'
              : language === 'en'
                ? 'Brief practice, then choose a uniting action'
                : 'תרגול קצר ואז בחירה שמאירה את הטבעת',
          )}
          whatWeFound={
            isCompleted || stage === 'complete'
              ? fmt(
                  language === 'ar'
                    ? `أُضيئت الحلقة ${virtue.ringIndex + 1}`
                    : language === 'en'
                      ? `Ring ${virtue.ringIndex + 1} illuminated`
                      : `טבעת ${virtue.ringIndex + 1} דולקת בכיפת ההיכל`,
                )
              : fmt(
                  language === 'ar'
                    ? 'بانتظار الإضاءة في قبة القاعة'
                    : language === 'en'
                      ? 'Ready to light in the Hall Dome'
                      : 'מוכנה להארה בכיפת היכל העדות',
                )
          }
          progressCurrent={virtue.ringIndex + 1}
          progressTotal={4}
          progressLabel={
            language === 'ar'
              ? 'حلقات القبة'
              : language === 'en'
                ? 'Dome Rings'
                : 'טבעות הסגולה'
          }
          accentColorHex={virtue.colorHex}
          completed={isCompleted || stage === 'complete'}
        />

        {/* Stepper Bar */}
        {stage !== 'complete' && useStagedFlow && (
          <nav
            aria-label="Virtue steps"
            className="grid grid-cols-2 gap-1.5 rounded-xl bg-stone-200/75 p-1"
          >
            {(['practice', 'choose'] as const).map((s) => {
              const active = stage === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStage(s)}
                  aria-current={active ? 'step' : undefined}
                  className={`rounded-lg px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-stone-900 text-amber-200 shadow-sm'
                      : 'text-stone-700 hover:bg-white/70'
                  }`}
                >
                  {fmt(VIRTUE_COPY.stages[s][language])}
                </button>
              );
            })}
          </nav>
        )}

        {/* Reading Support Bar */}
        {stage !== 'complete' && (
          <HebrewJuniorReadingBar
            variant="inline"
            theme="light"
            narrationId={`virtue_${virtue.id}_${stage}_${ageTier}`}
            narrationText={narrationText}
          />
        )}

        {/* STAGE 3: COMPLETED & NEXT MISSION TRANSITION */}
        {stage === 'complete' && (
          <section className="rounded-2xl border-2 border-emerald-400/70 bg-emerald-50/75 p-5 sm:p-6 text-center space-y-5">
            <div
              className="mx-auto w-14 h-14 rounded-2xl text-white flex items-center justify-center shadow-lg"
              style={{ backgroundColor: virtue.colorHex }}
            >
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-emerald-950">
                {fmt(VIRTUE_COPY.celebrateTitle[language])}
              </h3>
              <p className="text-sm font-medium text-emerald-900">
                {fmt(t(virtue.ringLabel))}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
              {nextMission && onGoToNextMission && (
                <button
                  type="button"
                  onClick={onGoToNextMission}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 hover:bg-stone-800 px-5 py-3 text-sm font-bold text-amber-200 shadow-lg transition cursor-pointer whitespace-nowrap"
                >
                  {nextMission.isGate ? (
                    <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {fmt(VIRTUE_COPY.nextMissionPrefix[language])} {fmt(nextMission.label)}
                  </span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 shrink-0" aria-hidden="true" />
                </button>
              )}

              {onOpenGuidedTour && (
                <button
                  type="button"
                  onClick={onOpenGuidedTour}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 px-4 py-2.5 text-xs sm:text-sm font-bold text-stone-800 transition cursor-pointer whitespace-nowrap"
                >
                  <Compass className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                  <span>{fmt(VIRTUE_COPY.openGuidedTour[language])}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-stone-300 bg-stone-100 hover:bg-stone-200 px-4 py-2.5 text-xs sm:text-sm font-semibold text-stone-700 transition cursor-pointer whitespace-nowrap"
              >
                {fmt(VIRTUE_COPY.continueFree[language])}
              </button>
            </div>

            {onNavigateKnowledgeTarget && (
              <div className="pt-2 text-start">
                <MissionConnectivityPanel
                  nodeId={virtue.id}
                  language={language}
                  isYoungest={isYoungest}
                  defaultOpen={!isYoungest}
                  onNavigateTarget={onNavigateKnowledgeTarget}
                />
              </div>
            )}
          </section>
        )}

        {/* STAGE 1: PRACTICE */}
        {stage !== 'complete' && (!useStagedFlow || stage === 'practice') && (
          <div
            className="rounded-xl border p-4 sm:p-5 space-y-3"
            style={{
              borderColor: `${virtue.colorHex}66`,
              backgroundColor: `${virtue.colorHex}14`,
            }}
          >
            <p className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
              {virtue.id === 'pause' && (
                <Wind className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
              )}
              <span>{fmt(VIRTUE_COPY.practiceTitle[language])}</span>
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-stone-800">
              {fmt(t(virtue.practicePrompt))}
            </p>
            {virtue.breathingGuide && (
              <div className="pt-1 flex items-center gap-2 text-xs font-bold text-sky-900">
                <Wind className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                <span>{fmt(t(virtue.breathingGuide))}</span>
              </div>
            )}

            {useStagedFlow && (
              <div className="pt-3 border-t border-stone-300/60 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStage('choose')}
                  className="inline-flex items-center gap-2 rounded-xl bg-stone-900 hover:bg-stone-800 px-5 py-2.5 text-sm font-bold text-amber-200 shadow transition cursor-pointer whitespace-nowrap"
                >
                  <span>{fmt(VIRTUE_COPY.nextToChoose[language])}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STAGE 2: CHALLENGE & CONFIRM */}
        {stage !== 'complete' && (!useStagedFlow || stage === 'choose') && (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-stone-900">
                  {fmt(t(challenge.prompt))}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="shrink-0 rounded-md bg-stone-200 px-2.5 py-1 text-xs font-medium text-stone-800 hover:bg-stone-300 cursor-pointer whitespace-nowrap"
                >
                  {fmt(VIRTUE_COPY.hintToggle[language])}
                </button>
              </div>

              {showHint && (
                <p className="rounded-lg border border-stone-200 bg-stone-100 p-2.5 text-xs text-stone-700">
                  {fmt(t(challenge.hint))}
                </p>
              )}

              <div className="grid gap-2.5">
                {challenge.options.map((option) => {
                  const isSelected = option.id === selectedOptionId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedOptionId(option.id)}
                      className={`w-full rounded-xl border p-3 text-start text-sm font-medium transition cursor-pointer ${
                        isSelected
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-300 bg-white text-stone-900 hover:border-stone-500'
                      }`}
                    >
                      {fmt(t(option.label))}
                    </button>
                  );
                })}
              </div>

              {selectedOption && (
                <div
                  className={`rounded-xl border p-3 text-sm ${
                    selectedOption.isUnityAligned
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-rose-300 bg-rose-50 text-rose-900'
                  }`}
                >
                  {fmt(t(selectedOption.feedback))}
                </div>
              )}
            </div>

            {!isYoungest && (
              <div className="rounded-xl border border-stone-200 bg-white p-3 space-y-1">
                <p className="text-[11px] font-bold text-stone-500">
                  {fmt(VIRTUE_COPY.reflectionTitle[language])}
                </p>
                <p className="text-xs sm:text-sm text-stone-700">
                  {fmt(t(challenge.reflectionQuestion))}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-3.5">
              {useStagedFlow ? (
                <button
                  type="button"
                  onClick={() => setStage('practice')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 px-3.5 py-2 text-xs sm:text-sm font-semibold text-stone-700 transition cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  <span>{fmt(VIRTUE_COPY.backToPractice[language])}</span>
                </button>
              ) : isCompleted ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{fmt(VIRTUE_COPY.completedBadge[language])}</span>
                </span>
              ) : (
                <span className="text-xs text-stone-500">{fmt(t(virtue.ringLabel))}</span>
              )}

              <button
                type="button"
                disabled={!canComplete}
                onClick={handleConfirm}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer whitespace-nowrap"
                style={{ backgroundColor: canComplete ? virtue.colorHex : '#57534e' }}
              >
                <span>{fmt(VIRTUE_COPY.completeButton[language])}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>

            {onNavigateKnowledgeTarget && (
              <MissionConnectivityPanel
                nodeId={virtue.id}
                language={language}
                isYoungest={isYoungest}
                onNavigateTarget={onNavigateKnowledgeTarget}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
