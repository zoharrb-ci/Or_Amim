import {
  Compass,
  Image as ImageIcon,
  MessageSquare,
  RotateCcw,
  Table2,
  Users,
  Wind,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { prophetVoice } from '../audio/prophetVoice';
import { HALL_COMMUNITIES } from '../data/communitiesAndCharacters';
import {
  HALL_COMMUNITY_IDS,
  matchesMatrixFilter,
  PLACES_CATALOG,
  UNIVERSAL_IDEAS,
  type CommunityFilterValue,
  type ExplorerTab,
  type PlaceId,
  type UniversalIdeaId,
} from '../data/contentMatrix';
import { useLiveContent } from '../hooks/LiveContentContext';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type {
  AgeTier,
  CommunityId,
  HistoricalSource,
  LanguageCode,
  StationId,
  UnityTokenId,
  VirtueId,
} from '../types';
import { ExplorerCharactersView } from './ExplorerCharactersView';
import { ExplorerDialogueView } from './ExplorerDialogueView';
import { ExplorerEmbodiedView } from './ExplorerEmbodiedView';
import { ExplorerMapMissionsView } from './ExplorerMapMissionsView';
import { ExplorerMatrixView } from './ExplorerMatrixView';
import { ExplorerSourcesView } from './ExplorerSourcesView';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
import { HelpGuidanceButton } from './HelpGuidanceButton';

interface UnifiedExplorerModalProps {
  language: LanguageCode;
  ageTier: AgeTier;
  activeTab: ExplorerTab;
  onTabChange: (tab: ExplorerTab) => void;
  communityFilter: CommunityFilterValue;
  onCommunityFilterChange: (community: CommunityFilterValue) => void;
  ideaFilter: 'all' | UniversalIdeaId;
  onIdeaFilterChange: (idea: 'all' | UniversalIdeaId) => void;
  placeFilter: 'all' | PlaceId;
  onPlaceFilterChange: (place: 'all' | PlaceId) => void;
  initialCharacterId?: string | null;
  completedStations: StationId[];
  completedVirtues: VirtueId[];
  completedSubStations: string[];
  completedSymbolMissions: Record<string, boolean>;
  collectedTokens: UnityTokenId[];
  integrationGateUnlocked: boolean;
  onZoomSource: (source: HistoricalSource) => void;
  onTeleportToCharacter: (characterId: string) => void;
  onTeleportStation: (target: StationId | 'gate' | 'plaza') => void;
  onOpenVirtue: (virtueId: VirtueId) => void;
  onOpenHallCommunity: (communityId?: CommunityId | null, mainView?: 'circle' | 'timeline' | 'symbols') => void;
  onOpenJournal?: () => void;
  onPlayMusicCue: (communityId: CommunityId) => void;
  onClose: () => void;
}

const HUB_COPY = {
  title: {
    he: 'מרכז אור עמים — מקורות, דמויות, שיח ומשימות',
    ar: 'مركز نور الأمم — المصادر والشخصيات والحوار والمهام',
    en: 'Light of Nations Hub — Sources, Figures, Dialogue & Map',
  },
  subtitle: {
    junior: {
      he: 'בוחרים עדה, רעיון או מקום — ורואים הכל יחד בשפה פשוטה.',
      ar: 'نختار طائفة أو فكرة أو مكاناً — ونستكشف كل شيء بلغة بسيطة.',
      en: 'Pick a community, idea, or place — explore everything together in simple words.',
    },
    explorer: {
      he: 'גלו יחד את 4 האתרים המרכזיים ו־7 הקהילות של היכל העדות — לפי קהילה, ערך ומקום.',
      ar: 'استكشفوا معاً المحطات الأربع والمجتمعات السبع — حسب المجتمع والقيمة والمكان.',
      en: 'Explore the 4 landmarks and 7 Hall communities together — by community, value, and place.',
    },
  },
  tabs: {
    sources: { he: 'מקורות ומילון', ar: 'المصادر والقاموس', en: 'Sources & Glossary' },
    characters: { he: 'דמויות', ar: 'الشخصيات', en: 'Figures' },
    dialogue: { he: 'כרטיסי שיח', ar: 'بطاقات الحوار', en: 'Dialogue Cards' },
    map: { he: 'מפה ומשימות', ar: 'الخريطة والمهام', en: 'Map & Missions' },
    embodied: { he: 'נשימה והקשבה', ar: 'هدوء وإصغاء', en: 'Calm & Listening' },
    matrix: { he: 'מבט כולל', ar: 'نظرة شاملة', en: 'Full Overview' },
  },
  all: { he: 'הכל', ar: 'الكل', en: 'All' },
  ideaLabel: { he: 'ערך משותף:', ar: 'القيمة:', en: 'Shared Value:' },
  placeLabel: { he: 'מקום:', ar: 'المكان:', en: 'Place:' },
  resetFilters: { he: 'נקה סינון', ar: 'مسح التصفية', en: 'Reset Filters' },
  close: { he: 'סגירה', ar: 'إغلاق', en: 'Close' },
};

export function UnifiedExplorerModal({
  language,
  ageTier,
  activeTab,
  onTabChange,
  communityFilter,
  onCommunityFilterChange,
  ideaFilter,
  onIdeaFilterChange,
  placeFilter,
  onPlaceFilterChange,
  initialCharacterId = null,
  completedStations,
  completedVirtues,
  completedSubStations,
  completedSymbolMissions,
  collectedTokens,
  integrationGateUnlocked,
  onZoomSource,
  onTeleportToCharacter,
  onTeleportStation,
  onOpenVirtue,
  onOpenHallCommunity,
  onOpenJournal,
  onPlayMusicCue,
  onClose,
}: UnifiedExplorerModalProps) {
  const { bundle } = useLiveContent();
  const dir = LANGUAGE_DIRECTION[language];
  const isJunior = ageTier === 'junior';

  useEffect(() => {
    return () => {
      prophetVoice.stop();
    };
  }, []);

  useEffect(() => {
    if (isJunior && activeTab !== 'characters' && activeTab !== 'map' && activeTab !== 'embodied') {
      onTabChange('characters');
    }
  }, [isJunior, activeTab, onTabChange]);

  const halveForJunior = <T,>(arr: T[]): T[] =>
    isJunior && arr.length > 2 ? arr.slice(0, Math.ceil(arr.length / 2)) : arr;

  const filteredSources = halveForJunior(
    bundle.sources.filter((s) =>
      matchesMatrixFilter(s, communityFilter, ideaFilter, placeFilter),
    ),
  );
  const filteredCharacters = halveForJunior(
    bundle.characters.filter((c) =>
      matchesMatrixFilter(c, communityFilter, ideaFilter, placeFilter),
    ),
  );
  const filteredDialogue = halveForJunior(
    bundle.dialogueCards.filter((d) =>
      matchesMatrixFilter(d, communityFilter, ideaFilter, placeFilter),
    ),
  );
  const filteredMissions = halveForJunior(
    bundle.missions.filter((m) =>
      matchesMatrixFilter(m, communityFilter, ideaFilter, placeFilter),
    ),
  );
  const filteredMatrixRows = bundle.matrixRows.filter((r) =>
    matchesMatrixFilter(r, communityFilter, ideaFilter, placeFilter),
  );

  const filteredEmbodied = halveForJunior(
    bundle.somaticConcepts.filter((c) => {
      if (communityFilter !== 'all' && c.linkedCommunityId !== communityFilter) return false;
      if (ideaFilter !== 'all' && !c.linkedIdeas.includes(ideaFilter)) return false;
      if (placeFilter !== 'all' && c.linkedPlaceId !== placeFilter) return false;
      return true;
    }),
  );

  // Live count per community button matching the active tab (and current idea/place filters)
  const countForCommunity = (comm: CommunityFilterValue): number => {
    if (activeTab === 'embodied') {
      return bundle.somaticConcepts.filter((c) => {
        if (comm !== 'all' && c.linkedCommunityId !== comm) return false;
        if (ideaFilter !== 'all' && !c.linkedIdeas.includes(ideaFilter)) return false;
        if (placeFilter !== 'all' && c.linkedPlaceId !== placeFilter) return false;
        return true;
      }).length;
    }
    const pool =
      activeTab === 'sources'
        ? bundle.sources
        : activeTab === 'characters'
          ? bundle.characters
          : activeTab === 'dialogue'
            ? bundle.dialogueCards
            : activeTab === 'map'
              ? bundle.missions
              : bundle.matrixRows;
    return pool.filter((item) => matchesMatrixFilter(item, comm, ideaFilter, placeFilter)).length;
  };

  const hasSecondaryFilter =
    communityFilter !== 'all' || ideaFilter !== 'all' || placeFilter !== 'all';

  const resetAllFilters = () => {
    onCommunityFilterChange('all');
    onIdeaFilterChange('all');
    onPlaceFilterChange('all');
  };

  return (
    <div
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-labelledby="unified-explorer-title"
      className="no-print fixed inset-0 z-40 bg-[#070c16]/84 flex items-center justify-center p-2.5 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          prophetVoice.stop();
          onClose();
        }
      }}
    >
      <div className="hud-surface-strong w-full max-w-6xl max-h-[92vh] rounded-2xl border border-amber-400/25 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <header className="px-4 sm:px-6 pt-4 pb-3 border-b hairline-divider flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-0.5">
            <h2
              id="unified-explorer-title"
              className="font-display text-lg sm:text-2xl font-bold text-[#f8f3e8] leading-snug"
            >
              {HUB_COPY.title[language]}
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              {HUB_COPY.subtitle[ageTier][language]}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <HelpGuidanceButton topic="explorer_hub" language={language} />
            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                onClose();
              }}
              aria-label={HUB_COPY.close[language]}
              className="p-2 rounded-xl text-stone-300 hover:bg-white/10 hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Hebrew 7-11 Niqqud + 3-Speed Narration Bar */}
        <div className="px-4 sm:px-6 pt-2 empty:hidden">
          <HebrewJuniorReadingBar variant="inline" theme="dark" />
        </div>

        {/* Level 1 Tabs */}
        <nav
          aria-label={HUB_COPY.title[language]}
          role="tablist"
          className="px-4 sm:px-6 py-2.5 border-b hairline-divider bg-slate-950/60 flex items-center gap-1.5 overflow-x-auto subtle-scroll"
        >
          {(
            isJunior
              ? ([
                  { id: 'characters', Icon: Users, count: filteredCharacters.length },
                  { id: 'map', Icon: Compass, count: filteredMissions.length },
                  { id: 'embodied', Icon: Wind, count: filteredEmbodied.length },
                ] as const)
              : ([
                  { id: 'sources', Icon: ImageIcon, count: filteredSources.length },
                  { id: 'characters', Icon: Users, count: filteredCharacters.length },
                  { id: 'dialogue', Icon: MessageSquare, count: filteredDialogue.length },
                  { id: 'map', Icon: Compass, count: filteredMissions.length },
                  { id: 'embodied', Icon: Wind, count: filteredEmbodied.length },
                  { id: 'matrix', Icon: Table2, count: filteredMatrixRows.length },
                ] as const)
          ).map(({ id, Icon, count }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  prophetVoice.stop();
                  onTabChange(id);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-900/60 text-stone-300 hover:text-white hover:bg-slate-800 border hairline-divider'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{HUB_COPY.tabs[id][language]}</span>
                <span className="tabular-nums opacity-80">({count})</span>
              </button>
            );
          })}
        </nav>

        {/* Level 2 Shared 3-Axis Filter Bar (All + 7 Communities + Universal Idea + Place) */}
        <div className="px-4 sm:px-6 py-2.5 border-b hairline-divider bg-slate-950/35 space-y-2">
          <div className="flex items-center gap-1.5 overflow-x-auto subtle-scroll pb-0.5">
            <button
              type="button"
              onClick={() => onCommunityFilterChange('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                communityFilter === 'all'
                  ? 'bg-stone-100 text-slate-950'
                  : 'bg-slate-900/70 text-stone-300 hover:text-white border hairline-divider'
              }`}
            >
              {HUB_COPY.all[language]}
              {!isJunior && (
                <>
                  {' '}
                  <span className="tabular-nums opacity-75">({countForCommunity('all')})</span>
                </>
              )}
            </button>
            {HALL_COMMUNITY_IDS.map((commId) => {
              const comm = HALL_COMMUNITIES.find((c) => c.id === commId);
              if (!comm) return null;
              const active = communityFilter === commId;
              return (
                <button
                  key={commId}
                  type="button"
                  onClick={() => onCommunityFilterChange(commId)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                    active
                      ? 'text-slate-950 border-transparent'
                      : 'bg-slate-900/70 text-stone-200 hover:text-white border-white/10'
                  }`}
                  style={
                    active
                      ? { backgroundColor: comm.accentColorHex }
                      : undefined
                  }
                >
                  {comm.name[language]}
                  {!isJunior && (
                    <>
                      {' '}
                      <span className="tabular-nums opacity-80">({countForCommunity(commId)})</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          {!isJunior && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <label className="inline-flex items-center gap-1.5 text-stone-300">
                <span className="whitespace-nowrap">{HUB_COPY.ideaLabel[language]}</span>
                <select
                  value={ideaFilter}
                  onChange={(e) => onIdeaFilterChange(e.target.value as 'all' | UniversalIdeaId)}
                  className="rounded-lg bg-slate-900 border hairline-divider px-2.5 py-1 text-xs text-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-400"
                >
                  <option value="all">{HUB_COPY.all[language]}</option>
                  {UNIVERSAL_IDEAS.map((idea) => (
                    <option key={idea.id} value={idea.id}>
                      {idea.label[language]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="inline-flex items-center gap-1.5 text-stone-300">
                <span className="whitespace-nowrap">{HUB_COPY.placeLabel[language]}</span>
                <select
                  value={placeFilter}
                  onChange={(e) => onPlaceFilterChange(e.target.value as 'all' | PlaceId)}
                  className="rounded-lg bg-slate-900 border hairline-divider px-2.5 py-1 text-xs text-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-400"
                >
                  <option value="all">{HUB_COPY.all[language]}</option>
                  {PLACES_CATALOG.map((pl) => (
                    <option key={pl.id} value={pl.id}>
                      {pl.label[language]}
                    </option>
                  ))}
                </select>
              </label>

              {hasSecondaryFilter && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-amber-300 hover:bg-amber-500/15 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>{HUB_COPY.resetFilters[language]}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto subtle-scroll p-4 sm:p-6">
          {activeTab === 'sources' && (
            <ExplorerSourcesView
              language={language}
              ageTier={ageTier}
              items={filteredSources}
              onZoomSource={onZoomSource}
              onSelectCommunity={onCommunityFilterChange}
              onSelectIdea={onIdeaFilterChange}
              onSelectPlace={onPlaceFilterChange}
            />
          )}

          {activeTab === 'characters' && (
            <ExplorerCharactersView
              language={language}
              ageTier={ageTier}
              characters={filteredCharacters}
              initialSelectedId={initialCharacterId}
              onTeleportToCharacter={onTeleportToCharacter}
              onOpenHallCommunity={onOpenHallCommunity}
              onPlayMusicCue={onPlayMusicCue}
              onSelectCommunity={onCommunityFilterChange}
              onSelectIdea={onIdeaFilterChange}
              onSelectPlace={onPlaceFilterChange}
            />
          )}

          {activeTab === 'dialogue' && (
            <ExplorerDialogueView
              language={language}
              ageTier={ageTier}
              cards={filteredDialogue}
              onZoomSource={onZoomSource}
              onSelectCommunity={onCommunityFilterChange}
              onSelectIdea={onIdeaFilterChange}
              onSelectPlace={onPlaceFilterChange}
            />
          )}

          {activeTab === 'map' && (
            <ExplorerMapMissionsView
              language={language}
              ageTier={ageTier}
              missions={filteredMissions}
              completedStations={completedStations}
              completedVirtues={completedVirtues}
              completedSubStations={completedSubStations}
              completedSymbolMissions={completedSymbolMissions}
              collectedTokens={collectedTokens}
              integrationGateUnlocked={integrationGateUnlocked}
              activeCommunityFilter={communityFilter}
              activePlaceFilter={placeFilter}
              onTeleportStation={onTeleportStation}
              onOpenVirtue={onOpenVirtue}
              onOpenHallCommunity={onOpenHallCommunity}
              onSelectCommunity={onCommunityFilterChange}
              onSelectIdea={onIdeaFilterChange}
              onSelectPlace={onPlaceFilterChange}
            />
          )}

          {activeTab === 'embodied' && (
            <ExplorerEmbodiedView
              language={language}
              ageTier={ageTier}
              communityFilter={communityFilter}
              ideaFilter={ideaFilter}
              placeFilter={placeFilter}
              onSelectCommunity={onCommunityFilterChange}
              onSelectIdea={onIdeaFilterChange}
              onSelectPlace={onPlaceFilterChange}
              onOpenTimeline={() => onOpenHallCommunity(null, 'timeline')}
              onOpenHallCommunity={(c) => onOpenHallCommunity(c, 'circle')}
              onOpenJournalOrGate={() => {
                if (onOpenJournal) onOpenJournal();
                else onOpenHallCommunity(null, 'circle');
              }}
            />
          )}

          {activeTab === 'matrix' && (
            <ExplorerMatrixView
              language={language}
              ageTier={ageTier}
              rows={filteredMatrixRows}
              onOpenRow={(tab, comm) => {
                onCommunityFilterChange(comm);
                onTabChange(tab);
              }}
              onSelectIdea={onIdeaFilterChange}
              onSelectPlace={onPlaceFilterChange}
            />
          )}
        </div>
      </div>
    </div>
  );
}
