import { ChevronDown, ChevronUp, Compass, Info, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { LANGUAGE_DIRECTION, LANGUAGE_LABELS } from '../i18n/translations';
import type { ComplexityBand, LanguageCode } from '../types';
import { AgeBandSelector } from './AgeBandSelector';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { LicenseBadgeStrip } from './LicenseBadgeStrip';

interface OrAmimTitleOverlayProps {
  language: LanguageCode;
  complexityBand?: ComplexityBand;
  onLanguageChange: (lang: LanguageCode) => void;
  onComplexityBandChange?: (band: ComplexityBand) => void;
  onEnter: () => void;
  onOpenOptions: () => void;
  onOpenProjectInfo?: () => void;
  onReplayTour: () => void;
  onResetGame?: () => void;
}

const COPY = {
  enter: {
    he: 'כניסה למשחק',
    ar: 'دخول اللعبة',
    en: 'Enter Game',
  },
  options: {
    he: 'סיפור והגדרות',
    ar: 'القصة والإعدادات',
    en: 'Story & Options',
  },
  replayTour: {
    he: 'צפייה חוזרת בסיור',
    ar: 'إعادة الجولة الجوية',
    en: 'Replay Aerial Tour',
  },
  aboutProject: {
    he: 'על הפרויקט ועורכים',
    ar: 'عن المشروع والمحرّرين',
    en: 'About & Editors',
  },
  logoHint: {
    he: 'לחצו להסבר על הפרויקט והזמנה לעורכים',
    ar: 'اضغطوا لشرح المشروع ودعوة المحرّرين',
    en: 'Click for project overview and call for editors',
  },
  chooseLang: {
    he: 'בחרו שפת ממשק',
    ar: 'اختر لغة الواجهة',
    en: 'Select Interface Language',
  },
  chooseAge: {
    he: 'התאמת גיל וקריאה',
    ar: 'تخصيص العمر والقراءة',
    en: 'Age & Reading Level',
  },
  moreOptions: {
    he: 'אפשרויות נוספות',
    ar: 'خيارات إضافية',
    en: 'More Options',
  },
  emblemNames: {
    judaism: { he: 'יהדות — מגן דוד', ar: 'اليهودية — نجمة داود', en: 'Judaism — Star of David' },
    islam: { he: 'אסלאם — סהר וכוכב', ar: 'الإسلام — الهلال والنجمة', en: 'Islam — Crescent & Star' },
    christianity: { he: 'נצרות — צלב', ar: 'المسيحية — الصليب', en: 'Christianity — Cross' },
  },
  tagline: {
    he: 'מסע של היכרות, הקשבה וכבוד בין קהילות ומסורות',
    ar: 'رحلة للتعرّف والإصغاء والاحترام بين المجتمعات والتقاليد',
    en: 'A journey of discovery, listening, and respect across communities',
  },
  resetGame: {
    he: 'איפוס המשחק',
    ar: 'إعادة ضبط اللعبة',
    en: 'Reset Game',
  },
  resetConfirm: {
    he: 'לאפס את כל ההתקדמות ולהתחיל מחדש?',
    ar: 'إعادة ضبط كل التقدّم والبدء من جديد؟',
    en: 'Reset all progress and start fresh?',
  },
  resetYes: {
    he: 'כן, אפס',
    ar: 'نعم، أعد الضبط',
    en: 'Yes, Reset',
  },
  resetCancel: {
    he: 'ביטול',
    ar: 'إلغاء',
    en: 'Cancel',
  },
};

function StarOfDavidEmblem({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <polygon
        points="32,10 51,43 13,43"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      <polygon
        points="32,54 51,21 13,21"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CrescentEmblem({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M39.5 16.5A18 18 0 1 0 39.5 47.5A14 14 0 1 1 39.5 16.5Z"
        fill="currentColor"
      />
      <polygon
        points="44,23 46.2,29 52.5,29 47.4,32.8 49.4,39 44,35.2 38.6,39 40.6,32.8 35.5,29 41.8,29"
        fill="#e6fffb"
      />
    </svg>
  );
}

function CrossEmblem({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="28.5" y="10" width="7" height="44" rx="2" fill="currentColor" />
      <rect x="16" y="21.5" width="32" height="7" rx="2" fill="currentColor" />
      <circle cx="32" cy="25" r="2.4" fill="#ffe7ed" />
    </svg>
  );
}

export function OrAmimTitleOverlay({
  language,
  complexityBand = '9_14',
  onLanguageChange,
  onComplexityBandChange,
  onEnter,
  onOpenOptions,
  onOpenProjectInfo,
  onReplayTour,
  onResetGame,
}: OrAmimTitleOverlayProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [showMoreActions, setShowMoreActions] = useState(false);
  const dir = LANGUAGE_DIRECTION[language];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="אור עמים · نور الأمم · Light of Nations"
      dir={dir}
      className="no-print fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-[#070c16]/40 via-[#070c16]/32 to-[#070c16]/72 animate-[fadeIn_650ms_ease-out]"
    >
      <div className="max-w-xl w-full max-h-[94vh] overflow-y-auto subtle-scroll rounded-3xl bg-[#0c1526]/82 border border-amber-200/30 shadow-[0_24px_80px_rgba(0,0,0,0.62)] px-6 py-7 sm:px-10 sm:py-8 text-center space-y-5">
        {/* Three Faith Emblems */}
        <div
          className="flex items-center justify-center gap-4 sm:gap-6"
          aria-label="סמלי שלוש הדתות"
        >
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-[#1e1b11]/85 border-2 border-[#D4A843]/80 text-[#f3cf73] shadow-[0_0_24px_rgba(212,168,67,0.32)]"
            title={COPY.emblemNames.judaism[language]}
          >
            <StarOfDavidEmblem className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-[#0f2428]/85 border-2 border-[#2E8B8B]/85 text-[#58c4c4] shadow-[0_0_24px_rgba(46,139,139,0.34)]"
            title={COPY.emblemNames.islam[language]}
          >
            <CrescentEmblem className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-[#28151d]/85 border-2 border-[#b46478]/85 text-[#f0b4c4] shadow-[0_0_24px_rgba(140,74,90,0.35)]"
            title={COPY.emblemNames.christianity[language]}
          >
            <CrossEmblem className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
        </div>

        {/* Trilingual Entry Logo */}
        <div className="border-y border-white/12 py-4">
          {onOpenProjectInfo ? (
            <button
              type="button"
              onClick={onOpenProjectInfo}
              title={COPY.logoHint[language]}
              className="group w-full rounded-2xl px-3 py-1.5 space-y-1 hover:bg-white/[0.04] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-300/60"
            >
              <h1
                dir="rtl"
                className="font-display text-3xl sm:text-5xl font-bold tracking-wide text-[#f9f1de] drop-shadow-[0_2px_12px_rgba(212,168,67,0.35)] group-hover:text-amber-200 transition-colors"
              >
                אור עמים
              </h1>
              <p
                dir="rtl"
                className="font-arabic text-xl sm:text-2xl font-semibold text-[#9ae2dd] leading-snug"
              >
                نور الأمم
              </p>
              <p
                dir="ltr"
                className="font-display text-base sm:text-xl font-medium tracking-[0.14em] uppercase text-[#e7dccb]/95"
              >
                Light of Nations
              </p>
              <p className="pt-1.5 text-xs sm:text-sm text-amber-100/90 leading-relaxed max-w-md mx-auto">
                {COPY.tagline[language]}
              </p>
            </button>
          ) : (
            <div className="space-y-1">
              <h1
                dir="rtl"
                className="font-display text-3xl sm:text-5xl font-bold tracking-wide text-[#f9f1de] drop-shadow-[0_2px_12px_rgba(212,168,67,0.35)]"
              >
                אור עמים
              </h1>
              <p
                dir="rtl"
                className="font-arabic text-xl sm:text-2xl font-semibold text-[#9ae2dd] leading-snug"
              >
                نور الأمم
              </p>
              <p
                dir="ltr"
                className="font-display text-base sm:text-xl font-medium tracking-[0.14em] uppercase text-[#e7dccb]/95"
              >
                Light of Nations
              </p>
              <p className="pt-1.5 text-xs sm:text-sm text-amber-100/90 leading-relaxed max-w-md mx-auto">
                {COPY.tagline[language]}
              </p>
            </div>
          )}
        </div>

        {/* Step 1: Language & Consistent 3-Tier Age Band */}
        <div className="space-y-3.5 max-w-sm mx-auto">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-stone-300/95 tracking-wide">
              {COPY.chooseLang[language]}
            </p>
            <div
              className="grid grid-cols-3 gap-2"
              role="group"
              aria-label={COPY.chooseLang[language]}
            >
              {(['he', 'ar', 'en'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  aria-pressed={language === code}
                  className={`px-3 py-2 rounded-2xl text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    language === code
                      ? 'bg-amber-400 text-slate-950 shadow-[0_0_20px_rgba(251,191,36,0.38)] border border-amber-200'
                      : 'bg-slate-900/80 text-stone-200 hover:bg-slate-800 border border-white/15'
                  }`}
                >
                  {LANGUAGE_LABELS[code]}
                </button>
              ))}
            </div>
          </div>

          {onComplexityBandChange && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-stone-300/95 tracking-wide">
                {COPY.chooseAge[language]}
              </p>
              <AgeBandSelector
                language={language}
                value={complexityBand}
                onChange={onComplexityBandChange}
                theme="dark"
                size="md"
                fullWidth
              />
            </div>
          )}
        </div>

        {/* English CEFR Level Menu when English is selected */}
        {language === 'en' && <EnglishCefrSelector variant="menu" theme="dark" />}

        {/* Primary Action & Staged Secondary Controls */}
        <div className="flex flex-col items-center gap-3 pt-1">
          <button
            type="button"
            data-start="true"
            onClick={onEnter}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base shadow-lg transition-colors cursor-pointer whitespace-nowrap min-w-[220px]"
          >
            <Compass className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{COPY.enter[language]}</span>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={onOpenOptions}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-stone-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
              <span>{COPY.options[language]}</span>
            </button>

            {onResetGame && (
              <button
                type="button"
                onClick={() => setConfirmReset((prev) => !prev)}
                aria-expanded={confirmReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/12 hover:bg-rose-500/24 border border-rose-400/35 text-rose-100 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 text-rose-300 shrink-0" aria-hidden="true" />
                <span>{COPY.resetGame[language]}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowMoreActions((prev) => !prev)}
              aria-expanded={showMoreActions}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white/6 hover:bg-white/14 border border-white/12 text-stone-300 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{COPY.moreOptions[language]}</span>
              {showMoreActions ? (
                <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>

          {showMoreActions && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={onReplayTour}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-stone-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                <span>{COPY.replayTour[language]}</span>
              </button>
              {onOpenProjectInfo && (
                <button
                  type="button"
                  onClick={onOpenProjectInfo}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-sky-100 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Info className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                  <span>{COPY.aboutProject[language]}</span>
                </button>
              )}
            </div>
          )}

          {onResetGame && confirmReset && (
            <div
              role="alert"
              className="w-full max-w-md rounded-2xl bg-rose-950/75 border border-rose-400/45 px-4 py-2.5 flex flex-wrap items-center justify-center gap-2.5 text-xs"
            >
              <span className="text-rose-100 font-semibold">
                {COPY.resetConfirm[language]}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReset(false);
                    onResetGame();
                  }}
                  className="px-3 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-white font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {COPY.resetYes[language]}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-stone-200 font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {COPY.resetCancel[language]}
                </button>
              </div>
            </div>
          )}
        </div>

        <LicenseBadgeStrip
          language={language}
          theme="dark"
          compact
          className="pt-3 border-t border-white/10"
        />
      </div>
    </div>
  );
}
