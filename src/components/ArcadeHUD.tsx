import { Clock, Hand, Heart, Lightbulb, RotateCcw, X } from 'lucide-react';
import { STATIONS } from '../data/content';
import type { ArcadeSnapshot } from '../three/TempleWorldEngine';
import { ShofarNarrationButton } from './ShofarNarrationButton';

interface ArcadeHUDProps {
  stationId: number;
  snapshot: ArcadeSnapshot;
  onHoldStone: (active: boolean) => void;
  onReplaySimon: () => void;
  onSimonPad: (idx: number) => void;
  onRestart: () => void;
  onExit: () => void;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function ArcadeHUD({
  stationId,
  snapshot,
  onHoldStone,
  onReplaySimon,
  onSimonPad,
  onRestart,
  onExit,
}: ArcadeHUDProps) {
  const st = STATIONS[stationId];
  if (!st) return null;

  const lowTime = snapshot.timeLeft <= 20;
  const showHearts = stationId === 1;

  return (
    <div className="no-print fixed inset-x-0 top-14 sm:top-16 z-30 flex justify-center px-3 pointer-events-none">
      <div
        className={`hud-surface-strong pointer-events-auto max-w-lg w-full rounded-3xl p-4 shadow-2xl text-center space-y-2.5 border transition-colors ${
          snapshot.strikeFlash ? 'border-rose-500' : 'hairline-divider'
        }`}
      >
        {/* Top row: Exit + Title + Shofar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onExit}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border hairline-divider hover:bg-white/10 text-xs text-stone-200 cursor-pointer whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>חֲזָרָה</span>
            </button>
            <button
              type="button"
              onClick={onRestart}
              title="התחלה מחדש"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border hairline-divider hover:bg-white/10 text-xs text-amber-200 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="text-right flex-1 min-w-0 px-2">
            <div className="font-display text-sm sm:text-base font-bold text-amber-300 truncate">
              {st.arcadeTitle}
            </div>
          </div>

          <ShofarNarrationButton
            id={`arcade_hud_${stationId}`}
            text={snapshot.statusText || st.arcadeInstruction}
            label="שְׁמַע"
            compact
          />
        </div>

        {/* Status strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-slate-900/75 border hairline-divider text-xs">
          <div className={`flex items-center gap-1.5 font-bold tabular-nums ${lowTime ? 'text-rose-400' : 'text-amber-200'}`}>
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{formatTime(snapshot.timeLeft)}</span>
          </div>

          {showHearts && (
            <div className="flex items-center gap-1" aria-label={`נותרו ${snapshot.lives} מתוך ${snapshot.maxLives} ניסיונות`}>
              {Array.from({ length: snapshot.maxLives }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < snapshot.lives
                      ? 'fill-rose-500 text-rose-400'
                      : 'fill-transparent text-slate-600'
                  }`}
                />
              ))}
            </div>
          )}

          <div className="text-stone-100 font-bold tabular-nums">
            הִתְקַדְּמוּת: {snapshot.progress}%
          </div>
        </div>

        <p
          className={`text-xs sm:text-sm leading-relaxed ${
            snapshot.strikeFlash ? 'text-rose-300 font-semibold' : 'text-stone-100'
          }`}
        >
          {snapshot.statusText || snapshot.phaseLabel}
        </p>

        {/* Progress track */}
        <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden border hairline-divider">
          <div
            className="h-full transition-transform duration-150 origin-right"
            style={{
              backgroundColor: st.hex,
              transform: `scaleX(${Math.max(0, Math.min(1, snapshot.progress / 100))})`,
            }}
          />
        </div>

        {/* Kid-friendly game controls */}
        {stationId === 0 && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onPointerDown={() => onHoldStone(true)}
              onPointerUp={() => onHoldStone(false)}
              onPointerLeave={() => onHoldStone(false)}
              onPointerCancel={() => onHoldStone(false)}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-sm sm:text-base font-bold transition-transform cursor-pointer shadow-lg"
            >
              <Hand className="w-5 h-5" aria-hidden="true" />
              <span>הַחְזֵק אֶבֶן (רֶוַח)</span>
            </button>
          </div>
        )}

        {stationId === 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {[
              { idx: 0, label: '1', bg: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950' },
              { idx: 1, label: '2', bg: 'bg-amber-500 hover:bg-amber-400 text-slate-950' },
              { idx: 2, label: '3', bg: 'bg-sky-500 hover:bg-sky-400 text-slate-950' },
            ].map((pad) => (
              <button
                key={pad.idx}
                type="button"
                onClick={() => onSimonPad(pad.idx)}
                className={`w-12 h-12 rounded-2xl font-extrabold text-lg transition-transform active:scale-95 cursor-pointer ${pad.bg}`}
              >
                {pad.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onReplaySimon}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-amber-400/40 text-amber-200 hover:bg-amber-500/15 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" aria-hidden="true" />
              <span>הָאֵר שׁוּב</span>
            </button>
          </div>
        )}

        {(stationId === 2 || stationId === 3) && (
          <div className="text-xs text-stone-200">
            הָזִיזוּ אֶת הָעַכְבָּר יָמִינָה וּשְׂמֹאלָה (אוֹ חִצִּים ← / →)
          </div>
        )}
      </div>
    </div>
  );
}
