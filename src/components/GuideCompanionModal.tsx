import { Compass, Landmark, Map as MapIcon, Navigation, Sparkles, X } from 'lucide-react';
import { useEffect } from 'react';
import { prophetVoice } from '../audio/prophetVoice';
import { VIRTUE_STATIONS } from '../data/newContent';
import { getNextThreeFaithsTarget } from '../game/progression';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { LanguageCode, StationId, ThreeFaithsStation, VirtueId } from '../types';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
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
    name: 'הַנָּבִיא הַמַּדְרִיךְ',
    role: 'מְלַוֶּה אֶתְכֶם בַּסִּיּוּר וּבַמְּשִׂימוֹת',
    accentHex: '#38bdf8',
    badgeBg: 'bg-sky-500/20 border-sky-400/50 text-sky-200',
    greeting:
      'שָׁלוֹם לָכֶם! בּוֹאוּ נֵצֵא יַחַד לְסִיּוּר בְּקֶצֶב שֶׁלָּכֶם: נַכִּיר אֲתָרִים, סִפּוּרִים וּקְהִלּוֹת, וְנַעֲצֹר לְרֶגַע שֶׁל נְשִׁימָה וְהַקְשָׁבָה. אֵין פְּסִילוֹת — כָּל צַעַד נִסְפָּר!',
    symbolLabel: '✡',
  },
  ar: {
    name: 'المرشد الحكيم',
    role: 'مرافقكم في الجولة والمهام',
    accentHex: '#2dd4bf',
    badgeBg: 'bg-teal-500/20 border-teal-400/50 text-teal-200',
    greeting:
      'أهلاً بكم! لننطلق معاً في جولة هادئة بوتيرتكم: نتعرّف إلى الأماكن والقصص والمجتمعات، ونتوقف للحظات تنفس وإصغاء. كل خطوة تُحتسب!',
    symbolLabel: '☪',
  },
  en: {
    name: 'Peace Guide',
    role: 'Your Companion on the Journey',
    accentHex: '#f59e0b',
    badgeBg: 'bg-amber-500/20 border-amber-400/50 text-amber-200',
    greeting:
      'Welcome! Let’s explore together at your own pace: discovering places, stories, and communities, and pausing for calm breathing along the way. Every step counts!',
    symbolLabel: '✦',
  },
};

