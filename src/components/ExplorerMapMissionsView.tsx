import { CheckCircle2, Circle, Compass, Lock, Users } from 'lucide-react';
import { stationToPlace } from '../data/contentMatrix';
import {
  pickAgeText,
  type CommunityFilterValue,
  type MatrixMissionItem,
  type PlaceId,
  type UniversalIdeaId,
} from '../data/contentMatrixTypes';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { THREE_FAITHS_STATIONS, TOKEN_LABELS } from '../i18n/translations';
import type {
  AgeTier,
  CommunityId,
  LanguageCode,
  StationId,
  UnityTokenId,
  VirtueId,
} from '../types';
import { ThematicLinkRow } from './ThematicLinkRow';

interface ExplorerMapMissionsViewProps {
  language: LanguageCode;
  ageTier: AgeTier;
  missions: MatrixMissionItem[];
  completedStations: StationId[];
  completedVirtues: VirtueId[];
  completedSubStations: string[];
  completedSymbolMissions: Record<string, boolean>;
  collectedTokens: UnityTokenId[];
  integrationGateUnlocked: boolean;
  activeCommunityFilter: CommunityFilterValue;
  activePlaceFilter: 'all' | PlaceId;
  onTeleportStation: (target: StationId | 'gate' | 'plaza') => void;
  onOpenVirtue: (virtueId: VirtueId) => void;
  onOpenHallCommunity: (communityId?: CommunityId | null) => void;
  onSelectCommunity: (c: CommunityFilterValue) => void;
  onSelectIdea: (idea: 'all' | UniversalIdeaId) => void;
  onSelectPlace: (place: 'all' | PlaceId) => void;
}

const COPY = {
  mapHeading: { he: 'מפת ניווט מרחבית (קבועה)', ar: 'خريطة التنقل (ثابتة)', en: 'Spatial Map (Fixed Orientation)' },
  missionsHeading: { he: 'משימות ותחנות פעילות', ar: 'المهام والمحطات النشطة', en: 'Missions & Stations' },
  north: { he: 'צפון', ar: 'شمال', en: 'North' },
  west: { he: 'מערב', ar: 'غرب', en: 'West' },
  east: { he: 'מזרח', ar: 'شرق', en: 'East' },
  south: { he: 'דרום', ar: 'جنوب', en: 'South' },
  center: { he: 'מרכז · היכל העדות', ar: 'المركز · قاعة الطوائف', en: 'Center · Hall of Communities' },
  gateOpen: { he: 'שער הסיום פתוח', ar: 'بوابة الختام مفتوحة', en: 'Final Gate Unlocked' },
  gateLocked: { he: 'שער הסיום (נפתח לאחר 3 מוקדים + כבוד)', ar: 'بوابة الختام (بعد 3 محطات)', en: 'Final Gate (3 Sanctuaries + Respect)' },
  done: { he: 'הושלם', ar: 'مكتمل', en: 'Completed' },
  available: { he: 'זמין', ar: 'متاح', en: 'Available' },
  go: { he: 'פתח / נווט', ar: 'انتقل', en: 'Go' },
  types: {
    sanctuary: { he: 'מוקד ראשי', ar: 'محطة رئيسية', en: 'Sanctuary' },
    sub_station: { he: 'תת־תחנה', ar: 'محطة فرعية', en: 'Sub-station' },
    symbol: { he: 'משימת סמל', ar: 'مهمة رمز', en: 'Symbol Mission' },
    virtue: { he: 'סגולה משותפת לכולם', ar: 'فضيلة إنسانية', en: 'Virtue Station' },
  },
  empty: {
    he: 'לא נמצאו משימות התואמות לסינון שנבחר.',
    ar: 'لا توجد مهام مطابقة للتصفية.',
    en: 'No missions match the selected filter.',
  },
};

