import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HALL_COMMUNITIES } from '../data/communitiesAndCharacters';
import { getUnifiedSourceById } from '../data/contentMatrixSources';
import {
  isVisibleForBand,
  pickBandText,
  type CommunityFilterValue,
  type MatrixDialogueItem,
  type PlaceId,
  type UniversalIdeaId,
} from '../data/contentMatrixTypes';
import { normalizeComplexityBand } from '../game/complexity';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { AgeTier, ComplexityBand, HistoricalSource, LanguageCode } from '../types';
import { CommunityEmblem } from './CommunityEmblem';
import { ShofarNarrationButton } from './ShofarNarrationButton';
import { ThematicLinkRow } from './ThematicLinkRow';

interface ExplorerDialogueViewProps {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  cards: MatrixDialogueItem[];
  onZoomSource: (source: HistoricalSource) => void;
  onSelectCommunity: (c: CommunityFilterValue) => void;
  onSelectIdea: (idea: 'all' | UniversalIdeaId) => void;
  onSelectPlace: (place: 'all' | PlaceId) => void;
}

const COPY = {
  cardOf: { he: 'כרטיסייה', ar: 'بطاقة', en: 'Card' },
  of: { he: 'מתוך', ar: 'من', en: 'of' },
  questionHeading: { he: 'שאלה לשיח', ar: 'سؤال للحوار', en: 'Discussion Question' },
  deepBadge: { he: 'העמקה משווה · 14+', ar: 'تعمّق مقارن · 14+', en: 'Comparative · 14+' },
  prev: { he: 'הקודמת', ar: 'السابقة', en: 'Previous' },
  next: { he: 'הבאה', ar: 'التالية', en: 'Next' },
  listen: { he: 'שמע', ar: 'استمع', en: 'Listen' },
  zoom: { he: 'הגדלת תמונה', ar: 'تكبير الصورة', en: 'Zoom image' },
  empty: {
    he: 'אין כרטיסי שיח התואמים לסינון שנבחר.',
    ar: 'لا توجد بطاقات حوار مطابقة للتصفية.',
    en: 'No dialogue cards match the selected filter.',
  },
};

