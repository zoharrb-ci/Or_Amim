import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BarChart3,
  BookOpen,
  Camera,
  ChevronDown,
  ChevronUp,
  Compass,
  Image as ImageIcon,
  ListChecks,
  MessageSquare,
  MoreHorizontal,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import {
  CAMERA_LABELS_I18N,
  LANGUAGE_DIRECTION,
  LIGHTING_LABELS_I18N,
  UI_TRANSLATIONS,
} from '../i18n/translations';
import type {
  AgeTier,
  CameraMode,
  LanguageCode,
  LastTreePosition,
  LightingMode,
} from '../types';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { LicenseBadgeStrip } from './LicenseBadgeStrip';
import { MissionPositionIndicator } from './MissionPositionIndicator';
import { ShofarIcon } from './ShofarIcon';

interface BottomDockProps {
  language: LanguageCode;
  ageTier?: AgeTier;
  lastTreePosition?: LastTreePosition | null;
  completedStationsCount?: number;
  totalStationsCount?: number;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  cameraMode: CameraMode;
  onCycleCamera: () => void;
  onResetCamera: () => void;
  lightingMode: LightingMode;
  onCycleLighting: () => void;
  muted: boolean;
  onToggleMute: () => void;
  volume: number;
  onVolumeChange: (v: number) => void;
  journalCount: number;
  reducedMotion?: boolean;
  onToggleReducedMotion?: () => void;
  onOpenHall?: () => void;
  onOpenAdmin?: () => void;
  onOpenBackOffice?: () => void;
  onOpenRiddles: () => void;
  onOpenCharacters: () => void;
  onOpenDialogue: () => void;
  onOpenGallery: () => void;
  onOpenJournal: () => void;
  onTouchMove: (fwd: number, turn: number) => void;
}

const DOCK_COPY = {
  moreTools: { he: 'עוד כלים', ar: 'أدوات إضافية', en: 'More Tools' },
  lessTools: { he: 'הסתר כלים', ar: 'إخفاء الأدوات', en: 'Hide Tools' },
};

function ShofarMuteGlyph({ muted }: { muted: boolean }) {
  return (
    <span className="relative inline-flex items-center justify-center w-4 h-4">
      <ShofarIcon
        className={`w-4 h-4 ${muted ? 'text-rose-300 opacity-70' : 'text-amber-300'}`}
      />
      {muted && (
        <span
          aria-hidden="true"
          className="absolute w-5 h-[2px] bg-rose-400 rotate-45 rounded-full"
        />
      )}
    </span>
  );
}

