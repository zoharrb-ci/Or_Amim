import {
  Award,
  Check,
  Compass,
  Footprints,
  Landmark,
  Lock,
  Map as MapIcon,
  Navigation,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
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
    greeting: string;
    symbolLabel: string;
  }
> = {
  he: {
    name: 'הַנָּבִיא הַמַּדְרִיךְ · סִיּוּר מֻדְרָךְ',
    role: 'מְלַוֶּה אֶתְכֶם צַעַד אַחַר צַעַד בֵּין הַמְּשִׂימוֹת',
    accentHex: '#38bdf8',
    badgeBg: 'bg-sky-500/20 border-sky-400/50 text-sky-200',
    greeting:
      'שָׁלוֹם לָכֶם! אֲנִי מַזְמִין אֶתְכֶם לְסִיּוּר מֻדְרָךְ בָּרוּר בֵּין כָּל הַמְּשִׂימוֹת — צַעַד אַחַר צַעַד וּבְקֶצֶב שֶׁלָּכֶם. אֵין פְּסִילוֹת וְכָל מְשִׂימָה מַדְלִיקָה עוֹד אוֹר בַּמַּסָּע!',
    symbolLabel: '✡',
  },
  ar: {
    name: 'المرشد الحكيم · الجولة الموجّهة',
    role: 'يرافقكم خطوة بخطوة بين جميع المهام',
    accentHex: '#2dd4bf',
    badgeBg: 'bg-teal-500/20 border-teal-400/50 text-teal-200',
    greeting:
      'أهلاً بكم! أدعوكم إلى جولة موجّهة واضحة بين جميع المهام — خطوة بخطوة وبوتيرتكم الخاصة. لا توجد نقاط سلبية، وكل مهمة تُنير خطوة جديدة في رحلتكم!',
    symbolLabel: '☪',
  },
  en: {
    name: 'Peace Guide · Guided Tour',
    role: 'Step-by-Step Companion Across Missions',
    accentHex: '#f59e0b',
    badgeBg: 'bg-amber-500/20 border-amber-400/50 text-amber-200',
    greeting:
      'Welcome! Join me for a clear, step-by-step guided tour across every mission at your own pace. There are no penalties, and every stop lights up a new part of your journey!',
    symbolLabel: '✦',
  },
};

