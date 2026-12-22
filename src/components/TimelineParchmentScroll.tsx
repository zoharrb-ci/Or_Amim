import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, HeartHandshake, MessageCircle, ScrollText, Wind } from 'lucide-react';
import { HALL_COMMUNITIES } from '../data/communitiesAndCharacters';
import {
  getTimelineLearningCue,
  pickSomaticAgeText,
  TIMELINE_COMMUNITIES_INDEX,
  type SomaticConceptItem,
} from '../data/embodiedMatrix';
import { useLiveContent } from '../hooks/LiveContentContext';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { AgeTier, CommunityId, LanguageCode, TimelineEra, TimelineMilestone } from '../types';
import { ShofarNarrationButton } from './ShofarNarrationButton';

interface TimelineParchmentScrollProps {
  language: LanguageCode;
  ageTier: AgeTier;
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
    he: 'גללו לאורך השנים, גלו סיפורים וערכים משותפים ונסו רגע קצר של נשימה והקשבה בכל תחנה.',
    ar: 'مرروا عبر السنين، واكتشفوا القصص والقيم المشتركة وجرّبوا لحظة هدوء قصيرة في كل محطة.',
    en: 'Scroll through the years, discover shared stories and values, and try a brief moment of calm at each stop.',
  },
  hint: {
    he: 'גללו לצדדים או דלגו בין תקופות וקהילות — אפשר לעצור ולחזור בכל רגע.',
    ar: 'مرروا جانبياً أو انتقلوا بين الحقب والمجتمعات بحرية تامة.',
    en: 'Scroll sideways or jump across eras and communities freely.',
  },
  allCommunities: { he: 'כל 10 הקהילות', ar: 'جميع المجتمعات (10)', en: 'All 10 Communities' },
  valueHeading: { he: 'ערך משותף', ar: 'قيمة مشتركة', en: 'Shared Value' },
  bodyHeading: { he: 'רגע של תרגול', ar: 'لحظة هدوء', en: 'Calm Practice' },
  dialogueHeading: { he: 'שאלה לשיחה', ar: 'سؤال للحديث', en: 'Question to Share' },
  openBodyCard: { he: 'לתרגיל המלא', ar: 'افتح التمرين الكامل', en: 'Open Full Practice' },
  prev: { he: 'לקודם', ar: 'السابق', en: 'Previous' },
  next: { he: 'לבא', ar: 'التالي', en: 'Next' },
  ancient: { he: 'לפנה״ס', ar: 'ق.م', en: 'BCE' },
  commonEra: { he: 'לספירה', ar: 'م', en: 'CE' },
  listen: { he: 'הקראה', ar: 'استماع', en: 'Listen' },
  emptyCommunity: {
    he: 'אין תחנות לתקופה ולקהילה שנבחרו — לחצו על „הכל” כדי לחזור לכל גלילת הזמן.',
    ar: 'لا توجد محطات للحقبة والطائفة المختارة — اضغطوا «الكل» للعودة.',
    en: 'No milestones match this era and community filter — select All to view the full scroll.',
  },
};

