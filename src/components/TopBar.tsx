import { Award, BookOpenCheck, Camera, Home, Info, Lock } from 'lucide-react';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { HelpGuidanceButton } from './HelpGuidanceButton';
import {
  COMPLEXITY_BANDS,
  COMPLEXITY_BAND_SHORT_LABELS,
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

export function TopBar({
  language,
  ageTier,
  complexityBand: complexityBandProp,
  completedStations,
  collectedTokens,
  integrationGateUnlocked,
  cameraMode,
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
  const activeBand = complexityBandProp ?? normalizeComplexityBand(ageTier);
  const handleSelectBand = (band: ComplexityBand) => {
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

  const renderTokenNodes = () => (
    <div
      className="flex items-center gap-1.5"
      aria-label={`${UI_TRANSLATIONS.keysCollected[language]}: ${collectedTokens.length}/4`}
    >
      {THREE_FAITHS_STATIONS.map((st) => {
        const unlocked =
          completedStations.includes(st.id) ||
          collectedTokens.includes(st.unityToken);
        return (
          <span
            key={st.id}
            title={`${st.title[language]} — ${TOKEN_LABELS[st.unityToken][language]} (${
              unlocked
                ? UI_TRANSLATIONS.completedStatus[language]
                : UI_TRANSLATIONS.pendingStatus[language]
            })`}
            data-station-id={st.id}
            data-unlocked={unlocked ? 'true' : 'false'}
            className="inline-flex h-5 w-5 items-center justify-center rounded-md border text-[10px] font-bold transition-colors"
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
    </div>
  );

  return (
    <header
      dir={dir}
      className="no-print fixed inset-x-0 top-0 z-20 px-2.5 sm:px-4 py-2 sm:py-3 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          {/* Brand wordmark */}
          <div className="hud-surface pointer-events-auto rounded-2xl px-3 sm:px-4 py-1.5 sm:py-2 flex items-center gap-2 shrink-0">
            <span className="font-display text-sm sm:text-base font-bold text-[#f8f3e8] whitespace-nowrap">
              {UI_TRANSLATIONS.appShortTitle[language]}
            </span>
          </div>

          {/* Center HUD: 4 Unity Keys + Gate button + Language + Age Tier (Desktop) */}
          <div className="hidden lg:flex hud-surface pointer-events-auto rounded-2xl px-3 py-1.5 items-center gap-2.5 text-xs text-stone-200 whitespace-nowrap shrink-0">
            <div className="flex items-center gap-2">
              {ageTier !== 'junior' && (
                <span className="text-stone-300 font-medium">
                  {UI_TRANSLATIONS.keysCollected[language]}:
                </span>
              )}
              {renderTokenNodes()}
              <span className="tabular-nums font-bold text-stone-100">
                {collectedTokens.length}/4
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenGate}
              className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                integrationGateUnlocked
                  ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                  : 'border border-white/15 bg-slate-900/70 text-stone-300 hover:bg-white/10'
              }`}
              title={
                integrationGateUnlocked
                  ? UI_TRANSLATIONS.openIntegrationGate[language]
                  : UI_TRANSLATIONS.lockedGateHint[language]
              }
              aria-label={UI_TRANSLATIONS.openGateShort[language]}
            >
              {integrationGateUnlocked ? (
                <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Lock className="w-3.5 h-3.5 shrink-0 text-amber-300" aria-hidden="true" />
              )}
              {ageTier !== 'junior' && <span>{UI_TRANSLATIONS.openGateShort[language]}</span>}
            </button>

            <span className="text-stone-600" aria-hidden="true">
              |
            </span>

            {/* Language Switcher */}
            <div
              role="group"
              aria-label={UI_TRANSLATIONS.languageLabel[language]}
              className="inline-flex items-center gap-0.5 rounded-xl bg-slate-950/70 p-0.5 border border-white/10"
            >
              {dynamicLangOptions.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => {
                    if (opt.code === 'he' || opt.code === 'ar' || opt.code === 'en') {
                      onLanguageChange(opt.code);
                    }
                    setActiveLanguageCode(opt.code);
                  }}
                  aria-pressed={activeLanguageCode === opt.code}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    activeLanguageCode === opt.code
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* 3-Tier Complexity Band Switcher */}
            <div
              role="group"
              aria-label={UI_TRANSLATIONS.ageTierLabel[language]}
              className="inline-flex items-center gap-0.5 rounded-xl bg-slate-950/70 p-0.5 border border-white/10"
            >
              {COMPLEXITY_BANDS.map((band) => (
                <button
                  key={band}
                  type="button"
                  onClick={() => handleSelectBand(band)}
                  aria-pressed={activeBand === band}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    activeBand === band
                      ? 'bg-sky-400 text-slate-950'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  {COMPLEXITY_BAND_SHORT_LABELS[band][language]}
                </button>
              ))}
            </div>

            {language === 'en' && (
              <EnglishCefrSelector variant="compact" theme="dark" />
            )}
          </div>

          {/* Action cluster: Viewpoint Toggle + Guide + Home */}
          <div className="hud-surface pointer-events-auto rounded-2xl p-1 flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onCycleCamera}
              aria-label={`${
                language === 'ar'
                  ? 'تبديل نقطة الرؤية'
                  : language === 'en'
                    ? 'Switch Viewpoint'
                    : 'החלפת נקודת מבט'
              }: ${CAMERA_LABELS_I18N[cameraMode][language]}`}
              title={`${
                language === 'ar'
                  ? 'نقطة الرؤية'
                  : language === 'en'
                    ? 'Viewpoint'
                    : 'נקודת מבט'
              }: ${CAMERA_LABELS_I18N[cameraMode][language]} (C)`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/18 hover:bg-amber-500/30 border border-amber-400/40 text-amber-100 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Camera className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{CAMERA_LABELS_I18N[cameraMode][language]}</span>
            </button>

            {showReadingBarButton && onToggleReadingBar && (
              <button
                type="button"
                onClick={onToggleReadingBar}
                aria-pressed={readingBarOpen}
                aria-label={readingBarOpen ? 'סגירת סרגל ניקוד והקראה' : 'פתיחת סרגל ניקוד והקראה'}
                title="ניקוד והקראה"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  readingBarOpen
                    ? 'bg-emerald-500/28 border-emerald-300/60 text-emerald-100 hover:bg-emerald-500/40'
                    : 'bg-emerald-500/12 border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/25'
                }`}
              >
                <BookOpenCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                <span className="hidden xl:inline">ניקוד והקראה</span>
              </button>
            )}

            <HelpGuidanceButton
              topic="world_hud"
              language={language}
              onOpenFullGuide={onOpenGuide}
              className="!rounded-xl !p-1.5"
            />

            <button
              type="button"
              onClick={onOpenGuide}
              aria-label={UI_TRANSLATIONS.guide[language]}
              title={UI_TRANSLATIONS.guide[language]}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-100 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Info className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{UI_TRANSLATIONS.guide[language]}</span>
            </button>

            <button
              type="button"
              onClick={onReturnToStart}
              aria-label={UI_TRANSLATIONS.backToWelcome[language]}
              title={UI_TRANSLATIONS.backToWelcome[language]}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-stone-200 hover:text-amber-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Home className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">
                {UI_TRANSLATIONS.backToWelcome[language]}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet compact second row: Keys + Gate + Lang + Age */}
        <div className="flex lg:hidden justify-center">
          <div className="hud-surface pointer-events-auto rounded-2xl px-2.5 py-1 flex items-center gap-2 text-[11px] text-stone-200 whitespace-nowrap overflow-x-auto max-w-full subtle-scroll">
            {renderTokenNodes()}
            <button
              type="button"
              onClick={onOpenGate}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-bold cursor-pointer ${
                integrationGateUnlocked
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-white/15 bg-slate-900/70 text-stone-300'
              }`}
            >
              {integrationGateUnlocked ? (
                <Award className="w-3 h-3" aria-hidden="true" />
              ) : (
                <Lock className="w-3 h-3 text-amber-300" aria-hidden="true" />
              )}
              <span>{collectedTokens.length}/4</span>
            </button>

            <div className="inline-flex items-center gap-0.5 rounded-lg bg-slate-950/70 p-0.5 border border-white/10">
              {dynamicLangOptions.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => {
                    if (opt.code === 'he' || opt.code === 'ar' || opt.code === 'en') {
                      onLanguageChange(opt.code);
                    }
                    setActiveLanguageCode(opt.code);
                  }}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                    activeLanguageCode === opt.code
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-stone-300'
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-0.5 rounded-lg bg-slate-950/70 p-0.5 border border-white/10">
              {COMPLEXITY_BANDS.map((band) => (
                <button
                  key={band}
                  type="button"
                  onClick={() => handleSelectBand(band)}
                  aria-pressed={activeBand === band}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold cursor-pointer whitespace-nowrap ${
                    activeBand === band ? 'bg-sky-400 text-slate-950' : 'text-stone-300'
                  }`}
                >
                  {band === 'under_9' ? '<9' : band === '9_14' ? '9–14' : '14+'}
                </button>
              ))}
            </div>

            {language === 'en' && (
              <EnglishCefrSelector variant="compact" theme="dark" />
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
