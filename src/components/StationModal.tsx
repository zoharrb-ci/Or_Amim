import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  HeartHandshake,
  Music2,
  Navigation,
  ShieldAlert,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { getSubStationsForStation } from '../data/newContent';
import { evaluateRespectCheck } from '../game/respectCheck';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import {
  LANGUAGE_DIRECTION,
  TOKEN_LABELS,
  UI_TRANSLATIONS,
} from '../i18n/translations';
import {
  complexityBandToLegacyTier,
  normalizeComplexityBand,
  resolveTieredContent,
} from '../game/complexity';
import { HERITAGE_LINKS_BY_STATION } from '../data/heritageLinks';
import { AgeBandSelector, ReadingFocusToggle } from './AgeBandSelector';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
import { HelpGuidanceButton } from './HelpGuidanceButton';
import { HeritageLinksList } from './HeritageLinksList';
import { MissionConnectivityPanel } from './MissionConnectivityPanel';
import { MissionObjectiveHeader } from './MissionObjectiveHeader';
import { MissionPositionIndicator } from './MissionPositionIndicator';
import { StructuredCardTree, type TreeStepIndex } from './StructuredCardTree';
import type { KnowledgeNodeTarget } from '../data/knowledgeLinks';
import type {
  AgeTier,
  ChallengeOption,
  CommunityId,
  ComplexityBand,
  LanguageCode,
  LastTreePosition,
  RespectCheckResult,
  StationId,
  ThreeFaithsStation,
} from '../types';

export interface NextMissionCue {
  label: string;
  isGate?: boolean;
}

interface StationModalProps {
  station: ThreeFaithsStation | null;
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  isCompleted: boolean;
  completedStationsCount?: number;
  totalStationsCount?: number;
  completedSubStations?: string[];
  nextMission?: NextMissionCue | null;
  onCompleteSubStation?: (subStationId: string) => void;
  onAgeTierChange?: (tier: AgeTier) => void;
  onComplexityBandChange?: (band: ComplexityBand) => void;
  onTreePositionChange?: (pos: LastTreePosition) => void;
  onPlayMusicCue?: (communityId: CommunityId) => void;
  onRecordDwell?: (stationId: StationId, seconds: number) => void;
  onRespectEvent?: (kind: 'warn' | 'block') => void;
  onGoToNextMission?: () => void;
  onOpenGuidedTour?: () => void;
  onNavigateKnowledgeTarget?: (target: KnowledgeNodeTarget) => void;
  onClose: () => void;
  onCompleteStation: (
    stationId: StationId,
    reflectionText?: string,
  ) => void;
}

type MissionStage = 'story' | 'answer' | 'complete';

