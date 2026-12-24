import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Footprints,
  Landmark,
  Lock,
  Map as MapIcon,
  Navigation,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { prophetVoice } from '../audio/prophetVoice';
import { VIRTUE_STATIONS } from '../data/newContent';
import { getNextThreeFaithsTarget } from '../game/progression';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION, THREE_FAITHS_STATIONS } from '../i18n/translations';
import type { LanguageCode, StationId, ThreeFaithsStation, VirtueId } from '../types';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
import { HelpGuidanceButton } from './HelpGuidanceButton';
import { ShofarNarrationButton } from './ShofarNarrationButton';

interface GuideCompanionModalProps {
  language: LanguageCode;
  completedStations: ReadonlyArray<StationId>;
  completedVirtues: ReadonlyArray<VirtueId>;
  canOpenIntegrationGate: boolean;
  onNavigateToStation: (stationId: ThreeFaithsStation['id']) => void;
  onNavigateToVirtue: (virtueId: VirtueId) => void;
  onOpenHall: () => void;
  onOpenGate: () => void;
  onOpenMap: () => void;
  onFollowGuide: () => void;
  onOpenFullGuide?: () => void;
  onClose: () => void;
}

const GUIDE_PERSONA: Record<
  LanguageCode,
  {
    name: string;
    role: string;
    accentHex: string;
    badgeBg: string;
    symbolLabel: string;
  }
> = {
  he: {
    name: 'הַמַּדְרִיךְ · סִיּוּר מֻדְרָךְ',
    role: 'מְלַוֶּה אֶתְכֶם צַעַד אַחַר צַעַד בֵּין הַמְּשִׂימוֹת',
    accentHex: '#38bdf8',
    badgeBg: 'bg-sky-500/20 border-sky-400/50 text-sky-200',
    symbolLabel: '✡',
  },
  ar: {
    name: 'المرشد الحكيم · الجولة الموجّهة',
    role: 'يرافقكم خطوة بخطوة بين المهام',
    accentHex: '#2dd4bf',
    badgeBg: 'bg-teal-500/20 border-teal-400/50 text-teal-200',
    symbolLabel: '☪',
  },
  en: {
    name: 'Peace Guide · Guided Tour',
    role: 'Step-by-Step Companion Across Missions',
    accentHex: '#f59e0b',
    badgeBg: 'bg-amber-500/20 border-amber-400/50 text-amber-200',
    symbolLabel: '✦',
  },
};

