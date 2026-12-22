import { CheckCircle2, Circle, Compass, HeartHandshake, ScrollText, ShieldCheck, Wind } from 'lucide-react';
import { useState } from 'react';
import {
  loadEmbodiedProgress,
  pickSomaticAgeText,
  saveEmbodiedProgress,
  type ExtendedLearningMission,
  type SomaticConceptItem,
} from '../data/embodiedMatrix';
import type { CommunityFilterValue, PlaceId, UniversalIdeaId } from '../data/contentMatrixTypes';
import { useLiveContent } from '../hooks/LiveContentContext';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import type { AgeTier, CommunityId, LanguageCode } from '../types';
import { ShofarNarrationButton } from './ShofarNarrationButton';
import { ThematicLinkRow } from './ThematicLinkRow';

interface ExplorerEmbodiedViewProps {
  language: LanguageCode;
  ageTier: AgeTier;
  communityFilter: CommunityFilterValue;
  ideaFilter: 'all' | UniversalIdeaId;
  placeFilter: 'all' | PlaceId;
  onSelectCommunity: (c: CommunityFilterValue) => void;
  onSelectIdea: (idea: 'all' | UniversalIdeaId) => void;
  onSelectPlace: (place: 'all' | PlaceId) => void;
  onOpenTimeline: () => void;
  onOpenHallCommunity: (communityId?: CommunityId | null) => void;
  onOpenJournalOrGate: () => void;
}

const COPY = {
  bannerTitle: {
    he: 'רגעי נשימה, הקשבה ושקט — בקצב שלכם',
    ar: 'لحظات تنفس وإصغاء وهدوء — بوتيرتكم',
    en: 'Moments of Breath, Listening & Calm — At Your Own Pace',
  },
  bannerBody: {
    he: 'עצרו לרגע, נשמו עמוק ונסו תרגילים קצרים בגוף שעוזרים להקשיב לעצמנו ולאחרים. אין פסילות — כל צעד שתבחרו נספר.',
    ar: 'توقفوا للحظة، تنفسوا بهدوء وجرّبوا تمارين قصيرة تساعدنا على الإصغاء لأنفسنا وللآخرين. كل خطوة تختارونها تُحتسب.',
    en: 'Pause for a moment, take a calm breath, and try short exercises that help us listen to ourselves and to others. Every step you choose counts.',
  },
  progressLabel: {
    he: 'צעדים שנוסו',
    ar: 'خطوات مُجرَّبة',
    en: 'Steps explored',
  },
  missionsHeading: {
    he: '4 משימות חקר לבחירה',
    ar: '4 مهام استكشاف اختيارية',
    en: '4 Exploration Missions (Your Choice)',
  },
  conceptsHeading: {
    he: '8 תרגילי גוף והקשבה',
    ar: '8 تمارين للهدوء والإصغاء',
    en: '8 Calm & Listening Practices',
  },
  bodyCueLabel: { he: 'מה מרגישים בגוף', ar: 'ما نشعر به في الجسد', en: 'Notice in Your Body' },
  socialLabel: { he: 'איך זה עוזר לנו יחד', ar: 'كيف يساعدنا معاً', en: 'How It Helps Together' },
  activityLabel: { he: 'פעילות קצרה', ar: 'نشاط قصير', en: 'Short Practice' },
  levelPrefix: { he: 'שלב', ar: 'خطوة', en: 'Step' },
  done: { he: 'נוסה ✓', ar: 'تمت التجربة ✓', en: 'Tried ✓' },
  listen: { he: 'הקראה', ar: 'استماع', en: 'Listen' },
  openTimeline: { he: 'פתח את גלילת הזמן', ar: 'افتح لفافة الزمن', en: 'Open Scroll of Time' },
  openHall: { he: 'היכנס להיכל העדות', ar: 'ادخل قاعة الطوائف', en: 'Enter the Hall' },
  openConcepts: { he: 'גלול לתרגילים', ar: 'انتقل للتمارين', en: 'Jump to Practices' },
  openSeed: { he: 'שמור משפט ליומן', ar: 'احفظ جملة لليومية', en: 'Save a Line to Journal' },
  emptyConcepts: {
    he: 'אין כרטיסים המתאימים לסינון הנוכחי — לחצו על „הכל” כדי לראות את כולם.',
    ar: 'لا توجد بطاقات مطابقة للتصفية — اضغطوا «الكل» لعرض الجميع.',
    en: 'No cards match this filter — select All to view every practice.',
  },
};

