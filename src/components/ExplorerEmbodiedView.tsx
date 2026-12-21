import { CheckCircle2, Circle, Compass, HeartHandshake, ScrollText, ShieldCheck, Wind } from 'lucide-react';
import { useState } from 'react';
import {
  EXTENDED_LEARNING_MISSIONS,
  loadEmbodiedProgress,
  pickSomaticAgeText,
  saveEmbodiedProgress,
  SOMATIC_CONCEPTS,
  type ExtendedLearningMission,
  type SomaticConceptItem,
} from '../data/embodiedMatrix';
import type { CommunityFilterValue, PlaceId, UniversalIdeaId } from '../data/contentMatrixTypes';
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
    he: 'למידה מעוגנת גוף — בקצב שלך, ללא לחץ וללא פסילות',
    ar: 'التعلّم الجسدي — بوتيرتك، دون ضغط ودون أخطاء',
    en: 'Embodied Learning — At Your Own Pace, No Pressure',
  },
  bannerBody: {
    he: 'המטרה כפולה: להכיר את המסורת בחיבור הערכי והדיאלוגי, ולחוש אותה דרך הגוף (האטה, קרקוע, התכווננות וגבולות). כל צעד שתבחרו נספר כהתקדמות.',
    ar: 'الهدف مزدوج: فهم التراث عبر القيم والحوار، وتجسيده بهدوء عبر التنفس والتجذّر والحدود المحترمة. كل خطوة تُحتسب كتقدّم.',
    en: 'Dual goal: understand traditions through unifying values and dialogue, and anchor them gently through the body. Every step you choose counts.',
  },
  progressLabel: {
    he: 'צעדים שנוסו',
    ar: 'خطوات مُجرَّبة',
    en: 'Steps explored',
  },
  missionsHeading: {
    he: '4 משימות הלמידה המורחבות (לבחירה)',
    ar: 'مهام التعلّم الأربع الموسّعة (اختيارية)',
    en: '4 Extended Learning Missions (Opt-In)',
  },
  conceptsHeading: {
    he: '8 מושגי גוף ותרגול מדורג (רמות 1–3)',
    ar: '8 مفاهيم جسدية بتدرّج اختياري (مستويات 1–3)',
    en: '8 Somatic Concepts — Graduated Opt-In (Levels 1–3)',
  },
  bodyCueLabel: { he: 'סימן בגוף', ar: 'إشارة في الجسد', en: 'Body Cue' },
  socialLabel: { he: 'קשר חברתי־ערכי', ar: 'صلة اجتماعية وقيمية', en: 'Social & Value Link' },
  activityLabel: { he: 'פעילות קצרה', ar: 'نشاط قصير', en: 'Short Practice' },
  levelPrefix: { he: 'רמה', ar: 'مستوى', en: 'Level' },
  done: { he: 'נוסה ✓', ar: 'تمت التجربة ✓', en: 'Tried ✓' },
  listen: { he: 'הקראה', ar: 'استماع', en: 'Listen' },
  openTimeline: { he: 'פתח את גלילת הזמן', ar: 'افتح لفافة الزمن', en: 'Open Timeline Scroll' },
  openHall: { he: 'מעבדת כבוד בהיכל', ar: 'افتح القاعة', en: 'Open Hall Lab' },
  openConcepts: { he: 'גלול למושגי הגוף', ar: 'انتقل للمفاهيم الجسدية', en: 'Jump to Body Cards' },
  openSeed: { he: 'שמור זרע לתעודה', ar: 'افتح اليومية', en: 'Open Journal Seed' },
  emptyConcepts: {
    he: 'אין כרטיסי גוף המתאימים לסינון הנוכחי — לחצו על „הכל” לצפייה בכל 8 המושגים.',
    ar: 'لا توجد بطاقات مطابقة للتصفية — اضغطوا «الكل» لعرض جميع المفاهيم الثمانية.',
    en: 'No somatic cards match the current filter — select All to view all 8 concepts.',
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

  const matchingConcepts = SOMATIC_CONCEPTS.filter((c) => {
    if (communityFilter !== 'all' && c.linkedCommunityId !== communityFilter) return false;
    if (ideaFilter !== 'all' && !c.linkedIdeas.includes(ideaFilter)) return false;
    if (placeFilter !== 'all' && c.linkedPlaceId !== placeFilter) return false;
    return true;
  });

  const visibleMissions = isJunior
    ? EXTENDED_LEARNING_MISSIONS.slice(0, 2)
    : EXTENDED_LEARNING_MISSIONS;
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
