import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Crown,
  Footprints,
  Landmark,
  MessageCircle,
  Music2,
  ScrollText,
  ShieldAlert,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { prophetVoice } from '../audio/prophetVoice';
import {
  BIBLICAL_CHARACTERS,
  getBiblicalCharacterById,
  type BiblicalCharacter,
} from '../data/biblicalCharacters';
import { COMPENDIUM_CHARACTERS } from '../data/communitiesAndCharacters';
import {
  HISTORICAL_ERA_META,
  HISTORICAL_FIGURES_18,
  HISTORICAL_UNIVERSAL_THEMES,
  type HistoricalEra,
  type HistoricalFigure18,
  type HistoricalReligion,
} from '../data/historicalFigures18';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { AgeTier, CommunityId, HoshenHosenCharacterCard, LanguageCode } from '../types';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
import { HelpGuidanceButton } from './HelpGuidanceButton';
import { ShofarNarrationButton } from './ShofarNarrationButton';

interface CharacterDialogModalProps {
  characterId: string;
  language?: LanguageCode;
  ageTier?: AgeTier;
  initialCommunityFilter?: CommunityId | 'all';
  initialCatalogMode?: 'biblical' | 'compendium' | 'historical18';
  initialCompendiumCharacterId?: string | null;
  onSelectCharacter: (characterId: string) => void;
  onTeleportToCharacter: (characterId: string) => void;
  onPlayMusicCue?: (communityId: CommunityId) => void;
  onClose: () => void;
}

const CHAR_MODAL_COPY = {
  historical18Tab: {
    he: '18 דמויות (3 דתות × 3 תקופות)',
    ar: '18 شخصية (3 ديانات × 3 حقب)',
    en: '18 Key Figures (3 Eras)',
  },
  allEras: { he: 'הכל', ar: 'الكل', en: 'All Eras' },
  judaismShort: { he: 'יהדות', ar: 'اليهودية', en: 'Judaism' },
  christianityShort: { he: 'נצרות', ar: 'المسيحية', en: 'Christianity' },
  islamShort: { he: 'אסלאם', ar: 'الإسلام', en: 'Islam' },
  symbolsHeading: { he: 'סמלים כלליים', ar: 'الرموز العامة', en: 'Key Symbols' },
  themesHeading: {
    he: '3 רעיונות אוניברסליים מחברים',
    ar: '3 أفكار عالمية مشتركة',
    en: '3 Connecting Universal Themes',
  },
  symbolicOnlyBadge: {
    he: 'ייצוג סמלי באור בלבד (ללא דמות אדם)',
    ar: 'تمثيل رمزي بالنور فقط (بلا تجسيد)',
    en: 'Symbolic light only (no human depiction)',
  },
  biblicalTab: {
    he: '10 דמויות המקדש (3D)',
    ar: '10 شخصيات تاريخية (3D)',
    en: '10 Temple Figures (3D)',
  },
  compendiumTab: {
    he: '30 דמויות המוקדים והעדות',
    ar: '30 شخصية من التقاليد والمجتمعات',
    en: '30 Interfaith Figures',
  },
  historicalBadge: {
    he: 'דמות היסטורית',
    ar: 'شخصية تاريخية',
    en: 'Historical Figure',
  },
  archetypeBadge: {
    he: 'דמות מהקהילה',
    ar: 'شخصية من المجتمع',
    en: 'Community Storyteller',
  },
  allCommunities: { he: 'כל העדות (30)', ar: 'كل المجتمعات (30)', en: 'All (30)' },
  christianity: { he: 'נצרות (10)', ar: 'المسيحية (10)', en: 'Christianity (10)' },
  islam: { he: 'אסלאם (10)', ar: 'الإسلام (10)', en: 'Islam (10)' },
  druze: { he: 'דרוזים (10)', ar: 'الدروز (10)', en: 'Druze (10)' },
  filterAllTypes: { he: 'הכל', ar: 'الكل', en: 'All Types' },
  attireLabel: { he: 'לבוש ומאפיינים', ar: 'اللباس والطابع', en: 'Attire & Style' },
  learningLabel: { he: 'מה מגלים כאן', ar: 'ماذا نكتشف هنا', en: 'What We Discover' },
  redLineLabel: { he: 'כלל של כבוד', ar: 'قاعدة احترام', en: 'Respect Note' },
  playMusic: { he: 'מנגינה מייצגת', ar: 'تشغيل اللحن', en: 'Play Melody' },
  dialoguePromptLabel: {
    he: 'שאלה לשיחה',
    ar: 'سؤال للحديث',
    en: 'Question to Share',
  },
  close: { he: 'המשך לטייל', ar: 'متابعة الاستكشاف', en: 'Continue Exploring' },
};

