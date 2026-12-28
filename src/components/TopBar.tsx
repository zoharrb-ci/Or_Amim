import {
  Award,
  BookOpenCheck,
  Camera,
  ChevronDown,
  Home,
  Info,
  Lock,
  SlidersHorizontal,
  Unlock,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { AgeBandSelector, ReadingFocusToggle } from './AgeBandSelector';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import {
  complexityBandToLegacyTier,
  normalizeComplexityBand,
} from '../game/complexity';
import { useLiveContent } from '../hooks/LiveContentContext';
import {
  CAMERA_LABELS_I18N,
  LANGUAGE_DIRECTION,
  THREE_FAITHS_STATIONS,
  TOKEN_LABELS,
  UI_TRANSLATIONS,
} from '../i18n/translations';
import type {
  AgeTier,
  CameraMode,
  ComplexityBand,
  LanguageCode,
  ThreeFaithsStation,
  UnityTokenId,
} from '../types';

interface TopBarProps {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  completedStations: ThreeFaithsStation['id'][];
  collectedTokens: UnityTokenId[];
  integrationGateUnlocked: boolean;
  cameraMode: CameraMode;
  popoverOpen: boolean;
  onPopoverOpenChange: (open: boolean) => void;
  classroomModeEnabled?: boolean;
  onRequestUnlockClassroom?: () => void;
  onCycleCamera: () => void;
  onLanguageChange: (lang: LanguageCode) => void;
  onAgeTierChange: (tier: AgeTier) => void;
  onComplexityBandChange?: (band: ComplexityBand) => void;
  onOpenGate: () => void;
  onOpenGuide: () => void;
  onReturnToStart: () => void;
  showReadingBarButton?: boolean;
  readingBarOpen?: boolean;
  onToggleReadingBar?: () => void;
}

const LANG_OPTIONS: Array<{ code: LanguageCode; short: string; label: string }> = [
  { code: 'he', short: 'עב', label: 'עברית' },
  { code: 'ar', short: 'ع', label: 'العربية' },
  { code: 'en', short: 'EN', label: 'English' },
];

const POPOVER_COPY = {
  buttonLabel: {
    he: 'קריאה והגדרות',
    ar: 'القراءة والإعدادات',
    en: 'Reading & Settings',
  },
  classroomActive: {
    he: 'מצב כיתה נעול',
    ar: 'وضع الصف مقفل',
    en: 'Classroom locked',
  },
  unlockClassroom: {
    he: 'שחרור מצב כיתה (קוד מורה)',
    ar: 'إلغاء قفل وضع الصف',
    en: 'Unlock Classroom Mode',
  },
  progressLabel: {
    he: 'התקדמות במסע',
    ar: 'التقدّم في المسار',
    en: 'Journey Progress',
  },
  readingBarLabel: {
    he: 'סרגל ניקוד והקראה',
    ar: 'شريط التشكيل والقراءة',
    en: 'Niqqud & Read-Aloud',
  },
  viewpointLabel: {
    he: 'נקודת מבט',
    ar: 'نقطة الرؤية',
    en: 'Viewpoint',
  },
};

export function TopBar({
  language,
  ageTier,
  complexityBand: complexityBandProp,
  completedStations,
  collectedTokens,
  integrationGateUnlocked,
  cameraMode,
  popoverOpen,
  onPopoverOpenChange,
  classroomModeEnabled = false,
  onRequestUnlockClassroom,
  onCycleCamera,
  onLanguageChange,
  onAgeTierChange,
  onComplexityBandChange,
  onOpenGate,
  onOpenGuide,
  onReturnToStart,
  showReadingBarButton = false,
  readingBarOpen = false,
  onToggleReadingBar,
}: TopBarProps) {
  const { activeLanguageCode, setActiveLanguageCode, enabledAppLanguages } = useLiveContent();
  const dir = LANGUAGE_DIRECTION[language];
  const isRtl = dir === 'rtl';
  const activeBand = complexityBandProp ?? normalizeComplexityBand(ageTier);
  const isYoungest = activeBand === 'under_9';
  const popoverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!popoverOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onPopoverOpenChange(false);
      }
    };
    const handlePointer = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onPopoverOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handlePointer);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handlePointer);
    };
  }, [popoverOpen, onPopoverOpenChange]);

  const handleSelectBand = (band: ComplexityBand) => {
    if (classroomModeEnabled) return;
    if (onComplexityBandChange) {
      onComplexityBandChange(band);
    } else {
      onAgeTierChange(complexityBandToLegacyTier(band));
    }
  };

  const dynamicLangOptions =
    enabledAppLanguages.length > 0
      ? enabledAppLanguages.map((l) => ({
          code: l.code,
          short: l.shortLabel,
          label: l.nativeName,
        }))
      : LANG_OPTIONS;

  return (
    <header
      dir={dir}
      className="no-print fixed inset-x-0 top-0 z-20 px-3 sm:px-5 py-2.5 sm:py-3 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Anchor 1: Single-line Brand Title */}
        <button
          type="button"
          onClick={onReturnToStart}
          title={UI_TRANSLATIONS.backToWelcome[language]}
          className="hud-surface pointer-events-auto rounded-xl px-3.5 py-2 flex items-center gap-2 shrink-0 cursor-pointer hover:bg-white/10 transition-colors whitespace-nowrap"
        >
          <span className="font-display text-sm sm:text-base font-bold text-[#f8f3e8] whitespace-nowrap">
            {UI_TRANSLATIONS.appShortTitle[language]}
          </span>
        </button>

        {/* Anchor 2: Unified Reading & Settings Popover */}
        <div ref={popoverRef} className="relative pointer-events-auto shrink-0">
          <button
            type="button"
            onClick={() => onPopoverOpenChange(!popoverOpen)}
            aria-expanded={popoverOpen}
            aria-haspopup="dialog"
            className={`hud-surface inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
              popoverOpen
                ? 'border-amber-400/60 bg-slate-900/95 text-amber-100'
                : 'border-white/15 text-stone-100 hover:bg-white/10'
            }`}
          >
            {classroomModeEnabled ? (
              <Lock className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            ) : (
              <SlidersHorizontal className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            )}
            <span>{POPOVER_COPY.buttonLabel[language]}</span>
            <span className="text-stone-400 hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline font-mono tabular-nums text-xs text-amber-200">
              {collectedTokens.length}/4
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-150 shrink-0 ${
                popoverOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {popoverOpen && (
            <div
              role="dialog"
              aria-label={POPOVER_COPY.buttonLabel[language]}
              className={`absolute top-full mt-2 w-[310px] sm:w-[348px] max-w-[calc(100vw-1.5rem)] rounded-2xl hud-surface-strong border border-white/15 p-4 shadow-2xl space-y-3.5 text-xs text-stone-200 ${
                isRtl ? 'left-1/2 -translate-x-1/2' : 'left-1/2 -translate-x-1/2'
              }`}
            >
              {/* Classroom Mode Lock Banner */}
              {classroomModeEnabled && (
                <div className="rounded-xl border border-amber-400/40 bg-amber-500/12 px-3 py-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-amber-100">
                    <Lock className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                    <span>{POPOVER_COPY.classroomActive[language]}</span>
                  </span>
                  {onRequestUnlockClassroom && (
                    <button
                      type="button"
                      onClick={() => {
                        onPopoverOpenChange(false);
                        onRequestUnlockClassroom();
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 px-2.5 py-1 text-[11px] font-bold cursor-pointer whitespace-nowrap"
                    >
                      <Unlock className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{POPOVER_COPY.unlockClassroom[language]}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Journey Progress & Integration Gate */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b hairline-divider">
                <div className="space-y-1">
                  <span className="block text-[11px] font-medium text-stone-400">
                    {POPOVER_COPY.progressLabel[language]}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {THREE_FAITHS_STATIONS.map((st) => {
                      const unlocked =
                        completedStations.includes(st.id) ||
                        collectedTokens.includes(st.unityToken);
                      return (
                        <span
                          key={st.id}
                          title={`${st.title[language]} — ${TOKEN_LABELS[st.unityToken][language]}`}
                          data-station-id={st.id}
                          data-unlocked={unlocked ? 'true' : 'false'}
                          className="inline-flex h-5 w-5 items-center justify-center rounded-md border text-[10px] font-bold"
                          style={{
                            borderColor: unlocked ? st.accentColorHex : 'rgba(255,255,255,0.2)',
                            backgroundColor: unlocked
                              ? `${st.accentColorHex}38`
                              : 'rgba(15,23,42,0.65)',
                            color: unlocked ? '#f8f3e8' : '#78716c',
                          }}
                        >
                          {unlocked ? '✦' : st.order}
                        </span>
                      );
                    })}
                    <span className="font-mono tabular-nums font-bold text-stone-100 ms-1">
                      {collectedTokens.length}/4
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onPopoverOpenChange(false);
                    onOpenGate();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    integrationGateUnlocked
                      ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                      : 'border border-white/15 bg-slate-900/75 text-stone-200 hover:bg-white/10'
                  }`}
                >
                  {integrationGateUnlocked ? (
                    <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                  )}
                  <span>{UI_TRANSLATIONS.openGateShort[language]}</span>
                </button>
              </div>

              {/* Locked-aware Language, Age Band, CEFR & Reading Focus */}
              <div
                className={`space-y-3 ${classroomModeEnabled ? 'opacity-55 pointer-events-none select-none' : ''}`}
                aria-disabled={classroomModeEnabled}
              >
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-medium text-stone-400">
                    {UI_TRANSLATIONS.languageLabel[language]}
                  </span>
                  <div
                    role="group"
                    aria-label={UI_TRANSLATIONS.languageLabel[language]}
                    className="grid grid-cols-3 gap-1 rounded-xl bg-slate-950/70 p-1 border border-white/10"
                  >
                    {dynamicLangOptions.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        disabled={classroomModeEnabled}
                        onClick={() => {
                          if (opt.code === 'he' || opt.code === 'ar' || opt.code === 'en') {
                            onLanguageChange(opt.code);
                          }
                          setActiveLanguageCode(opt.code);
                        }}
                        aria-pressed={activeLanguageCode === opt.code}
                        className={`rounded-lg px-2 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          activeLanguageCode === opt.code
                            ? 'bg-amber-500 text-slate-950'
                            : 'text-stone-300 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[11px] font-medium text-stone-400">
                    {UI_TRANSLATIONS.ageTierLabel[language]}
                  </span>
                  <AgeBandSelector
                    language={language}
                    value={activeBand}
                    onChange={handleSelectBand}
                    theme="dark"
                    size="sm"
                    fullWidth
                  />
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <ReadingFocusToggle language={language} theme="dark" compact />
                  {language === 'en' && (
                    <EnglishCefrSelector variant="compact" theme="dark" />
                  )}
                </div>
              </div>

              {/* Niqqud/Read-aloud toggle, Camera & Welcome shortcut */}
              <div className="pt-3 border-t hairline-divider flex flex-wrap items-center justify-between gap-2">
                {showReadingBarButton && onToggleReadingBar && (
                  <button
                    type="button"
                    onClick={() => {
                      onToggleReadingBar();
                      onPopoverOpenChange(false);
                    }}
                    aria-pressed={readingBarOpen}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      readingBarOpen
                        ? 'bg-emerald-500/25 border-emerald-400/50 text-emerald-100'
                        : 'border-white/15 text-stone-200 hover:bg-white/10'
                    }`}
                  >
                    <BookOpenCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                    <span>{POPOVER_COPY.readingBarLabel[language]}</span>
                  </button>
                )}

                <div className="flex items-center gap-1.5 ms-auto">
                  {!isYoungest && (
                    <button
                      type="button"
                      onClick={onCycleCamera}
                      title={`${POPOVER_COPY.viewpointLabel[language]} (C)`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/15 text-stone-200 hover:bg-white/10 text-xs font-medium cursor-pointer whitespace-nowrap"
                    >
                      <Camera className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                      <span>{CAMERA_LABELS_I18N[cameraMode][language]}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onPopoverOpenChange(false);
                      onReturnToStart();
                    }}
                    aria-label={UI_TRANSLATIONS.backToWelcome[language]}
                    title={UI_TRANSLATIONS.backToWelcome[language]}
                    className="inline-flex items-center justify-center p-1.5 rounded-lg border border-white/15 text-stone-200 hover:bg-white/10 cursor-pointer"
                  >
                    <Home className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Anchor 3: Guides & Help */}
        <button
          type="button"
          onClick={() => {
            onPopoverOpenChange(false);
            onOpenGuide();
          }}
          aria-label={UI_TRANSLATIONS.guide[language]}
          title={UI_TRANSLATIONS.guide[language]}
          className="hud-surface pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-sky-400/35 hover:bg-sky-500/20 text-sky-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Info className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
          <span>{UI_TRANSLATIONS.guide[language]}</span>
        </button>
      </div>
    </header>
  );
}
