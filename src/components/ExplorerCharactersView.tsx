import { Footprints, Music2, ShieldAlert, Sparkles, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  pickAgeText,
  type CommunityFilterValue,
  type MatrixCharacterItem,
  type PlaceId,
  type UniversalIdeaId,
} from '../data/contentMatrixTypes';
import {
  HISTORICAL_ERA_META,
  HISTORICAL_UNIVERSAL_THEMES,
  type HistoricalEra,
} from '../data/historicalFigures18';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import type { AgeTier, CommunityId, LanguageCode } from '../types';
import { CommunityEmblem } from './CommunityEmblem';
import { ShofarNarrationButton } from './ShofarNarrationButton';
import { ThematicLinkRow } from './ThematicLinkRow';

interface ExplorerCharactersViewProps {
  language: LanguageCode;
  ageTier: AgeTier;
  characters: MatrixCharacterItem[];
  initialSelectedId?: string | null;
  onTeleportToCharacter: (characterId: string) => void;
  onOpenHallCommunity: (communityId: CommunityId) => void;
  onPlayMusicCue: (communityId: CommunityId) => void;
  onSelectCommunity: (c: CommunityFilterValue) => void;
  onSelectIdea: (idea: 'all' | UniversalIdeaId) => void;
  onSelectPlace: (place: 'all' | PlaceId) => void;
}

const COPY = {
  listen: { he: 'שמע', ar: 'استمع', en: 'Listen' },
  teleport: { he: 'גש לדמות במרחב (3D)', ar: 'انتقل إلى الشخصية (3D)', en: 'Visit in 3D World' },
  openHall: { he: 'פגש בהיכל העדות', ar: 'لقاء في قاعة الطوائف', en: 'Meet in Hall' },
  playMusic: { he: 'מנגינה מייצגת', ar: 'تشغيل اللحن', en: 'Play Music Cue' },
  learningHeading: { he: 'מה מגלים כאן', ar: 'ماذا نكتشف هنا', en: 'What We Discover' },
  symbolsHeading: { he: 'סמלים כלליים', ar: 'الرموز العامة', en: 'Key Symbols' },
  attireHeading: { he: 'לבוש תקופתי ומאפיינים', ar: 'اللباس التاريخي والطابع', en: 'Period Attire & Style' },
  ethicsHeading: { he: 'כלל של כבוד', ar: 'قاعدة احترام', en: 'Respect Note' },
  promptHeading: { he: 'שאלה לשיחה', ar: 'سؤال للحديث', en: 'Question to Share' },
  filterAll: { he: 'כל הדמויות', ar: 'كل الشخصيات', en: 'All Figures' },
  filterHistorical18: {
    he: '18 דמויות מרכזיות (3 תקופות)',
    ar: '18 شخصية محورية (3 حقب)',
    en: '18 Key Figures (3 Eras)',
  },
  allEras: { he: 'כל התקופות', ar: 'كل الحقب', en: 'All Eras' },
  themesHeading: {
    he: '3 רעיונות אוניברסליים מחברים',
    ar: '3 أفكار عالمية مشتركة',
    en: '3 Connecting Universal Themes',
  },
  themesToggleOpen: { he: 'הסתר', ar: 'إخفاء', en: 'Hide' },
  themesToggleClosed: { he: 'הצג', ar: 'عرض', en: 'Show' },
  symbolicBadge: {
    he: 'ייצוג סמלי באור בלבד (ללא דמות אדם)',
    ar: 'تمثيل رمزي بالنور فقط (بلا تجسيد)',
    en: 'Symbolic light only (no human depiction)',
  },
  originLabel: {
    biblical_3d: { he: 'דמות מקדש (3D)', ar: 'شخصية الهيكل (3D)', en: 'Temple Figure (3D)' },
    compendium: { he: 'דמות קהילה', ar: 'شخصية تراثية', en: 'Community Figure' },
    hall_rep: { he: 'נציג/ת היכל העדות', ar: 'ممثل/ة قاعة الطوائف', en: 'Hall Representative' },
    historical_18: { he: 'דמות מרכזית (3 תקופות)', ar: 'شخصية محورية (3 حقب)', en: 'Key Historical Figure' },
  },
  empty: {
    he: 'לא נמצאו דמויות התואמות לסינון שנבחר.',
    ar: 'لا توجد شخصيات مطابقة للتصفية.',
    en: 'No characters match the selected filter.',
  },
};