export function ExplorerDialogueView({
  language,
  ageTier,
  complexityBand,
  cards,
  onZoomSource,
  onSelectCommunity,
  onSelectIdea,
  onSelectPlace,
}: ExplorerDialogueViewProps) {
  const [index, setIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);
  const isRtl = LANGUAGE_DIRECTION[language] === 'rtl';
  const band = complexityBand ?? normalizeComplexityBand(ageTier);

  const bandCards = cards.filter((c) => isVisibleForBand(c.minBand, band));

  useEffect(() => {
    setIndex(0);
    setImgFailed(false);
  }, [bandCards.length, bandCards[0]?.id, band]);

  if (bandCards.length === 0) {
    return (
      <div className="rounded-xl border hairline-divider bg-slate-900/50 p-10 text-center text-sm text-stone-400">
        {COPY.empty[language]}
      </div>
    );
  }

  const safeIdx = Math.min(index, bandCards.length - 1);
  const card = bandCards[safeIdx];
  const comm = HALL_COMMUNITIES.find((c) => c.id === card.communityId);
  const accent = comm?.accentColorHex ?? '#d4a843';
  const linkedSource = getUnifiedSourceById(card.linkedSourceId);

  const title = fmt(card.title[language]);
  const story = fmt(pickBandText(card.story, language, band));
  const question = fmt(pickBandText(card.question, language, band));
  const tag = fmt(card.tag[language]);
  const cite = fmt(card.sourceCite[language]);
  const narration = `${title}. ${story} ${COPY.questionHeading[language]}: ${question}`;
  const hasDeepLayer = band === '14_plus' && Boolean(card.story.deep);

  const go = (nextIdx: number) => {
    setIndex((nextIdx + bandCards.length) % bandCards.length);
    setImgFailed(false);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Story & question reading panel */}
        <article className="lg:col-span-7 rounded-2xl bg-slate-900/75 border hairline-divider p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-stone-400">
              <span style={{ color: accent }} className="font-semibold">
                {tag}
              </span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">
                {COPY.cardOf[language]} {safeIdx + 1} {COPY.of[language]} {bandCards.length}
              </span>
              {hasDeepLayer && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span className="text-sky-300 font-semibold">{COPY.deepBadge[language]}</span>
                </>
              )}
            </div>
            <ShofarNarrationButton
              id={`dlg_${card.id}_${language}_${band}`}
              text={narration}
              label={COPY.listen[language]}
              language={language}
              compact
            />
          </div>

          <div className="space-y-1">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f8f3e8] leading-snug">
              {title}
            </h3>
            <p className="text-xs text-stone-400">{cite}</p>
          </div>

          <p className="text-sm sm:text-base text-stone-100 leading-relaxed max-w-prose">
            {story}
          </p>

          <div className="pt-4 border-t hairline-divider space-y-1.5">
            <p className="text-xs font-bold text-emerald-300">{COPY.questionHeading[language]}</p>
            <p className="text-sm sm:text-base font-medium text-amber-100 leading-relaxed max-w-prose">
              {question}
            </p>
          </div>

          <div className="mt-auto">
            <ThematicLinkRow
              language={language}
              communityId={card.communityId}
              universalIdeas={card.universalIdeas}
              placeId={card.placeId}
              onSelectCommunity={onSelectCommunity}
              onSelectIdea={onSelectIdea}
              onSelectPlace={onSelectPlace}
            />
          </div>
        </article>

        {/* Linked source illustration / emblem */}
        <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-slate-950 border hairline-divider flex flex-col">
          <div className="relative flex-1 min-h-[220px] overflow-hidden">
            {linkedSource?.imageUrl && !imgFailed ? (
              <>
                <img
                  src={linkedSource.imageUrl}
                  alt={linkedSource.title[language]}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    onZoomSource({
                      id: linkedSource.id,
                      title: linkedSource.title[language],
                      subtitle: linkedSource.subtitle[language],
                      imageUrl: linkedSource.imageUrl ?? '',
                      description: pickBandText(linkedSource.description, language, band),
                      clueNote: pickBandText(linkedSource.note, language, band),
                      stationTag: linkedSource.stationTag[language],
                    })
                  }
                  aria-label={COPY.zoom[language]}
                  className="absolute top-3 end-3 p-2 rounded-lg bg-slate-950/75 hover:bg-amber-500 hover:text-slate-950 text-stone-100 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </>
            ) : (
              <div
                className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3"
                style={{
                  background: `radial-gradient(circle at 50% 40%, ${accent}33 0%, rgba(15,23,42,0.96) 72%)`,
                }}
              >
                <div style={{ color: accent }}>
                  <CommunityEmblem communityId={card.communityId} className="w-16 h-16" />
                </div>
                <p className="text-sm font-medium text-stone-200">{comm?.name[language]}</p>
              </div>
            )}
            {linkedSource && (
              <div className="absolute bottom-3 inset-x-4 text-xs text-stone-100">
                <div className="font-semibold">{linkedSource.title[language]}</div>
                <div className="text-stone-300 text-[11px]">{linkedSource.subtitle[language]}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t hairline-divider">
        <button
          type="button"
          onClick={() => go(safeIdx - 1)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border hairline-divider bg-slate-900/70 hover:bg-slate-800 text-xs sm:text-sm font-medium text-stone-100 cursor-pointer transition-colors"
        >
          {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          <span>{COPY.prev[language]}</span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {bandCards.map((c, i) => (
            <button
              key={c.id}
              type="button"
              aria-label={`${COPY.cardOf[language]} ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                i === safeIdx ? 'w-6 bg-amber-400' : 'w-2.5 bg-white/25 hover:bg-white/45'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(safeIdx + 1)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
        >
          <span>{COPY.next[language]}</span>
          {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