export function BottomDock({
  language,
  ageTier = 'explorer',
  lastTreePosition = null,
  completedStationsCount,
  totalStationsCount,
  collapsed,
  onToggleCollapsed,
  cameraMode,
  onCycleCamera,
  onResetCamera,
  lightingMode,
  onCycleLighting,
  muted,
  onToggleMute,
  volume,
  onVolumeChange,
  journalCount,
  reducedMotion = false,
  onToggleReducedMotion,
  onOpenHall,
  onOpenAdmin,
  onOpenBackOffice,
  onOpenRiddles,
  onOpenCharacters,
  onOpenDialogue,
  onOpenGallery,
  onOpenJournal,
  onTouchMove,
}: BottomDockProps) {
  const [moreToolsOpen, setMoreToolsOpen] = useState(false);
  const isJunior = ageTier === 'junior';
  const dir = LANGUAGE_DIRECTION[language];

  return (
    <div
      dir={dir}
      className="no-print fixed inset-x-0 bottom-0 z-20 flex flex-col items-center px-3 pb-3 sm:pb-4 pointer-events-none"
    >
      {/* Compact mobile steering D-pad — fixed LTR directional buttons */}
      <div
        dir="ltr"
        className="sm:hidden w-full flex justify-start items-end mb-[138px] px-1 pointer-events-none"
      >
        <div className="pointer-events-auto grid grid-cols-3 gap-1">
          <div />
          <button
            type="button"
            aria-label="Forward"
            onPointerDown={() => onTouchMove(1, 0)}
            onPointerUp={() => onTouchMove(0, 0)}
            onPointerLeave={() => onTouchMove(0, 0)}
            className="hud-surface w-11 h-11 rounded-xl flex items-center justify-center text-stone-100 active:bg-amber-500/40"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <div />
          <button
            type="button"
            aria-label="Left"
            onPointerDown={() => onTouchMove(0, 1)}
            onPointerUp={() => onTouchMove(0, 0)}
            onPointerLeave={() => onTouchMove(0, 0)}
            className="hud-surface w-11 h-11 rounded-xl flex items-center justify-center text-stone-100 active:bg-amber-500/40"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Backward"
            onPointerDown={() => onTouchMove(-1, 0)}
            onPointerUp={() => onTouchMove(0, 0)}
            onPointerLeave={() => onTouchMove(0, 0)}
            className="hud-surface w-11 h-11 rounded-xl flex items-center justify-center text-stone-100 active:bg-amber-500/40"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Right"
            onPointerDown={() => onTouchMove(0, -1)}
            onPointerUp={() => onTouchMove(0, 0)}
            onPointerLeave={() => onTouchMove(0, 0)}
            className="hud-surface w-11 h-11 rounded-xl flex items-center justify-center text-stone-100 active:bg-amber-500/40"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progressive Stage 2: Secondary Tools Drawer (revealed on demand, hidden for under-9) */}
      {!collapsed && !isJunior && moreToolsOpen && (
        <div
          role="region"
          aria-label={DOCK_COPY.moreTools[language]}
          className="pointer-events-auto hud-surface-strong mb-1.5 rounded-2xl border border-white/15 px-2.5 py-2 shadow-2xl max-w-[96vw]"
        >
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMoreToolsOpen(false);
                onOpenDialogue();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              <span>{UI_TRANSLATIONS.dialogueButton[language]}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMoreToolsOpen(false);
                onOpenGallery();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5 text-amber-200" aria-hidden="true" />
              <span>{UI_TRANSLATIONS.galleryButton[language]}</span>
            </button>

            <span className="h-4 w-px bg-white/15 mx-0.5" aria-hidden="true" />

            <button
              type="button"
              onClick={onCycleCamera}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              title="(C)"
            >
              <Camera className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>{CAMERA_LABELS_I18N[cameraMode][language]}</span>
            </button>

            <button
              type="button"
              onClick={onResetCamera}
              className="flex items-center gap-1 px-2 py-1.5 rounded-xl text-xs font-medium text-stone-300 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              title={`${UI_TRANSLATIONS.resetCamera[language]} (R)`}
              aria-label={UI_TRANSLATIONS.resetCamera[language]}
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-200" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onCycleLighting}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Sun className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>{LIGHTING_LABELS_I18N[lightingMode][language]}</span>
            </button>

            <div className="flex items-center gap-1.5 px-2">
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                aria-label="Volume"
                className="w-16 accent-amber-400 cursor-pointer"
              />
            </div>

            {onToggleReducedMotion && (
              <button
                type="button"
                onClick={onToggleReducedMotion}
                aria-pressed={reducedMotion}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  reducedMotion
                    ? 'bg-sky-500/25 text-sky-100 border border-sky-400/40'
                    : 'text-stone-300 hover:bg-white/10'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                <span>{UI_TRANSLATIONS.reducedMotionLabel[language]}</span>
              </button>
            )}

            {onOpenAdmin && (
              <button
                type="button"
                onClick={() => {
                  setMoreToolsOpen(false);
                  onOpenAdmin();
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium text-stone-300 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                <span>{UI_TRANSLATIONS.adminButton[language]}</span>
              </button>
            )}

            {onOpenBackOffice && (
              <button
                type="button"
                onClick={() => {
                  setMoreToolsOpen(false);
                  onOpenBackOffice();
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-amber-200 border border-amber-400/30 bg-amber-500/10 hover:bg-amber-500/20 transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                <span>
                  {language === 'ar'
                    ? 'لوحة الإدارة'
                    : language === 'en'
                      ? 'Back Office'
                      : 'ניהול תוכן'}
                </span>
              </button>
            )}

            {language === 'en' && (
              <EnglishCefrSelector variant="badge" theme="dark" className="shrink-0" />
            )}
          </div>
        </div>
      )}

      {/* Collapse / Expand toggle tab */}
      <button
        type="button"
        onClick={onToggleCollapsed}
        className="pointer-events-auto hud-surface hover:bg-slate-800/95 px-3.5 py-1 rounded-t-xl border-b-0 text-[11px] font-medium text-stone-300 flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
        title="(H)"
      >
        {collapsed ? (
          <>
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{UI_TRANSLATIONS.showDock[language]}</span>
          </>
        ) : (
          <>
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{UI_TRANSLATIONS.hideDock[language]}</span>
          </>
        )}
      </button>

      {/* Main calm horizontal dock — Stage 1 Core Actions only */}
      <nav
        aria-label="Controls"
        className={`pointer-events-auto hud-surface rounded-2xl px-2.5 py-2 shadow-2xl max-w-[96vw] transition-transform duration-200 ${
          collapsed
            ? 'translate-y-[120%] pointer-events-none opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto subtle-scroll">
          {!isJunior && lastTreePosition && (
            <MissionPositionIndicator
              variant="pill"
              language={language}
              spaceLabel={lastTreePosition.spaceLabel}
              branchLabel={lastTreePosition.branchLabel}
              currentStep={lastTreePosition.stepIndex}
              totalSteps={lastTreePosition.totalSteps}
              completedCount={completedStationsCount}
              totalCount={totalStationsCount}
            />
          )}

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-medium text-stone-200 hover:bg-white/10 shrink-0 cursor-pointer"
          >
            <ShofarMuteGlyph muted={muted} />
          </button>

          <div className="h-5 w-px bg-white/15 shrink-0 mx-0.5" aria-hidden="true" />

          {onOpenHall && (
            <button
              type="button"
              onClick={onOpenHall}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-bold text-amber-200 bg-amber-500/12 border border-amber-400/25 hover:bg-amber-500/22 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>{UI_TRANSLATIONS.hallButton[language]}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenRiddles}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ListChecks className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
            <span>{UI_TRANSLATIONS.mapButton[language]}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCharacters}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-medium text-amber-100 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Users className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
            <span>{UI_TRANSLATIONS.charactersButton[language]}</span>
          </button>

          <button
            type="button"
            onClick={onOpenJournal}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-medium text-emerald-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
            <span>
              {UI_TRANSLATIONS.journalButton[language]} ({journalCount})
            </span>
          </button>

          {!isJunior && (
            <button
              type="button"
              onClick={() => setMoreToolsOpen((prev) => !prev)}
              aria-expanded={moreToolsOpen}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                moreToolsOpen
                  ? 'bg-sky-500/22 border-sky-400/50 text-sky-100'
                  : 'border-white/12 bg-white/[0.04] text-stone-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <MoreHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {moreToolsOpen ? DOCK_COPY.lessTools[language] : DOCK_COPY.moreTools[language]}
              </span>
            </button>
          )}
        </div>
      </nav>

      {!isJunior && (
        <div dir="ltr" className="w-full flex justify-end mt-1.5">
          <div className="pointer-events-auto rounded-lg bg-[#070c16]/35 hover:bg-[#070c16]/55 border border-white/10 px-2.5 py-1 backdrop-blur-sm max-w-full overflow-x-auto subtle-scroll transition-colors">
            <LicenseBadgeStrip language={language} theme="dark" compact singleLine />
          </div>
        </div>
      )}
    </div>
  );
}
