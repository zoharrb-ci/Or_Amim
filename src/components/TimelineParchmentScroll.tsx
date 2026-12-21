import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ScrollText } from 'lucide-react';
import { HALL_COMMUNITIES } from '../data/communitiesAndCharacters';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { LanguageCode, TimelineEra, TimelineMilestone } from '../types';
import { ShofarNarrationButton } from './ShofarNarrationButton';

interface TimelineParchmentScrollProps {
  language: LanguageCode;
  milestones: TimelineMilestone[];
  eraFilter: 'all' | TimelineEra;
  onEraFilterChange: (era: 'all' | TimelineEra) => void;
  labels: {
    note: string;
    eras: Record<'all' | TimelineEra, string>;
    traditionalBadge: string;
    historicalBadge: string;
  };
}

const SCROLL_COPY = {
  scrollTitle: {
    he: 'גלילת קלף היסטורית · מימין לשמאל',
    ar: 'لفافة زمنية أفقية · من اليمين إلى اليسار',
    en: 'Horizontal Parchment Scroll · Left to Right',
  },
  hint: {
    he: 'גללו אופקית עם העכבר, גלגלת או חצי הניווט משני צידי הקלף',
    ar: 'مرروا أفقياً بالماوس أو أسهم التنقل على جانبي اللفافة',
    en: 'Scroll horizontally with wheel, swipe, or the side roller arrows',
  },
  prev: { he: 'לקודם', ar: 'السابق', en: 'Previous' },
  next: { he: 'לבא', ar: 'التالي', en: 'Next' },
  ancient: { he: 'לפנה״ס', ar: 'ق.م', en: 'BCE' },
  commonEra: { he: 'לספירה', ar: 'م', en: 'CE' },
  listen: { he: 'הקראה', ar: 'استماع', en: 'Listen' },
};

/**
 * Decorative wooden scroll roller flanking left and right edges of the parchment station.
 */
function ParchmentRoller({ side }: { side: 'start' | 'end' }) {
  return (
    <div
      aria-hidden="true"
      className={`hidden sm:flex flex-col items-center shrink-0 w-7 md:w-8 select-none z-10 ${
        side === 'start' ? '-me-1.5' : '-ms-1.5'
      }`}
    >
      {/* Top golden finial */}
      <div className="w-6 h-3.5 rounded-t-full bg-gradient-to-b from-[#f3d47f] via-[#c7932e] to-[#7a5417] border border-[#5d3d0c]/60 shadow" />
      <div className="w-8 h-2 rounded-full bg-gradient-to-r from-[#805717] via-[#f0cb72] to-[#734d12] shadow-sm" />
      {/* Turned wooden roller cylinder */}
      <div
        className="w-6 md:w-7 flex-1 min-h-[260px] shadow-[inset_0_0_8px_rgba(0,0,0,0.45),2px_0_12px_rgba(0,0,0,0.38)]"
        style={{
          background:
            'linear-gradient(90deg, #3b2210 0%, #6d4323 26%, #99673c 48%, #613a1d 76%, #2f1a0c 100%)',
        }}
      >
        <div className="w-full h-full border-y-4 border-[#b68634]/60" />
      </div>
      {/* Bottom golden finial */}
      <div className="w-8 h-2 rounded-full bg-gradient-to-r from-[#805717] via-[#f0cb72] to-[#734d12] shadow-sm" />
      <div className="w-6 h-3.5 rounded-b-full bg-gradient-to-t from-[#f3d47f] via-[#c7932e] to-[#7a5417] border border-[#5d3d0c]/60 shadow" />
    </div>
  );
}

/**
 * Interactive Horizontal Parchment Scroll Timeline Station for the Hall of Communities.
 * High-contrast dark sepia ink on warm aged vellum, smooth scroll-snap cards,
 * mouse-wheel horizontal scrolling, arrow controls, and milestone jump scrubber.
 */
