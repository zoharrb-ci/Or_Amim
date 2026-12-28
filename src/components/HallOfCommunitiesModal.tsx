import { useEffect, useState } from 'react';
import {
  Award,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  Clock,
  Compass,
  History,
  MapPin,
  MessageCircle,
  Music2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import { BIBLICAL_CHARACTERS } from '../data/biblicalCharacters';
import {
  COMPENDIUM_CHARACTERS,
  FUTURE_EXPANSION_COMMUNITIES,
  HALL_COMMUNITIES,
} from '../data/communitiesAndCharacters';
import { HISTORICAL_FIGURES_18 } from '../data/historicalFigures18';
import {
  COMMUNITY_SYMBOL_MISSIONS,
  getSymbolMissionsForCommunity,
} from '../data/newContent';
import { useLiveContent } from '../hooks/LiveContentContext';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import { normalizeComplexityBand } from '../game/complexity';
import type {
  AgeTier,
  CommunityId,
  CommunityProfile,
  ComplexityBand,
  LanguageCode,
  LastTreePosition,
  TimelineEra,
} from '../types';
import { HERITAGE_LINKS_BY_COMMUNITY } from '../data/heritageLinks';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
import { HelpGuidanceButton } from './HelpGuidanceButton';
import { HeritageLinksList } from './HeritageLinksList';
import { MissionPositionIndicator } from './MissionPositionIndicator';
import { StructuredCardTree, type TreeStepIndex } from './StructuredCardTree';
import { TimelineParchmentScroll } from './TimelineParchmentScroll';

type HallMainView = 'circle' | 'timeline' | 'symbols';
type HallSubTab = 'dialogue' | 'community' | 'tour';

interface HallOfCommunitiesModalProps {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  selectedTourIds: string[];
  initialCommunityId?: CommunityId | null;
  initialMainView?: HallMainView;
  completedSymbolMissions?: Record<string, boolean>;
  onCompleteSymbolMission?: (missionId: string) => void;
  onTreePositionChange?: (pos: LastTreePosition) => void;
  onToggleTour: (tourId: string) => void;
  onPlayMusicCue: (communityId: CommunityId) => void;
  onOpenCompendiumForCommunity: (communityId: CommunityId) => void;
  onOpenEmbodied?: () => void;
  onClose: () => void;
}

const HALL_COPY = {
  title: {
    he: 'היכל העדות — מעגל השיחה',
    ar: 'قاعة الطوائف — دائرة اللقاء',
    en: 'Hall of Communities — Circle of Meeting',
  },
  subtitle: {
    he: 'יושבים יחד במעגל סביב אבן־המרכז של „אריג האור”. בחרו נציג או נציגה להקשיב לסיפור, להכיר את הקהילה ולשמור הצעה לביקור.',
    ar: 'نجلس معاً في دائرة حول حجر «نسيج النور». اختاروا ممثلاً للاستماع إلى القصة والتعرّف على المجتمع وحفظ اقتراح زيارة.',
    en: 'Everyone sits together around the center stone of the Fabric of Light. Choose a representative to hear their story, learn about their community, and save a visit idea.',
  },
  centerStone: {
    he: 'אריג האור',
    ar: 'نسيج النور',
    en: 'Fabric of Light',
  },
  tabs: {
    dialogue: { he: 'שיחה עם הנציג', ar: 'لقاء مع الممثل', en: 'Meet & Talk' },
    community: { he: 'כרטיסיית העדה', ar: 'بطاقة المجتمع', en: 'Community Card' },
    tour: { he: 'הצעה לביקור', ar: 'اقتراح زيارة', en: 'Visit Idea' },
  },
  attireLabel: { he: 'לבוש ומאפיינים', ar: 'اللباس والطابع', en: 'Attire & Style' },
  musicCueLabel: { he: 'מנגינה מייצגת', ar: 'الموسيقى المعبّرة', en: 'Traditional Melody' },
  playCue: { he: 'השמע מנגינה', ar: 'تشغيل اللحن', en: 'Play Melody' },
  valuesLabel: { he: 'ערכים חשובים', ar: 'القيم الأساسية', en: 'Key Values' },
  boundariesLabel: { he: 'כללי כבוד בביקור', ar: 'قواعد الاحترام في الزيارة', en: 'Respectful Visit Rules' },
  redLineLabel: { he: 'חשוב לזכור ולכבד', ar: 'مهم أن نتذكّر ونحترم', en: 'Important to Respect' },
  hospitalityLabel: { he: 'אירוח ומאכלים מסורתיים', ar: 'الضيافة والأطعمة التراثية', en: 'Hospitality & Traditional Foods' },
  etiquetteLabel: { he: 'כללי התנהגות מכבדים בביקור', ar: 'آداب الزيارة المحترمة', en: 'Respectful Visit Etiquette' },
  accessibilityLabel: { he: 'נגישות ומידע מעשי', ar: 'إمكانية الوصول ومعلومات عملية', en: 'Accessibility & Practical Note' },
  verificationBadge: {
    he: 'יש לאמת שעות פתיחה ונגישות לפני הסיור',
    ar: 'يُرجى التحقق من ساعات الزيارة وإمكانية الوصول مسبقاً',
    en: 'Verify visiting hours & accessibility before departure',
  },
  reflectionLabel: { he: 'שאלת התבוננות לסיור', ar: 'سؤال تأمل للزيارة', en: 'Site Reflection Prompt' },
  saveTour: { he: 'שמור הצעת סיור ליומן ה־PDF', ar: 'حفظ اقتراح الزيارة في سجل PDF', en: 'Save Tour to PDF Journal' },
  savedTour: { he: 'נשמר ליומן הסיורים (לחץ להסרה)', ar: 'محفوظ في سجل الزيارات (اضغط للإزالة)', en: 'Saved to Tour Journal (click to remove)' },
  openFigures: { he: 'לדמויות העדה במאגר', ar: 'استعراض شخصيات المجتمع', en: 'Explore Community Figures' },
  futureTitle: {
    he: 'קהילות ומיעוטים נוספים להרחבות עתידיות:',
    ar: 'مجتمعات وأقليات إضافية للتوسعات المستقبلية:',
    en: 'Additional communities planned for future expansion:',
  },
  minutesUnit: { he: 'דק׳', ar: 'دقيقة', en: 'min' },
  close: { he: 'סגור', ar: 'إغلاق', en: 'Close' },
  mainViews: {
    circle: { he: 'מעגל הקהילות', ar: 'دائرة المجتمعات', en: 'Communities Circle' },
    timeline: { he: 'ציר הזמן (לפנה״ס ← לספירה)', ar: 'الخط الزمني (ق.م ← م)', en: 'Timeline (BCE → CE)' },
    symbols: { he: 'משימות 21 הסמלים (7×3)', ar: 'مهام الرموز الـ21 (7×3)', en: '21 Symbol Missions (7×3)' },
  },
  eras: {
    all: { he: 'הכל', ar: 'الكل', en: 'All Eras' },
    bce: { he: 'עת עתיקה (לפנה״ס)', ar: 'العصور القديمة (ق.م)', en: 'Ancient (BCE)' },
    byzantine_islamic: { he: 'ביזנטי־אסלאמי', ar: 'بيزنطي وإسلامي', en: 'Byzantine–Islamic' },
    modern: { he: 'עת חדשה', ar: 'العصر الحديث', en: 'Modern Era' },
  },
  traditionalBadge: {
    he: 'מסורת וזיכרון',
    ar: 'تراث وذاكرة',
    en: 'Traditional Framing',
  },
  historicalBadge: {
    he: 'תיעוד היסטורי',
    ar: 'توثيق تاريخي',
    en: 'Historical Record',
  },
  missionDone: {
    he: 'סמל הושלם',
    ar: 'أُنجز الرمز',
    en: 'Symbol Completed',
  },
  timelineNote: {
    he: 'גללו מהעת העתיקה ועד היום כדי לגלות את התחנות המרכזיות בסיפור של הקהילות.',
    ar: 'مرروا من العصور القديمة حتى اليوم لاكتشاف المحطات الرئيسية في قصص المجتمعات.',
    en: 'Scroll from ancient times to today to explore key moments in each community’s story.',
  },
};

function CommunityCardView({
  community,
  language,
}: {
  community: CommunityProfile;
  language: LanguageCode;
}) {
  const isDruze = community.id === 'druze';
  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-2">
        <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{HALL_COPY.valuesLabel[language]}</span>
        </p>
        <div className="flex flex-wrap gap-1.5">
          {community.values.map((val, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-xs text-stone-100 font-medium"
            >
              {val[language]}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-1.5">
        <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
          <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{HALL_COPY.hospitalityLabel[language]}</span>
        </p>
        <p className="text-sm text-stone-200 leading-relaxed">{community.hospitalityFood[language]}</p>
      </div>

      <div className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-1.5">
        <p className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{HALL_COPY.boundariesLabel[language]}</span>
        </p>
        <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
          {community.boundariesNote[language]}
        </p>
      </div>

      <div
        className={`rounded-xl p-3.5 border space-y-1.5 ${
          isDruze
            ? 'bg-emerald-950/50 border-emerald-400/40'
            : 'bg-amber-500/[0.08] border-amber-400/30'
        }`}
      >
        <p
          className={`text-xs font-bold flex items-center gap-1.5 ${
            isDruze ? 'text-emerald-200' : 'text-amber-200'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{HALL_COPY.redLineLabel[language]}</span>
        </p>
        <p className="text-xs sm:text-sm text-stone-100 leading-relaxed">
          {community.redLineRule[language]}
        </p>
      </div>

      <HeritageLinksList
        links={HERITAGE_LINKS_BY_COMMUNITY[community.id] ?? []}
        language={language}
        theme="dark"
        showDruzePublicNote={isDruze}
      />
    </div>
  );
}

function TourProposalCard({
  community,
  language,
  isSaved,
  onToggleTour,
}: {
  community: CommunityProfile;
  language: LanguageCode;
  isSaved: boolean;
  onToggleTour: (tourId: string) => void;
}) {
  const { tourProposal } = community;
  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-white/[0.05] border border-white/12 p-4 space-y-2.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h4 className="text-base font-bold text-stone-100 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
              <span>{tourProposal.siteName[language]}</span>
            </h4>
            <p className="text-xs text-stone-300 mt-0.5 flex flex-wrap items-center gap-2">
              <span>{tourProposal.region[language]}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {tourProposal.durationMinutes} {HALL_COPY.minutesUnit[language]}
              </span>
            </p>
          </div>
          {tourProposal.requiresVerification && (
            <span className="px-2 py-1 rounded-md bg-amber-500/15 border border-amber-400/35 text-[11px] font-semibold text-amber-200">
              {HALL_COPY.verificationBadge[language]}
            </span>
          )}
        </div>

        <div className="rounded-lg bg-slate-950/60 border border-white/10 p-3 space-y-1">
          <p className="text-[11px] font-bold text-sky-300">{HALL_COPY.accessibilityLabel[language]}</p>
          <p className="text-xs text-stone-200 leading-relaxed">
            {tourProposal.accessibilityNote[language]}
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-bold text-amber-300">{HALL_COPY.etiquetteLabel[language]}</p>
          <ul className="space-y-1 text-xs text-stone-200">
            {tourProposal.etiquetteRules.map((rule, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-amber-300 mt-0.5">•</span>
                <span>{rule[language]}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg bg-amber-500/10 border border-amber-400/25 p-3 space-y-1">
          <p className="text-[11px] font-bold text-amber-200">{HALL_COPY.reflectionLabel[language]}</p>
          <p className="text-xs sm:text-sm text-stone-100 leading-relaxed">
            {tourProposal.reflectionPrompt[language]}
          </p>
        </div>

        <HeritageLinksList
          links={HERITAGE_LINKS_BY_COMMUNITY[community.id] ?? []}
          language={language}
          theme="dark"
          compact
          showDruzePublicNote={community.id === 'druze'}
        />

        <button
          type="button"
          onClick={() => onToggleTour(tourProposal.id)}
          className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            isSaved
              ? 'bg-emerald-500/20 border border-emerald-400/45 text-emerald-100 hover:bg-emerald-500/30'
              : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
          }`}
        >
          {isSaved ? (
            <>
              <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
              <span>{HALL_COPY.savedTour[language]}</span>
            </>
          ) : (
            <>
              <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
              <span>{HALL_COPY.saveTour[language]}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function HallOfCommunitiesModal({
  language,
  ageTier,
  complexityBand: complexityBandProp,
  selectedTourIds,
  initialCommunityId = null,
  initialMainView = 'circle',
  completedSymbolMissions = {},
  onCompleteSymbolMission,
  onTreePositionChange,
  onToggleTour,
  onPlayMusicCue,
  onOpenCompendiumForCommunity,
  onOpenEmbodied,
  onClose,
}: HallOfCommunitiesModalProps) {
  const { bundle } = useLiveContent();
  const direction = LANGUAGE_DIRECTION[language];
  const activeBand = complexityBandProp ?? normalizeComplexityBand(ageTier);
  const [mainView, setMainView] = useState<HallMainView>(initialMainView);
  const [selectedId, setSelectedId] = useState<CommunityId>(
    initialCommunityId && HALL_COMMUNITIES.some((c) => c.id === initialCommunityId)
      ? initialCommunityId
      : 'judaism',
  );
  const [subTab, setSubTab] = useState<HallSubTab>('dialogue');
  const [treeStep, setTreeStep] = useState<TreeStepIndex>(1);
  const [eraFilter, setEraFilter] = useState<'all' | TimelineEra>('all');
  const [symbolAnswers, setSymbolAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    setMainView(initialMainView);
  }, [initialMainView]);

  useEffect(() => {
    if (initialCommunityId && HALL_COMMUNITIES.some((c) => c.id === initialCommunityId)) {
      setSelectedId(initialCommunityId);
    }
  }, [initialCommunityId]);

  const activeCommunity =
    HALL_COMMUNITIES.find((c) => c.id === selectedId) ?? HALL_COMMUNITIES[0];

  useEffect(() => {
    if (!onTreePositionChange) return;
    onTreePositionChange({
      spaceLabel: HALL_COPY.title[language],
      branchLabel: activeCommunity.name[language],
      stepIndex: treeStep,
      totalSteps: 3,
      updatedAt: Date.now(),
    });
  }, [activeCommunity, treeStep, language, onTreePositionChange]);
  const compendiumCountForCommunity =
    COMPENDIUM_CHARACTERS.filter((ch) => ch.communityId === activeCommunity.id).length +
    HISTORICAL_FIGURES_18.filter((ch) => ch.religion === activeCommunity.id).length +
    (activeCommunity.id === 'judaism' ? BIBLICAL_CHARACTERS.length : 0);
  const isTourSaved = selectedTourIds.includes(activeCommunity.tourProposal.id);
  const totalSymbolsCompleted = COMMUNITY_SYMBOL_MISSIONS.filter(
    (m) => completedSymbolMissions[m.id],
  ).length;
  const filteredTimeline = bundle.timelineMilestones.filter(
    (m) => eraFilter === 'all' || m.era === eraFilter,
  ).sort((a, b) => a.yearSort - b.yearSort);
  const activeCommunityMissions = getSymbolMissionsForCommunity(activeCommunity.id);

  return (
    <div
      dir={direction}
      className="no-print fixed inset-0 z-40 bg-[#070c16]/82 flex items-center justify-center p-2.5 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hall-communities-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`hud-surface-strong w-full ${
          mainView === 'timeline' ? 'max-w-6xl' : 'max-w-4xl'
        } max-h-[92vh] rounded-2xl border border-amber-400/30 shadow-2xl flex flex-col overflow-hidden transition-[max-width] duration-200`}
      >
        {/* Header */}
        <header className="px-4 sm:px-6 pt-4 pb-3 border-b hairline-divider flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2
              id="hall-communities-title"
              className="font-display text-lg sm:text-2xl font-bold text-amber-200 flex items-center gap-2"
            >
              <Users className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
              <span>{HALL_COPY.title[language]}</span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 mt-0.5 leading-relaxed">
              {HALL_COPY.subtitle[language]}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {language === 'en' && (
              <EnglishCefrSelector variant="badge" theme="dark" />
            )}
            <HelpGuidanceButton
              topic={mainView === 'timeline' ? 'timeline_scroll' : 'hall_communities'}
              language={language}
            />
            <button
              type="button"
              onClick={onClose}
              aria-label={HALL_COPY.close[language]}
              className="p-2 rounded-xl text-stone-300 hover:bg-white/10 hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Top-Level Main View Tabs */}
        <div className="px-4 sm:px-6 py-2.5 border-b hairline-divider bg-slate-950/60 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.05] border hairline-divider">
            <button
              type="button"
              onClick={() => setMainView('circle')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                mainView === 'circle'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{HALL_COPY.mainViews.circle[language]}</span>
            </button>
            <button
              type="button"
              onClick={() => setMainView('timeline')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                mainView === 'timeline'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <History className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{HALL_COPY.mainViews.timeline[language]}</span>
            </button>
            <button
              type="button"
              onClick={() => setMainView('symbols')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                mainView === 'symbols'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{HALL_COPY.mainViews.symbols[language]}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950/25 tabular-nums">
                {totalSymbolsCompleted}/{COMMUNITY_SYMBOL_MISSIONS.length}
              </span>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto subtle-scroll p-4 sm:p-6 space-y-5">
          <HebrewJuniorReadingBar variant="inline" theme="dark" />
          {mainView === 'circle' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Non-Hierarchical Circular Seating Diagram (Equal Radius) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                dir="ltr"
                data-dir-lock="true"
                className="relative w-[290px] h-[290px] sm:w-[320px] sm:h-[320px] rounded-full border border-amber-400/25 bg-[#0c1424] shadow-inner flex items-center justify-center"
              >
                {/* Decorative inner ring */}
                <div className="w-[180px] h-[180px] rounded-full border border-dashed border-amber-300/25 pointer-events-none" />

                {/* Open Center Stone — Fabric of Light */}
                <div
                  dir={direction}
                  className="absolute inset-0 m-auto w-24 h-24 rounded-full bg-amber-500/15 border border-amber-300/50 flex flex-col items-center justify-center text-center p-2 shadow-lg"
                >
                  <Compass className="w-5 h-5 text-amber-200 mb-0.5" aria-hidden="true" />
                  <span className="text-[11px] font-bold text-amber-100 leading-tight">
                    {HALL_COPY.centerStone[language]}
                  </span>
                </div>

                {/* 7 Community Seats placed evenly at equal radius (no hierarchy) */}
                {HALL_COMMUNITIES.map((community, idx) => {
                  const angle = (idx / HALL_COMMUNITIES.length) * Math.PI * 2 - Math.PI / 2;
                  const radiusPct = 38.5;
                  const leftPct = 50 + Math.cos(angle) * radiusPct;
                  const topPct = 50 + Math.sin(angle) * radiusPct;
                  const isActive = community.id === activeCommunity.id;
                  const hasSavedTour = selectedTourIds.includes(community.tourProposal.id);

                  return (
                    <button
                      key={community.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(community.id);
                        onPlayMusicCue(community.id);
                      }}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        borderColor: isActive ? community.accentColorHex : undefined,
                      }}
                      className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition-all cursor-pointer shadow-md flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-slate-900 text-white scale-105 ring-2 ring-amber-300/60 z-10'
                          : 'bg-slate-950/90 border-white/15 text-stone-200 hover:bg-slate-800'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: community.accentColorHex }}
                      />
                      <span dir={direction} className="whitespace-nowrap">
                        {community.name[language]}
                      </span>
                      {hasSavedTour && (
                        <span className="text-emerald-300 text-[10px]" aria-hidden="true">
                          ✦
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Compact mobile/accessible quick strip */}
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {HALL_COMMUNITIES.map((community) => {
                  const isActive = community.id === activeCommunity.id;
                  return (
                    <button
                      key={community.id}
                      type="button"
                      onClick={() => setSelectedId(community.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-amber-500 text-slate-950 border-amber-300'
                          : 'bg-white/[0.04] border-white/10 text-stone-300 hover:text-white'
                      }`}
                    >
                      {community.name[language]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Community Detail Column */}
            <div className="lg:col-span-7 space-y-3.5">
              {/* Representative Banner */}
              <div
                className="rounded-2xl p-4 border bg-slate-950/75"
                style={{ borderColor: `${activeCommunity.accentColorHex}77` }}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-bold text-slate-950 mb-1.5"
                      style={{ backgroundColor: activeCommunity.accentColorHex }}
                    >
                      {activeCommunity.name[language]}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-stone-100">
                      {activeCommunity.representativeTitle[language]}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onPlayMusicCue(activeCommunity.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-200 hover:bg-amber-500/25 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Music2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{HALL_COPY.playCue[language]}</span>
                  </button>
                </div>

                {/* Sub-tabs (2 in junior, 3 in explorer) */}
                <div
                  className={`mt-3 grid gap-1.5 p-1 rounded-xl bg-white/[0.05] border hairline-divider ${
                    ageTier === 'junior' ? 'grid-cols-2' : 'grid-cols-3'
                  }`}
                >
                  {(
                    ageTier === 'junior'
                      ? (['dialogue', 'community'] as HallSubTab[])
                      : (['dialogue', 'community', 'tour'] as HallSubTab[])
                  ).map((tabKey) => (
                    <button
                      key={tabKey}
                      type="button"
                      onClick={() => setSubTab(tabKey)}
                      className={`py-2 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        subTab === tabKey
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-stone-300 hover:text-white'
                      }`}
                    >
                      {HALL_COPY.tabs[tabKey][language]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sub-tab Body */}
              {subTab === 'dialogue' && (
                <div className="space-y-3">
                  <MissionPositionIndicator
                    language={language}
                    spaceLabel={activeCommunity.name[language]}
                    branchLabel={HALL_COPY.tabs.dialogue[language]}
                    currentStep={treeStep}
                    totalSteps={3}
                    completedCount={totalSymbolsCompleted}
                    totalCount={COMMUNITY_SYMBOL_MISSIONS.length}
                    onJumpToStep={setTreeStep}
                  />

                  <StructuredCardTree
                    language={language}
                    complexityBand={activeBand}
                    accentColorHex={activeCommunity.accentColorHex}
                    activeStep={treeStep}
                    onActiveStepChange={setTreeStep}
                    initialOpenStep={1}
                    visibilityBadgeKind={
                      activeCommunity.id === 'druze' ? 'ethical_boundary' : 'public'
                    }
                    coreSummary={
                      <blockquote className="text-sm sm:text-base text-stone-100 leading-relaxed font-medium">
                        „{activeCommunity.openingQuote[language]}”
                      </blockquote>
                    }
                    contextBody={
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-xl bg-white/[0.04] border hairline-divider p-3 space-y-1">
                          <p className="text-[11px] font-bold text-amber-300">
                            {HALL_COPY.attireLabel[language]}
                          </p>
                          <p className="text-xs text-stone-200 leading-relaxed">
                            {activeCommunity.attireAndTraits[language]}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/[0.04] border hairline-divider p-3 space-y-1">
                          <p className="text-[11px] font-bold text-sky-300">
                            {HALL_COPY.musicCueLabel[language]}
                          </p>
                          <p className="text-xs text-stone-200 leading-relaxed">
                            {activeCommunity.musicCue[language]}
                          </p>
                        </div>
                        <div className="sm:col-span-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3 text-xs text-emerald-100">
                          {activeCommunity.redLineRule[language]}
                        </div>
                      </div>
                    }
                    missionBody={
                      <div className="space-y-2">
                        <p className="text-xs sm:text-sm text-stone-100 leading-relaxed">
                          {activeCommunity.tourProposal.reflectionPrompt[language]}
                        </p>
                        {compendiumCountForCommunity > 0 && (
                          <button
                            type="button"
                            onClick={() => onOpenCompendiumForCommunity(activeCommunity.id)}
                            className="w-full py-2.5 px-4 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 text-amber-200 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                          >
                            {HALL_COPY.openFigures[language]} ({compendiumCountForCommunity})
                          </button>
                        )}
                      </div>
                    }
                  />
                </div>
              )}

              {subTab === 'community' && (
                <CommunityCardView community={activeCommunity} language={language} />
              )}

              {subTab === 'tour' && (
                <TourProposalCard
                  community={activeCommunity}
                  language={language}
                  isSaved={isTourSaved}
                  onToggleTour={onToggleTour}
                />
              )}
            </div>
          </div>
          )}

          {mainView === 'timeline' && (
            <TimelineParchmentScroll
              language={language}
              ageTier={ageTier}
              complexityBand={activeBand}
              milestones={filteredTimeline}
              eraFilter={eraFilter}
              onEraFilterChange={setEraFilter}
              onExploreSomaticConcept={onOpenEmbodied ? () => onOpenEmbodied() : undefined}
              labels={{
                note: HALL_COPY.timelineNote[language],
                eras: {
                  all: HALL_COPY.eras.all[language],
                  bce: HALL_COPY.eras.bce[language],
                  byzantine_islamic: HALL_COPY.eras.byzantine_islamic[language],
                  modern: HALL_COPY.eras.modern[language],
                },
                traditionalBadge: HALL_COPY.traditionalBadge[language],
                historicalBadge: HALL_COPY.historicalBadge[language],
              }}
            />
          )}

          {mainView === 'symbols' && (
            <section className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {HALL_COMMUNITIES.map((community) => {
                  const isActive = community.id === activeCommunity.id;
                  const commMissions = getSymbolMissionsForCommunity(community.id);
                  const commDone = commMissions.filter((m) => completedSymbolMissions[m.id]).length;
                  return (
                    <button
                      key={community.id}
                      type="button"
                      onClick={() => setSelectedId(community.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-amber-500 text-slate-950 border-amber-300'
                          : 'bg-white/[0.05] text-stone-200 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: isActive ? '#0f172a' : community.accentColorHex }}
                      />
                      <span>{community.name[language]}</span>
                      <span className="text-[10px] opacity-80 tabular-nums">
                        {commDone}/{commMissions.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {activeCommunityMissions.map((mission) => {
                  const ch = mission.challenges[ageTier];
                  const pickedId = symbolAnswers[mission.id];
                  const pickedOpt = ch.options.find((o) => o.id === pickedId);
                  const isDone = Boolean(completedSymbolMissions[mission.id]);
                  return (
                    <article
                      key={mission.id}
                      className="rounded-2xl bg-white/[0.04] border p-4 space-y-3"
                      style={{
                        borderColor: isDone ? '#34d39977' : `${activeCommunity.accentColorHex}55`,
                      }}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <span
                            className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold text-slate-950 mb-1"
                            style={{ backgroundColor: activeCommunity.accentColorHex }}
                          >
                            {mission.symbolOrder}/3 · {mission.valueLabel[language]}
                          </span>
                          <h4 className="text-base font-bold text-stone-100">
                            {mission.symbolName[language]}
                          </h4>
                          <p className="text-xs text-stone-300 mt-0.5 leading-relaxed">
                            {mission.publicMeaning[language]}
                          </p>
                        </div>
                        {isDone && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{HALL_COPY.missionDone[language]}</span>
                          </span>
                        )}
                      </div>

                      <div className="rounded-xl bg-slate-950/60 border border-white/10 p-3 space-y-2">
                        <p className="text-xs sm:text-sm font-semibold text-amber-100">
                          {ch.prompt[language]}
                        </p>
                        <div className="grid gap-1.5">
                          {ch.options.map((opt) => {
                            const selected = pickedId === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  setSymbolAnswers((prev) => ({ ...prev, [mission.id]: opt.id }));
                                  if (opt.isUnityAligned) {
                                    onCompleteSymbolMission?.(mission.id);
                                  }
                                }}
                                className={`w-full rounded-lg border px-3 py-2 text-start text-xs font-medium transition cursor-pointer ${
                                  selected
                                    ? 'bg-amber-500 text-slate-950 border-amber-300 font-bold'
                                    : 'bg-white/[0.04] border-white/15 text-stone-200 hover:bg-white/10'
                                }`}
                              >
                                {opt.label[language]}
                              </button>
                            );
                          })}
                        </div>
                        {pickedOpt && (
                          <p
                            className={`rounded-lg border px-3 py-2 text-xs ${
                              pickedOpt.isUnityAligned
                                ? 'bg-emerald-950/60 border-emerald-400/40 text-emerald-100'
                                : 'bg-rose-950/60 border-rose-400/40 text-rose-100'
                            }`}
                          >
                            {pickedOpt.feedback[language]}
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Future Expansion Communities Footer */}
          <section className="rounded-xl bg-slate-950/60 border hairline-divider p-3.5 space-y-2">
            <p className="text-xs font-bold text-stone-300">{HALL_COPY.futureTitle[language]}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {FUTURE_EXPANSION_COMMUNITIES.map((item) => {
                const links = HERITAGE_LINKS_BY_COMMUNITY[item.id] ?? [];
                return (
                  <div
                    key={item.id}
                    className="rounded-lg bg-white/[0.03] border border-white/10 px-3 py-2 space-y-1.5"
                  >
                    <p className="text-xs font-bold text-amber-200">{item.name[language]}</p>
                    <p className="text-[11px] text-stone-400 mt-0.5 leading-snug">
                      {item.note[language]}
                    </p>
                    {links.length > 0 && (
                      <div className="pt-1 flex flex-col gap-1">
                        {links.map((link) => (
                          <a
                            key={link.id}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-semibold text-sky-300 hover:text-amber-200 underline underline-offset-2 leading-snug"
                          >
                            {link.shortLabel[language]} ({link.sourceLang.toUpperCase()})
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