function ParchmentRoller({ side }: { side: 'start' | 'end' }) {
  return (
    <div
      aria-hidden="true"
      className={`hidden sm:flex flex-col items-center shrink-0 w-7 md:w-8 select-none z-10 ${
        side === 'start' ? '-me-1.5' : '-ms-1.5'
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
 * Rebuilt Horizontal Parchment Scroll Timeline Station with Dual Learning Purpose:
 * Tradition + Unifying Dialogic Value + Age-Adapted Embodied Grounding Cue across 10 communities.
 */
export function TimelineParchmentScroll({
  language,
  ageTier,
  milestones,
  eraFilter,
  onEraFilterChange,
  onExploreSomaticConcept,
  labels,
}: TimelineParchmentScrollProps) {
  const dir = LANGUAGE_DIRECTION[language];
  const isRtl = dir === 'rtl';
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [communityFilter, setCommunityFilter] = useState<'all' | CommunityId>('all');
  const { bundle } = useLiveContent();
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);

  const rawMilestones =
    communityFilter === 'all'
      ? milestones
      : milestones.filter((m) => m.communityId === communityFilter);

  const visibleMilestones =
    ageTier === 'junior' && communityFilter === 'all' && rawMilestones.length > 8
      ? rawMilestones.filter(
          (m, idx) =>
            idx % 2 === 0 ||
            m.id === 'tl_judaism_beginning' ||
            m.id === 'tl_jerusalem_1967',
        ).slice(0, 8)
      : rawMilestones;

  useEffect(() => {
    setActiveIdx(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [eraFilter, communityFilter, language]);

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
      container.scrollLeft += isRtl ? -e.deltaY : e.deltaY;
      e.preventDefault();
    }
  };

  const handleScrollSync = () => {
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
    if (bestIdx !== activeIdx) setActiveIdx(bestIdx);
  };

  const getAccent = (commId: CommunityId) =>
    HALL_COMMUNITIES.find((c) => c.id === commId)?.accentColorHex ??
    COMMUNITY_ACCENT_FALLBACK[commId] ??
    '#b68634';

  const getCommunityLabel = (commId: CommunityId) =>
    TIMELINE_COMMUNITIES_INDEX.find((c) => c.id === commId)?.name[language] ??
    HALL_COMMUNITIES.find((c) => c.id === commId)?.name[language] ??
    commId;

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <section dir={dir} className="space-y-3.5">
      {/* Dual Learning Goal Framing */}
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
          <span className="tabular-nums opacity-75">({milestones.length})</span>
        </button>
        {TIMELINE_COMMUNITIES_INDEX.map((comm) => {
          const active = communityFilter === comm.id;
          const accent = getAccent(comm.id);
          const count = milestones.filter((m) => m.communityId === comm.id).length;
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

      {/* Horizontal Parchment Scroll Station */}
      <div className="relative flex items-stretch">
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
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 pt-4 pb-2 border-b border-[#9d7335]/25">
            <span className="text-[11px] sm:text-xs font-semibold text-[#5d4121]">
              {fmt(SCROLL_COPY.hint[language])}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                disabled={activeIdx <= 0}
                aria-label={SCROLL_COPY.prev[language]}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#3b2511] hover:bg-[#52341a] disabled:opacity-35 text-[#fbf2dc] text-xs font-bold cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <PrevIcon className="w-4 h-4" aria-hidden="true" />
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
                <NextIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {visibleMilestones.length === 0 ? (
            <div className="px-6 py-16 text-center text-sm font-semibold text-[#4a3219]">
              {fmt(SCROLL_COPY.emptyCommunity[language])}
            </div>
          ) : (
            <div
              ref={scrollRef}
              onWheel={handleWheel}
              onScroll={handleScrollSync}
              className="relative overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth px-5 sm:px-8 pt-6 pb-5 subtle-scroll"
            >
              <div className="relative inline-flex items-stretch gap-5 sm:gap-7 min-w-full pb-2">
                {/* Continuous Chronological Spine */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[22px] inset-x-0 h-[5px] rounded-full"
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

                  return (
                    <div
                      key={item.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className="relative flex flex-col items-center snap-center shrink-0 w-[305px] sm:w-[360px] pt-1"
                    >
                      <button
                        type="button"
                        onClick={() => jumpToIndex(idx)}
                        aria-label={item.title[language]}
                        className={`relative z-10 w-9 h-9 rounded-full border-[3px] flex items-center justify-center transition-transform cursor-pointer shadow-md ${
                          isActive ? 'scale-110 ring-4 ring-[#b68634]/35' : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: '#fbf4e4', borderColor: accent }}
                      >
                        <span className="w-4 h-4 rounded-full" style={{ backgroundColor: accent }} />
                      </button>

                      <div aria-hidden="true" className="w-[3px] h-4" style={{ backgroundColor: accent }} />

                      <article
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
                            {fmt(item.description[language])}
                          </p>

                          {/* Dual Learning Layer: Unifying Value + Embodied Practice + Dialogue */}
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

                            {ageTier !== 'junior' && (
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
                            {idx + 1}. {item.era === 'bce' ? SCROLL_COPY.ancient[language] : SCROLL_COPY.commonEra[language]}
                          </span>
                          <ShofarNarrationButton
                            id={`tl_${item.id}_${language}_${ageTier}`}
                            text={`${item.yearLabel[language]}. ${item.title[language]}. ${item.description[language]}. ${unifyingValue}. ${bodyCue}`}
                            label={SCROLL_COPY.listen[language]}
                            language={language}
                            compact
                            className="!bg-[#3b2511]/10 !border-[#7c5323]/40 !text-[#2b1a0c] hover:!bg-[#3b2511]/20"
                          />
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Bottom Scrubber Dots */}
          {visibleMilestones.length > 0 && (
            <div className="relative z-10 flex items-center justify-between gap-3 px-4 sm:px-6 pb-4 pt-1">
              <span className="text-[11px] font-bold text-[#5e4221] whitespace-nowrap">
                {SCROLL_COPY.ancient[language]}
              </span>
              <div className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
                {visibleMilestones.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpToIndex(idx)}
                      title={`${item.yearLabel[language]} — ${item.title[language]}`}
                      aria-label={`${item.yearLabel[language]} — ${item.title[language]}`}
                      className={`rounded-full transition-all cursor-pointer ${
                        active ? 'w-7 h-3 shadow-sm' : 'w-2.5 h-2.5 opacity-60 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: getAccent(item.communityId) }}
                    />
                  );
                })}
              </div>
              <span className="text-[11px] font-bold text-[#5e4221] whitespace-nowrap">
                {SCROLL_COPY.commonEra[language]}
              </span>
            </div>
          )}
        </div>

        <ParchmentRoller side="end" />
      </div>
    </section>
  );
}