export function TimelineParchmentScroll({
  language,
  milestones,
  eraFilter,
  onEraFilterChange,
  labels,
}: TimelineParchmentScrollProps) {
  const dir = LANGUAGE_DIRECTION[language];
  const isRtl = dir === 'rtl';
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);

  useEffect(() => {
    setActiveIdx(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [eraFilter, language]);

  const jumpToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(milestones.length - 1, idx));
    setActiveIdx(clamped);
    const el = cardRefs.current[clamped];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const handleStep = (delta: number) => {
    jumpToIndex(activeIdx + delta);
  };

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
    if (!container || milestones.length === 0) return;
    const center = container.getBoundingClientRect().left + container.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    cardRefs.current.forEach((node, idx) => {
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const nodeCenter = rect.left + rect.width / 2;
      const d = Math.abs(nodeCenter - center);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    });
    if (bestIdx !== activeIdx) setActiveIdx(bestIdx);
  };

  // Directional arrow mapping so "Next" points chronologically forward
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <section dir={dir} className="space-y-4">
      {/* Header & Era Jump Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="space-y-0.5 max-w-xl">
          <p className="text-xs sm:text-sm font-bold text-amber-200 flex items-center gap-1.5">
            <ScrollText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{SCROLL_COPY.scrollTitle[language]}</span>
          </p>
          <p className="text-xs text-stone-300 leading-relaxed">{fmt(labels.note)}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', 'bce', 'byzantine_islamic', 'modern'] as const).map((eraKey) => (
            <button
              key={eraKey}
              type="button"
              onClick={() => onEraFilterChange(eraKey)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                eraFilter === eraKey
                  ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-sm'
                  : 'bg-white/[0.06] text-stone-200 border-white/15 hover:bg-white/12'
              }`}
            >
              {fmt(labels.eras[eraKey])}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Parchment Scroll Station Frame */}
      <div className="relative flex items-stretch">
        <ParchmentRoller side="start" />

        <div
          className="relative flex-1 min-w-0 rounded-2xl sm:rounded-md overflow-hidden border-y-[5px] border-x-2 sm:border-x-0 border-[#b68634] shadow-[0_18px_45px_rgba(0,0,0,0.52)]"
          style={{
            background:
              'linear-gradient(90deg, #dfca9f 0%, #f5ebd4 6%, #fbf4e4 50%, #f5ebd4 94%, #dfca9f 100%)',
          }}
        >
          {/* Antique inner framing line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#8e6326]/35"
          />

          {/* Top Scroll Bar Controls */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 pt-4 pb-2 border-b border-[#9d7335]/25">
            <span className="text-[11px] sm:text-xs font-semibold text-[#5d4121]">
              {SCROLL_COPY.hint[language]}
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
              <span className="text-xs font-bold text-[#3b2511] tabular-nums min-w-[44px] text-center">
                {activeIdx + 1} / {milestones.length}
              </span>
              <button
                type="button"
                onClick={() => handleStep(1)}
                disabled={activeIdx >= milestones.length - 1}
                aria-label={SCROLL_COPY.next[language]}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#3b2511] hover:bg-[#52341a] disabled:opacity-35 text-[#fbf2dc] text-xs font-bold cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <span>{SCROLL_COPY.next[language]}</span>
                <NextIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Horizontal Parchment Track */}
          <div
            ref={scrollRef}
            onWheel={handleWheel}
            onScroll={handleScrollSync}
            className="relative overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth px-5 sm:px-8 pt-6 pb-5 subtle-scroll"
          >
            <div className="relative inline-flex items-stretch gap-5 sm:gap-7 min-w-full pb-2">
              {/* Continuous Chronological Spine running across the entire parchment */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[22px] inset-x-0 h-[5px] rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(139,94,35,0.4) 0%, #8b5e23 8%, #8b5e23 92%, rgba(139,94,35,0.4) 100%)',
                }}
              />

              {milestones.map((item, idx) => {
                const comm = HALL_COMMUNITIES.find((c) => c.id === item.communityId);
                const accent = comm?.accentColorHex ?? '#b68634';
                const isActive = idx === activeIdx;

                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className="relative flex flex-col items-center snap-center shrink-0 w-[290px] sm:w-[335px] pt-1"
                  >
                    {/* Milestone Node sitting right on the parchment spine */}
                    <button
                      type="button"
                      onClick={() => jumpToIndex(idx)}
                      aria-label={item.title[language]}
                      className={`relative z-10 w-9 h-9 rounded-full border-[3px] flex items-center justify-center transition-transform cursor-pointer shadow-md ${
                        isActive ? 'scale-115 ring-4 ring-[#b68634]/35' : 'hover:scale-105'
                      }`}
                      style={{
                        backgroundColor: '#fbf4e4',
                        borderColor: accent,
                      }}
                    >
                      <span
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                    </button>

                    {/* Vertical Ink Connector */}
                    <div
                      aria-hidden="true"
                      className="w-[3px] h-4"
                      style={{ backgroundColor: accent }}
                    />

                    {/* Crisp High-Contrast Milestone Card on Parchment */}
                    <article
                      className={`w-full flex-1 flex flex-col justify-between rounded-2xl border-2 p-4 sm:p-5 transition-all text-start ${
                        isActive
                          ? 'bg-[#fffaf0] shadow-[0_10px_28px_rgba(62,38,14,0.18)] border-[#9f6f26]'
                          : 'bg-[#f8f0dc]/92 shadow-[0_4px_12px_rgba(62,38,14,0.08)] border-[#9f7a44]/40'
                      }`}
                    >
                      <div className="space-y-2.5">
                        {/* Year & Era badge */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="inline-block px-2.5 py-1 rounded-lg text-xs font-extrabold text-white shadow-sm tabular-nums"
                            style={{ backgroundColor: accent }}
                          >
                            {item.yearLabel[language]}
                          </span>
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                              item.isTraditional
                                ? 'bg-amber-100 border-amber-500/50 text-amber-950'
                                : 'bg-sky-100 border-sky-600/40 text-sky-950'
                            }`}
                          >
                            {item.isTraditional ? labels.traditionalBadge : labels.historicalBadge}
                          </span>
                        </div>

                        {/* Community Name */}
                        <p className="text-xs font-bold flex items-center gap-1.5 text-[#5a3d1f]">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: accent }}
                          />
                          <span>{fmt(comm?.name[language] ?? item.communityId)}</span>
                        </p>

                        {/* Large Readable Title */}
                        <h4 className="font-display text-lg sm:text-[19px] font-bold text-[#22150a] leading-snug">
                          {fmt(item.title[language])}
                        </h4>

                        {/* Relaxed High-Contrast Body Text */}
                        <p className="text-sm text-[#3c2a19] leading-relaxed">
                          {fmt(item.description[language])}
                        </p>
                      </div>

                      {/* Optional Audio Read-Aloud Button */}
                      <div className="mt-4 pt-3 border-t border-[#9f7a44]/25 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#6f502d] tabular-nums">
                          {idx + 1}. {item.era === 'bce' ? SCROLL_COPY.ancient[language] : SCROLL_COPY.commonEra[language]}
                        </span>
                        <ShofarNarrationButton
                          id={`tl_${item.id}_${language}`}
                          text={`${item.yearLabel[language]}. ${item.title[language]}. ${item.description[language]}`}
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

          {/* Bottom Era Scrubber Dots */}
          <div className="relative z-10 flex items-center justify-between gap-3 px-4 sm:px-6 pb-4 pt-1">
            <span className="text-[11px] font-bold text-[#5e4221] whitespace-nowrap">
              {SCROLL_COPY.ancient[language]}
            </span>
            <div className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2.5 flex-wrap">
              {milestones.map((item, idx) => {
                const comm = HALL_COMMUNITIES.find((c) => c.id === item.communityId);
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
                    style={{ backgroundColor: comm?.accentColorHex ?? '#9f6f26' }}
                  />
                );
              })}
            </div>
            <span className="text-[11px] font-bold text-[#5e4221] whitespace-nowrap">
              {SCROLL_COPY.commonEra[language]}
            </span>
          </div>
        </div>

        <ParchmentRoller side="end" />
      </div>
    </section>
  );
}