const UI_COPY = {
  close: { he: 'סגירה', ar: 'إغلاق', en: 'Close' },
  listen: { he: 'שמע הדרכה', ar: 'استمع للإرشاد', en: 'Listen' },
  nextSanctuaryKicker: { he: 'התחנה המומלצת הבאה (לבחירה)', ar: 'المحطة المقترحة التالية (اختيارية)', en: 'Next Suggested Stop' },
  nextVirtueKicker: { he: 'תחנת סגולה', ar: 'محطة فضيلة', en: 'Virtue Stop' },
  gateReadyKicker: { he: 'כל האתרים הושלמו!', ar: 'اكتملت جميع المحطات!', en: 'All Stops Complete!' },
  gateReadyText: {
    he: 'שער הסיום בתוך כיפת היכל העדות מוכן! היכנסו לענות על 3 שאלות כבוד ולהדפיס את תעודת שגריר/ת אור עמים.',
    ar: 'بوابة الختام داخل قبة قاعة الطوائف جاهزة! ادخلوا للإجابة عن 3 أسئلة احترام وطباعة الشهادة.',
    en: 'The Final Gate inside the Hall dome is ready! Enter to answer 3 respect questions and print your certificate.',
  },
  goToStation: { he: 'נווט אל המקום', ar: 'انتقل إلى المكان', en: 'Navigate to Stop' },
  goToVirtue: { he: 'נווט לסגולה', ar: 'انتقل للفضيلة', en: 'Go to Virtue' },
  goToGate: { he: 'פתח שער סיום', ar: 'افتح بوابة الختام', en: 'Open Final Gate' },
  walkWithGuide: { he: 'הנחה אותי לשם', ar: 'أرشدني إلى هناك', en: 'Walk With Guide' },
  mapKicker: { he: 'מרכז הסיור, המפה וגלילת הזמן', ar: 'مركز الجولة والخريطة ولفافة الزمن', en: 'Tour Hub, Map & Scroll of Time' },
  mapDesc: {
    he: 'במרכז הסיור מחכים לכם מקורות, דמויות, כרטיסי שיח, מפה ותרגילי נשימה והקשבה. בתוך היכל העדות תמצאו גם את גלילת הזמן של 10 הקהילות.',
    ar: 'في مركز الجولة تنتظركم المصادر والشخصيات وبطاقات الحوار والخريطة وتمارين الهدوء والإصغاء. وداخل القاعة تجدون لفافة الزمن لـ10 مجتمعات.',
    en: 'Open the hub for Sources, Figures, Dialogue Cards, Map, and Calm & Listening practices. Inside the Hall waits the 10-community Scroll of Time.',
  },
  openMap: { he: 'פתח מפה ומרכז', ar: 'افتح الخريطة', en: 'Open Map & Hub' },
  openHall: { he: 'היכל העדות וציר הזמן', ar: 'القاعة ولفافة الزمن', en: 'Hall & Scroll of Time' },
  shortcutHint: {
    he: 'קיצורים: מקש G בכל מקום · מקש E כשקרובים למדריך · או לחיצת עכבר עליו',
    ar: 'اختصارات: زر G من أي مكان · زر E عند الاقتراب · أو النقر مباشرة على المرشد',
    en: 'Shortcuts: Press G anywhere · Press E when close · Or click directly on the Guide',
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
  const nextVirtue = VIRTUE_STATIONS.find((v) => !completedVirtues.includes(v.id)) ?? null;

  const narrationText = `${persona.greeting} ${
    nextTarget.kind === 'gate' ? UI_COPY.gateReadyText[language] : nextTarget.prophetLine
  }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={persona.name}
      dir={dir}
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#070c16]/76"
    >
      <div
        className={`hud-surface-strong max-w-xl w-full rounded-3xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden border border-white/15 ${
          isRtl ? 'text-right' : 'text-left'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b hairline-divider">
          <div className="flex items-center gap-3">
            <span
              className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center text-2xl shrink-0 ${persona.badgeBg}`}
              aria-hidden="true"
            >
              {persona.symbolLabel}
            </span>
            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold" style={{ color: persona.accentHex }}>
                {persona.role}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f8f3e8]">
                {persona.name}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <ShofarNarrationButton
              id={`guide_companion_${language}`}
              text={narrationText}
              label={UI_COPY.listen[language]}
              language={language}
              compact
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
          {/* Hebrew 7–11 Reading Support Bar (Niqqud + 3 Speeds Turtle↔Rabbit) */}
          <HebrewJuniorReadingBar variant="inline" theme="dark" />

          {/* Warm Greeting Speech Card */}
          <p className="rounded-2xl bg-slate-900/80 border hairline-divider p-4 text-sm sm:text-base text-stone-100 leading-relaxed">
            {fmt(persona.greeting)}
          </p>

          {/* Next Station / Gate Guidance */}
          <section
            className="rounded-2xl p-4 space-y-3 border"
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.78)',
              borderColor: `${persona.accentHex}55`,
            }}
          >
            <div className="flex items-center gap-2 text-xs font-bold" style={{ color: persona.accentHex }}>
              {nextTarget.kind === 'gate' ? (
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {nextTarget.kind === 'gate'
                  ? UI_COPY.gateReadyKicker[language]
                  : UI_COPY.nextSanctuaryKicker[language]}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#f8f3e8]">
              {fmt(nextTarget.label)}
            </h3>
            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              {fmt(nextTarget.kind === 'gate' ? UI_COPY.gateReadyText[language] : nextTarget.prophetLine)}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {nextTarget.kind === 'station' && nextTarget.threeFaithsId ? (
                <button
                  type="button"
                  onClick={() => {
                    prophetVoice.stop();
                    onNavigateToStation(nextTarget.threeFaithsId!);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.goToStation[language]}</span>
                </button>
              ) : canOpenIntegrationGate ? (
                <button
                  type="button"
                  onClick={() => {
                    prophetVoice.stop();
                    onOpenGate();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.goToGate[language]}</span>
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => {
                  prophetVoice.stop();
                  onFollowGuide();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/18 border hairline-divider text-stone-100 text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.walkWithGuide[language]}</span>
              </button>
            </div>
          </section>

          {/* Optional Next Virtue Station Reminder */}
          {nextVirtue && (
            <section className="rounded-2xl bg-slate-900/65 border hairline-divider p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <p className="text-[11px] font-bold" style={{ color: nextVirtue.colorHex }}>
                  {UI_COPY.nextVirtueKicker[language]}
                </p>
                <p className="text-sm font-bold text-[#f8f3e8] truncate">
                  {nextVirtue.title[language]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  prophetVoice.stop();
                  onNavigateToVirtue(nextVirtue.id);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-100 text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.goToVirtue[language]}</span>
              </button>
            </section>
          )}

          {/* Direct Map Guidance */}
          <section className="rounded-2xl bg-sky-500/10 border border-sky-400/30 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-200">
              <MapIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.mapKicker[language]}</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              {UI_COPY.mapDesc[language]}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => {
                  prophetVoice.stop();
                  onOpenMap();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
              >
                <MapIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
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
        <div className="px-5 py-3 border-t hairline-divider bg-slate-950/60 text-[11px] text-stone-400 text-center">
          {UI_COPY.shortcutHint[language]}
        </div>
      </div>
    </div>
  );
}