export function ExplorerMapMissionsView({
  language,
  ageTier,
  missions,
  completedStations,
  completedVirtues,
  completedSubStations,
  completedSymbolMissions,
  collectedTokens,
  integrationGateUnlocked,
  activeCommunityFilter,
  activePlaceFilter,
  onTeleportStation,
  onOpenVirtue,
  onOpenHallCommunity,
  onSelectCommunity,
  onSelectIdea,
  onSelectPlace,
}: ExplorerMapMissionsViewProps) {
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);

  const isMissionCompleted = (m: MatrixMissionItem): boolean => {
    if (m.missionType === 'sanctuary' && m.stationId) {
      return completedStations.includes(m.stationId);
    }
    if (m.missionType === 'sub_station') {
      const subId = m.id.replace('ms_sub_', '');
      return completedSubStations.includes(subId);
    }
    if (m.missionType === 'symbol') {
      const symId = m.id.replace('ms_sym_', '');
      return Boolean(completedSymbolMissions[symId]);
    }
    if (m.missionType === 'virtue' && m.virtueId) {
      return completedVirtues.includes(m.virtueId);
    }
    return false;
  };

  const renderNode = (stationIdx: number, dirLabel: string) => {
    const s = THREE_FAITHS_STATIONS[stationIdx];
    const done = completedStations.includes(s.id);
    const commMatch =
      activeCommunityFilter === 'all' ||
      (stationIdx === 0 && activeCommunityFilter === 'judaism') ||
      (stationIdx === 1 && activeCommunityFilter === 'islam') ||
      (stationIdx === 2 && activeCommunityFilter === 'christianity') ||
      (stationIdx === 3 && activeCommunityFilter === 'druze');
    const placeMatch =
      activePlaceFilter === 'all' || activePlaceFilter === stationToPlace(s.id);
    const highlighted = commMatch && placeMatch;

    return (
      <button
        key={s.id}
        type="button"
        onClick={() => onTeleportStation(s.id)}
        className={`w-full rounded-xl border p-3 text-start transition-all cursor-pointer space-y-1 ${
          highlighted ? 'opacity-100' : 'opacity-45 hover:opacity-85'
        }`}
        style={{
          borderColor: done ? s.accentColorHex : `${s.accentColorHex}66`,
          backgroundColor: done ? `${s.accentColorHex}22` : 'rgba(15, 23, 42, 0.85)',
        }}
      >
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
          <span style={{ color: s.accentColorHex }}>{dirLabel}</span>
          <span className={done ? 'text-emerald-300' : 'text-stone-400'}>
            {done ? COPY.done[language] : COPY.available[language]}
          </span>
        </div>
        <div className="text-xs sm:text-sm font-bold text-[#f8f3e8] leading-snug">
          {s.title[language]}
        </div>
        <div className="text-[11px] text-stone-300">
          {TOKEN_LABELS[s.unityToken][language]}
          {collectedTokens.includes(s.unityToken) ? ' · ✓' : ''}
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Fixed Cardinal Spatial Map (always LTR grid so compass directions stay spatially invariant) */}
      <section className="space-y-2.5">
        <h3 className="text-xs sm:text-sm font-semibold text-stone-300">
          {COPY.mapHeading[language]}
        </h3>
        <div
          dir="ltr"
          className="rounded-2xl border hairline-divider bg-slate-950/65 p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-center"
        >
          <div className="hidden sm:block" />
          {renderNode(0, `N · ${COPY.north[language]}`)}
          <div className="hidden sm:block" />

          {renderNode(1, `W · ${COPY.west[language]}`)}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onOpenHallCommunity(null)}
              className="w-full rounded-xl border border-amber-400/50 bg-amber-500/12 hover:bg-amber-500/20 p-3 text-center transition-colors cursor-pointer"
            >
              <Users className="w-4 h-4 text-amber-300 mx-auto mb-1" aria-hidden="true" />
              <div className="text-xs font-bold text-amber-200">{COPY.center[language]}</div>
            </button>
            <button
              type="button"
              onClick={() => onTeleportStation('gate')}
              className={`w-full rounded-xl border px-3 py-2 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                integrationGateUnlocked
                  ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                  : 'border-white/15 bg-slate-900/70 text-stone-300 hover:bg-slate-800'
              }`}
            >
              {integrationGateUnlocked ? (
                <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">
                {integrationGateUnlocked ? COPY.gateOpen[language] : COPY.gateLocked[language]}
              </span>
            </button>
          </div>
          {renderNode(2, `E · ${COPY.east[language]}`)}

          <div className="hidden sm:block" />
          {renderNode(3, `S · ${COPY.south[language]}`)}
          <div className="hidden sm:block" />
        </div>
      </section>

      {/* Filterable Mission Directory */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs sm:text-sm font-semibold text-stone-300">
            {COPY.missionsHeading[language]}{' '}
            <span className="tabular-nums text-amber-300">({missions.length})</span>
          </h3>
        </div>

        {missions.length === 0 ? (
          <div className="rounded-xl border hairline-divider bg-slate-900/50 p-8 text-center text-sm text-stone-400">
            {COPY.empty[language]}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {missions.map((m) => {
              const done = isMissionCompleted(m);
              return (
                <article
                  key={m.id}
                  className="rounded-xl bg-slate-900/70 border hairline-divider p-4 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] text-stone-400">
                        <span style={{ color: m.accentHex }} className="font-semibold">
                          {COPY.types[m.missionType][language]}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span className={done ? 'text-emerald-300 font-semibold' : 'text-stone-400'}>
                          {done ? COPY.done[language] : COPY.available[language]}
                        </span>
                      </p>
                      <h4 className="text-sm sm:text-base font-bold text-stone-100 leading-snug mt-0.5">
                        {fmt(m.title[language])}
                      </h4>
                    </div>
                    {done ? (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                  </div>

                  <p className="text-xs text-stone-300 leading-relaxed">
                    {fmt(pickAgeText(m.instruction, language, ageTier))}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (m.virtueId) {
                          onOpenVirtue(m.virtueId);
                        } else if (m.hallCommunityId) {
                          onOpenHallCommunity(m.hallCommunityId);
                        } else if (m.stationId) {
                          onTeleportStation(m.stationId);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-xs font-semibold text-stone-100 transition-colors cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{COPY.go[language]}</span>
                    </button>
                  </div>

                  <ThematicLinkRow
                    language={language}
                    communityId={m.communityId}
                    universalIdeas={m.universalIdeas}
                    placeId={m.placeId}
                    onSelectCommunity={onSelectCommunity}
                    onSelectIdea={onSelectIdea}
                    onSelectPlace={onSelectPlace}
                    compact
                  />
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
