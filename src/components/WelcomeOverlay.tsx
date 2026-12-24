import { ChevronLeft, ChevronRight, Compass, Info, Landmark, RotateCcw, Users } from 'lucide-react';
import { useState } from 'react';
import { prophetVoice } from '../audio/prophetVoice';
import type { GuideTab } from '../data/guides';
import {
  LANGUAGE_DIRECTION,
  LANGUAGE_LABELS,
  THREE_FAITHS_STATIONS,
  UI_TRANSLATIONS,
  WELCOME_CARDS_I18N,
} from '../i18n/translations';
import {
  COMPLEXITY_BANDS,
  COMPLEXITY_BAND_SHORT_LABELS,
  complexityBandToLegacyTier,
  normalizeComplexityBand,
} from '../game/complexity';
import type { AgeTier, ComplexityBand, Gender, LanguageCode } from '../types';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
import { HelpGuidanceButton } from './HelpGuidanceButton';
import { LicenseBadgeStrip } from './LicenseBadgeStrip';

interface WelcomeOverlayProps {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  gender: Gender;
  isReturning?: boolean;
  onLanguageChange: (lang: LanguageCode) => void;
  onAgeTierChange: (tier: AgeTier) => void;
  onComplexityBandChange?: (band: ComplexityBand) => void;
  onGenderChange: (g: Gender) => void;
  onOpenGuide: (tab?: GuideTab) => void;
  onOpenHall?: () => void;
  onOpenCharacters?: () => void;
  onResetGame?: () => void;
  onStart: () => void;
}

const PAGER_COPY = {
  prev: { he: 'הקודמת', ar: 'السابق', en: 'Previous' },
  next: { he: 'הבאה', ar: 'التالي', en: 'Next' },
};

const RESET_COPY = {
  button: { he: 'איפוס המשחק', ar: 'إعادة ضبط اللعبة', en: 'Reset Game' },
  confirm: {
    he: 'לאפס את כל ההתקדמות ולהתחיל מחדש?',
    ar: 'إعادة ضبط كل التقدّم والبدء من جديد؟',
    en: 'Reset all progress and start fresh?',
  },
  yes: { he: 'כן, אפס', ar: 'نعم، أعد الضبط', en: 'Yes, Reset' },
  cancel: { he: 'ביטול', ar: 'إلغاء', en: 'Cancel' },
};