export function ExplorerEmbodiedView({
  language,
  ageTier,
  communityFilter,
  ideaFilter,
  placeFilter,
  onSelectCommunity,
  onSelectIdea,
  onSelectPlace,
  onOpenTimeline,
  onOpenHallCommunity,
  onOpenJournalOrGate,
}: ExplorerEmbodiedViewProps) {
  const [progress, setProgress] = useState<Record<string, boolean>>(() => loadEmbodiedProgress());
  const { bundle } = useLiveContent();
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);

  const toggleStep = (key: string) => {
    setProgress((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      saveEmbodiedProgress(next);
      return next;
    });
  };

  const completedCount = Object.values(progress).filter(Boolean).length;

  const isJunior = ageTier === 'junior';

  const matchingConcepts = bundle.somaticConcepts.filter((c) => {
    if (communityFilter !== 'all' && c.linkedCommunityId !== communityFilter) return false;
    if (ideaFilter !== 'all' && !c.linkedIdeas.includes(ideaFilter)) return false;
    if (placeFilter !== 'all' && c.linkedPlaceId !== placeFilter) return false;
    return true;
  });

  const visibleMissions = isJunior
    ? bundle.extendedMissions.slice(0, 2)
    : bundle.extendedMissions;
  const filteredConcepts =
    isJunior && matchingConcepts.length > 4
      ? matchingConcepts.slice(0, Math.ceil(matchingConcepts.length / 2))
      : matchingConcepts;

  const handleMissionAction = (mission: ExtendedLearningMission) => {
    if (mission.targetAction === 'timeline') {
      onOpenTimeline();
    } else if (mission.targetAction === 'respect_lab') {
      onOpenHallCommunity('druze');
    } else if (mission.targetAction === 'journal_seed') {
      onOpenJournalOrGate();
    } else {
      document.getElementById('somatic-concepts-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const missionCtaLabel = (mission: ExtendedLearningMission) => {
    if (mission.targetAction === 'timeline') return COPY.openTimeline[language];
    if (mission.targetAction === 'respect_lab') return COPY.openHall[language];
    if (mission.targetAction === 'journal_seed') return COPY.openSeed[language];
    return COPY.openConcepts[language];
  };

  const missionIcon = (mission: ExtendedLearningMission) => {
    if (mission.targetAction === 'timeline') return ScrollText;
    if (mission.targetAction === 'respect_lab') return ShieldCheck;
    if (mission.targetAction === 'journal_seed') return HeartHandshake;
    return Wind;
  };

  return (
    <div className="space-y-6">
      {/* Gentle Opt-In Framing Banner */}
      <section className="rounded-2xl border border-emerald-400/30 bg-emerald-950/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <h3 className="font-display text-base sm:text-lg font-bold text-emerald-200 flex items-center gap-2">
            <Wind className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{fmt(COPY.bannerTitle[language])}</span>
          </h3>
          <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
            {fmt(COPY.bannerBody[language])}
          </p>
        </div>
        <div className="shrink-0 rounded-xl bg-slate-950/60 border border-white/12 px-4 py-2 text-center">
          <div className="text-xl font-bold text-amber-300 tabular-nums">{completedCount}</div>
          <div className="text-[11px] text-stone-300">{fmt(COPY.progressLabel[language])}</div>
        </div>
      </section>

      {/* 4 Extended Learning Missions */}
      <section className="space-y-3">
        <h3 className="text-xs sm:text-sm font-semibold text-stone-300">
          {fmt(COPY.missionsHeading[language])}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {visibleMissions.map((mission) => {
            const Icon = missionIcon(mission);
            const missionKey = `mission_${mission.id}`;
            const tried = Boolean(progress[missionKey]);
            return (
              <article
                key={mission.id}
                className="rounded-2xl bg-slate-900/75 border p-4 sm:p-5 flex flex-col justify-between gap-3"
                style={{ borderColor: tried ? '#34d39977' : `${mission.accentHex}55` }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon className="w-5 h-5 shrink-0" style={{ color: mission.accentHex }} aria-hidden="true" />
                      <h4 className="font-display text-base font-bold text-[#f8f3e8] leading-snug">
                        {fmt(mission.title[language])}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleStep(missionKey)}
                      className="text-xs font-semibold inline-flex items-center gap-1 text-stone-300 hover:text-emerald-200 cursor-pointer shrink-0"
                    >
                      {tried ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                      ) : (
                        <Circle className="w-4 h-4 text-stone-500" aria-hidden="true" />
                      )}
                      {tried && <span className="text-emerald-300">{COPY.done[language]}</span>}
                    </button>
                  </div>

                  <p className="text-xs text-emerald-200/90 leading-relaxed">
                    {fmt(mission.encouragementNote[language])}
                  </p>

                  {!isJunior && (
                    <ol className="space-y-1.5 text-xs text-stone-200 list-decimal list-inside leading-relaxed">
                      {mission.steps[language].map((step, i) => (
                        <li key={i}>{fmt(step)}</li>
                      ))}
                    </ol>
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t hairline-divider">
                  <button
                    type="button"
                    onClick={() => handleMissionAction(mission)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/90 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{fmt(missionCtaLabel(mission))}</span>
                  </button>
                  {!isJunior && (
                    <ThematicLinkRow
                      language={language}
                      communityId={mission.communityId}
                      universalIdeas={mission.universalIdeas}
                      placeId={mission.placeId}
                      onSelectCommunity={onSelectCommunity}
                      onSelectIdea={onSelectIdea}
                      onSelectPlace={onSelectPlace}
                      compact
                    />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 8 Somatic Concepts with Graduated Opt-In Levels 1-3 */}
      <section id="somatic-concepts-section" className="space-y-3">
        <h3 className="text-xs sm:text-sm font-semibold text-stone-300">
          {fmt(COPY.conceptsHeading[language])}{' '}
          <span className="tabular-nums text-amber-300">({filteredConcepts.length})</span>
        </h3>

        {filteredConcepts.length === 0 ? (
          <div className="rounded-xl border hairline-divider bg-slate-900/50 p-8 text-center text-sm text-stone-300">
            {fmt(COPY.emptyConcepts[language])}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredConcepts.map((concept: SomaticConceptItem) => {
              const friendly = fmt(pickSomaticAgeText(concept.friendlyLabel, language, ageTier));
              const activity = fmt(pickSomaticAgeText(concept.activity, language, ageTier));
              const narrationText = `${concept.title[language]}. ${friendly}. ${concept.bodyCue[language]}. ${activity}`;

              return (
                <article
                  key={concept.id}
                  className="rounded-2xl bg-slate-900/75 border hairline-divider p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-xs font-semibold" style={{ color: concept.accentHex }}>
                        {friendly}
                      </p>
                      <h4 className="font-display text-lg font-bold text-[#f8f3e8] leading-snug">
                        {fmt(concept.title[language])}
                      </h4>
                    </div>
                    <ShofarNarrationButton
                      id={`som_${concept.id}_${language}_${ageTier}`}
                      text={narrationText}
                      label={COPY.listen[language]}
                      language={language}
                      compact
                    />
                  </div>

                  <dl className="grid grid-cols-1 gap-2 text-xs leading-relaxed pt-2 border-t hairline-divider">
                    <div>
                      <dt className="font-bold text-sky-300 inline">{COPY.bodyCueLabel[language]}: </dt>
                      <dd className="text-stone-200 inline">{fmt(concept.bodyCue[language])}</dd>
                    </div>
                    {!isJunior && (
                      <div>
                        <dt className="font-bold text-emerald-300 inline">{COPY.socialLabel[language]}: </dt>
                        <dd className="text-stone-200 inline">{fmt(concept.socialLink[language])}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="font-bold text-amber-300 inline">{COPY.activityLabel[language]}: </dt>
                      <dd className="text-stone-100 inline">{activity}</dd>
                    </div>
                  </dl>

                  {/* Opt-In Graduated Levels (2 in junior, 3 in explorer) */}
                  <div
                    className={`grid grid-cols-1 gap-2 pt-1 ${
                      isJunior ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                    }`}
                  >
                    {(isJunior ? concept.optInLevels.slice(0, 2) : concept.optInLevels).map((lvl) => {
                      const key = `${concept.id}_lvl_${lvl.level}`;
                      const checked = Boolean(progress[key]);
                      return (
                        <button
                          key={lvl.level}
                          type="button"
                          onClick={() => toggleStep(key)}
                          className={`rounded-xl border p-2.5 text-start transition-colors cursor-pointer space-y-1 ${
                            checked
                              ? 'bg-emerald-950/55 border-emerald-400/55 text-emerald-100'
                              : 'bg-slate-950/55 border-white/12 text-stone-200 hover:bg-slate-800/75'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 text-[11px] font-bold">
                            <span className="tabular-nums">
                              {COPY.levelPrefix[language]} {lvl.level}
                            </span>
                            {checked ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                            ) : (
                              <Circle className="w-3.5 h-3.5 text-stone-500 shrink-0" aria-hidden="true" />
                            )}
                          </div>
                          <div className="text-[11px] font-semibold text-amber-200/95">
                            {fmt(lvl.label[language])}
                          </div>
                          {!isJunior && (
                            <p className="text-[11px] leading-snug text-stone-300">
                              {fmt(lvl.task[language])}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {!isJunior && (
                    <ThematicLinkRow
                      language={language}
                      communityId={concept.linkedCommunityId}
                      universalIdeas={concept.linkedIdeas}
                      placeId={concept.linkedPlaceId}
                      onSelectCommunity={onSelectCommunity}
                      onSelectIdea={onSelectIdea}
                      onSelectPlace={onSelectPlace}
                      compact
                    />
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
