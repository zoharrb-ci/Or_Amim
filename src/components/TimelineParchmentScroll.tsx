import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Globe2, HeartHandshake, MessageCircle, ScrollText, Wind } from 'lucide-react';
import { HALL_COMMUNITIES } from '../data/communitiesAndCharacters';
import { isVisibleForBand } from '../data/contentMatrixTypes';
import {
  getTimelineLearningCue,
  pickSomaticAgeText,
  TIMELINE_COMMUNITIES_INDEX,
  type SomaticConceptItem,
} from '../data/embodiedMatrix';
import { normalizeComplexityBand } from '../game/complexity';
import { useLiveContent } from '../hooks/LiveContentContext';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { AgeTier, CommunityId, ComplexityBand, LanguageCode, TimelineEra, TimelineMilestone } from '../types';
import { HelpGuidanceButton } from './HelpGuidanceButton';
import { ShofarNarrationButton } from './ShofarNarrationButton';

interface TimelineParchmentScrollProps {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  milestones: TimelineMilestone[];
  eraFilter: 'all' | TimelineEra;
  onEraFilterChange: (era: 'all' | TimelineEra) => void;
  onExploreSomaticConcept?: (conceptId: SomaticConceptItem['id']) => void;
  labels: {
    note: string;
    eras: Record<'all' | TimelineEra, string>;
    traditionalBadge: string;
    historicalBadge: string;
  };
}

const COMMUNITY_ACCENT_FALLBACK: Record<string, string> = {
  samaritans: '#6D8354',
  ahmadiyya: '#2A7A6F',
  karaites: '#8A6D3B',
  armenians: '#7D4E57',
};

const SCROLL_COPY = {
  scrollTitle: {
    he: 'גלילת הזמן — תחנות בסיפור של הקהילות',
    ar: 'لفافة الزمن — محطات في قصص المجتمعات',
    en: 'Scroll of Time — Milestones Across Communities',
  },
  dualGoalBanner: {
    he: 'גררו או גללו מהשנים שלפני הספירה ועד ימינו, גלו סיפורים וערכים משותפים ונסו רגע קצר של נשימה והקשבה בכל תחנה.',
    ar: 'اسحبوا أو مرروا من السنوات قبل الميلاد حتى يومنا هذا، واكتشفوا القصص والقيم المشتركة ولحظة هدوء في كل محطة.',
    en: 'Drag or scroll from BCE through CE, discover shared stories and values, and try a brief moment of calm at each stop.',
  },
  hint: {
    he: 'גררו את הקלף עם העכבר, גללו לצדדים או דלגו בין תקופות וקהילות.',
    ar: 'اسحبوا المخطوطة بالفأرة أو مرروا جانبياً بين الحقب والمجتمعات.',
    en: 'Drag the scroll with your mouse, scroll sideways, or jump across eras.',
  },
  allCommunities: { he: 'כל 10 הקהילות', ar: 'جميع المجتمعات (10)', en: 'All 10 Communities' },
  valueHeading: { he: 'ערך משותף', ar: 'قيمة مشتركة', en: 'Shared Value' },
  parallelHeading: { he: 'במקביל במסורות האחרות', ar: 'بالتوازي في التقاليد الأخرى', en: 'In Parallel Across Faiths' },
  bodyHeading: { he: 'רגע של תרגול', ar: 'لحظة هدوء', en: 'Calm Practice' },
  dialogueHeading: { he: 'שאלה לשיחה', ar: 'سؤال للحديث', en: 'Question to Share' },
  openBodyCard: { he: 'לתרגיל המלא', ar: 'افتح التمرين الكامل', en: 'Open Full Practice' },
  prev: { he: 'מוקדם יותר', ar: 'الأقدم', en: 'Earlier' },
  next: { he: 'מאוחר יותר', ar: 'الأحدث', en: 'Later' },
  ancient: { he: 'לפנה״ס (−)', ar: 'ق.م (−)', en: 'BCE (−)' },
  commonEra: { he: 'לספירה (+)', ar: 'م (+)', en: 'CE (+)' },
  zeroMarker: { he: 'הספירה (0)', ar: 'بداية التأريخ (0)', en: 'Year 0' },
  listen: { he: 'הקראה', ar: 'استماع', en: 'Listen' },
  emptyCommunity: {
    he: 'אין תחנות לתקופה ולקהילה שנבחרו — לחצו על „הכל” כדי לחזור לכל גלילת הזמן.',
    ar: 'لا توجد محطات للحقبة والطائفة المختارة — اضغطوا «الكل» للعودة.',
    en: 'No milestones match this era and community filter — select All to view the full scroll.',
  },
};

