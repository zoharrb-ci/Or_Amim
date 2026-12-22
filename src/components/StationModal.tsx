import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Music2, ShieldAlert, Utensils } from 'lucide-react';
import { getSubStationsForStation } from '../data/newContent';
import { evaluateRespectCheck } from '../game/respectCheck';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import {
  LANGUAGE_DIRECTION,
  TOKEN_LABELS,
  UI_TRANSLATIONS,
} from '../i18n/translations';
import {
  COMPLEXITY_BANDS,
  COMPLEXITY_BAND_SHORT_LABELS,
  complexityBandToLegacyTier,
  normalizeComplexityBand,
  resolveTieredContent,
} from '../game/complexity';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
import { HelpGuidanceButton } from './HelpGuidanceButton';
import { MissionPositionIndicator } from './MissionPositionIndicator';
import { StructuredCardTree, type TreeStepIndex } from './StructuredCardTree';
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

interface StationModalProps {
  station: ThreeFaithsStation | null;
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  isCompleted: boolean;
  completedSubStations?: string[];
  onCompleteSubStation?: (subStationId: string) => void;
  onAgeTierChange?: (tier: AgeTier) => void;
  onComplexityBandChange?: (band: ComplexityBand) => void;
  onTreePositionChange?: (pos: LastTreePosition) => void;
  onPlayMusicCue?: (communityId: CommunityId) => void;
  onRecordDwell?: (stationId: StationId, seconds: number) => void;
  onRespectEvent?: (kind: 'warn' | 'block') => void;
  onClose: () => void;
  onCompleteStation: (
    stationId: StationId,
    reflectionText?: string,
  ) => void;
}

const MODAL_LABELS = {
  close: { he: 'סגירה', ar: 'إغلاق', en: 'Close' },
  hintToggle: { he: 'רמז', ar: 'تلميح', en: 'Hint' },
  companionLabel: { he: 'דמות מלווה ולבוש', ar: 'الشخصية المرافقة واللباس', en: 'Companion & Attire' },
  musicCueButton: { he: 'השמעת מנגינה מייצגת', ar: 'تشغيل اللحن المعبّر', en: 'Play Signature Cue' },
  hospitalityLabel: { he: 'שולחן אירוח ומאכלים', ar: 'مائدة الضيافة والأطعمة', en: 'Hospitality & Table' },
  ethicalBoundaryLabel: { he: 'כללי כבוד במקום', ar: 'آداب الاحترام في المكان', en: 'Respectful Visit Rules' },
  reflectionLabel: {
    he: 'מחשבה ליומן שלי',
    ar: 'فكرة لدفتر اليومية',
    en: 'Note for My Journal',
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
    he: '3 תחנות קצרות במקום',
    ar: '3 محطات قصيرة في الموقع',
    en: '3 Short Stops Here',
  },
  subKinds: {
    origin: { he: 'מקור', ar: 'الأصل', en: 'Origin' },
    symbol: { he: 'סמל', ar: 'الرمز', en: 'Symbol' },
    unity: { he: 'אחדות', ar: 'الوحدة', en: 'Unity' },
  },
  subDone: { he: 'הושלם', ar: 'مكتمل', en: 'Completed' },
};

