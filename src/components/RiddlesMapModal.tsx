import { Award, BookOpen, CheckCircle2, Compass, Lock, MapPin, Sparkles, Users, X } from 'lucide-react';
import { VIRTUE_STATIONS } from '../data/newContent';
import {
  LANGUAGE_DIRECTION,
  THREE_FAITHS_STATIONS,
  TOKEN_LABELS,
  UI_TRANSLATIONS,
} from '../i18n/translations';
import {
  COMPLEXITY_BAND_SHORT_LABELS,
  normalizeComplexityBand,
} from '../game/complexity';
import type {
  AgeTier,
  ComplexityBand,
  LanguageCode,
  LastTreePosition,
  StationId,
  ThreeFaithsStation,
  UnityTokenId,
  VirtueId,
} from '../types';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { MissionPositionIndicator } from './MissionPositionIndicator';

interface RiddlesMapModalProps {
  language: LanguageCode;
  ageTier?: AgeTier;
  complexityBand?: ComplexityBand;
  lastTreePosition?: LastTreePosition | null;
  completedStations: StationId[];
  completedVirtues?: VirtueId[];
  collectedTokens: UnityTokenId[];
  integrationGateUnlocked: boolean;
  onTeleportStation: (target: StationId | 'gate' | 'plaza') => void;
  onOpenVirtue?: (virtueId: VirtueId) => void;
  onOpenHallOfCommunities?: () => void;
  onOpenCharacters?: () => void;
  onReturnToFramingStory: () => void;
  onClose: () => void;
}

const MAP_COPY = {
  fixedLayoutHint: {
    he: 'מפת הניווט המרחבית קבועה בכל שפה (צפון: בית המקדש · מערב: כיפת הסלע · מזרח: כנסיית הקבר · דרום: נבי שועייב · מרכז: היכל העדות)',
    ar: 'خريطة التنقل ثابتة في كل اللغات (شمال: الهيكل · غرب: قبة الصخرة · شرق: كنيسة القيامة · جنوب: النبي شعيب · وسط: قاعة الطوائف)',
    en: 'Spatial map stays fixed in all languages (N: Temple · W: Dome · E: Sepulchre · S: Nabi Shu’ayb · Center: Hall of Communities)',
  },
  plazaStart: {
    he: 'רחבת הכניסה להיכל העדות',
    ar: 'مدخل قاعة الطوائف',
    en: 'Hall Entrance Plaza',
  },
  virtuesTitle: {
    he: '4 תחנות הסגולות (טבעות כיפת ההיכל)',
    ar: 'محطات الفضائل الأربع (حلقات القبة)',
    en: '4 Virtue Stations (Dome Rings)',
  },
  charactersBtn: {
    he: '65 הדמויות',
    ar: '65 شخصية',
    en: '65 Figures',
  },
  stationCol: { he: 'מוקד / תחנה', ar: 'المحطة', en: 'Station' },
  tokenCol: { he: 'מפתח אחדות', ar: 'مفتاح الوحدة', en: 'Unity Key' },
  statusCol: { he: 'מצב', ar: 'الحالة', en: 'Status' },
  navCol: { he: 'ניווט', ar: 'تنقل', en: 'Navigate' },
};