function formatSignedYear(yearSort: number): string {
  if (yearSort < 0) return `−${Math.abs(yearSort)}`;
  if (yearSort > 0) return `+${yearSort}`;
  return '0';
}

/**
 * Selects up to `limit` evenly spaced milestones from an already-sorted array,
 * always preserving the earliest (index 0) and latest (last index) milestones
 * in strict ascending chronological order.
 */
function pickChronologicalJuniorSubset(
  sorted: TimelineMilestone[],
  limit = 8,
): TimelineMilestone[] {
  if (sorted.length <= limit) return sorted;
  const pickedIndices = new Set<number>([0, sorted.length - 1]);
  const step = (sorted.length - 1) / (limit - 1);
  for (let i = 1; i < limit - 1; i += 1) {
    pickedIndices.add(Math.round(i * step));
  }
  return Array.from(pickedIndices)
    .sort((a, b) => a - b)
    .slice(0, limit)
    .map((idx) => sorted[idx]);
}

function ParchmentRoller({ side }: { side: 'start' | 'end' }) {
  return (
    <div
      aria-hidden="true"
      className={`hidden sm:flex flex-col items-center shrink-0 w-7 md:w-8 select-none z-10 ${
        side === 'start' ? '-mr-1.5' : '-ml-1.5'
      }`}
    >
      <div className="w-6 h-3.5 rounded-t-full bg-gradient-to-b from-[#f3d47f] via-[#c7932e] to-[#7a5417] border border-[#5d3d0c]/60 shadow" />
      <div className="w-8 h-2 rounded-full bg-gradient-to-r from-[#805717] via-[#f0cb72] to-[#734d12] shadow-sm" />
      <div
        className="w-6 md:w-7 flex-1 min-h-[280px] shadow-[inset_0_0_8px_rgba(0,0,0,0.45),2px_0_12px_rgba(0,0,0,0.38)]"
        style={{
          background:
            'linear-gradient(90deg, #3b2210 0%, #6d4323 26%, #99673c 48%, #613a1d 76%, #2f1a0c 100%)',
        }}
      >
        <div className="w-full h-full border-y-4 border-[#b68634]/60" />
      </div>
      <div className="w-8 h-2 rounded-full bg-gradient-to-r from-[#805717] via-[#f0cb72] to-[#734d12] shadow-sm" />
      <div className="w-6 h-3.5 rounded-b-full bg-gradient-to-t from-[#f3d47f] via-[#c7932e] to-[#7a5417] border border-[#5d3d0c]/60 shadow" />
    </div>
  );
}

/**
 * Horizontal Parchment Scroll Timeline Station ordered strictly chronologically
 * from negative BCE values (left) to ascending CE values (right), with smooth
 * mouse click-and-drag panning, wheel scrolling, and scrubber navigation.
 */