const MODAL_LABELS = {
  close: { he: 'סגירה', ar: 'إغلاق', en: 'Close' },
  hintToggle: { he: 'רמז', ar: 'تلميح', en: 'Hint' },
  companionLabel: { he: 'דמות מלווה ולבוש', ar: 'الشخصية المرافقة واللباس', en: 'Companion & Attire' },
  musicCueButton: { he: 'השמעת מנגינה מייצגת', ar: 'تشغيل اللحن المعبّر', en: 'Play Signature Cue' },
  hospitalityLabel: { he: 'שולחן אירוח ומאכלים', ar: 'مائدة الضيافة والأطعمة', en: 'Hospitality & Table' },
  ethicalBoundaryLabel: { he: 'כללי כבוד במקום', ar: 'آداب الاحترام في المكان', en: 'Respectful Visit Rules' },
  reflectionLabel: {
    he: 'מחשבה ליומן שלי (אופציונלי)',
    ar: 'فكرة لدفتر اليومية (اختياري)',
    en: 'Note for My Journal (optional)',
  },
  reflectionToggle: {
    he: 'רוצים להוסיף משפט קצר ליומן?',
    ar: 'هل تريدون إضافة جملة قصيرة لدفتر اليومية؟',
    en: 'Add a short note to your journal?',
  },
  reflectionPlaceholder: {
    he: 'כתבו משפט, מילה או מחשבה של כבוד והקשבה...',
    ar: 'اكتبوا جملة أو كلمة أو فكرة للاحترام والإصغاء...',
    en: 'Write a sentence, word, or listening thought...',
  },
  completeButton: {
    he: 'אישור התחנה ואיסוף מפתח',
    ar: 'تأكيد المحطة وجمع المفتاح',
    en: 'Confirm Station & Collect Key',
  },
  completedBadge: {
    he: 'התחנה הושלמה — המפתח נאסף',
    ar: 'اكتملت المحطة — تم جمع المفتاح',
    en: 'Station Completed — Key Collected',
  },
  subStationsTitle: {
    he: '3 תחנות קצרות נוספות במקום',
    ar: '3 محطات قصيرة إضافية في الموقع',
    en: '3 Extra Short Stops Here',
  },
  subKinds: {
    origin: { he: 'מקור', ar: 'الأصل', en: 'Origin' },
    symbol: { he: 'סמל', ar: 'الرمز', en: 'Symbol' },
    unity: { he: 'אחדות', ar: 'الوحدة', en: 'Unity' },
  },
  subDone: { he: 'הושלם', ar: 'مكتمل', en: 'Completed' },
  stages: {
    story: { he: '1. סיפור והיכרות', ar: '1. القصة والتعرّف', en: '1. Story' },
    answer: { he: '2. משימה ומענה', ar: '2. المهمة والإجابة', en: '2. Mission & Answer' },
    complete: { he: '3. סיום ומעבר', ar: '3. الإنهاء والانتقال', en: '3. Complete' },
  },
  nextToAnswer: { he: 'הבא: למשימה', ar: 'التالي: إلى المهمة', en: 'Next: Go to Mission' },
  backToStory: { he: 'חזרה לסיפור', ar: 'العودة إلى القصة', en: 'Back to Story' },
  moreAboutPlace: { he: 'עוד על המקום והמארחים', ar: 'المزيد عن المكان والمضيفين', en: 'More about this site' },
  hideAboutPlace: { he: 'הסתר פרטים נוספים', ar: 'إخفاء التفاصيل الإضافية', en: 'Hide extra details' },
  celebrateTitle: {
    he: 'כל הכבוד! השלמתם את התחנה',
    ar: 'أحسنتم! لقد أكملتم المحطة',
    en: 'Well Done! Station Completed',
  },
  keyCollectedMsg: {
    he: (keyLabel: string, done: number, total: number) =>
      `אספתם את המפתח: ${keyLabel} (${done} מתוך ${total} תחנות).`,
    ar: (keyLabel: string, done: number, total: number) =>
      `جمعتم المفتاح: ${keyLabel} (${done} من ${total} محطات).`,
    en: (keyLabel: string, done: number, total: number) =>
      `Key collected: ${keyLabel} (${done} of ${total} stations).`,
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
};

export const StationModal: React.FC<StationModalProps> = ({
  station,
  language,
  ageTier,
  complexityBand: complexityBandProp,
  isCompleted,
  completedStationsCount = 0,
  totalStationsCount = 4,
  completedSubStations = [],
  nextMission = null,
  onCompleteSubStation,
  onAgeTierChange,
  onComplexityBandChange,
  onTreePositionChange,
  onPlayMusicCue,
  onRecordDwell,
  onRespectEvent,
  onGoToNextMission,
  onOpenGuidedTour,
  onNavigateKnowledgeTarget,
  onClose,
  onCompleteStation,
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [reflection, setReflection] = useState('');
  const [showJuniorReflection, setShowJuniorReflection] = useState(false);
  const [showJuniorPlaceDetails, setShowJuniorPlaceDetails] = useState(false);
  const [showSubStations, setShowSubStations] = useState(false);
  const [respectFeedback, setRespectFeedback] = useState<RespectCheckResult | null>(null);
  const [activeSubIdx, setActiveSubIdx] = useState<number>(0);
  const [subSelectedOptionId, setSubSelectedOptionId] = useState<string | null>(null);
  const [subShowHint, setSubShowHint] = useState(false);
  const [treeStep, setTreeStep] = useState<TreeStepIndex>(1);
  const [stage, setStage] = useState<MissionStage>('story');
  const [justCompleted, setJustCompleted] = useState(false);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);
  const openedAtRef = useRef<number>(Date.now());

  const { formatHebrew, t, readingFocusEnabled, setReadingFocusEnabled } = useReadingSupport();
  const activeBand = complexityBandProp ?? normalizeComplexityBand(ageTier);
  const isYoungest = activeBand === 'under_9';
  const useStagedFlow = isYoungest || readingFocusEnabled;

  const scrollModalTop = () => {
    modalBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToStage = (nextStage: MissionStage) => {
    setStage(nextStage);
    scrollModalTop();
  };

  const handleSelectBand = (band: ComplexityBand) => {
    if (onComplexityBandChange) {
      onComplexityBandChange(band);
    } else if (onAgeTierChange) {
      onAgeTierChange(complexityBandToLegacyTier(band));
    }
  };

  useEffect(() => {
    setTreeStep(1);
    setStage('story');
    setJustCompleted(false);
    setShowJuniorReflection(false);
    setShowJuniorPlaceDetails(false);
    setShowSubStations(false);
  }, [station?.id]);

  useEffect(() => {
    if (!station || !onTreePositionChange) return;
    const stepForIndicator: TreeStepIndex =
      stage === 'complete' ? 3 : stage === 'answer' ? 3 : isYoungest ? 1 : treeStep;
    const branchLabel =
      stage === 'complete'
        ? MODAL_LABELS.stages.complete[language]
        : stage === 'answer'
          ? MODAL_LABELS.stages.answer[language]
          : MODAL_LABELS.stages.story[language];
    onTreePositionChange({
      spaceLabel: station.title[language],
      branchLabel,
      stepIndex: stepForIndicator,
      totalSteps: 3,
      updatedAt: Date.now(),
    });
  }, [station, stage, treeStep, isYoungest, language, onTreePositionChange]);

  useEffect(() => {
    setSelectedOptionId(null);
    setShowHint(false);
    setReflection('');
    setRespectFeedback(null);
    setActiveSubIdx(0);
    setSubSelectedOptionId(null);
    setSubShowHint(false);
    openedAtRef.current = Date.now();

    const currentStationId = station?.id;
    return () => {
      if (currentStationId && onRecordDwell) {
        const seconds = Math.max(1, Math.round((Date.now() - openedAtRef.current) / 1000));
        onRecordDwell(currentStationId, seconds);
      }
    };
  }, [station?.id, ageTier, onRecordDwell]);

  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);
  const dir = LANGUAGE_DIRECTION[language];

  const challenge = useMemo(() => {
    if (!station) return null;
    return station.challenges[ageTier];
  }, [station, ageTier]);

  const selectedOption: ChallengeOption | undefined = useMemo(() => {
    if (!challenge || !selectedOptionId) return undefined;
    return challenge.options.find((opt) => opt.id === selectedOptionId);
  }, [challenge, selectedOptionId]);

  const subStations = useMemo(
    () => (station ? getSubStationsForStation(station.id) : []),
    [station],
  );
  const activeSubStation = subStations[activeSubIdx] ?? subStations[0] ?? null;
  const activeSubChallenge = activeSubStation ? activeSubStation.challenges[ageTier] : null;
  const activeSubOption = activeSubChallenge?.options.find(
    (opt) => opt.id === subSelectedOptionId,
  );
  const completedSubCount = subStations.filter((s) =>
    completedSubStations.includes(s.id),
  ).length;

  if (!station || !challenge) return null;

  const isDruzeStation = station.id === 'nabi_shuayb_covenant';
  const canConfirm = Boolean(selectedOption?.isUnityAligned) || isCompleted;
  const stationNarration =
    stage === 'story'
      ? `${station.title.he}. ${station.narrative.he}`
      : `${challenge.prompt.he}`;

  const somaticCueText = resolveTieredContent(
    {
      under_9:
        language === 'ar'
          ? 'خذ نفساً عميقاً ببطء وضع يدك على قلبك قبل الإجابة.'
          : language === 'en'
            ? 'Take one slow breath and place a hand on your heart before answering.'
            : 'קְחוּ נְשִׁימָה אַחַת אִטִּית וְשִׂימוּ יָד עַל הַלֵּב לִפְנֵי הַבְּחִירָה.',
      '9_14':
        language === 'ar'
          ? 'توقف لثانيتين، وتخيّل أنك تصغي لضيفة أو ضيف في هذا الموقع.'
          : language === 'en'
            ? 'Pause for two seconds and imagine listening to a host at this site.'
            : 'עצרו לשתי שניות ודמיינו שאתם מקשיבים למארח/ת במקום הזה.',
      '14_plus':
        language === 'ar'
          ? 'تأمّل الحد الأخلاقي للمكان قبل صياغة موقفك الشخصي.'
          : language === 'en'
            ? 'Notice where public dialogue ends and private faith boundaries begin.'
            : 'בחנו איפה עובר הגבול בין שיח ציבורי משותף לבין קדושה פנימית של הקהילה.',
    },
    activeBand,
  );

  const handleReflectionChange = (value: string) => {
    setReflection(value);
    if (respectFeedback && respectFeedback.status !== 'ok') {
      const recheck = evaluateRespectCheck(value, language, station.id);
      setRespectFeedback(recheck.status === 'ok' ? null : recheck);
    }
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canConfirm) return;

    const check = evaluateRespectCheck(reflection, language, station.id);
    if (check.status !== 'ok') {
      setRespectFeedback(check);
      onRespectEvent?.(check.status);
      return;
    }

    setRespectFeedback(null);
    onCompleteStation(station.id, reflection);
    setJustCompleted(true);
    goToStage('complete');
  };

  const effectiveCompletedCount = justCompleted
    ? Math.max(completedStationsCount, isCompleted ? completedStationsCount : completedStationsCount + 1)
    : completedStationsCount;

  const renderPlaceDetails = () => (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-stone-800">
              {MODAL_LABELS.companionLabel[language]}
            </span>
            {onPlayMusicCue && (
              <button
                type="button"
                onClick={() => onPlayMusicCue(station.tradition)}
                className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-2 py-1 text-[11px] font-semibold text-amber-200 hover:bg-stone-800 cursor-pointer whitespace-nowrap"
                title={station.musicCueLabel[language]}
              >
                <Music2 className="w-3 h-3" aria-hidden="true" />
                <span>{MODAL_LABELS.musicCueButton[language]}</span>
              </button>
            )}
          </div>
          <p className="font-semibold text-stone-900">
            {fmt(station.companionRole[language])}
          </p>
          <p className="text-stone-600">{fmt(station.companionAttire[language])}</p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 space-y-1.5">
          <p className="font-bold text-stone-800 flex items-center gap-1.5">
            <Utensils className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
            <span>{fmt(MODAL_LABELS.hospitalityLabel[language])}</span>
          </p>
          <p className="text-stone-700 leading-relaxed">
            {fmt(station.hospitalityFood[language])}
          </p>
        </div>
      </div>

      <div
        className={`rounded-xl border p-3 text-xs flex items-start gap-2 leading-relaxed ${
          isDruzeStation
            ? 'border-emerald-600/45 bg-emerald-50 text-emerald-950'
            : 'border-amber-500/35 bg-amber-50/70 text-stone-800'
        }`}
      >
        <ShieldAlert
          className={`w-4 h-4 shrink-0 mt-0.5 ${
            isDruzeStation ? 'text-emerald-700' : 'text-amber-700'
          }`}
          aria-hidden="true"
        />
        <div>
          <p className="font-bold">
            {MODAL_LABELS.ethicalBoundaryLabel[language]}: {t(station.ethicalBoundary)}
          </p>
          <p className="mt-0.5">{t(station.redLineRule)}</p>
        </div>
      </div>

      {!isYoungest && (
        <HeritageLinksList
          links={HERITAGE_LINKS_BY_STATION[station.id] ?? []}
          language={language}
          theme="light"
          showDruzePublicNote={isDruzeStation}
        />
      )}
    </div>
  );

  const renderSubStationsBlock = () => {
    if (subStations.length === 0 || !activeSubStation || !activeSubChallenge) return null;
    return (
      <section className="rounded-xl border border-stone-200 bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => setShowSubStations((prev) => !prev)}
          aria-expanded={showSubStations}
          className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-start hover:bg-stone-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-stone-800">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
            <span>{fmt(MODAL_LABELS.subStationsTitle[language])}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-bold text-emerald-700 tabular-nums">
              {completedSubCount}/{subStations.length}
            </span>
            {showSubStations ? (
              <ChevronUp className="w-4 h-4 text-stone-500" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-stone-500" aria-hidden="true" />
            )}
          </div>
        </button>

        {showSubStations && (
          <div className="px-3.5 pb-3.5 pt-2 border-t border-stone-200 space-y-3">
            <div className="grid grid-cols-3 gap-1.5">
              {subStations.map((sub, idx) => {
                const isSelected = idx === activeSubIdx;
                const isDone = completedSubStations.includes(sub.id);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setActiveSubIdx(idx);
                      setSubSelectedOptionId(null);
                      setSubShowHint(false);
                    }}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                      isSelected
                        ? 'text-white border-stone-900'
                        : isDone
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                          : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                    style={isSelected ? { backgroundColor: station.accentColorHex } : undefined}
                  >
                    {isDone && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                    <span>{MODAL_LABELS.subKinds[sub.kind][language]}</span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg bg-stone-50 border border-stone-200 p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-bold text-stone-900">
                  {fmt(activeSubStation.title[language])}
                </h4>
                {completedSubStations.includes(activeSubStation.id) && (
                  <span className="text-[11px] font-bold text-emerald-700 shrink-0">
                    {MODAL_LABELS.subDone[language]}
                  </span>
                )}
              </div>
              <p className="text-xs leading-relaxed text-stone-700">
                {fmt(activeSubStation.story[language])}
              </p>

              <div className="pt-2 border-t border-stone-200 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-stone-900">
                    {fmt(activeSubChallenge.prompt[language])}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubShowHint((prev) => !prev)}
                    className="shrink-0 rounded bg-stone-200 px-2 py-0.5 text-[11px] font-medium text-stone-700 hover:bg-stone-300 cursor-pointer"
                  >
                    {MODAL_LABELS.hintToggle[language]}
                  </button>
                </div>
                {subShowHint && (
                  <p className="rounded bg-white border border-stone-200 px-2.5 py-1.5 text-[11px] text-stone-600">
                    {fmt(activeSubChallenge.hint[language])}
                  </p>
                )}
                <div className="grid gap-1.5">
                  {activeSubChallenge.options.map((opt) => {
                    const picked = opt.id === subSelectedOptionId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSubSelectedOptionId(opt.id);
                          if (opt.isUnityAligned) {
                            onCompleteSubStation?.(activeSubStation.id);
                          }
                        }}
                        className={`w-full rounded-lg border px-2.5 py-2 text-start text-xs font-medium transition cursor-pointer ${
                          picked
                            ? 'border-stone-900 bg-stone-900 text-white'
                            : 'border-stone-300 bg-white text-stone-800 hover:border-stone-500'
                        }`}
                      >
                        {fmt(opt.label[language])}
                      </button>
                    );
                  })}
                </div>
                {activeSubOption && (
                  <p
                    className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                      activeSubOption.isUnityAligned
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-rose-300 bg-rose-50 text-rose-900'
                    }`}
                  >
                    {fmt(activeSubOption.feedback[language])}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={station.title[language]}
      dir={dir}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#070c16]/78 p-3 sm:p-4"
    >
      <div
        ref={modalBodyRef}
        className="modal-enter max-h-[90vh] w-full max-w-2xl overflow-y-auto subtle-scroll rounded-2xl border-2 bg-stone-50 p-5 sm:p-6 text-stone-900 shadow-2xl space-y-4"
        style={{ borderColor: station.accentColorHex }}
      >
        {/* Header with consistent 3-tier AgeBandSelector + ReadingFocusToggle */}
        <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-3.5">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-block rounded-lg px-2.5 py-0.5 text-xs font-bold text-white tabular-nums whitespace-nowrap"
                style={{ backgroundColor: station.accentColorHex }}
              >
                {station.order} / 4 · {TOKEN_LABELS[station.unityToken][language]}
              </span>
              {(onAgeTierChange || onComplexityBandChange) && (
                <AgeBandSelector
                  language={language}
                  value={activeBand}
                  onChange={handleSelectBand}
                  theme="light"
                  size="xs"
                />
              )}
              <ReadingFocusToggle language={language} theme="light" compact />
              {language === 'en' && (
                <EnglishCefrSelector variant="compact" theme="light" />
              )}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
              {fmt(t(station.title))}
            </h2>
            {!isYoungest && (
              <p className="text-sm text-stone-600">{fmt(t(station.subtitle))}</p>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {!isYoungest && (
              <HelpGuidanceButton topic="station_mission" language={language} theme="light" />
            )}
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-800 hover:bg-stone-200/70 cursor-pointer whitespace-nowrap"
            >
              {fmt(MODAL_LABELS.close[language])}
            </button>
          </div>
        </div>

        {/* Fixed Objective Header: Why here / What we do / What we found */}
        <MissionObjectiveHeader
          language={language}
          whyHere={fmt(station.title[language])}
          whatWeDo={fmt(
            language === 'ar'
              ? 'نستمع للقصة ونختار استجابة قائمة على الاحترام'
              : language === 'en'
                ? 'Listen to the story and choose a respectful response'
                : 'מקשיבים לסיפור ובוחרים תגובה של כבוד והקשבה',
          )}
          whatWeFound={
            isCompleted || justCompleted
              ? fmt(TOKEN_LABELS[station.unityToken][language])
              : fmt(
                  language === 'ar'
                    ? 'في انتظار إتمام المحطة لجمع المفتاح'
                    : language === 'en'
                      ? 'Complete this stop to collect the key'
                      : 'השלימו את התחנה לאיסוף המפתח',
                )
          }
          progressCurrent={effectiveCompletedCount}
          progressTotal={totalStationsCount}
          progressLabel={
            language === 'ar'
              ? 'مفاتيح الوحدة'
              : language === 'en'
                ? 'Unity Keys'
                : 'מפתחות האחדות'
          }
          accentColorHex={station.accentColorHex}
          completed={isCompleted || justCompleted}
        />

        {/* Clear Mission Step Indicator Bar */}
        {stage !== 'complete' && useStagedFlow && (
          <nav
            aria-label="Mission steps"
            className="grid grid-cols-2 gap-1.5 rounded-xl bg-stone-200/75 p-1"
          >
            {(['story', 'answer'] as const).map((s) => {
              const active = stage === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => goToStage(s)}
                  aria-current={active ? 'step' : undefined}
                  className={`rounded-lg px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-stone-900 text-amber-200 shadow-sm'
                      : 'text-stone-700 hover:bg-white/70'
                  }`}
                >
                  {fmt(MODAL_LABELS.stages[s][language])}
                </button>
              );
            })}
          </nav>
        )}

        {/* Hebrew Reading Support Bar */}
        {stage !== 'complete' && (
          <HebrewJuniorReadingBar
            variant="inline"
            theme="light"
            narrationId={`station_${station.id}_${stage}_${ageTier}`}
            narrationText={stationNarration}
          />
        )}

        {/* STAGE 3: MISSION COMPLETED & NEXT MISSION TRANSITION */}
        {stage === 'complete' && (
          <section className="rounded-2xl border-2 border-emerald-400/70 bg-emerald-50/75 p-5 sm:p-6 text-center space-y-5">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-emerald-950">
                {fmt(MODAL_LABELS.celebrateTitle[language])}
              </h3>
              <p className="text-sm sm:text-base font-medium text-emerald-900">
                {fmt(
                  MODAL_LABELS.keyCollectedMsg[language](
                    TOKEN_LABELS[station.unityToken][language],
                    effectiveCompletedCount,
                    totalStationsCount,
                  ),
                )}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
              {nextMission && onGoToNextMission && (
                <button
                  type="button"
                  onClick={onGoToNextMission}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 hover:bg-stone-800 px-6 py-3 text-sm font-bold text-amber-200 shadow-lg transition cursor-pointer whitespace-nowrap"
                >
                  {nextMission.isGate ? (
                    <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {fmt(MODAL_LABELS.nextMissionPrefix[language])} {fmt(nextMission.label)}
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
                  <span>{fmt(MODAL_LABELS.openGuidedTour[language])}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-stone-300 bg-stone-100 hover:bg-stone-200 px-4 py-2.5 text-xs sm:text-sm font-semibold text-stone-700 transition cursor-pointer whitespace-nowrap"
              >
                {fmt(MODAL_LABELS.continueFree[language])}
              </button>
            </div>

            {onNavigateKnowledgeTarget && (
              <div className="pt-2 text-start">
                <MissionConnectivityPanel
                  nodeId={station.id}
                  language={language}
                  isYoungest={isYoungest}
                  defaultOpen={!isYoungest}
                  onNavigateTarget={onNavigateKnowledgeTarget}
                />
              </div>
            )}
          </section>
        )}

        {/* STAGE 1: STORY & CONTEXT */}
        {stage !== 'complete' && (!useStagedFlow || stage === 'story') && (
          <>
            {isYoungest ? (
              /* Ultra-calm single-card Story step for Under-9 */
              <section className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 space-y-4 shadow-sm">
                <p className="text-base leading-relaxed text-stone-900">
                  {fmt(t(station.narrative))}
                </p>

                <blockquote
                  className="rounded-xl border px-3.5 py-2.5 text-sm font-medium italic text-stone-900"
                  style={{
                    borderColor: `${station.accentColorHex}55`,
                    backgroundColor: `${station.accentColorHex}14`,
                  }}
                >
                  „{fmt(t(station.unityQuote))}“
                </blockquote>

                <div className="rounded-xl border border-emerald-300/70 bg-emerald-50/75 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-950 flex items-start gap-2">
                  <HeartHandshake className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
                  <span>{fmt(somaticCueText)}</span>
                </div>

                {/* Optional expandable site details for curious young learners */}
                <div>
                  <button
                    type="button"
                    onClick={() => setShowJuniorPlaceDetails((prev) => !prev)}
                    aria-expanded={showJuniorPlaceDetails}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900 cursor-pointer"
                  >
                    {showJuniorPlaceDetails ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>
                      {fmt(
                        showJuniorPlaceDetails
                          ? MODAL_LABELS.hideAboutPlace[language]
                          : MODAL_LABELS.moreAboutPlace[language],
                      )}
                    </span>
                  </button>
                  {showJuniorPlaceDetails && <div className="mt-3">{renderPlaceDetails()}</div>}
                </div>

                <div className="pt-3 border-t border-stone-200 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => goToStage('answer')}
                    className="inline-flex items-center gap-2 rounded-xl bg-stone-900 hover:bg-stone-800 px-5 py-2.5 text-sm font-bold text-amber-200 shadow transition cursor-pointer whitespace-nowrap"
                  >
                    <span>{fmt(MODAL_LABELS.nextToAnswer[language])}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </section>
            ) : (
              /* Structured 3-Branch Card Tree for 9-14 & 14+ */
              <>
                {!useStagedFlow && (
                  <MissionPositionIndicator
                    theme="light"
                    language={language}
                    spaceLabel={station.title[language]}
                    branchLabel={
                      treeStep === 1
                        ? MODAL_LABELS.stages.story[language]
                        : MODAL_LABELS.stages.answer[language]
                    }
                    currentStep={treeStep}
                    totalSteps={3}
                    completedCount={completedSubCount}
                    totalCount={Math.max(subStations.length, 3)}
                    onJumpToStep={setTreeStep}
                  />
                )}

                <StructuredCardTree
                  theme="light"
                  language={language}
                  complexityBand={activeBand}
                  accentColorHex={station.accentColorHex}
                  activeStep={treeStep}
                  onActiveStepChange={setTreeStep}
                  initialOpenStep={1}
                  focusBlurEnabled={readingFocusEnabled}
                  onFocusBlurChange={setReadingFocusEnabled}
                  onFinishStep={() => goToStage('answer')}
                  finishButtonLabel={MODAL_LABELS.nextToAnswer[language]}
                  visibilityBadgeKind={isDruzeStation ? 'ethical_boundary' : 'public'}
                  coreSummary={
                    <div className="space-y-2">
                      <p className="leading-relaxed text-stone-800">{fmt(t(station.narrative))}</p>
                      <blockquote
                        className="rounded-lg border px-3 py-2 text-xs font-medium italic text-stone-900"
                        style={{
                          borderColor: `${station.accentColorHex}55`,
                          backgroundColor: `${station.accentColorHex}14`,
                        }}
                      >
                        „{fmt(t(station.unityQuote))}“
                      </blockquote>
                    </div>
                  }
                  contextBody={renderPlaceDetails()}
                  somaticCue={somaticCueText}
                  missionBody={
                    <p className="text-xs leading-relaxed text-stone-700">
                      {fmt(
                        resolveTieredContent(
                          {
                            under_9: t(challenge.hint),
                            '9_14': t(challenge.prompt),
                            '14_plus': `${t(challenge.prompt)} — ${t(challenge.reflectionQuestion)}`,
                          },
                          activeBand,
                        ),
                      )}
                    </p>
                  }
                />
              </>
            )}
          </>
        )}

        {/* STAGE 2: MISSION QUESTION & ANSWER */}
        {stage !== 'complete' && (!useStagedFlow || stage === 'answer') && (
          <div className="space-y-4">
            <form
              onSubmit={handleConfirm}
              className="rounded-2xl border-2 bg-white p-4 sm:p-5 space-y-4 shadow-md"
              style={{ borderColor: station.accentColorHex }}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-stone-900 leading-snug">
                    {fmt(challenge.prompt[language])}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => !prev)}
                    className="shrink-0 rounded-lg bg-stone-200 px-2.5 py-1 text-xs font-semibold text-stone-800 hover:bg-stone-300 cursor-pointer whitespace-nowrap"
                  >
                    {fmt(MODAL_LABELS.hintToggle[language])}
                  </button>
                </div>

                {showHint && (
                  <p className="rounded-xl border border-stone-200 bg-stone-100 p-3 text-xs sm:text-sm text-stone-700">
                    {fmt(challenge.hint[language])}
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
                        className={`w-full rounded-xl border p-3.5 text-start text-sm font-medium transition cursor-pointer ${
                          isSelected
                            ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                            : 'border-stone-300 bg-white text-stone-900 hover:border-stone-500 hover:bg-stone-50'
                        }`}
                      >
                        {fmt(option.label[language])}
                      </button>
                    );
                  })}
                </div>

                {selectedOption && (
                  <div
                    className={`rounded-xl border p-3.5 text-sm leading-relaxed ${
                      selectedOption.isUnityAligned
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-rose-300 bg-rose-50 text-rose-900'
                    }`}
                  >
                    {fmt(selectedOption.feedback[language])}
                  </div>
                )}
              </div>

              {/* Optional journal reflection (collapsible for under-9 to cut cognitive load) */}
              {isYoungest ? (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setShowJuniorReflection((prev) => !prev)}
                    aria-expanded={showJuniorReflection}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900 cursor-pointer"
                  >
                    {showJuniorReflection ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{fmt(MODAL_LABELS.reflectionToggle[language])}</span>
                  </button>
                  {showJuniorReflection && (
                    <div className="mt-2 space-y-1.5">
                      <p className="text-xs text-stone-600">
                        {fmt(challenge.reflectionQuestion[language])}
                      </p>
                      <textarea
                        id={`reflection-${station.id}`}
                        rows={2}
                        value={reflection}
                        onChange={(e) => handleReflectionChange(e.target.value)}
                        placeholder={MODAL_LABELS.reflectionPlaceholder[language]}
                        className="w-full rounded-xl border border-stone-300 bg-white p-3 text-sm text-stone-900 focus:border-stone-700 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="pt-1">
                  <label
                    htmlFor={`reflection-${station.id}`}
                    className="block text-sm font-semibold text-stone-900"
                  >
                    {fmt(MODAL_LABELS.reflectionLabel[language])}
                  </label>
                  <p className="mt-0.5 text-xs text-stone-600">
                    {fmt(challenge.reflectionQuestion[language])}
                  </p>
                  <textarea
                    id={`reflection-${station.id}`}
                    rows={3}
                    value={reflection}
                    onChange={(e) => handleReflectionChange(e.target.value)}
                    placeholder={MODAL_LABELS.reflectionPlaceholder[language]}
                    className="mt-2 w-full rounded-xl border border-stone-300 bg-white p-3 text-sm text-stone-900 focus:border-stone-700 focus:outline-none"
                  />
                </div>
              )}

              {/* RespectCheck Non-Aggression Engine Feedback */}
              {respectFeedback && respectFeedback.status !== 'ok' && (
                <div
                  role="alert"
                  className={`rounded-xl border p-3 text-xs sm:text-sm space-y-1 ${
                    respectFeedback.status === 'block'
                      ? 'border-rose-400 bg-rose-50 text-rose-950'
                      : 'border-amber-400 bg-amber-50 text-amber-950'
                  }`}
                >
                  {respectFeedback.reason && (
                    <p className="font-bold">{respectFeedback.reason[language]}</p>
                  )}
                  {respectFeedback.suggestedReframe && (
                    <p>{respectFeedback.suggestedReframe[language]}</p>
                  )}
                </div>
              )}

              {!isYoungest && (
                <p className="text-[11px] text-stone-500">{station.sourceNote[language]}</p>
              )}

              {/* Clear Back + Confirm Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
                {useStagedFlow ? (
                  <button
                    type="button"
                    onClick={() => goToStage('story')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 px-3.5 py-2 text-xs sm:text-sm font-semibold text-stone-700 transition cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                    <span>{fmt(MODAL_LABELS.backToStory[language])}</span>
                  </button>
                ) : (
                  <span className="text-xs font-medium text-stone-600">
                    {isCompleted
                      ? fmt(MODAL_LABELS.completedBadge[language])
                      : fmt(UI_TRANSLATIONS.lockedGateHint[language])}
                  </span>
                )}

                <button
                  type="submit"
                  disabled={!canConfirm}
                  className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-amber-200 transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  <span>{fmt(MODAL_LABELS.completeButton[language])}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </form>

            {/* Optional 3 Extra Short Sub-Stations — progressively disclosed on click */}
            {renderSubStationsBlock()}

            {/* Multilayer Pedagogical Connectivity (before / during / after) */}
            {onNavigateKnowledgeTarget && (
              <MissionConnectivityPanel
                nodeId={station.id}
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
};