export function WelcomeOverlay({
  language,
  ageTier,
  complexityBand: complexityBandProp,
  gender,
  isReturning = false,
  onLanguageChange,
  onAgeTierChange,
  onComplexityBandChange,
  onGenderChange,
  onOpenGuide,
  onOpenHall,
  onOpenCharacters,
  onResetGame,
  onStart,
}: WelcomeOverlayProps) {
  const [cardIdx, setCardIdx] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);
  const { formatHebrew, t } = useReadingSupport();
  const activeBand = complexityBandProp ?? normalizeComplexityBand(ageTier);
  const handleSelectBand = (band: ComplexityBand) => {
    if (onComplexityBandChange) {
      onComplexityBandChange(band);
    } else {
      onAgeTierChange(complexityBandToLegacyTier(band));
    }
  };
  const dir = LANGUAGE_DIRECTION[language];
  const card = WELCOME_CARDS_I18N[cardIdx];
  const isFirst = cardIdx === 0;
  const isLast = cardIdx === WELCOME_CARDS_I18N.length - 1;
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);

  const goTo = (nextIdx: number) => {
    prophetVoice.stop();
    setCardIdx(nextIdx);
  };

  const handleStartClick = () => {
    prophetVoice.stop();
    onStart();
  };

  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={UI_TRANSLATIONS.appTitle[language]}
      dir={dir}
      className="no-print fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6 bg-[#070c16]/62"
    >
      <div className="hud-surface-strong max-w-2xl w-full rounded-3xl p-5 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto subtle-scroll space-y-5 border border-amber-300/20">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b hairline-divider pb-4">
          <div className="space-y-1">
            <p className="text-xs sm:text-sm font-medium text-sky-300">
              {t(UI_TRANSLATIONS.appSubtitle)}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#f8f3e8] leading-tight">
              {t(UI_TRANSLATIONS.appTitle)}
            </h1>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <div className="flex items-center gap-1.5" aria-label="4 stations">
              {THREE_FAITHS_STATIONS.map((st) => (
                <span
                  key={st.id}
                  className="w-3.5 h-3.5 rounded-full border border-white/30"
                  style={{ backgroundColor: st.accentColorHex }}
                  title={st.title[language]}
                />
              ))}
            </div>
            <HelpGuidanceButton
              topic="welcome"
              language={language}
              onOpenFullGuide={() => {
                prophetVoice.stop();
                onOpenGuide('student');
              }}
            />
            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                onOpenGuide('student');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-100 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Info className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
              <span>{UI_TRANSLATIONS.guide[language]}</span>
            </button>
          </div>
        </div>

        {/* Language & Age Tier Quick Selectors */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-900/75 border hairline-divider p-3 space-y-2">
            <span className="block text-[11px] font-semibold text-stone-400">
              {UI_TRANSLATIONS.languageLabel[language]}
            </span>
            <div className="grid grid-cols-3 gap-1">
              {(['he', 'ar', 'en'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  aria-pressed={language === code}
                  className={`rounded-xl py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    language === code
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-950/60 text-stone-300 hover:text-white'
                  }`}
                >
                  {LANGUAGE_LABELS[code]}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900/75 border hairline-divider p-3 space-y-2">
            <span className="block text-[11px] font-semibold text-stone-400">
              {UI_TRANSLATIONS.ageTierLabel[language]}
            </span>
            <div className="grid grid-cols-3 gap-1">
              {COMPLEXITY_BANDS.map((band) => (
                <button
                  key={band}
                  type="button"
                  onClick={() => handleSelectBand(band)}
                  aria-pressed={activeBand === band}
                  className={`rounded-xl py-1.5 px-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    activeBand === band
                      ? 'bg-sky-400 text-slate-950'
                      : 'bg-slate-950/60 text-stone-300 hover:text-white'
                  }`}
                >
                  {COMPLEXITY_BAND_SHORT_LABELS[band][language]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* English CEFR Level Menu directly before explanation cards when English is active */}
        {language === 'en' && (
          <EnglishCefrSelector variant="menu" theme="dark" />
        )}

        {/* Hebrew 7–11 Reading Support Offer (Niqqud + Read-Aloud + 3 Speeds Turtle↔Rabbit) */}
        <HebrewJuniorReadingBar
          variant="offer"
          theme="dark"
          narrationId={`welcome_card_${card.id}`}
          narrationText={`${card.title.he}. ${card.body.he}`}
        />

        {/* Stepped Intro Card */}
        <article className="rounded-2xl bg-slate-900/72 border hairline-divider p-5 space-y-4 min-h-[172px] flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-amber-300">
              {fmt(t(card.kicker))}
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f8f3e8] leading-snug">
              {fmt(t(card.title))}
            </h2>
            <p className="text-sm sm:text-base text-stone-100 leading-relaxed">
              {fmt(t(card.body))}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-3 border-t hairline-divider">
            <button
              type="button"
              onClick={() => goTo(Math.max(0, cardIdx - 1))}
              disabled={isFirst}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl border hairline-divider text-xs font-medium text-stone-200 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <PrevIcon className="w-4 h-4" aria-hidden="true" />
              <span>{PAGER_COPY.prev[language]}</span>
            </button>

            <div className="flex items-center gap-2" role="tablist">
              {WELCOME_CARDS_I18N.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === cardIdx}
                  aria-label={`${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === cardIdx
                      ? 'w-7 bg-amber-400'
                      : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(Math.min(WELCOME_CARDS_I18N.length - 1, cardIdx + 1))}
              disabled={isLast}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-500/20 border border-sky-400/40 text-xs font-semibold text-sky-200 hover:bg-sky-500/30 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <span>{PAGER_COPY.next[language]}</span>
              <NextIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Avatar Gender + Reset + Start CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-900/75 p-1 rounded-xl border hairline-divider">
              <button
                type="button"
                onClick={() => onGenderChange('female')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  gender === 'female'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                {UI_TRANSLATIONS.femaleAvatar[language]}
              </button>
              <button
                type="button"
                onClick={() => onGenderChange('male')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  gender === 'male'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                {UI_TRANSLATIONS.maleAvatar[language]}
              </button>
            </div>

            {onResetGame && (
              <button
                type="button"
                onClick={() => setConfirmReset((prev) => !prev)}
                aria-expanded={confirmReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/12 hover:bg-rose-500/24 border border-rose-400/35 text-rose-100 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 text-rose-300 shrink-0" aria-hidden="true" />
                <span>{fmt(RESET_COPY.button[language])}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ageTier !== 'junior' && onOpenHall && (
              <button
                type="button"
                onClick={() => {
                  prophetVoice.stop();
                  onOpenHall();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/45 text-emerald-100 font-bold text-xs sm:text-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <Landmark className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'ar'
                    ? 'قاعة الطوائف'
                    : language === 'en'
                      ? 'Hall of Communities'
                      : 'היכל העדות'}
                </span>
              </button>
            )}
            {ageTier !== 'junior' && onOpenCharacters && (
              <button
                type="button"
                onClick={() => {
                  prophetVoice.stop();
                  onOpenCharacters();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/45 text-sky-100 font-bold text-xs sm:text-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <Users className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'ar'
                    ? '65 شخصية'
                    : language === 'en'
                      ? '65 Figures'
                      : '65 הדמויות'}
                </span>
              </button>
            )}
            <button
              type="button"
              data-start="true"
              onClick={handleStartClick}
              className="flex items-center gap-2 px-7 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm sm:text-base transition-colors whitespace-nowrap cursor-pointer shadow-lg"
            >
              <Compass className="w-5 h-5" aria-hidden="true" />
              <span>
                {isReturning
                  ? t(UI_TRANSLATIONS.returnToWorld)
                  : t(UI_TRANSLATIONS.startJourney)}
              </span>
            </button>
          </div>
        </div>

        {onResetGame && confirmReset && (
          <div
            role="alert"
            className="rounded-2xl bg-rose-950/75 border border-rose-400/45 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs"
          >
            <span className="text-rose-100 font-semibold">
              {fmt(RESET_COPY.confirm[language])}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  prophetVoice.stop();
                  setConfirmReset(false);
                  setCardIdx(0);
                  onResetGame();
                }}
                className="px-3 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-white font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                {fmt(RESET_COPY.yes[language])}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-stone-200 font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {fmt(RESET_COPY.cancel[language])}
              </button>
            </div>
          </div>
        )}

        <LicenseBadgeStrip
          language={language}
          theme="dark"
          compact
          className="pt-2 border-t border-white/10"
        />
      </div>
    </div>
  );
}