export function TimelineParchmentScroll({
  language,
  ageTier,
  complexityBand,
  milestones,
  eraFilter,
  onEraFilterChange,
  onExploreSomaticConcept,
  labels,
}: TimelineParchmentScrollProps) {
  const dir = LANGUAGE_DIRECTION[language];
  const activeBand = complexityBand ?? normalizeComplexityBand(ageTier);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [communityFilter, setCommunityFilter] = useState<'all' | CommunityId>('all');
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  const suppressClickRef = useRef(false);

  const { bundle } = useLiveContent();
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);

  const bandFilteredMilestones = useMemo(
    () => milestones.filter((m) => isVisibleForBand(m.minBand, activeBand)),
    [milestones, activeBand],
  );

  // Strictly sort ascending from negative BCE years up to increasing CE years
  const sortedMilestones = useMemo(() => {
    const filtered =
      communityFilter === 'all'
        ? bandFilteredMilestones
        : bandFilteredMilestones.filter((m) => m.communityId === communityFilter);
    return [...filtered].sort((a, b) => a.yearSort - b.yearSort);
  }, [bandFilteredMilestones, communityFilter]);

  const visibleMilestones = useMemo(() => {
    if (activeBand === 'under_9' && communityFilter === 'all' && sortedMilestones.length > 8) {
      return pickChronologicalJuniorSubset(sortedMilestones, 8);
    }
    return sortedMilestones;
  }, [sortedMilestones, activeBand, communityFilter]);

  // Index where timeline crosses from negative BCE (< 0) to positive CE (>= 0)
  const firstCeIndex = useMemo(() => {
    const hasBce = visibleMilestones.some((m) => m.yearSort < 0);
    if (!hasBce) return -1;
    return visibleMilestones.findIndex((m) => m.yearSort >= 0);
  }, [visibleMilestones]);

  useEffect(() => {
    setActiveIdx(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [eraFilter, communityFilter, language, ageTier, activeBand]);

  const handleScrollSync = useCallback(() => {
    const container = scrollRef.current;
    if (!container || visibleMilestones.length === 0) return;
    const center = container.getBoundingClientRect().left + container.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    cardRefs.current.forEach((node, idx) => {
      if (!node || idx >= visibleMilestones.length) return;
      const rect = node.getBoundingClientRect();
      const d = Math.abs(rect.left + rect.width / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    });
    setActiveIdx((prev) => (prev !== bestIdx ? bestIdx : prev));
  }, [visibleMilestones.length]);

  const jumpToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(visibleMilestones.length - 1, idx));
    setActiveIdx(clamped);
    const el = cardRefs.current[clamped];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const handleStep = (delta: number) => jumpToIndex(activeIdx + delta);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const container = scrollRef.current;
    if (!container) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      container.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, select, textarea')) return;
    const container = scrollRef.current;
    if (!container) return;

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: container.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!dragRef.current.active) return;
      const container = scrollRef.current;
      if (!container) return;
      const dx = e.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 4) {
        dragRef.current.moved = true;
      }
      container.scrollLeft = dragRef.current.startScrollLeft - dx;
      handleScrollSync();
    };

    const endDrag = () => {
      if (!dragRef.current.active) return;
      if (dragRef.current.moved) {
        suppressClickRef.current = true;
        window.requestAnimationFrame(() => {
          suppressClickRef.current = false;
        });
      }
      dragRef.current.active = false;
      setIsDragging(false);
      handleScrollSync();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('blur', endDrag);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', endDrag);
      window.removeEventListener('blur', endDrag);
    };
  }, [isDragging, handleScrollSync]);

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const getAccent = (commId: CommunityId) =>
    HALL_COMMUNITIES.find((c) => c.id === commId)?.accentColorHex ??
    COMMUNITY_ACCENT_FALLBACK[commId] ??
    '#b68634';

  const getCommunityLabel = (commId: CommunityId) =>
    TIMELINE_COMMUNITIES_INDEX.find((c) => c.id === commId)?.name[language] ??
    HALL_COMMUNITIES.find((c) => c.id === commId)?.name[language] ??
    commId;

  const firstMilestoneYear =
    visibleMilestones.length > 0 ? formatSignedYear(visibleMilestones[0].yearSort) : '';
  const lastMilestoneYear =
    visibleMilestones.length > 0
      ? formatSignedYear(visibleMilestones[visibleMilestones.length - 1].yearSort)
      : '';

  return (
    <section dir={dir} className="space-y-3.5">
      {/* Framing & Era Filters */}
      <div className="rounded-2xl bg-slate-900/75 border border-amber-400/25 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-1 max-w-2xl">
          <p className="text-xs sm:text-sm font-bold text-amber-200 flex items-center gap-1.5">
            <ScrollText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{fmt(SCROLL_COPY.scrollTitle[language])}</span>
          </p>
          <p className="text-xs text-stone-200 leading-relaxed">
            {fmt(SCROLL_COPY.dualGoalBanner[language])}
          </p>
        </div>

        {/* Era Filters */}
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['all', 'bce', 'byzantine_islamic', 'modern'] as const).map((eraKey) => (
            <button
              key={eraKey}
              type="button"
              onClick={() => onEraFilterChange(eraKey)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                eraFilter === eraKey
                  ? 'bg-amber-400 text-slate-950 border-amber-200'
                  : 'bg-white/[0.06] text-stone-200 border-white/15 hover:bg-white/12'
              }`}
            >
              {fmt(labels.eras[eraKey])}
            </button>
          ))}
        </div>
      </div>

      {/* 10-Community Mosaic Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto subtle-scroll pb-0.5">
        <button
          type="button"
          onClick={() => setCommunityFilter('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            communityFilter === 'all'
              ? 'bg-stone-100 text-slate-950 border-white'
              : 'bg-slate-900/70 text-stone-300 border-white/12 hover:text-white'
          }`}
        >
          {fmt(SCROLL_COPY.allCommunities[language])}{' '}
          <span className="tabular-nums opacity-75">({bandFilteredMilestones.length})</span>
        </button>
        {TIMELINE_COMMUNITIES_INDEX.map((comm) => {
          const active = communityFilter === comm.id;
          const accent = getAccent(comm.id);
          const count = bandFilteredMilestones.filter((m) => m.communityId === comm.id).length;
          return (
            <button
              key={comm.id}
              type="button"
              onClick={() => setCommunityFilter(comm.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'text-slate-950 border-transparent font-bold'
                  : 'bg-slate-900/65 text-stone-200 border-white/10 hover:text-white'
              }`}
              style={active ? { backgroundColor: accent } : undefined}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: active ? '#0f172a' : accent }}
                aria-hidden="true"
              />
              <span>{fmt(comm.name[language])}</span>
              <span className="tabular-nums opacity-75 text-[11px]">({count})</span>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-stone-400">{fmt(labels.note)}</p>

      {/* Horizontal Parchment Scroll Station (chronological LTR axis: negative BCE -> positive CE) */}
      <div dir="ltr" data-dir-lock="true" className="relative flex items-stretch">
        <ParchmentRoller side="start" />

        <div
          className="relative flex-1 min-w-0 rounded-2xl sm:rounded-md overflow-hidden border-y-[5px] border-x-2 sm:border-x-0 border-[#b68634] shadow-[0_18px_45px_rgba(0,0,0,0.52)]"
          style={{
            background:
              'linear-gradient(90deg, #dfca9f 0%, #f5ebd4 6%, #fbf4e4 50%, #f5ebd4 94%, #dfca9f 100%)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#8e6326]/35"
          />

          {/* Top Controls */}
          <div
            dir={dir}
            className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 pt-4 pb-2 border-b border-[#9d7335]/25"
          >
            <div className="flex items-center gap-2">
              <HelpGuidanceButton
                topic="timeline_scroll"
                language={language}
                theme="light"
                className="!p-1 !rounded-lg"
              />
              <span className="text-[11px] sm:text-xs font-semibold text-[#5d4121]">
                {fmt(SCROLL_COPY.hint[language])}
              </span>
            </div>

            {/* Chronological LTR stepper: Left = Earlier (negative BCE), Right = Later (ascending CE) */}
            <div dir="ltr" className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                disabled={activeIdx <= 0}
                aria-label={SCROLL_COPY.prev[language]}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#3b2511] hover:bg-[#52341a] disabled:opacity-35 text-[#fbf2dc] text-xs font-bold cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>{SCROLL_COPY.prev[language]}</span>
              </button>
              <span className="text-xs font-bold text-[#3b2511] tabular-nums min-w-[48px] text-center">
                {visibleMilestones.length > 0 ? `${activeIdx + 1} / ${visibleMilestones.length}` : '0 / 0'}
              </span>
              <button
                type="button"
                onClick={() => handleStep(1)}
                disabled={activeIdx >= visibleMilestones.length - 1}
                aria-label={SCROLL_COPY.next[language]}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#3b2511] hover:bg-[#52341a] disabled:opacity-35 text-[#fbf2dc] text-xs font-bold cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <span>{SCROLL_COPY.next[language]}</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {visibleMilestones.length === 0 ? (
            <div dir={dir} className="px-6 py-16 text-center text-sm font-semibold text-[#4a3219]">
              {fmt(SCROLL_COPY.emptyCommunity[language])}
            </div>
          ) : (
            <div
              ref={scrollRef}
              dir="ltr"
              onWheel={handleWheel}
              onScroll={handleScrollSync}
              onMouseDown={handleMouseDown}
              onClickCapture={handleClickCapture}
              onDragStart={(e) => e.preventDefault()}
              className={`relative overflow-x-auto overflow-y-hidden px-5 sm:px-8 pt-6 pb-5 subtle-scroll ${
                isDragging
                  ? 'cursor-grabbing select-none'
                  : 'cursor-grab snap-x snap-proximity scroll-smooth'
              }`}
            >
              <div className="relative inline-flex items-stretch gap-5 sm:gap-7 min-w-full pb-2">
                {/* Continuous Chronological Spine */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[40px] inset-x-0 h-[5px] rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(139,94,35,0.4) 0%, #8b5e23 8%, #8b5e23 92%, rgba(139,94,35,0.4) 100%)',
                  }}
                />

                {visibleMilestones.map((item, idx) => {
                  const accent = getAccent(item.communityId);
                  const isActive = idx === activeIdx;
                  const cue = bundle.timelineCueOverrides[item.id] ?? getTimelineLearningCue(item.id);
                  const unifyingValue = fmt(cue.unifyingValue[language]);
                  const bodyCue = fmt(pickSomaticAgeText(cue.embodiedCue, language, ageTier));
                  const prompt = fmt(pickSomaticAgeText(cue.dialoguePrompt, language, ageTier));
                  const milestoneDesc =
                    activeBand === 'under_9'
                      ? item.juniorDescription?.[language] ?? item.description[language]
                      : activeBand === '14_plus'
                        ? item.deepDescription?.[language] ?? item.description[language]
                        : item.description[language];
                  const parallelNote =
                    activeBand === '14_plus' ? item.parallelContext?.[language] : undefined;
                  const signedYear = formatSignedYear(item.yearSort);
                  const showZeroDivider = idx === firstCeIndex && firstCeIndex > 0;

                  return (
                    <div key={item.id} className="inline-flex items-stretch gap-5 sm:gap-7 shrink-0">
                      {showZeroDivider && (
                        <div
                          aria-label={SCROLL_COPY.zeroMarker[language]}
                          className="relative flex flex-col items-center justify-start pt-[26px] shrink-0 w-16 select-none"
                        >
                          <div className="relative z-10 px-2.5 py-1 rounded-full bg-[#3b2511] text-[#fbf2dc] text-[11px] font-extrabold tabular-nums border-2 border-[#d4a843] shadow">
                            0
                          </div>
                          <div className="w-[2px] flex-1 bg-gradient-to-b from-[#8b5e23] via-[#8b5e23]/40 to-transparent mt-1" />
                          <span
                            dir={dir}
                            className="text-[10px] font-bold text-[#5e4221] text-center leading-tight mt-1"
                          >
                            {SCROLL_COPY.zeroMarker[language]}
                          </span>
                        </div>
                      )}

                      <div
                        ref={(el) => {
                          cardRefs.current[idx] = el;
                        }}
                        className="relative flex flex-col items-center snap-center shrink-0 w-[305px] sm:w-[360px]"
                      >
                        {/* Signed Chronological Year Coordinate above Spine (-1800 -> +1967) */}
                        <span
                          dir="ltr"
                          className={`mb-1 text-[11px] font-extrabold tabular-nums px-2 py-0.5 rounded-md border ${
                            item.yearSort < 0
                              ? 'bg-[#3b2511]/10 border-[#7c5323]/35 text-[#4a2f15]'
                              : 'bg-[#b68634]/15 border-[#8a5b1e]/40 text-[#3b2511]'
                          }`}
                        >
                          {signedYear}
                        </span>

                        <button
                          type="button"
                          onClick={() => jumpToIndex(idx)}
                          aria-label={`${signedYear} — ${item.title[language]}`}
                          className={`relative z-10 w-9 h-9 rounded-full border-[3px] flex items-center justify-center transition-transform cursor-pointer shadow-md ${
                            isActive ? 'scale-110 ring-4 ring-[#b68634]/35' : 'hover:scale-105'
                          }`}
                          style={{ backgroundColor: '#fbf4e4', borderColor: accent }}
                        >
                          <span className="w-4 h-4 rounded-full" style={{ backgroundColor: accent }} />
                        </button>

                        <div aria-hidden="true" className="w-[3px] h-4" style={{ backgroundColor: accent }} />

                        <article
                          dir={dir}
                          className={`w-full flex-1 flex flex-col justify-between rounded-2xl border-2 p-4 sm:p-5 transition-all text-start ${
                            isActive
                              ? 'bg-[#fffaf0] shadow-[0_10px_28px_rgba(62,38,14,0.18)] border-[#9f6f26]'
                              : 'bg-[#f8f0dc]/92 shadow-[0_4px_12px_rgba(62,38,14,0.08)] border-[#9f7a44]/40'
                          }`}
                        >
                          <div className="space-y-3">
                            {/* Year & Source Framing */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className="inline-block px-2.5 py-1 rounded-lg text-xs font-extrabold text-white shadow-sm tabular-nums"
                                style={{ backgroundColor: accent }}
                              >
                                {item.yearLabel[language]}
                              </span>
                              <span className="text-[11px] font-bold text-[#5e4221]">
                                {item.isTraditional ? labels.traditionalBadge : labels.historicalBadge}
                              </span>
                            </div>

                            <p className="text-xs font-bold flex items-center gap-1.5 text-[#5a3d1f]">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: accent }}
                              />
                              <span>{fmt(getCommunityLabel(item.communityId))}</span>
                            </p>

                            <h4 className="font-display text-lg font-bold text-[#22150a] leading-snug">
                              {fmt(item.title[language])}
                            </h4>

                            <p className="text-sm text-[#3c2a19] leading-relaxed">
                              {fmt(milestoneDesc)}
                            </p>

                            {parallelNote && (
                              <div className="rounded-xl bg-[#f3e7cb] border border-[#9f7a44]/45 px-3 py-2 text-xs text-[#3b2610] flex items-start gap-2">
                                <Globe2 className="w-4 h-4 text-[#7c5323] shrink-0 mt-0.5" aria-hidden="true" />
                                <div className="space-y-0.5">
                                  <p className="font-bold text-[#5a3b14]">
                                    {SCROLL_COPY.parallelHeading[language]}
                                  </p>
                                  <p className="leading-relaxed">{fmt(parallelNote)}</p>
                                </div>
                              </div>
                            )}

                            {/* Shared Value + Calm Practice + Dialogue */}
                            <div className="space-y-2.5 pt-3 border-t border-[#9f7a44]/30 text-xs">
                              <div className="flex items-start gap-2">
                                <HeartHandshake className="w-4 h-4 text-[#8a5b1e] shrink-0 mt-0.5" aria-hidden="true" />
                                <div>
                                  <span className="font-bold text-[#5a3b14]">{SCROLL_COPY.valueHeading[language]}: </span>
                                  <span className="text-[#2f1f10]">{unifyingValue}</span>
                                </div>
                              </div>

                              <div className="rounded-xl bg-[#efe3c4] border border-[#b68634]/35 p-2.5 flex items-start gap-2">
                                <Wind className="w-4 h-4 text-[#256368] shrink-0 mt-0.5" aria-hidden="true" />
                                <div className="space-y-1">
                                  <p className="font-bold text-[#1e4d51]">{SCROLL_COPY.bodyHeading[language]}</p>
                                  <p className="text-[#2b2217] leading-relaxed">{bodyCue}</p>
                                  {onExploreSomaticConcept && (
                                    <button
                                      type="button"
                                      onClick={() => onExploreSomaticConcept(cue.somaticConceptId)}
                                      className="text-[11px] font-bold text-[#1d4e89] underline underline-offset-2 hover:text-[#0f3460] cursor-pointer"
                                    >
                                      {SCROLL_COPY.openBodyCard[language]}
                                    </button>
                                  )}
                                </div>
                              </div>

                              {activeBand !== 'under_9' && (
                                <div className="flex items-start gap-2">
                                  <MessageCircle className="w-4 h-4 text-[#5b477a] shrink-0 mt-0.5" aria-hidden="true" />
                                  <div>
                                    <span className="font-bold text-[#443260]">{SCROLL_COPY.dialogueHeading[language]}: </span>
                                    <span className="text-[#2f1f10]">{prompt}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-[#9f7a44]/25 flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-[#6f502d] tabular-nums">
                              {idx + 1}. {item.yearSort < 0 ? SCROLL_COPY.ancient[language] : SCROLL_COPY.commonEra[language]}
                            </span>
                            <ShofarNarrationButton
                              id={`tl_${item.id}_${language}_${activeBand}`}
                              text={`${item.yearLabel[language]}. ${item.title[language]}. ${milestoneDesc}. ${unifyingValue}. ${bodyCue}`}
                              label={SCROLL_COPY.listen[language]}
                              language={language}
                              compact
                              className="!bg-[#3b2511]/10 !border-[#7c5323]/40 !text-[#2b1a0c] hover:!bg-[#3b2511]/20"
                            />
                          </div>
                        </article>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Bottom Chronological Scrubber (LTR: negative BCE on left -> ascending CE on right) */}
          {visibleMilestones.length > 0 && (
            <div
              dir="ltr"
              className="relative z-10 flex items-center justify-between gap-3 px-4 sm:px-6 pb-4 pt-1"
            >
              <span className="text-[11px] font-bold text-[#5e4221] whitespace-nowrap tabular-nums">
                {firstMilestoneYear} · {SCROLL_COPY.ancient[language]}
              </span>
              <div className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
                {visibleMilestones.map((item, idx) => {
                  const active = idx === activeIdx;
                  const signed = formatSignedYear(item.yearSort);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpToIndex(idx)}
                      title={`${signed} · ${item.yearLabel[language]} — ${item.title[language]}`}
                      aria-label={`${signed} · ${item.yearLabel[language]} — ${item.title[language]}`}
                      className={`rounded-full transition-all cursor-pointer ${
                        active ? 'w-7 h-3 shadow-sm' : 'w-2.5 h-2.5 opacity-60 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: getAccent(item.communityId) }}
                    />
                  );
                })}
              </div>
              <span className="text-[11px] font-bold text-[#5e4221] whitespace-nowrap tabular-nums">
                {SCROLL_COPY.commonEra[language]} · {lastMilestoneYear}
              </span>
            </div>
          )}
        </div>

        <ParchmentRoller side="end" />
      </div>
    </section>
  );
}