const UI_COPY = {
  close: { he: 'סגירה', ar: 'إغلاق', en: 'Close' },
  listen: { he: 'שמע הדרכה', ar: 'استمع', en: 'Listen' },
  nowKicker: {
    he: 'המשימה שלך עכשיו',
    ar: 'مهمتك الآن',
    en: 'Your Current Mission',
  },
  stepOf: {
    he: (cur: number, total: number) => `שלב ${cur} מתוך ${total}`,
    ar: (cur: number, total: number) => `الخطوة ${cur} من ${total}`,
    en: (cur: number, total: number) => `Step ${cur} of ${total}`,
  },
  startNow: { he: 'צא למשימה עכשיו', ar: 'ابدأ المهمة الآن', en: 'Start Mission Now' },
  walkWithGuide: { he: 'לך אחרי המדריך', ar: 'سِر خلف المرشد', en: 'Walk With Guide' },
  showAllStops: {
    he: (done: number, total: number) => `כל תחנות המסלול (${done}/${total})`,
    ar: (done: number, total: number) => `جميع محطات المسار (${done}/${total})`,
    en: (done: number, total: number) => `All Tour Stops (${done}/${total})`,
  },
  completedBadge: { he: 'הושלם', ar: 'مكتمل', en: 'Done' },
  nextBadge: { he: 'הבא', ar: 'التالي', en: 'Next' },
  lockedBadge: { he: 'נפתח אחרי 3 תחנות', ar: 'بعد 3 محطات', en: 'After 3 stops' },
  goBtn: { he: 'עבור', ar: 'انتقل', en: 'Go' },
  revisitBtn: { he: 'שוב', ar: 'مجدداً', en: 'Revisit' },
  virtuesTitle: { he: 'תחנות סגולה והקשבה', ar: 'محطات الفضيلة والإصغاء', en: 'Virtue & Listening Stops' },
  virtuesDesc: {
    he: '4 תחנות קצרות שמאירות את כיפת ההיכל.',
    ar: '4 محطات قصيرة تُضيء قبة القاعة.',
    en: '4 brief stops lighting up the Hall dome.',
  },
  gateTitle: { he: 'שער הסיום והתעודה', ar: 'بوابة الختام والشهادة', en: 'Final Gate & Certificate' },
  gateReadyText: {
    he: 'שער הסיום פתוח! היכנסו לקבלת תעודת שגריר/ת אור עמים.',
    ar: 'بوابة الختام مفتوحة! ادخلوا للحصول على الشهادة.',
    en: 'The Final Gate is open! Enter to receive your certificate.',
  },
  gateLockedText: {
    he: 'השלימו 3 תחנות כדי לפתוח את שער הסיום.',
    ar: 'أكملوا 3 محطات لفتح بوابة الختام.',
    en: 'Complete 3 stations to unlock the Final Gate.',
  },
  goToGate: { he: 'פתח שער סיום', ar: 'افتح بوابة الختام', en: 'Open Final Gate' },
  freeRowLabel: {
    he: 'רוצים לטייל חופשי?',
    ar: 'تريدون التجول بحرية؟',
    en: 'Prefer free exploration?',
  },
  openMap: { he: 'מפה', ar: 'الخريطة', en: 'Map' },
  openHall: { he: 'היכל העדות', ar: 'قاعة الطوائف', en: 'Hall' },
  exploreFreelyBtn: { he: 'טיול חופשי', ar: 'تجول حر', en: 'Explore Freely' },
};

