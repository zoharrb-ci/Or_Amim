import { BookOpen, Image as ImageIcon, Layers, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { HALL_COMMUNITIES } from '../data/communitiesAndCharacters';
import {
  isVisibleForBand,
  pickBandText,
  type CommunityFilterValue,
  type MatrixSourceItem,
  type PlaceId,
  type UniversalIdeaId,
} from '../data/contentMatrixTypes';
import { normalizeComplexityBand } from '../game/complexity';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import type { AgeTier, ComplexityBand, HistoricalSource, LanguageCode } from '../types';
import { CommunityEmblem } from './CommunityEmblem';
import { ShofarNarrationButton } from './ShofarNarrationButton';
import { ThematicLinkRow } from './ThematicLinkRow';

interface ExplorerSourcesViewProps {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  items: MatrixSourceItem[];
  onZoomSource: (source: HistoricalSource) => void;
  onSelectCommunity: (c: CommunityFilterValue) => void;
  onSelectIdea: (idea: 'all' | UniversalIdeaId) => void;
  onSelectPlace: (place: 'all' | PlaceId) => void;
}

const COPY = {
  all: { he: 'הכל', ar: 'الكل', en: 'All' },
  glossary: { he: 'מילון מושגים', ar: 'قاموس المصطلحات', en: 'Glossary' },
  source: { he: 'מקורות היסטוריים', ar: 'مصادر تاريخية', en: 'Historical Sources' },
  sourceYouth: { he: 'מקורות וסיפורים', ar: 'مصادر وقصص', en: 'Stories & Sources' },
  deepBadge: { he: 'העמקה משווה · 14+', ar: 'تعمّق مقارن · 14+', en: 'Comparative · 14+' },
  listen: { he: 'שמע', ar: 'استمع', en: 'Listen' },
  zoom: { he: 'הגדלת תמונה', ar: 'تكبير الصورة', en: 'Zoom image' },
  empty: {
    he: 'לא נמצאו מקורות או מושגים התואמים לסינון הנבחר.',
    ar: 'لم يتم العثور على مصادر أو مصطلحات مطابقة للتصفية.',
    en: 'No sources or glossary terms match the selected filter.',
  },
};

function MatrixSourceCard({
  item,
  language,
  band,
  onZoomSource,
  onSelectCommunity,
  onSelectIdea,
  onSelectPlace,
}: {
  item: MatrixSourceItem;
  language: LanguageCode;
  band: ComplexityBand;
  onZoomSource: (source: HistoricalSource) => void;
  onSelectCommunity: (c: CommunityFilterValue) => void;
  onSelectIdea: (idea: 'all' | UniversalIdeaId) => void;
  onSelectPlace: (place: 'all' | PlaceId) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);
  const comm = HALL_COMMUNITIES.find((c) => c.id === item.communityId);
  const accent = comm?.accentColorHex ?? '#d4a843';
  const title = fmt(item.title[language]);
  const subtitle = fmt(item.subtitle[language]);
  const desc = fmt(pickBandText(item.description, language, band));
  const note = fmt(pickBandText(item.note, language, band));
  const hasImage = Boolean(item.imageUrl) && !imgFailed;
  const sourceLabel = band === '14_plus' ? COPY.source[language] : COPY.sourceYouth[language];
  const hasDeepLayer = band === '14_plus' && Boolean(item.description.deep);

  const toHistoricalSource = (): HistoricalSource => ({
    id: item.id,
    title: item.title[language],
    subtitle: item.subtitle[language],
    imageUrl: item.imageUrl ?? '',
    description: pickBandText(item.description, language, band),
    clueNote: pickBandText(item.note, language, band),
    stationTag: item.stationTag[language],
  });

  return (
    <article className="group rounded-xl overflow-hidden bg-slate-900/75 border hairline-divider flex flex-col">
      {/* Visual header (photo or dignified community emblem plate) */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-950">
        {hasImage ? (
          <>
            <img
              src={item.imageUrl}
              alt={title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none"
            />
            <button
              type="button"
              onClick={() => onZoomSource(toHistoricalSource())}
              aria-label={`${COPY.zoom[language]}: ${title}`}
              className="absolute top-2.5 end-2.5 p-2 rounded-lg bg-slate-950/75 hover:bg-amber-500 hover:text-slate-950 text-stone-100 transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </>
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-2.5 p-4 text-center"
            style={{
              background: `radial-gradient(circle at 50% 35%, ${accent}33 0%, rgba(15,23,42,0.96) 72%)`,
            }}
          >
            <div style={{ color: accent }}>
              <CommunityEmblem communityId={item.communityId} className="w-12 h-12" />
            </div>
            <span className="text-xs font-medium text-stone-300">
              {item.kind === 'glossary' ? COPY.glossary[language] : sourceLabel}
            </span>
          </div>
        )}
        <span className="absolute bottom-2 start-3 text-[11px] font-medium text-stone-100 drop-shadow">
          {item.stationTag[language]}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] text-amber-300/90 leading-snug">
              {item.kind === 'glossary' ? COPY.glossary[language] : sourceLabel}
              <span aria-hidden="true"> · </span>
              {subtitle}
            </p>
            <h3 className="font-display text-base font-bold text-stone-100 leading-snug mt-0.5">
              {title}
            </h3>
            {hasDeepLayer && (
              <span className="inline-block mt-1 text-[10px] font-semibold tracking-wide text-sky-300/95">
                {COPY.deepBadge[language]}
              </span>
            )}
          </div>
          <ShofarNarrationButton
            id={`matrix_src_${item.id}_${language}_${band}`}
            text={`${title}. ${desc}`}
            label={COPY.listen[language]}
            language={language}
            compact
          />
        </div>

        <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">{desc}</p>
        <p className="text-xs text-emerald-300/90 leading-relaxed">{note}</p>

        <ThematicLinkRow
          language={language}
          communityId={item.communityId}
          universalIdeas={item.universalIdeas}
          placeId={item.placeId}
          onSelectCommunity={onSelectCommunity}
          onSelectIdea={onSelectIdea}
          onSelectPlace={onSelectPlace}
          compact
        />
      </div>
    </article>
  );
}

export function ExplorerSourcesView({
  language,
  ageTier,
  complexityBand,
  items,
  onZoomSource,
  onSelectCommunity,
  onSelectIdea,
  onSelectPlace,
}: ExplorerSourcesViewProps) {
  const [kindFilter, setKindFilter] = useState<'all' | 'glossary' | 'source'>('all');
  const band = complexityBand ?? normalizeComplexityBand(ageTier);
  const sourceLabel = band === '14_plus' ? COPY.source[language] : COPY.sourceYouth[language];

  const bandItems = items.filter((item) => isVisibleForBand(item.minBand, band));
  const glossaryCount = bandItems.filter((i) => i.kind === 'glossary').length;
  const sourceCount = bandItems.filter((i) => i.kind === 'source').length;
  const visible = bandItems.filter((i) => kindFilter === 'all' || i.kind === kindFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { id: 'all', label: COPY.all[language], count: bandItems.length, Icon: Layers },
            { id: 'glossary', label: COPY.glossary[language], count: glossaryCount, Icon: BookOpen },
            { id: 'source', label: sourceLabel, count: sourceCount, Icon: ImageIcon },
          ] as const
        ).map(({ id, label, count, Icon }) => {
          const active = kindFilter === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setKindFilter(id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-900/70 text-stone-300 hover:text-white border hairline-divider'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{label}</span>
              <span className="tabular-nums opacity-80">({count})</span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-xl border hairline-divider bg-slate-900/50 p-10 text-center text-sm text-stone-400">
          {COPY.empty[language]}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((item) => (
            <MatrixSourceCard
              key={item.id}
              item={item}
              language={language}
              band={band}
              onZoomSource={onZoomSource}
              onSelectCommunity={onSelectCommunity}
              onSelectIdea={onSelectIdea}
              onSelectPlace={onSelectPlace}
            />
          ))}
        </div>
      )}
    </div>
  );
}