export function RiddlesMapModal({
  language,
  ageTier = 'explorer',
  complexityBand: complexityBandProp,
  lastTreePosition = null,
  completedStations,
  completedVirtues = [],
  collectedTokens,
  integrationGateUnlocked,
  onTeleportStation,
  onOpenVirtue,
  onOpenHallOfCommunities,
  onOpenCharacters,
  onReturnToFramingStory,
  onClose,
}: RiddlesMapModalProps) {
  const dir = LANGUAGE_DIRECTION[language];
  const { t } = useReadingSupport();
  const activeBand = complexityBandProp ?? normalizeComplexityBand(ageTier);
  const templeStation = THREE_FAITHS_STATIONS[0];
  const domeStation = THREE_FAITHS_STATIONS[1];
  const churchStation = THREE_FAITHS_STATIONS[2];
  const druzeStation = THREE_FAITHS_STATIONS[3];

  const renderSpatialCard = (station: ThreeFaithsStation, compassLabel: string) => {
    const done = completedStations.includes(station.id);
    return (
      <button
        key={station.id}
        type="button"
        onClick={() => onTeleportStation(station.id)}
        dir={dir}
        data-map-station={station.id}
        className="w-full rounded-2xl border p-3.5 text-start transition-colors cursor-pointer hover:bg-slate-800/90 space-y-1.5"
        style={{
          borderColor: done ? station.accentColorHex : `${station.accentColorHex}66`,
          backgroundColor: done
            ? `${station.accentColorHex}22`
            : 'rgba(15, 23, 42, 0.84)',
        }}
      >
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
          <span style={{ color: station.accentColorHex }}>
            {station.order}. {compassLabel}
          </span>
          <span className={done ? 'text-emerald-300' : 'text-stone-400'}>
            {done ? '✦' : '○'}
          </span>
        </div>
        <div className="text-sm font-bold text-[#f8f3e8] leading-snug">
          {t(station.title)}
        </div>
        <div className="text-[11px] text-stone-300">
          {TOKEN_LABELS[station.unityToken][language]}
        </div>
      </button>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={UI_TRANSLATIONS.mapTitle[language]}
      dir={dir}
      className="no-print fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#070c16]/76"
    >
      <div className="hud-surface-strong max-w-4xl w-full rounded-2xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b hairline-divider">
          <div>
            <p className="text-xs text-cyan-300 tabular-nums flex flex-wrap items-center gap-1.5">
              <span>
                {UI_TRANSLATIONS.keysCollected[language]}: {collectedTokens.length}/4 ·{' '}
                {COMPLEXITY_BAND_SHORT_LABELS[activeBand][language]} ·{' '}
                {integrationGateUnlocked
                  ? t(UI_TRANSLATIONS.gateReady)
                  : t(UI_TRANSLATIONS.lockedGateHint)}
              </span>
              {language === 'en' && (
                <EnglishCefrSelector variant="badge" theme="dark" />
              )}
            </p>
            <h2 className="font-display text-2xl font-bold text-[#f8f3e8]">
              {UI_TRANSLATIONS.mapTitle[language]}
            </h2>
            {lastTreePosition && (
              <div className="mt-2">
                <MissionPositionIndicator
                  language={language}
                  spaceLabel={lastTreePosition.spaceLabel}
                  branchLabel={lastTreePosition.branchLabel}
                  currentStep={lastTreePosition.stepIndex}
                  totalSteps={lastTreePosition.totalSteps}
                  completedCount={completedStations.length}
                  totalCount={4}
                />
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {onOpenHallOfCommunities && (
              <button
                type="button"
                onClick={onOpenHallOfCommunities}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-200 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{UI_TRANSLATIONS.hallButton[language]}</span>
              </button>
            )}
            {onOpenCharacters && (
              <button
                type="button"
                onClick={onOpenCharacters}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-sky-200 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{MAP_COPY.charactersBtn[language]}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onReturnToFramingStory}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-amber-200 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{UI_TRANSLATIONS.framingStory[language]}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={UI_TRANSLATIONS.close[language]}
              className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto subtle-scroll p-6 space-y-6">
          {/* FIXED-POSITION SPATIAL MAP: Always dir="ltr" + data-dir-lock="true" so West/North/East/South never flip between RTL and LTR */}
          <section
            dir="ltr"
            data-dir-lock="true"
            data-testid="fixed-spatial-navigation-map"
            className="rounded-2xl border hairline-divider bg-slate-950/75 p-4 sm:p-5 space-y-4"
          >
            <div dir={dir} className="flex items-center justify-between gap-2 text-xs text-stone-400">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                <span>{MAP_COPY.fixedLayoutHint[language]}</span>
              </span>
            </div>

            {/* North: Temple Mount [0, -30] */}
            {templeStation && (
              <div className="max-w-sm mx-auto">
                {renderSpatialCard(templeStation, 'N · [0, -30]')}
              </div>
            )}

            {/* Middle Row: West Dome [-30, 0] | Center Domed Hall [0, 0] | East Sepulchre [30, 0] */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <div>{domeStation && renderSpatialCard(domeStation, 'W · [-30, 0]')}</div>

              <div className="space-y-2">
                <button
                  type="button"
                  dir={dir}
                  onClick={() => onTeleportStation('gate')}
                  className={`w-full rounded-2xl border p-3.5 text-start transition-colors cursor-pointer space-y-1 ${
                    integrationGateUnlocked
                      ? 'border-emerald-400/70 bg-emerald-500/15 hover:bg-emerald-500/25'
                      : 'border-amber-400/45 bg-amber-500/10 hover:bg-amber-500/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span
                      className={
                        integrationGateUnlocked ? 'text-emerald-300' : 'text-amber-300'
                      }
                    >
                      {UI_TRANSLATIONS.hallButton[language]} · {UI_TRANSLATIONS.openGateShort[language]}
                    </span>
                    {integrationGateUnlocked ? (
                      <Award className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                    )}
                  </div>
                  <div className="text-[11px] text-stone-200 tabular-nums">[0, 0]</div>
                </button>

                <button
                  type="button"
                  dir={dir}
                  onClick={() => onTeleportStation('plaza')}
                  className="w-full rounded-xl border hairline-divider bg-slate-900/75 hover:bg-slate-800 px-3 py-2 text-start transition-colors cursor-pointer flex items-center justify-between text-xs"
                >
                  <span className="font-bold text-sky-300">{MAP_COPY.plazaStart[language]}</span>
                  <span className="text-stone-400 tabular-nums inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    [0, 10.6]
                  </span>
                </button>
              </div>

              <div>{churchStation && renderSpatialCard(churchStation, 'E · [30, 0]')}</div>
            </div>

            {/* 4 Virtue Stations at R = 16m */}
            <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 space-y-2">
              <p dir={dir} className="text-[11px] font-bold text-amber-200">
                {MAP_COPY.virtuesTitle[language]}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {VIRTUE_STATIONS.map((v) => {
                  const done = completedVirtues.includes(v.id);
                  return (
                    <button
                      key={v.id}
                      type="button"
                      dir={dir}
                      onClick={() => onOpenVirtue?.(v.id)}
                      className="rounded-lg border px-2.5 py-2 text-start text-[11px] font-semibold transition cursor-pointer hover:bg-white/10"
                      style={{
                        borderColor: done ? v.colorHex : `${v.colorHex}55`,
                        backgroundColor: done ? `${v.colorHex}26` : 'rgba(15,23,42,0.75)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-1 text-stone-100">
                        <span className="truncate">{v.ringLabel[language]}</span>
                        <span style={{ color: done ? '#34d399' : v.colorHex }}>
                          {done ? '✦' : '○'}
                        </span>
                      </div>
                      <div className="text-[10px] text-stone-400 tabular-nums mt-0.5">
                        [{v.coordinates3D[0]}, {v.coordinates3D[2]}]
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* South: Maqam Nabi Shu'ayb [0, 30] */}
            {druzeStation && (
              <div className="max-w-sm mx-auto pt-1">
                {renderSpatialCard(druzeStation, 'S · [0, 30]')}
              </div>
            )}
          </section>

          {/* Trilingual Stations Table */}
          <div className="overflow-x-auto border hairline-divider rounded-xl">
            <table className="w-full text-start text-xs border-collapse">
              <thead className="bg-slate-900/90 text-stone-300">
                <tr>
                  <th className="py-2.5 px-3 font-semibold text-start">#</th>
                  <th className="py-2.5 px-3 font-semibold text-start">
                    {MAP_COPY.stationCol[language]}
                  </th>
                  <th className="py-2.5 px-3 font-semibold text-start">
                    {MAP_COPY.tokenCol[language]}
                  </th>
                  <th className="py-2.5 px-3 font-semibold text-start">
                    {MAP_COPY.statusCol[language]}
                  </th>
                  <th className="py-2.5 px-3 font-semibold text-start">
                    {MAP_COPY.navCol[language]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {THREE_FAITHS_STATIONS.map((st) => {
                  const done = completedStations.includes(st.id);
                  return (
                    <tr key={st.id} className="hover:bg-white/[0.03]">
                      <td
                        className="py-2.5 px-3 tabular-nums font-bold"
                        style={{ color: st.accentColorHex }}
                      >
                        {st.order}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-stone-100">
                        <div>{st.title[language]}</div>
                        <div className="text-[11px] font-normal text-stone-400">
                          {st.subtitle[language]}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-stone-200">
                        {TOKEN_LABELS[st.unityToken][language]}
                      </td>
                      <td className="py-2.5 px-3">
                        {done ? (
                          <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            {UI_TRANSLATIONS.completedStatus[language]}
                          </span>
                        ) : (
                          <span className="text-stone-400">
                            {UI_TRANSLATIONS.pendingStatus[language]}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3">
                        <button
                          type="button"
                          onClick={() => onTeleportStation(st.id)}
                          className="text-amber-300 hover:text-amber-200 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                        >
                          {UI_TRANSLATIONS.goToStation[language]}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