export const StationModal: React.FC<StationModalProps> = ({
  station,
  language,
  ageTier,
  complexityBand: complexityBandProp,
  isCompleted,
  completedSubStations = [],
  onCompleteSubStation,
  onAgeTierChange,
  onComplexityBandChange,
  onTreePositionChange,
  onPlayMusicCue,
  onRecordDwell,
  onRespectEvent,
  onClose,
  onCompleteStation,
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [reflection, setReflection] = useState('');
  const [respectFeedback, setRespectFeedback] = useState<RespectCheckResult | null>(null);
  const [activeSubIdx, setActiveSubIdx] = useState<number>(0);
  const [subSelectedOptionId, setSubSelectedOptionId] = useState<string | null>(null);
  const [subShowHint, setSubShowHint] = useState(false);
  const [treeStep, setTreeStep] = useState<TreeStepIndex>(1);
  const openedAtRef = useRef<number>(Date.now());
  const activeBand = complexityBandProp ?? normalizeComplexityBand(ageTier);

  const handleSelectBand = (band: ComplexityBand) => {
    if (onComplexityBandChange) {
      onComplexityBandChange(band);
    } else if (onAgeTierChange) {
      onAgeTierChange(complexityBandToLegacyTier(band));
    }
  };

  useEffect(() => {
    setTreeStep(1);
  }, [station?.id]);

  useEffect(() => {
    if (!station || !onTreePositionChange) return;
    const branchLabel =
      treeStep === 1
        ? language === 'ar'
          ? 'خلاصة بصرية'
          : language === 'en'
            ? 'Visual Core'
            : 'תמצית חזותית'
        : treeStep === 2
          ? language === 'ar'
            ? 'الخط الزمني والسياق'
            : language === 'en'
              ? 'Timeline & Context'
              : 'ציר זמן והקשר'
          : language === 'ar'
            ? 'مهمة مركّزة'
            : language === 'en'
              ? 'Focused Mission'
              : 'משימה ממוקדת';
    onTreePositionChange({
      spaceLabel: station.title[language],
      branchLabel,
      stepIndex: treeStep,
      totalSteps: 3,
      updatedAt: Date.now(),
    });
  }, [station, treeStep, language, onTreePositionChange]);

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

  const { formatHebrew } = useReadingSupport();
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
  const stationNarration = `${station.title.he}. ${station.narrative.he} ${challenge.prompt.he}`;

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
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={station.title[language]}
      dir={dir}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#070c16]/78 p-4"
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto subtle-scroll rounded-2xl border-2 bg-stone-50 p-6 text-stone-900 shadow-2xl"
        style={{ borderColor: station.accentColorHex }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-block rounded-lg px-2.5 py-0.5 text-xs font-bold text-white tabular-nums"
                style={{ backgroundColor: station.accentColorHex }}
              >
                {station.order} / 4 · {TOKEN_LABELS[station.unityToken][language]}
              </span>
              {(onAgeTierChange || onComplexityBandChange) && (
                <div className="inline-flex items-center rounded-lg border border-stone-300 bg-stone-100 p-0.5 text-[11px]">
                  {COMPLEXITY_BANDS.map((band) => (
                    <button
                      key={band}
                      type="button"
                      onClick={() => handleSelectBand(band)}
                      aria-pressed={activeBand === band}
                      className={`rounded-md px-2 py-0.5 font-semibold transition cursor-pointer whitespace-nowrap ${
                        activeBand === band
                          ? 'bg-stone-900 text-white'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {COMPLEXITY_BAND_SHORT_LABELS[band][language]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <h2 className="font-display mt-1 text-2xl font-bold text-stone-900">
              {fmt(station.title[language])}
            </h2>
            <p className="text-sm text-stone-600">{fmt(station.subtitle[language])}</p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <HelpGuidanceButton topic="station_mission" language={language} theme="light" />
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-800 hover:bg-stone-200/70 cursor-pointer"
            >
              {fmt(MODAL_LABELS.close[language])}
            </button>
          </div>
        </div>

        {/* Visual Mission Position Stepper (Free jumping, self-paced) */}
        <MissionPositionIndicator
          theme="light"
          language={language}
          spaceLabel={station.title[language]}
          branchLabel={
            treeStep === 1
              ? language === 'ar'
                ? 'خلاصة بصرية'
                : language === 'en'
                  ? 'Visual Core'
                  : 'תמצית חזותית'
              : treeStep === 2
                ? language === 'ar'
                  ? 'الخط الزمني والسياق'
                  : language === 'en'
                    ? 'Timeline & Context'
                    : 'ציר זמן והקשר'
                : language === 'ar'
                  ? 'مهمة مركّزة'
                  : language === 'en'
                    ? 'Focused Mission'
                    : 'משימה ממוקדת'
          }
          currentStep={treeStep}
          totalSteps={3}
          completedCount={completedSubCount}
          totalCount={Math.max(subStations.length, 3)}
          onJumpToStep={setTreeStep}
          className="mt-4"
        />

        {/* Hebrew 7–11 / Under 9 Reading Support Bar (Niqqud + Read-Aloud + 3 Speeds Turtle↔Rabbit) */}
        <HebrewJuniorReadingBar
          variant="inline"
          theme="light"
          narrationId={`station_${station.id}_${ageTier}`}
          narrationText={stationNarration}
          className="mt-3"
        />

        {/* 3-Stage Structured Card Tree (Visual Core -> Timeline/Context -> Focused Mission) */}
        <StructuredCardTree
          theme="light"
          language={language}
          complexityBand={activeBand}
          accentColorHex={station.accentColorHex}
          activeStep={treeStep}
          onActiveStepChange={setTreeStep}
          initialOpenStep={1}
          visibilityBadgeKind={isDruzeStation ? 'ethical_boundary' : 'public'}
          coreSummary={
            <div className="space-y-2">
              <p className="leading-relaxed text-stone-800">{fmt(station.narrative[language])}</p>
              <blockquote
                className="rounded-lg border px-3 py-2 text-xs font-medium italic text-stone-900"
                style={{
                  borderColor: `${station.accentColorHex}55`,
                  backgroundColor: `${station.accentColorHex}14`,
                }}
              >
                „{fmt(station.unityQuote[language])}“
              </blockquote>
            </div>
          }
          contextBody={
            <>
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
                        className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-2 py-1 text-[11px] font-semibold text-amber-200 hover:bg-stone-800 cursor-pointer"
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
                  <p className="text-[11px] text-stone-500">
                    {fmt(station.musicCueLabel[language])}
                  </p>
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
                    {MODAL_LABELS.ethicalBoundaryLabel[language]}:{' '}
                    {station.ethicalBoundary[language]}
                  </p>
                  <p className="mt-0.5">{station.redLineRule[language]}</p>
                </div>
              </div>
            </>
          }
          somaticCue={resolveTieredContent(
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
          )}
          missionBody={
            <p className="text-xs leading-relaxed text-stone-700">
              {fmt(
                resolveTieredContent(
                  {
                    under_9: challenge.hint[language],
                    '9_14': challenge.prompt[language],
                    '14_plus': `${challenge.prompt[language]} — ${challenge.reflectionQuestion[language]}`,
                  },
                  activeBand,
                ),
              )}
            </p>
          }
          className="mt-4"
        />

        {/* 3 Value Sub-Stations (Origin, Symbol, Unity) */}
        {subStations.length > 0 && activeSubStation && activeSubChallenge && (
          <section className="mt-4 rounded-xl border border-stone-200 bg-white p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-stone-800">
                {MODAL_LABELS.subStationsTitle[language]}
              </p>
              <span className="text-[11px] font-bold text-emerald-700 tabular-nums">
                {completedSubCount} / {subStations.length}
              </span>
            </div>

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
                  {activeSubStation.title[language]}
                </h4>
                {completedSubStations.includes(activeSubStation.id) && (
                  <span className="text-[11px] font-bold text-emerald-700 shrink-0">
                    {MODAL_LABELS.subDone[language]}
                  </span>
                )}
              </div>
              <p className="text-xs leading-relaxed text-stone-700">
                {activeSubStation.story[language]}
              </p>
              <p className="text-[11px] text-stone-500">{activeSubStation.sourceNote[language]}</p>

              <div className="pt-2 border-t border-stone-200 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-stone-900">
                    {activeSubChallenge.prompt[language]}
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
                    {activeSubChallenge.hint[language]}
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
                        {opt.label[language]}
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
                    {activeSubOption.feedback[language]}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        <form onSubmit={handleConfirm} className="mt-5 space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-stone-900">
                {fmt(challenge.prompt[language])}
              </h3>
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="shrink-0 rounded-md bg-stone-200 px-2.5 py-1 text-xs font-medium text-stone-800 hover:bg-stone-300 cursor-pointer"
              >
                {fmt(MODAL_LABELS.hintToggle[language])}
              </button>
            </div>

            {showHint && (
              <p className="mt-2 rounded-lg border border-stone-200 bg-stone-100 p-2.5 text-xs text-stone-700">
                {fmt(challenge.hint[language])}
              </p>
            )}

            <div className="mt-3 grid gap-2.5">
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
                    {fmt(option.label[language])}
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div
                className={`mt-3 rounded-xl border p-3 text-sm ${
                  selectedOption.isUnityAligned
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-rose-300 bg-rose-50 text-rose-900'
                }`}
              >
                {fmt(selectedOption.feedback[language])}
              </div>
            )}
          </div>

          <div>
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
              rows={ageTier === 'junior' ? 2 : 3}
              value={reflection}
              onChange={(e) => handleReflectionChange(e.target.value)}
              placeholder={MODAL_LABELS.reflectionPlaceholder[language]}
              className="mt-2 w-full rounded-xl border border-stone-300 bg-white p-3 text-sm text-stone-900 focus:border-stone-700 focus:outline-none"
            />

            {/* RespectCheck Non-Aggression Engine Feedback */}
            {respectFeedback && respectFeedback.status !== 'ok' && (
              <div
                role="alert"
                className={`mt-2.5 rounded-xl border p-3 text-xs sm:text-sm space-y-1 ${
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
          </div>

          <p className="text-[11px] text-stone-500">{station.sourceNote[language]}</p>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
            <span className="text-xs font-medium text-stone-600">
              {isCompleted
                ? fmt(MODAL_LABELS.completedBadge[language])
                : fmt(UI_TRANSLATIONS.lockedGateHint[language])}
            </span>

            <button
              type="submit"
              disabled={!canConfirm}
              className="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              {fmt(MODAL_LABELS.completeButton[language])}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