export function GuideCompanionModal({
  language,
  completedStations,
  completedVirtues,
  canOpenIntegrationGate,
  onNavigateToStation,
  onNavigateToVirtue,
  onOpenHall,
  onOpenGate,
  onOpenMap,
  onFollowGuide,
  onOpenFullGuide,
  onClose,
}: GuideCompanionModalProps) {
  const { formatHebrew, isUnder9 } = useReadingSupport();
  const [showFullRoadmap, setShowFullRoadmap] = useState(!isUnder9);

  useEffect(() => {
    setShowFullRoadmap(!isUnder9);
  }, [isUnder9]);

  useEffect(() => {
    return () => {
      prophetVoice.stop();
    };
  }, []);

  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);
  const dir = LANGUAGE_DIRECTION[language];
  const isRtl = dir === 'rtl';
  const persona = GUIDE_PERSONA[language];
  const nextTarget = getNextThreeFaithsTarget(completedStations, language);
  const nextStation =
    nextTarget.kind === 'station' && nextTarget.threeFaithsId
      ? THREE_FAITHS_STATIONS.find((s) => s.id === nextTarget.threeFaithsId) ?? null
      : null;
  const nextVirtue =
    VIRTUE_STATIONS.find((v) => !completedVirtues.includes(v.id)) ?? VIRTUE_STATIONS[0];
  const allVirtuesDone = completedVirtues.length >= VIRTUE_STATIONS.length;

  const totalSteps = THREE_FAITHS_STATIONS.length + 2;
  const doneSteps =
    completedStations.length +
    (allVirtuesDone ? 1 : 0) +
    (canOpenIntegrationGate && completedStations.length >= 4 ? 1 : 0);
  const currentStepNumber = Math.min(totalSteps, doneSteps + 1);
  const progressPct = Math.round((doneSteps / totalSteps) * 100);

  // Determine the single primary mission spotlighted right now
  const spotlight = (() => {
    if (nextStation) {
      return {
        title: nextStation.title[language],
        description: nextStation.subtitle[language],
        ctaLabel: UI_COPY.startNow[language],
        isGate: false,
        onAction: () => {
          prophetVoice.stop();
          onNavigateToStation(nextStation.id);
        },
      };
    }
    if (canOpenIntegrationGate) {
      return {
        title: UI_COPY.gateTitle[language],
        description: UI_COPY.gateReadyText[language],
        ctaLabel: UI_COPY.goToGate[language],
        isGate: true,
        onAction: () => {
          prophetVoice.stop();
          onOpenGate();
        },
      };
    }
    return {
      title: nextVirtue.title[language],
      description: UI_COPY.virtuesDesc[language],
      ctaLabel: UI_COPY.startNow[language],
      isGate: false,
      onAction: () => {
        prophetVoice.stop();
        onNavigateToVirtue(nextVirtue.id);
      },
    };
  })();

  const narrationText = `${spotlight.title}. ${spotlight.description}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={persona.name}
      dir={dir}
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#070c16]/78"
    >
      <div
        className={`hud-surface-strong max-w-xl w-full rounded-3xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden border border-white/15 ${
          isRtl ? 'text-right' : 'text-left'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b hairline-divider">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`w-11 h-11 rounded-2xl border-2 flex items-center justify-center text-xl shrink-0 ${persona.badgeBg}`}
              aria-hidden="true"
            >
              {persona.symbolLabel}
            </span>
            <div className="space-y-0.5 min-w-0">
              <p className="text-[11px] font-semibold truncate" style={{ color: persona.accentHex }}>
                {fmt(persona.role)}
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#f8f3e8] leading-snug">
                {fmt(persona.name)}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <ShofarNarrationButton
              id={`guide_companion_${language}`}
              text={narrationText}
              label={UI_COPY.listen[language]}
              language={language}
              compact
            />
            {!isUnder9 && (
              <HelpGuidanceButton
                topic="guided_tour"
                language={language}
                onOpenFullGuide={onOpenFullGuide}
              />
            )}
            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                onClose();
              }}
              aria-label={UI_COPY.close[language]}
              className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto subtle-scroll p-5 space-y-4">
          <HebrewJuniorReadingBar variant="inline" theme="dark" />

          {/* Stage 1: Single Unmistakable Current Mission Spotlight */}
          <section className="rounded-2xl bg-amber-500/12 border-2 border-amber-400/55 p-4 sm:p-5 space-y-3.5 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-amber-200">
                {fmt(UI_COPY.nowKicker[language])}
              </span>
              <span className="font-bold tabular-nums text-stone-200">
                {UI_COPY.stepOf[language](currentStepNumber, totalSteps)} · {progressPct}%
              </span>
            </div>

            {/* Clean linear progress bar */}
            <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-300 via-emerald-400 to-sky-400 transition-[width] duration-300"
                style={{ width: `${Math.max(8, progressPct)}%` }}
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#f8f3e8]">
                {fmt(spotlight.title)}
              </h3>
              <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                {fmt(spotlight.description)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={spotlight.onAction}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-bold shadow transition-colors cursor-pointer whitespace-nowrap"
              >
                {spotlight.isGate ? (
                  <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{fmt(spotlight.ctaLabel)}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 shrink-0" aria-hidden="true" />
              </button>

              {!spotlight.isGate && (
                <button
                  type="button"
                  onClick={() => {
                    prophetVoice.stop();
                    onFollowGuide();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-100 text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{fmt(UI_COPY.walkWithGuide[language])}</span>
                </button>
              )}
            </div>
          </section>

          {/* Stage 2: Progressively Disclosed Full Tour Roadmap */}
          <section className="rounded-2xl bg-slate-900/72 border border-white/12 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowFullRoadmap((prev) => !prev)}
              aria-expanded={showFullRoadmap}
              className="w-full px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-stone-100 hover:bg-white/[0.04] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                <span>{fmt(UI_COPY.showAllStops[language](doneSteps, totalSteps))}</span>
              </span>
              {showFullRoadmap ? (
                <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
              )}
            </button>

            {showFullRoadmap && (
              <ol className="px-3.5 pb-3.5 pt-1 space-y-1.5 border-t border-white/10">
                {THREE_FAITHS_STATIONS.map((st) => {
                  const done = completedStations.includes(st.id);
                  const isRecommended = nextStation?.id === st.id;
                  return (
                    <li
                      key={st.id}
                      className={`flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2 transition-colors ${
                        isRecommended
                          ? 'bg-amber-500/12 border-amber-400/45'
                          : done
                            ? 'bg-emerald-500/8 border-emerald-400/25'
                            : 'bg-slate-950/50 border-white/8'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-full border flex items-center justify-center text-[11px] font-bold shrink-0 ${
                            done
                              ? 'bg-emerald-500 border-emerald-200 text-slate-950'
                              : isRecommended
                                ? 'bg-amber-400 border-amber-100 text-slate-950'
                                : 'bg-slate-900 border-white/25 text-stone-300'
                          }`}
                        >
                          {done ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : st.order}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-stone-100 truncate">
                          {fmt(st.title[language])}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          prophetVoice.stop();
                          onNavigateToStation(st.id);
                        }}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isRecommended
                            ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                            : 'bg-white/10 text-stone-200 hover:bg-white/18'
                        }`}
                      >
                        {done ? UI_COPY.revisitBtn[language] : UI_COPY.goBtn[language]}
                      </button>
                    </li>
                  );
                })}

                {/* Virtue Stops Compact Row */}
                <li className="flex items-center justify-between gap-2.5 rounded-xl border border-sky-400/25 bg-slate-950/50 px-3 py-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                        allVirtuesDone
                          ? 'bg-emerald-500 border-emerald-200 text-slate-950'
                          : 'bg-slate-900 border-sky-400/60 text-sky-300'
                      }`}
                    >
                      {allVirtuesDone ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                      )}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-stone-100 truncate">
                      {fmt(UI_COPY.virtuesTitle[language])}
                    </span>
                    <span className="text-[11px] font-bold tabular-nums text-sky-300 shrink-0">
                      {completedVirtues.length}/{VIRTUE_STATIONS.length}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      prophetVoice.stop();
                      onNavigateToVirtue(nextVirtue.id);
                    }}
                    className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/35 text-emerald-100 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {UI_COPY.goBtn[language]}
                  </button>
                </li>

                {/* Final Gate Compact Row */}
                <li
                  className={`flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2 ${
                    canOpenIntegrationGate
                      ? 'bg-emerald-500/12 border-emerald-400/45'
                      : 'bg-slate-950/50 border-white/8'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                        canOpenIntegrationGate
                          ? 'bg-emerald-400 border-emerald-100 text-slate-950'
                          : 'bg-slate-900 border-white/25 text-stone-400'
                      }`}
                    >
                      {canOpenIntegrationGate ? (
                        <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Lock className="w-3 h-3" aria-hidden="true" />
                      )}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-stone-100 truncate">
                      {fmt(UI_COPY.gateTitle[language])}
                    </span>
                  </div>
                  {canOpenIntegrationGate ? (
                    <button
                      type="button"
                      onClick={() => {
                        prophetVoice.stop();
                        onOpenGate();
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {UI_COPY.goToGate[language]}
                    </button>
                  ) : (
                    <span className="text-[11px] font-medium text-stone-400 whitespace-nowrap shrink-0">
                      {UI_COPY.lockedBadge[language]}
                    </span>
                  )}
                </li>
              </ol>
            )}
          </section>
        </div>

        {/* Calm Compact Footer for Free Exploration */}
        <div className="px-5 py-3 border-t hairline-divider bg-slate-950/65 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-stone-300 font-medium">
            {fmt(UI_COPY.freeRowLabel[language])}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                onClose();
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-stone-100 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <Footprints className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.exploreFreelyBtn[language]}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                onOpenMap();
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/35 text-sky-100 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <MapIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.openMap[language]}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                onOpenHall();
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/18 hover:bg-emerald-500/30 border border-emerald-400/35 text-emerald-100 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <Landmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.openHall[language]}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