function getEraBadgeClass(char: BiblicalCharacter): string {
  return char.era === 'first_temple'
    ? 'bg-amber-500/15 border-amber-400/35 text-amber-200'
    : 'bg-sky-500/15 border-sky-400/35 text-sky-200';
}

function getAvatarRingClass(char: BiblicalCharacter): string {
  return char.era === 'first_temple'
    ? 'bg-amber-500/20 border-amber-300/45 text-amber-200'
    : 'bg-sky-500/20 border-sky-300/45 text-sky-200';
}

function getCommunityAccent(communityId: CommunityId): string {
  if (communityId === 'islam') return '#2E8B8B';
  if (communityId === 'christianity') return '#8C4A5A';
  if (communityId === 'druze') return '#4E7A5B';
  return '#D4A843';
}

export function CharacterDialogModal({
  characterId,
  language = 'he',
  ageTier = 'junior',
  initialCommunityFilter = 'all',
  initialCatalogMode = 'biblical',
  initialCompendiumCharacterId = null,
  onSelectCharacter,
  onTeleportToCharacter,
  onPlayMusicCue,
  onClose,
}: CharacterDialogModalProps) {
  const direction = LANGUAGE_DIRECTION[language];
  const [catalogMode, setCatalogMode] = useState<'biblical' | 'compendium' | 'historical18'>(
    initialCatalogMode,
  );
  const [eraFilter18, setEraFilter18] = useState<'all' | HistoricalEra>('all');
  const [religionFilter18, setReligionFilter18] = useState<'all' | HistoricalReligion>('all');
  const [showThemes18, setShowThemes18] = useState(false);
  const [selectedH18Id, setSelectedH18Id] = useState<string>(HISTORICAL_FIGURES_18[0].id);

  const filteredHistorical18 = HISTORICAL_FIGURES_18.filter((f) => {
    const okEra = eraFilter18 === 'all' || f.era === eraFilter18;
    const okRel = religionFilter18 === 'all' || f.religion === religionFilter18;
    return okEra && okRel;
  });
  const activeH18: HistoricalFigure18 =
    filteredHistorical18.find((f) => f.id === selectedH18Id) ??
    filteredHistorical18[0] ??
    HISTORICAL_FIGURES_18[0];

  const [communityFilter, setCommunityFilter] = useState<'all' | 'christianity' | 'islam' | 'druze'>(
    initialCommunityFilter === 'christianity' ||
      initialCommunityFilter === 'islam' ||
      initialCommunityFilter === 'druze'
      ? initialCommunityFilter
      : 'all',
  );
  const [typeFilter, setTypeFilter] = useState<'all' | 'historical' | 'archetype'>('all');

  const filteredCompendium = COMPENDIUM_CHARACTERS.filter((c) => {
    const matchesCommunity = communityFilter === 'all' || c.communityId === communityFilter;
    const matchesType = typeFilter === 'all' || c.representationType === typeFilter;
    return matchesCommunity && matchesType;
  });

  const [selectedCompendiumId, setSelectedCompendiumId] = useState<string>(
    () =>
      (initialCompendiumCharacterId &&
        COMPENDIUM_CHARACTERS.some((c) => c.id === initialCompendiumCharacterId) &&
        initialCompendiumCharacterId) ||
      filteredCompendium[0]?.id ||
      COMPENDIUM_CHARACTERS[0].id,
  );

  useEffect(() => {
    if (!initialCompendiumCharacterId) return;
    const target = COMPENDIUM_CHARACTERS.find((c) => c.id === initialCompendiumCharacterId);
    if (!target) return;
    setCatalogMode('compendium');
    setTypeFilter('all');
    if (
      target.communityId === 'christianity' ||
      target.communityId === 'islam' ||
      target.communityId === 'druze'
    ) {
      setCommunityFilter(target.communityId);
    } else {
      setCommunityFilter('all');
    }
    setSelectedCompendiumId(target.id);
  }, [initialCompendiumCharacterId]);

  const activeCompendium: HoshenHosenCharacterCard =
    filteredCompendium.find((c) => c.id === selectedCompendiumId) ??
    filteredCompendium[0] ??
    COMPENDIUM_CHARACTERS[0];

  const character = getBiblicalCharacterById(characterId) ?? BIBLICAL_CHARACTERS[0];
  const currentIndex = Math.max(
    0,
    BIBLICAL_CHARACTERS.findIndex((c) => c.id === character.id),
  );
  const firstTemple = BIBLICAL_CHARACTERS.filter((c) => c.era === 'first_temple');
  const secondTemple = BIBLICAL_CHARACTERS.filter((c) => c.era === 'second_temple');

  const selectCharacter = (id: string) => {
    prophetVoice.stop();
    onSelectCharacter(id);
  };

  const handlePrev = () => {
    if (catalogMode === 'historical18') {
      const idx = Math.max(0, filteredHistorical18.findIndex((f) => f.id === activeH18.id));
      const prev = filteredHistorical18[(idx - 1 + filteredHistorical18.length) % filteredHistorical18.length];
      if (prev) setSelectedH18Id(prev.id);
      return;
    }
    if (catalogMode === 'compendium') {
      const idx = Math.max(0, filteredCompendium.findIndex((c) => c.id === activeCompendium.id));
      const prev = filteredCompendium[(idx - 1 + filteredCompendium.length) % filteredCompendium.length];
      if (prev) setSelectedCompendiumId(prev.id);
      return;
    }
    const prevIdx = (currentIndex - 1 + BIBLICAL_CHARACTERS.length) % BIBLICAL_CHARACTERS.length;
    selectCharacter(BIBLICAL_CHARACTERS[prevIdx].id);
  };

  const handleNext = () => {
    if (catalogMode === 'historical18') {
      const idx = Math.max(0, filteredHistorical18.findIndex((f) => f.id === activeH18.id));
      const next = filteredHistorical18[(idx + 1) % filteredHistorical18.length];
      if (next) setSelectedH18Id(next.id);
      return;
    }
    if (catalogMode === 'compendium') {
      const idx = Math.max(0, filteredCompendium.findIndex((c) => c.id === activeCompendium.id));
      const next = filteredCompendium[(idx + 1) % filteredCompendium.length];
      if (next) setSelectedCompendiumId(next.id);
      return;
    }
    const nextIdx = (currentIndex + 1) % BIBLICAL_CHARACTERS.length;
    selectCharacter(BIBLICAL_CHARACTERS[nextIdx].id);
  };

  const compendiumAccent = getCommunityAccent(activeCompendium.communityId);

  return (
    <div
      dir={direction}
      className="no-print fixed inset-0 z-40 bg-[#070c16]/80 flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="biblical-char-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="hud-surface-strong w-full max-w-3xl max-h-[92vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-amber-400/25">
        {/* Top Mode Bar */}
        <div className="px-4 sm:px-6 pt-3.5 pb-2.5 border-b hairline-divider flex items-center justify-between gap-2 bg-slate-950/60">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.05] border hairline-divider">
            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                setCatalogMode('historical18');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                catalogMode === 'historical18'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{CHAR_MODAL_COPY.historical18Tab[language]}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                setCatalogMode('compendium');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                catalogMode === 'compendium'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{CHAR_MODAL_COPY.compendiumTab[language]}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                setCatalogMode('biblical');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                catalogMode === 'biblical'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Crown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{CHAR_MODAL_COPY.biblicalTab[language]}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {language === 'en' && (
              <EnglishCefrSelector variant="badge" theme="dark" />
            )}
            <HelpGuidanceButton topic="character_dialog" language={language} />
            <button
              type="button"
              onClick={onClose}
              aria-label="סגור חלון דמות"
              className="p-2 rounded-xl text-stone-300 hover:bg-white/10 hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {catalogMode === 'historical18' ? (
          <>
            <header className="px-4 sm:px-6 pt-3.5 pb-3 border-b hairline-divider flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold border"
                    style={{
                      backgroundColor: `${HISTORICAL_ERA_META[activeH18.era].colorHex}26`,
                      borderColor: `${HISTORICAL_ERA_META[activeH18.era].colorHex}66`,
                      color: HISTORICAL_ERA_META[activeH18.era].colorHex,
                    }}
                  >
                    {activeH18.eraLabel[language]}
                  </span>
                  <span className="text-xs text-stone-400">{activeH18.period[language]}</span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[11px] text-stone-200">
                    <span
                      className="w-3 h-3 rounded-full border border-white/30"
                      style={{ backgroundColor: `#${activeH18.visual.robeHex.toString(16).padStart(6, '0')}` }}
                    />
                    <span
                      className="w-3 h-3 rounded-full border border-white/30 -ms-1"
                      style={{ backgroundColor: `#${activeH18.visual.accentHex.toString(16).padStart(6, '0')}` }}
                    />
                    <span>{activeH18.visual.visualBadge[language]}</span>
                  </span>
                </div>
                <h2
                  id="biblical-char-title"
                  className="font-display text-xl sm:text-2xl font-bold text-amber-200 leading-tight"
                >
                  {activeH18.name[language]}
                </h2>
                <p className="text-xs text-stone-300 mt-0.5">{activeH18.role[language]}</p>
              </div>
              <ShofarNarrationButton
                id={`h18_${activeH18.id}_${language}`}
                text={`${activeH18.name[language]}. ${activeH18.centralIdeas[language]}`}
                label={language === 'en' ? 'Listen' : language === 'ar' ? 'استمع' : 'שמע'}
                language={language}
                compact
              />
            </header>

            <div className="flex-1 overflow-y-auto subtle-scroll p-4 sm:p-6 space-y-4">
              {activeH18.visual.representationKind === 'symbolic_light' && (
                <div className="rounded-xl p-3 bg-amber-500/15 border border-amber-400/40 text-amber-100 text-xs flex items-center gap-2 font-semibold">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{CHAR_MODAL_COPY.symbolicOnlyBadge[language]}</span>
                </div>
              )}

              <section className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 space-y-2">
                <p className="text-sm sm:text-base leading-relaxed text-stone-100 font-medium">
                  {activeH18.centralIdeas[language]}
                </p>
              </section>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-1">
                  <h3 className="text-xs font-bold text-amber-300">
                    {CHAR_MODAL_COPY.symbolsHeading[language]}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-stone-200 leading-relaxed">
                    {activeH18.symbols[language]}
                  </p>
                </section>
                <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-1">
                  <h3 className="text-xs font-bold text-sky-300">
                    {CHAR_MODAL_COPY.attireLabel[language]}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-stone-200 leading-relaxed">
                    {activeH18.periodAttire[language]}
                  </p>
                </section>
              </div>

              <section className="rounded-xl bg-emerald-950/35 border border-emerald-400/30 p-3.5 space-y-1">
                <h3 className="text-xs font-bold text-emerald-300">
                  {CHAR_MODAL_COPY.dialoguePromptLabel[language]}
                </h3>
                <p className="text-xs sm:text-sm text-stone-100">
                  {activeH18.dialogueQuestion[language]}
                </p>
              </section>

              <section className="rounded-xl bg-white/[0.04] border border-white/12 p-3 flex items-start gap-2 text-xs text-stone-200">
                <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="text-amber-200">{CHAR_MODAL_COPY.redLineLabel[language]}: </strong>
                  {activeH18.ethicalNote[language]}
                </div>
              </section>

              <section className="rounded-xl bg-slate-900/65 border hairline-divider p-3 space-y-2">
                <button
                  type="button"
                  onClick={() => setShowThemes18((v) => !v)}
                  className="text-xs font-bold text-emerald-300 hover:text-emerald-200 cursor-pointer"
                >
                  {CHAR_MODAL_COPY.themesHeading[language]} ({showThemes18 ? '−' : '+'})
                </button>
                {showThemes18 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {HISTORICAL_UNIVERSAL_THEMES.map((theme) => (
                      <div key={theme.id} className="rounded-lg bg-slate-950/60 border border-white/10 p-2.5 space-y-1">
                        <h4 className="text-[11px] font-bold" style={{ color: theme.accentHex }}>
                          {theme.title[language]}
                        </h4>
                        <p className="text-[11px] text-stone-300 leading-relaxed">{theme.body[language]}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="rounded-xl bg-slate-900/65 border hairline-divider p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(['all', 'antiquity', 'middle_ages', 'modern'] as const).map((ek) => (
                      <button
                        key={ek}
                        type="button"
                        onClick={() => setEraFilter18(ek)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                          eraFilter18 === ek
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-white/[0.06] text-stone-200 hover:bg-white/10'
                        }`}
                      >
                        {ek === 'all'
                          ? CHAR_MODAL_COPY.allEras[language]
                          : HISTORICAL_ERA_META[ek].label[language]}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {(
                      [
                        ['all', CHAR_MODAL_COPY.allEras[language]],
                        ['judaism', CHAR_MODAL_COPY.judaismShort[language]],
                        ['christianity', CHAR_MODAL_COPY.christianityShort[language]],
                        ['islam', CHAR_MODAL_COPY.islamShort[language]],
                      ] as const
                    ).map(([rk, lbl]) => (
                      <button
                        key={rk}
                        type="button"
                        onClick={() => setReligionFilter18(rk)}
                        className={`px-2 py-1 rounded-md text-[10px] font-semibold border cursor-pointer ${
                          religionFilter18 === rk
                            ? 'bg-sky-400/20 border-sky-300/50 text-sky-100'
                            : 'bg-white/[0.03] border-white/10 text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {filteredHistorical18.map((f) => {
                    const active = f.id === activeH18.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setSelectedH18Id(f.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
                          active
                            ? 'bg-amber-500 text-slate-950 shadow-sm'
                            : 'bg-white/[0.06] text-stone-200 hover:bg-white/12 border border-white/10'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: active ? '#0f172a' : f.accentColorHex }}
                        />
                        <span>{f.name[language]}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          </>
        ) : catalogMode === 'compendium' ? (
          <>
            {/* Compendium Character Header */}
            <header className="px-4 sm:px-6 pt-3.5 pb-3 border-b hairline-divider flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border ${
                      activeCompendium.representationType === 'historical'
                        ? 'bg-amber-500/20 border-amber-400/45 text-amber-100'
                        : 'bg-sky-500/15 border-sky-400/40 text-sky-200'
                    }`}
                  >
                    <BookOpen className="w-3 h-3" aria-hidden="true" />
                    <span>
                      {activeCompendium.representationType === 'historical'
                        ? CHAR_MODAL_COPY.historicalBadge[language]
                        : CHAR_MODAL_COPY.archetypeBadge[language]}
                    </span>
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: compendiumAccent }}
                  />
                  <span className="text-xs text-stone-300 font-semibold">
                    {activeCompendium.roleInGame[language]}
                  </span>
                </div>
                <h2
                  id="biblical-char-title"
                  className="font-display text-xl sm:text-2xl font-bold text-amber-200 leading-tight"
                >
                  {activeCompendium.names[language]}
                </h2>
                <p className="text-[11px] text-stone-400 mt-1">
                  {activeCompendium.names.he} · {activeCompendium.names.ar} · {activeCompendium.names.en}
                </p>
              </div>

              {onPlayMusicCue && (
                <button
                  type="button"
                  onClick={() => onPlayMusicCue(activeCompendium.communityId)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-200 hover:bg-amber-500/25 text-xs font-bold transition-colors cursor-pointer shrink-0"
                >
                  <Music2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{CHAR_MODAL_COPY.playMusic[language]}</span>
                </button>
              )}
            </header>

            {/* Compendium Body */}
            <div className="flex-1 overflow-y-auto subtle-scroll p-4 sm:p-6 space-y-4">
              <HebrewJuniorReadingBar
                variant="inline"
                theme="dark"
                narrationId={`char_compendium_${activeCompendium.id}`}
                narrationText={`${activeCompendium.names.he}. ${activeCompendium.dialogueTree.opening.he}`}
              />
              {/* Opening Speech */}
              <section className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 space-y-2.5">
                <p className="text-base sm:text-[17px] leading-relaxed text-stone-100 font-medium">
                  „{activeCompendium.dialogueTree.opening[language]}”
                </p>
                <div className="rounded-xl bg-slate-950/60 border border-white/10 p-3 space-y-1">
                  <p className="text-[11px] font-bold text-amber-300">
                    {CHAR_MODAL_COPY.dialoguePromptLabel[language]}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-200">
                    {ageTier === 'junior'
                      ? activeCompendium.dialogueTree.juniorPrompt[language]
                      : activeCompendium.dialogueTree.explorerPrompt[language]}
                  </p>
                </div>
              </section>

              {/* Learning Focus & Attire */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-1">
                  <h3 className="text-xs font-bold text-amber-300">
                    {CHAR_MODAL_COPY.learningLabel[language]}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-stone-200 leading-relaxed">
                    {activeCompendium.learningFocus[language]}
                  </p>
                </section>
                <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-1">
                  <h3 className="text-xs font-bold text-sky-300">
                    {CHAR_MODAL_COPY.attireLabel[language]}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-stone-200 leading-relaxed">
                    {activeCompendium.attireAndTraits[language]}
                  </p>
                </section>
              </div>

              {/* Ethical Safeguard */}
              <section
                className={`rounded-xl p-3.5 border flex items-start gap-2.5 ${
                  activeCompendium.communityId === 'druze'
                    ? 'bg-emerald-950/50 border-emerald-400/40 text-emerald-100'
                    : 'bg-white/[0.04] border-white/12 text-stone-200'
                }`}
              >
                <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs leading-relaxed">
                  <strong className="text-amber-200">{CHAR_MODAL_COPY.redLineLabel[language]}: </strong>
                  {activeCompendium.redLineRule[language]}
                </div>
              </section>

              {/* Filters & 30-Character Selector Grid */}
              <section className="rounded-xl bg-slate-900/65 border hairline-divider p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        ['all', CHAR_MODAL_COPY.allCommunities[language]],
                        ['christianity', CHAR_MODAL_COPY.christianity[language]],
                        ['islam', CHAR_MODAL_COPY.islam[language]],
                        ['druze', CHAR_MODAL_COPY.druze[language]],
                      ] as const
                    ).map(([cid, label]) => (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => setCommunityFilter(cid)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                          communityFilter === cid
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-white/[0.06] text-stone-200 hover:bg-white/10'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    {(
                      [
                        ['all', CHAR_MODAL_COPY.filterAllTypes[language]],
                        ['historical', CHAR_MODAL_COPY.historicalBadge[language]],
                        ['archetype', CHAR_MODAL_COPY.archetypeBadge[language]],
                      ] as const
                    ).map(([tKey, label]) => (
                      <button
                        key={tKey}
                        type="button"
                        onClick={() => setTypeFilter(tKey)}
                        className={`px-2 py-1 rounded-md text-[10px] font-semibold border transition-colors cursor-pointer ${
                          typeFilter === tKey
                            ? 'bg-sky-400/20 border-sky-300/50 text-sky-100'
                            : 'bg-white/[0.03] border-white/10 text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto subtle-scroll">
                  {filteredCompendium.map((c) => {
                    const active = c.id === activeCompendium.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCompendiumId(c.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                          active
                            ? 'bg-amber-500 text-slate-950 shadow-sm'
                            : 'bg-white/[0.06] text-stone-200 hover:bg-white/12 border border-white/10'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: active ? '#0f172a' : getCommunityAccent(c.communityId) }}
                        />
                        <span>{c.names[language]}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          </>
        ) : (
          <>
            {/* Biblical 3D Character Header */}
            <header className="px-4 sm:px-6 pt-3.5 pb-3 border-b hairline-divider flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${getAvatarRingClass(
                    character,
                  )}`}
                  aria-hidden="true"
                >
                  {character.visual.headgear === 'crown_gold' ||
                  character.visual.headgear === 'diadem' ? (
                    <Crown className="w-5 h-5" />
                  ) : (
                    <ScrollText className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold border ${getEraBadgeClass(
                        character,
                      )}`}
                    >
                      {character.eraLabel}
                    </span>
                    <span className="text-[11px] text-stone-400">{character.period}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500/15 border border-emerald-400/30 text-emerald-200">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      <span>{character.resilienceValue}</span>
                    </span>
                  </div>
                  <h2
                    id="biblical-char-title"
                    className="font-display text-xl sm:text-2xl font-bold text-amber-200 leading-tight"
                  >
                    {character.name}
                  </h2>
                  <p className="text-xs text-stone-300 mt-0.5">{character.role}</p>
                </div>
              </div>
            </header>

            {/* Biblical Scrollable Body */}
            <div className="flex-1 overflow-y-auto subtle-scroll p-4 sm:p-6 space-y-4">
              <section className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200">
                    <MessageCircle className="w-4 h-4 text-amber-300" aria-hidden="true" />
                    <span>שִׂיחָה עִם הַדְּמוּת</span>
                  </span>
                  <ShofarNarrationButton
                    id={`biblical_${character.id}`}
                    text={character.narrationText}
                    label="שְׁמַע אֶת הַדְּמוּת"
                    compact
                  />
                </div>

                <p className="text-base sm:text-[17px] leading-relaxed text-stone-100 font-medium">
                  ״{character.selfIntro}״
                </p>
              </section>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-1.5">
                  <h3 className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>הַקֶּשֶׁר לְבֵית הַמִּקְדָּשׁ</span>
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-stone-200">
                    {character.templeConnection}
                  </p>
                </section>

                <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-1.5">
                  <h3 className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                    <ScrollText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>מַה יָּדוּעַ בַּמְּקוֹרוֹת</span>
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-stone-200">
                    {character.appearanceNote}
                  </p>
                </section>
              </div>

              {/* All 10 Biblical Figures Quick Switcher */}
              <section className="rounded-xl bg-slate-900/60 border hairline-divider p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-stone-200">
                    10 הַדְּמוּיוֹת בַּמִּתְחָם — לַחֲצוּ כְּדֵי לְדַבֵּר עִם דְּמוּת אַחֶרֶת
                  </h3>
                  <span className="text-[11px] text-stone-400 tabular-nums">
                    {currentIndex + 1} / {BIBLICAL_CHARACTERS.length}
                  </span>
                </div>

                <div className="space-y-2">
                  <div>
                    <p className="text-[11px] font-semibold text-amber-300/90 mb-1.5">
                      בֵּית הַמִּקְדָּשׁ הָרִאשׁוֹן
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {firstTemple.map((c) => {
                        const active = c.id === character.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => selectCharacter(c.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-amber-500 text-slate-950 shadow-sm'
                                : 'bg-white/[0.06] text-stone-200 hover:bg-amber-500/20 hover:text-amber-100 border border-white/10'
                            }`}
                          >
                            {c.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold text-sky-300/90 mb-1.5">
                      בֵּית הַמִּקְדָּשׁ הַשֵּׁנִי
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {secondTemple.map((c) => {
                        const active = c.id === character.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => selectCharacter(c.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-sky-400 text-slate-950 shadow-sm'
                                : 'bg-white/[0.06] text-stone-200 hover:bg-sky-500/20 hover:text-sky-100 border border-white/10'
                            }`}
                          >
                            {c.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </>
        )}

        {/* Footer Actions */}
        <footer className="px-4 sm:px-6 py-3 border-t hairline-divider bg-slate-950/50 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-semibold text-stone-200 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'en' ? 'Prev' : language === 'ar' ? 'السابق' : 'הקודמת'}</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-semibold text-stone-200 transition-colors cursor-pointer"
            >
              <span>{language === 'en' ? 'Next' : language === 'ar' ? 'التالي' : 'הבאה'}</span>
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {catalogMode === 'biblical' && (
              <button
                type="button"
                onClick={() => onTeleportToCharacter(character.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
              >
                <Footprints className="w-4 h-4" aria-hidden="true" />
                <span>לֵךְ אֵלָיו בָּעוֹלָם</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-semibold text-stone-200 transition-colors cursor-pointer"
            >
              {CHAR_MODAL_COPY.close[language]}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
