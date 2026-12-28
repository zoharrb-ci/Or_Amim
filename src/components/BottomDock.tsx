import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Camera,
  ChevronDown,
  ChevronUp,
  Compass,
  Image as ImageIcon,
  ListChecks,
  MessageSquare,
  MoreHorizontal,
  Navigation,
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
import type { MusicTrackId, ShofarCallKind } from '../audio/musicPatterns';
import { DOCK_COPY, isSecondaryActionVisible } from './DockMenuConfig';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { LicenseBadgeStrip } from './LicenseBadgeStrip';
import { MusicSelectorBar } from './MusicSelectorBar';
import { ShofarIcon } from './ShofarIcon';

interface BottomDockProps {
  language: LanguageCode;
  ageTier?: AgeTier;
  lastTreePosition?: LastTreePosition | null;
  completedStationsCount?: number;
  totalStationsCount?: number;
  classroomModeEnabled?: boolean;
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
  selectedMusicTrack?: MusicTrackId;
  onSelectMusicTrack?: (trackId: MusicTrackId) => void;
  shofarEnabled?: boolean;
  onToggleShofar?: () => void;
  onTriggerShofar?: (kind: ShofarCallKind) => void;
  journalCount: number;
  reducedMotion?: boolean;
  onToggleReducedMotion?: () => void;
  onOpenHall?: () => void;
  onOpenGuidedTour?: () => void;
  onOpenBackOffice?: () => void;
  onOpenRiddles: () => void;
  onOpenCharacters: () => void;
  onOpenDialogue: () => void;
  onOpenGallery: () => void;
  onOpenJournal: () => void;
  onTouchMove: (fwd: number, turn: number) => void;
}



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
  classroomModeEnabled = false,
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
  selectedMusicTrack = 'shevet_achim',
  onSelectMusicTrack,
  shofarEnabled = true,
  onToggleShofar,
  onTriggerShofar,
  journalCount,
  reducedMotion = false,
  onToggleReducedMotion,
  onOpenHall,
  onOpenGuidedTour,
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
        className="sm:hidden w-full flex justify-start items-end mb-[118px] px-1 pointer-events-none"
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

      {/* Collapsed-by-default Secondary Tools Drawer ("עוד כלים") */}
      {!collapsed && moreToolsOpen && (
        <div
          role="region"
          aria-label={DOCK_COPY.moreTools[language]}
          className="pointer-events-auto hud-surface-strong dock-drawer-transition modal-enter mb-1.5 rounded-2xl border border-white/15 px-3 py-2 shadow-2xl max-w-[96vw]"
        >
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMoreToolsOpen(false);
                onOpenCharacters();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-amber-100 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>{UI_TRANSLATIONS.charactersButton[language]}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMoreToolsOpen(false);
                onOpenJournal();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-emerald-200 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer tabular-nums"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
              <span>
                {UI_TRANSLATIONS.journalButton[language]} ({journalCount})
              </span>
            </button>

            {isSecondaryActionVisible('dialogue', { isJunior, classroomModeEnabled }) && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMoreToolsOpen(false);
                    onOpenDialogue();
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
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
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-amber-200" aria-hidden="true" />
                  <span>{UI_TRANSLATIONS.galleryButton[language]}</span>
                </button>

                <span className="h-4 w-px bg-white/15 mx-0.5" aria-hidden="true" />

                <button
                  type="button"
                  onClick={onCycleCamera}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
                  title="(C)"
                >
                  <Camera className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  <span>{CAMERA_LABELS_I18N[cameraMode][language]}</span>
                </button>

                <button
                  type="button"
                  onClick={onCycleLighting}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Sun className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  <span>{LIGHTING_LABELS_I18N[lightingMode][language]}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Unmute' : 'Mute'}
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium text-stone-200 hover:bg-white/10 shrink-0 cursor-pointer"
            >
              <ShofarMuteGlyph muted={muted} />
            </button>

            {onToggleShofar && (
              <button
                type="button"
                aria-pressed={shofarEnabled}
                onClick={onToggleShofar}
                className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  shofarEnabled
                    ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-100 hover:bg-emerald-500/20'
                    : 'border-rose-400/35 bg-rose-500/12 text-rose-100 hover:bg-rose-500/20'
                }`}
              >
                <span>
                  {shofarEnabled
                    ? language === 'en'
                      ? 'Shofar On'
                      : language === 'ar'
                        ? 'شوفار: تشغيل'
                        : 'שופר פעיל'
                    : language === 'en'
                      ? 'Shofar Off'
                      : language === 'ar'
                        ? 'شوفار: إيقاف'
                        : 'שופר כבוי'}
                </span>
              </button>
            )}

            <div className="flex items-center gap-1.5 px-1">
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
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  reducedMotion
                    ? 'bg-sky-500/25 text-sky-100 border border-sky-400/40'
                    : 'text-stone-300 hover:bg-white/10'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                <span>{UI_TRANSLATIONS.reducedMotionLabel[language]}</span>
              </button>
            )}

            {isSecondaryActionVisible('backoffice', { isJunior, classroomModeEnabled }) &&
              onOpenBackOffice && (
              <>
                <span className="h-4 w-px bg-white/15 mx-0.5" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => {
                    setMoreToolsOpen(false);
                    onOpenBackOffice();
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-amber-200 border border-amber-400/30 bg-amber-500/10 hover:bg-amber-500/20 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  <span>{DOCK_COPY.backOffice[language]}</span>
                </button>
              </>
            )}

            {language === 'en' && !classroomModeEnabled && (
              <EnglishCefrSelector variant="badge" theme="dark" className="shrink-0" />
            )}
          </div>
          {onSelectMusicTrack && onTriggerShofar && onToggleShofar && (
            <div className="mt-2 pt-2 border-t border-white/10">
              <MusicSelectorBar
                language={language}
                selectedTrack={selectedMusicTrack}
                shofarEnabled={shofarEnabled}
                onToggleShofar={onToggleShofar}
                onSelectTrack={onSelectMusicTrack}
                onTriggerShofar={onTriggerShofar}
              />
            </div>
          )}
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

      {/* Primary Row: Hall · Map · Tour · Reset View + "עוד כלים" */}
      <nav
        aria-label="Controls"
        className={`pointer-events-auto hud-surface dock-drawer-transition rounded-2xl px-2.5 py-2 shadow-2xl max-w-[96vw] ${
          collapsed
            ? 'translate-y-[120%] pointer-events-none opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="flex items-center gap-1.5 overflow-x-auto subtle-scroll">
          {onOpenHall && (
            <button
              type="button"
              onClick={onOpenHall}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold text-amber-200 bg-amber-500/12 border border-amber-400/25 hover:bg-amber-500/22 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>{UI_TRANSLATIONS.hallButton[language]}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenRiddles}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ListChecks className="w-4 h-4 text-cyan-300" aria-hidden="true" />
            <span>{UI_TRANSLATIONS.mapButton[language]}</span>
          </button>

          {onOpenGuidedTour && (
            <button
              type="button"
              onClick={onOpenGuidedTour}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-sky-100 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Navigation className="w-4 h-4 text-sky-300" aria-hidden="true" />
              <span>{DOCK_COPY.tourButton[language]}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onResetCamera}
            title={`${DOCK_COPY.resetView[language]} (R)`}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-stone-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-amber-200" aria-hidden="true" />
            <span>{DOCK_COPY.resetView[language]}</span>
          </button>

          <span className="h-5 w-px bg-white/15 shrink-0 mx-0.5" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setMoreToolsOpen((prev) => !prev)}
            aria-expanded={moreToolsOpen}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              moreToolsOpen
                ? 'bg-sky-500/22 border-sky-400/50 text-sky-100'
                : 'border-white/12 bg-white/[0.04] text-stone-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <MoreHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {moreToolsOpen ? DOCK_COPY.lessTools[language] : DOCK_COPY.moreTools[language]}
            </span>
          </button>
        </div>
      </nav>

      {!isJunior && !classroomModeEnabled && (
        <div dir="ltr" className="w-full flex justify-end mt-1.5">
          <div className="pointer-events-auto rounded-lg bg-[#070c16]/80 hover:bg-[#070c16]/92 border border-white/10 px-2.5 py-1 max-w-full overflow-x-auto subtle-scroll transition-colors">
            <LicenseBadgeStrip language={language} theme="dark" compact singleLine />
          </div>
        </div>
      )}
    </div>
  );
}
