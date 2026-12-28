import { Music2, Volume2 } from 'lucide-react';
import { MUSIC_TRACKS, type MusicTrackId, type ShofarCallKind } from '../audio/musicPatterns';
import type { LanguageCode } from '../types';

export interface MusicSelectorBarProps {
  language: LanguageCode;
  selectedTrack: MusicTrackId;
  onSelectTrack: (trackId: MusicTrackId) => void;
  onTriggerShofar: (kind: ShofarCallKind) => void;
}

const TRACK_ORDER: readonly MusicTrackId[] = [
  'shevet_achim',
  'maqam_hijaz_dawn',
  'galilee_oud_echo',
  'sanctuary_fifth',
];

export function MusicSelectorBar({
  language,
  selectedTrack,
  onSelectTrack,
  onTriggerShofar,
}: MusicSelectorBarProps) {
  return (
    <div className="rounded-xl border border-amber-400/25 bg-slate-950/80 p-3 space-y-2.5 text-start">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-200">
          <Music2 className="h-4 w-4 text-amber-300" />
          <span>
            {language === 'en'
              ? 'Background Melodies (4)'
              : language === 'ar'
                ? '4 ألحان للمرافقة'
                : '4 מנגינות לבחירה'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onTriggerShofar('tekiah')}
          className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-medium text-amber-100 hover:bg-amber-500/25"
        >
          <Volume2 className="h-3.5 w-3.5" />
          {language === 'en' ? 'Test Shofar' : language === 'ar' ? 'تجربة الشوفار' : 'בדיקת שופר'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {TRACK_ORDER.map((id) => {
          const track = MUSIC_TRACKS[id];
          const active = selectedTrack === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTrack(id)}
              className={`rounded-lg border px-2.5 py-2 text-start transition ${
                active
                  ? 'border-amber-300 bg-amber-500/20 text-white'
                  : 'border-white/10 bg-white/5 text-stone-300 hover:bg-white/10'
              }`}
            >
              <div className="text-xs font-semibold">{track.label[language]}</div>
              <div className="text-[10px] text-stone-400">{track.mood[language]}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