const UI_COPY = {
  close: { he: 'סגירה', ar: 'إغلاق', en: 'Close' },
  listen: { he: 'שמע הדרכה', ar: 'استمع للإرشاد', en: 'Listen' },
  freedomTitle: {
    he: 'הבחירה תמיד בידיים שלכם — סיור מודרך או סיור עצמאי',
    ar: 'الاختيار بيدكم دائماً — جولة موجّهة أو استكشاف مستقل',
    en: 'Always Your Choice — Guided Tour or Independent Exploration',
  },
  freedomBody: {
    he: 'אפשר לצאת בכל רגע למשימות למידה וסיור עצמאי בעולם, ולחזור אל המדריך ואל הסיור המודרך מתי שרוצים (בלחיצה על סרגל ההתקדמות האנכי או על מקש G).',
    ar: 'يمكنكم في أي وقت الانطلاق لمهام تعلّم وجولة مستقلة في العالم، والعودة إلى المرشد والجولة الموجّهة متى شئتم (عبر شريط التقدّم العمودي أو مفتاح G).',
    en: 'You can head out anytime for independent learning missions and free exploration, and return to the Guide whenever you wish (via the vertical progress bar or pressing G).',
  },
  roadmapTitle: {
    he: 'מסלול הסיור המודרך — סרגל התקדמות אנכי',
    ar: 'مسار الجولة الموجّهة — شريط التقدّم العمودي',
    en: 'Guided Tour Roadmap — Vertical Progress',
  },
  recommendedBadge: { he: 'השלב המומלץ עכשיו', ar: 'الخطوة المقترحة الآن', en: 'Recommended Next' },
  completedBadge: { he: 'הושלם', ar: 'مكتمل', en: 'Completed' },
  upcomingBadge: { he: 'בהמשך המסלול', ar: 'لاحقاً في المسار', en: 'Up Next' },
  lockedBadge: { he: 'נפתח אחרי 3 תחנות', ar: 'يُفتح بعد 3 محطات', en: 'Unlocks after 3 stops' },
  startMission: { he: 'צא למשימה זו', ar: 'ابدأ هذه المهمة', en: 'Go to Mission' },
  revisitMission: { he: 'ביקור חוזר', ar: 'زيارة مجدداً', en: 'Revisit' },
  walkWithGuide: { he: 'לך אחרי המדריך', ar: 'سِر خلف المرشد', en: 'Walk With Guide' },
  virtuesTitle: { he: 'תחנות סגולה והקשבה', ar: 'محطات الفضيلة والإصغاء', en: 'Virtue & Listening Stops' },
  virtuesDesc: {
    he: '4 תחנות קצרות שמאירות את טבעות האור בהיכל העדות.',
    ar: '4 محطات قصيرة تُضيء حلقات النور في قاعة الطوائف.',
    en: '4 brief stops that light up the concentric rings inside the Hall.',
  },
  goToVirtue: { he: 'לתחנת הסגולה הבאה', ar: 'إلى محطة الفضيلة التالية', en: 'Next Virtue Stop' },
  gateTitle: { he: 'שער הסיום והתעודה', ar: 'بوابة الختام والشهادة', en: 'Final Gate & Certificate' },
  gateReadyText: {
    he: 'שער הסיום פתוח! היכנסו לענות על 3 שאלות כבוד ולהדפיס את תעודת שגריר/ת אור עמים.',
    ar: 'بوابة الختام مفتوحة! ادخلوا للإجابة عن 3 أسئلة احترام وطباعة الشهادة.',
    en: 'The Final Gate is open! Enter to answer 3 respect questions and print your certificate.',
  },
  gateLockedText: {
    he: 'השלימו 3 תחנות לפחות כדי לפתוח את שער הסיום והתעודה.',
    ar: 'أكملوا 3 محطات على الأقل لفتح بوابة الختام والشهادة.',
    en: 'Complete at least 3 sanctuary stops to unlock the Final Gate and Certificate.',
  },
  goToGate: { he: 'פתח שער סיום', ar: 'افتح بوابة الختام', en: 'Open Final Gate' },
  independentKicker: {
    he: 'רוצים לצאת לסיור ומשימות עצמאיות?',
    ar: 'هل تريدون الانطلاق في جولة ومهام مستقلة؟',
    en: 'Ready for Independent Learning & Free Exploration?',
  },
  independentDesc: {
    he: 'בחרו יעד חופשי או סגרו חלון זה כדי לשוטט בעולם בקצב שלכם — המדריך יחכה לכם כאן בכל רגע.',
    ar: 'اختاروا وجهة حرة أو أغلقوا هذه النافذة للتجول بوتيرتكم — سيبقى المرشد بانتظاركم دائماً.',
    en: 'Jump to any free-choice hub or close this window to roam at your own pace — the Guide is always one click away.',
  },
  openMap: { he: 'מפה ומרכז משימות', ar: 'الخريطة ومركز المهام', en: 'Map & Missions Hub' },
  openHall: { he: 'היכל העדות וציר הזמן', ar: 'القاعة ولفافة الزمن', en: 'Hall & Scroll of Time' },
  exploreFreelyBtn: { he: 'יציאה לסיור עצמאי בעולם', ar: 'انطلاق لجولة مستقلة', en: 'Explore World Freely' },
  shortcutHint: {
    he: 'קיצור מהיר לחזרה למדריך בכל רגע: מקש G · או לחיצה על סרגל ההתקדמות האנכי',
    ar: 'اختصار سريع للعودة إلى المرشد في أي وقت: مفتاح G · أو الضغط على شريط التقدّم العمودي',
    en: 'Quick return to the Guide anytime: Press G · or click the vertical progress bar',
  },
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
  useEffect(() => {
    return () => {
      prophetVoice.stop();
    };
  }, []);

  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);
  const dir = LANGUAGE_DIRECTION[language];
  const isRtl = dir === 'rtl';
  const persona = GUIDE_PERSONA[language];
  const nextTarget = getNextThreeFaithsTarget(completedStations, language);
  const nextVirtue =
    VIRTUE_STATIONS.find((v) => !completedVirtues.includes(v.id)) ?? VIRTUE_STATIONS[0];
  const allVirtuesDone = completedVirtues.length >= VIRTUE_STATIONS.length;

  const totalSteps = THREE_FAITHS_STATIONS.length + 2;
  const doneSteps =
    completedStations.length +
    (allVirtuesDone ? 1 : 0) +
    (canOpenIntegrationGate && completedStations.length >= 4 ? 1 : 0);
  const progressPct = Math.round((doneSteps / totalSteps) * 100);

  const narrationText = `${persona.greeting} ${UI_COPY.freedomBody[language]} ${
    nextTarget.kind === 'gate' ? UI_COPY.gateReadyText[language] : nextTarget.prophetLine
  }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={persona.name}
      dir={dir}
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#070c16]/78"
    >
      <div
        className={`hud-surface-strong max-w-2xl w-full rounded-3xl shadow-2xl max-h-[91vh] flex flex-col overflow-hidden border border-white/15 ${
          isRtl ? 'text-right' : 'text-left'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b hairline-divider">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center text-2xl shrink-0 ${persona.badgeBg}`}
              aria-hidden="true"
            >
              {persona.symbolLabel}
            </span>
            <div className="space-y-0.5 min-w-0">
              <p className="text-[11px] font-semibold truncate" style={{ color: persona.accentHex }}>
                {persona.role}
              </p>
              <h2 className="font-display text-lg sm:text-2xl font-bold text-[#f8f3e8] leading-snug">
                {persona.name}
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
            <HelpGuidanceButton
              topic="guided_tour"
              language={language}
              onOpenFullGuide={onOpenFullGuide}
            />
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

          {/* Greeting + Freedom Reminder */}
          <div className="rounded-2xl bg-slate-900/80 border hairline-divider p-4 space-y-2.5">
            <p className="text-sm sm:text-base text-stone-100 leading-relaxed">
              {fmt(persona.greeting)}
            </p>
            <div className="rounded-xl bg-emerald-500/12 border border-emerald-400/35 px-3.5 py-2.5 flex items-start gap-2.5">
              <Footprints className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5 text-xs">
                <p className="font-bold text-emerald-200">{fmt(UI_COPY.freedomTitle[language])}</p>
                <p className="text-stone-200 leading-relaxed">{fmt(UI_COPY.freedomBody[language])}</p>
              </div>
            </div>
          </div>

          {/* Guided Tour Vertical Progress Bar Across All Missions */}
          <section className="rounded-2xl bg-slate-900/72 border border-amber-400/25 p-4 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-200">
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{fmt(UI_COPY.roadmapTitle[language])}</span>
              </div>
              <span className="text-xs font-bold tabular-nums px-2.5 py-0.5 rounded-lg bg-amber-500/15 border border-amber-400/35 text-amber-200">
                {doneSteps}/{totalSteps} ({progressPct}%)
              </span>
            </div>

            <div className="relative">
              {/* Vertical rail track */}
              <div
                aria-hidden="true"
                className={`absolute top-4 bottom-4 w-1 rounded-full bg-white/12 ${
                  isRtl ? 'right-[14px]' : 'left-[14px]'
                }`}
              />
              {/* Vertical progress fill */}
              <div
                aria-hidden="true"
                className={`absolute top-4 w-1 rounded-full bg-gradient-to-b from-amber-300 via-emerald-400 to-sky-400 transition-all duration-300 ${
                  isRtl ? 'right-[14px]' : 'left-[14px]'
                }`}
                style={{ height: `calc((100% - 32px) * ${progressPct / 100})` }}
              />

              <ol className="relative space-y-2.5">
                {THREE_FAITHS_STATIONS.map((st) => {
                  const done = completedStations.includes(st.id);
                  const isRecommended =
                    nextTarget.kind === 'station' && nextTarget.threeFaithsId === st.id;
                  return (
                    <li
                      key={st.id}
                      className={`relative flex items-start gap-3 rounded-xl border p-3 transition-colors ${
                        isRecommended
                          ? 'bg-amber-500/12 border-amber-400/50'
                          : done
                            ? 'bg-emerald-500/8 border-emerald-400/25'
                            : 'bg-slate-950/55 border-white/10'
                      }`}
                    >
                      <span
                        className={`relative z-10 mt-0.5 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-extrabold shrink-0 ${
                          done
                            ? 'bg-emerald-500 border-emerald-200 text-slate-950'
                            : isRecommended
                              ? 'bg-amber-400 border-amber-100 text-slate-950 shadow-[0_0_12px_rgba(251,191,36,0.45)]'
                              : 'bg-slate-900 border-white/25 text-stone-300'
                        }`}
                      >
                        {done ? <Check className="w-4 h-4" aria-hidden="true" /> : st.order}
                      </span>

                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-[#f8f3e8]">
                            {fmt(st.title[language])}
                          </h3>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              done
                                ? 'bg-emerald-500/20 text-emerald-200'
                                : isRecommended
                                  ? 'bg-amber-400 text-slate-950'
                                  : 'bg-white/10 text-stone-300'
                            }`}
                          >
                            {done
                              ? UI_COPY.completedBadge[language]
                              : isRecommended
                                ? UI_COPY.recommendedBadge[language]
                                : UI_COPY.upcomingBadge[language]}
                          </span>
                        </div>
                        <p className="text-xs text-stone-300 leading-snug">
                          {fmt(st.subtitle[language])}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              prophetVoice.stop();
                              onNavigateToStation(st.id);
                            }}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                              isRecommended
                                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                                : 'bg-white/10 hover:bg-white/18 text-stone-100'
                            }`}
                          >
                            <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>
                              {done
                                ? UI_COPY.revisitMission[language]
                                : UI_COPY.startMission[language]}
                            </span>
                          </button>
                          {isRecommended && (
                            <button
                              type="button"
                              onClick={() => {
                                prophetVoice.stop();
                                onFollowGuide();
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-100 text-xs font-semibold cursor-pointer whitespace-nowrap"
                            >
                              <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{UI_COPY.walkWithGuide[language]}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}

                {/* Virtue Stations Step */}
                <li
                  className={`relative flex items-start gap-3 rounded-xl border p-3 ${
                    allVirtuesDone
                      ? 'bg-emerald-500/8 border-emerald-400/25'
                      : 'bg-slate-950/55 border-sky-400/25'
                  }`}
                >
                  <span
                    className={`relative z-10 mt-0.5 w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      allVirtuesDone
                        ? 'bg-emerald-500 border-emerald-200 text-slate-950'
                        : 'bg-slate-900 border-sky-400/70 text-sky-300'
                    }`}
                  >
                    {allVirtuesDone ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-[#f8f3e8]">
                        {fmt(UI_COPY.virtuesTitle[language])}
                      </h3>
                      <span className="text-[11px] font-bold tabular-nums px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-200">
                        {completedVirtues.length}/{VIRTUE_STATIONS.length}
                      </span>
                    </div>
                    <p className="text-xs text-stone-300 leading-snug">
                      {fmt(UI_COPY.virtuesDesc[language])}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        prophetVoice.stop();
                        onNavigateToVirtue(nextVirtue.id);
                      }}
                      className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-100 text-xs font-bold cursor-pointer whitespace-nowrap"
                    >
                      <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {UI_COPY.goToVirtue[language]}: {nextVirtue.title[language]}
                      </span>
                    </button>
                  </div>
                </li>

                {/* Final Gate Step */}
                <li
                  className={`relative flex items-start gap-3 rounded-xl border p-3 ${
                    canOpenIntegrationGate
                      ? 'bg-emerald-500/12 border-emerald-400/45'
                      : 'bg-slate-950/55 border-white/10'
                  }`}
                >
                  <span
                    className={`relative z-10 mt-0.5 w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      canOpenIntegrationGate
                        ? 'bg-emerald-400 border-emerald-100 text-slate-950'
                        : 'bg-slate-900 border-white/25 text-stone-400'
                    }`}
                  >
                    {canOpenIntegrationGate ? (
                      <Award className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-[#f8f3e8]">
                        {fmt(UI_COPY.gateTitle[language])}
                      </h3>
                      {!canOpenIntegrationGate && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/10 text-stone-300">
                          {UI_COPY.lockedBadge[language]}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-300 leading-snug">
                      {fmt(
                        canOpenIntegrationGate
                          ? UI_COPY.gateReadyText[language]
                          : UI_COPY.gateLockedText[language],
                      )}
                    </p>
                    {canOpenIntegrationGate && (
                      <button
                        type="button"
                        onClick={() => {
                          prophetVoice.stop();
                          onOpenGate();
                        }}
                        className="mt-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
                      >
                        <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{UI_COPY.goToGate[language]}</span>
                      </button>
                    )}
                  </div>
                </li>
              </ol>
            </div>
          </section>

          {/* Independent Exploration & Learning Options */}
          <section className="rounded-2xl bg-sky-500/10 border border-sky-400/30 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-200">
              <MapIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{fmt(UI_COPY.independentKicker[language])}</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              {fmt(UI_COPY.independentDesc[language])}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => {
                  prophetVoice.stop();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border hairline-divider text-stone-100 text-xs font-bold cursor-pointer whitespace-nowrap"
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/18 hover:bg-emerald-500/32 border border-emerald-400/40 text-emerald-100 text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Landmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.openHall[language]}</span>
              </button>
            </div>
          </section>
        </div>

        {/* Footer Shortcut Hint */}
        <div className="px-5 py-3 border-t hairline-divider bg-slate-950/60 text-[11px] text-stone-300 text-center">
          {fmt(UI_COPY.shortcutHint[language])}
        </div>
      </div>
    </div>
  );
}