export function ExplorerCharactersView({
  language,
  ageTier,
  characters,
  initialSelectedId = null,
  onTeleportToCharacter,
  onOpenHallCommunity,
  onPlayMusicCue,
  onSelectCommunity,
  onSelectIdea,
  onSelectPlace,
}: ExplorerCharactersViewProps) {
  const [scope, setScope] = useState<'all' | 'historical_18'>(() => {
    if (!initialSelectedId) return 'all';
    const match = characters.find((c) => c.id === initialSelectedId);
    return match?.originKind === 'historical_18' ? 'historical_18' : 'all';
  });
  const [eraFilter, setEraFilter] = useState<'all' | HistoricalEra>('all');
  const [themesOpen, setThemesOpen] = useState<boolean>(false);

  const hasHistorical18 = characters.some((c) => c.originKind === 'historical_18');
  const visibleCharacters = characters.filter((c) => {
    if (scope === 'historical_18') {
      if (c.originKind !== 'historical_18') return false;
      if (eraFilter !== 'all' && c.eraId !== eraFilter) return false;
    }
    return true;
  });

  const [selectedId, setSelectedId] = useState<string>(
    initialSelectedId && visibleCharacters.some((c) => c.id === initialSelectedId)
      ? initialSelectedId
      : visibleCharacters[0]?.id ?? '',
  );
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);

  useEffect(() => {
    if (initialSelectedId && characters.some((c) => c.id === initialSelectedId)) {
      const target = characters.find((c) => c.id === initialSelectedId);
      if (target?.originKind === 'historical_18') {
        setScope('historical_18');
        setEraFilter('all');
      }
      setSelectedId(initialSelectedId);
      return;
    }
    if (!visibleCharacters.some((c) => c.id === selectedId)) {
      setSelectedId(visibleCharacters[0]?.id ?? '');
    }
  }, [characters, initialSelectedId, selectedId, scope, eraFilter]);

  if (characters.length === 0) {
    return (
      <div className="rounded-xl border hairline-divider bg-slate-900/50 p-10 text-center text-sm text-stone-400">
        {COPY.empty[language]}
      </div>
    );
  }

  const listToShow = visibleCharacters.length > 0 ? visibleCharacters : characters;
  const active = listToShow.find((c) => c.id === selectedId) ?? listToShow[0];
  const name = fmt(active.name[language]);
  const role = fmt(active.role[language]);
  const summary = fmt(pickAgeText(active.summary, language, ageTier));
  const learning = fmt(pickAgeText(active.learningFocus, language, ageTier));
  const prompt = fmt(pickAgeText(active.dialoguePrompt, language, ageTier));
  const attire = fmt(active.attireNote[language]);
  const ethics = fmt(active.ethicalNote[language]);
  const symbolsText = active.symbols ? fmt(active.symbols[language]) : learning;
  const isHistorical18 = active.originKind === 'historical_18';
  const isSymbolicLight = active.representationKind === 'symbolic_light';
  const narration = `${name}. ${role}. ${summary}`;

  return (
    <div className="space-y-3">
      {/* Scope & Era Filter Row for the 18 Key Historical Figures */}
      {hasHistorical18 && (
        <div className="rounded-xl bg-slate-900/65 border hairline-divider p-2.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setScope('all');
                  setEraFilter('all');
                }}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  scope === 'all'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-white/[0.06] text-stone-200 hover:bg-white/10'
                }`}
              >
                {COPY.filterAll[language]} ({characters.length})
              </button>
              <button
                type="button"
                onClick={() => setScope('historical_18')}
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  scope === 'historical_18'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-white/[0.06] text-stone-200 hover:bg-white/10'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{COPY.filterHistorical18[language]}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setThemesOpen((prev) => !prev)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-emerald-400/35 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20 cursor-pointer transition-colors"
            >
              {COPY.themesHeading[language]} ·{' '}
              {themesOpen ? COPY.themesToggleOpen[language] : COPY.themesToggleClosed[language]}
            </button>
          </div>

          {scope === 'historical_18' && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/10">
              <button
                type="button"
                onClick={() => setEraFilter('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                  eraFilter === 'all'
                    ? 'bg-sky-400 text-slate-950'
                    : 'bg-white/[0.05] text-stone-300 hover:bg-white/10'
                }`}
              >
                {COPY.allEras[language]}
              </button>
              {(['antiquity', 'middle_ages', 'modern'] as const).map((eraKey) => {
                const meta = HISTORICAL_ERA_META[eraKey];
                const activeEra = eraFilter === eraKey;
                return (
                  <button
                    key={eraKey}
                    type="button"
                    onClick={() => setEraFilter(eraKey)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                      activeEra
                        ? 'text-slate-950 shadow-sm'
                        : 'bg-white/[0.05] text-stone-200 hover:bg-white/10 border border-white/10'
                    }`}
                    style={activeEra ? { backgroundColor: meta.colorHex } : undefined}
                  >
                    {meta.label[language]}
                  </button>
                );
              })}
            </div>
          )}

          {themesOpen && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-2 border-t border-white/10">
              {HISTORICAL_UNIVERSAL_THEMES.map((theme) => (
                <div
                  key={theme.id}
                  className="rounded-lg bg-slate-950/60 border p-2.5 space-y-1"
                  style={{ borderColor: `${theme.accentHex}45` }}
                >
                  <h4
                    className="text-xs font-bold"
                    style={{ color: theme.accentHex }}
                  >
                    {fmt(theme.title[language])}
                  </h4>
                  <p className="text-[11px] text-stone-200 leading-relaxed">
                    {fmt(theme.body[language])}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Scrollable directory */}
        <div className="lg:col-span-4 max-h-[52vh] lg:max-h-[56vh] overflow-y-auto subtle-scroll space-y-1.5 pe-1">
          {listToShow.map((ch) => {
            const isSelected = ch.id === active.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedId(ch.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border text-start transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-slate-800/95 border-amber-400/60 text-stone-50'
                    : 'bg-slate-900/60 border-white/10 text-stone-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                  style={{
                    borderColor: `${ch.accentHex}70`,
                    backgroundColor: `${ch.accentHex}1f`,
                    color: ch.accentHex,
                  }}
                >
                  {ch.representationKind === 'symbolic_light' ? (
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <CommunityEmblem communityId={ch.communityId} className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold truncate">{fmt(ch.name[language])}</div>
                  <div className="text-[11px] text-stone-400 truncate">
                    {ch.eraLabel
                      ? ch.eraLabel[language]
                      : COPY.originLabel[ch.originKind][language]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active character card */}
        <article className="lg:col-span-8 rounded-2xl bg-slate-900/75 border hairline-divider p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border"
                style={{
                  borderColor: `${active.accentHex}80`,
                  backgroundColor: `${active.accentHex}22`,
                  color: active.accentHex,
                }}
              >
                {isSymbolicLight ? (
                  <Sparkles className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <CommunityEmblem communityId={active.communityId} className="w-7 h-7" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-stone-400 flex flex-wrap items-center gap-1.5">
                  <span style={{ color: active.accentHex }} className="font-semibold">
                    {active.eraLabel
                      ? active.eraLabel[language]
                      : COPY.originLabel[active.originKind][language]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{active.period[language]}</span>
                </p>
                <h3 className="font-display text-2xl font-bold text-[#f8f3e8] leading-snug">
                  {name}
                </h3>
                <p className="text-xs sm:text-sm text-amber-200/90">{role}</p>
              </div>
            </div>

            <ShofarNarrationButton
              id={`chr_${active.id}_${language}_${ageTier}`}
              text={narration}
              label={COPY.listen[language]}
              language={language}
              compact
            />
          </div>

          {/* Visual garment palette & respectful symbolic light badge */}
          {(active.visualPalette || isSymbolicLight) && (
            <div className="flex flex-wrap items-center gap-2">
              {active.visualPalette && (
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[11px] text-stone-200">
                  <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/30"
                      style={{ backgroundColor: active.visualPalette.robeHex }}
                    />
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/30 -ms-1"
                      style={{ backgroundColor: active.visualPalette.accentHex }}
                    />
                  </span>
                  <span className="font-medium">{fmt(active.visualPalette.badge[language])}</span>
                </div>
              )}
              {isSymbolicLight && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-100 text-[11px] font-semibold">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{COPY.symbolicBadge[language]}</span>
                </span>
              )}
            </div>
          )}

          <p className="text-sm sm:text-base text-stone-100 leading-relaxed max-w-prose">
            {summary}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t hairline-divider text-xs sm:text-sm">
            <div className="space-y-1">
              <dt className="font-semibold text-amber-300">
                {isHistorical18 ? COPY.symbolsHeading[language] : COPY.learningHeading[language]}
              </dt>
              <dd className="text-stone-200 leading-relaxed">
                {isHistorical18 ? symbolsText : learning}
              </dd>
            </div>
            {(isHistorical18 || ageTier !== 'junior') && (
              <div className="space-y-1">
                <dt className="font-semibold text-sky-300">{COPY.attireHeading[language]}</dt>
                <dd className="text-stone-200 leading-relaxed">{attire}</dd>
              </div>
            )}
            <div
              className={`space-y-1 ${
                !isHistorical18 && ageTier === 'junior' ? '' : 'sm:col-span-2 pt-2 border-t hairline-divider'
              }`}
            >
              <dt className="font-semibold text-emerald-300">{COPY.promptHeading[language]}</dt>
              <dd className="text-stone-100 leading-relaxed">{prompt}</dd>
            </div>
            {(isHistorical18 || ageTier !== 'junior') && (
              <div className="space-y-1 sm:col-span-2">
                <dt className="font-semibold text-amber-200">{COPY.ethicsHeading[language]}</dt>
                <dd className="text-stone-300 leading-relaxed">{ethics}</dd>
              </div>
            )}
          </dl>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {active.teleportCharacterId && (
              <button
                type="button"
                onClick={() => onTeleportToCharacter(active.teleportCharacterId!)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
              >
                <Footprints className="w-4 h-4" aria-hidden="true" />
                <span>{COPY.teleport[language]}</span>
              </button>
            )}
            {active.openHallCommunityId && (
              <button
                type="button"
                onClick={() => onOpenHallCommunity(active.openHallCommunityId!)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>{COPY.openHall[language]}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onPlayMusicCue(active.communityId)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border hairline-divider text-stone-100 text-xs sm:text-sm font-medium cursor-pointer transition-colors"
            >
              <Music2 className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>{COPY.playMusic[language]}</span>
            </button>
          </div>

          <ThematicLinkRow
            language={language}
            communityId={active.communityId}
            universalIdeas={active.universalIdeas}
            placeId={active.placeId}
            onSelectCommunity={onSelectCommunity}
            onSelectIdea={onSelectIdea}
            onSelectPlace={onSelectPlace}
          />
        </article>
      </div>
    </div>
  );
}
