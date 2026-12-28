import { Music2, Volume2, VolumeX } from 'lucide-react';
import {
  MUSIC_TRACK_ORDER,
  MUSIC_TRACKS,
  type MusicTrackId,
  type ShofarCallKind,
} from '../audio/musicPatterns';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { LanguageCode } from '../types';

export interface MusicSelectorBarProps {
  language: LanguageCode;
  selectedTrack: MusicTrackId;
  shofarEnabled: boolean;
  onToggleShofar: () => void;
  onSelectTrack: (trackId: MusicTrackId) => void;
  onTriggerShofar: (kind: ShofarCallKind) => void;
}

const CALL_OPTIONS: readonly { kind: ShofarCallKind; label: Record<LanguageCode, string> }[] = [
  { kind: 'tekiah', label: { he: 'תקיעה', ar: 'تقيعاه', en: 'Tekiah' } },
  { kind: 'shevarim', label: { he: 'שברים', ar: 'شفاريم', en: 'Shevarim' } },
  { kind: 'teruah', label: { he: 'תרועה', ar: 'تروعاه', en: 'Teruah' } },
  { kind: 'tekiah_gedolah', label: { he: 'גדולה', ar: 'كبرى', en: 'Gedolah' } },
];

export function MusicSelectorBar({
  language,
  selectedTrack,
  shofarEnabled,
  onToggleShofar,
  onSelectTrack,
  onTriggerShofar,
}: MusicSelectorBarProps) {
  const dir = LANGUAGE_DIRECTION[language];

  return (
    <div
      dir={dir}
      className="rounded-xl border border-amber-400/25 bg-slate-950/90 p-3 space-y-2.5 text-start w-full"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-200 whitespace-nowrap">
          <Music2 className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
          <span>
            {language === 'en'
              ? 'Background Melodies (4)'
              : language === 'ar'
                ? '4 ألحان للمرافقة'
                : '4 מנגינות לבחירה'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={shofarEnabled}
            onClick={onToggleShofar}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              shofarEnabled
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25'
                : 'border-rose-400/40 bg-rose-500/15 text-rose-100 hover:bg-rose-500/25'
            }`}
          >
            {shofarEnabled ? (
              <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {shofarEnabled
                ? language === 'en'
                  ? 'Shofar: On'
                  : language === 'ar'
                    ? 'الشوفار: مفعّل'
                    : 'שופר: פעיל'
                : language === 'en'
                  ? 'Shofar: Off'
                  : language === 'ar'
                    ? 'الشوفار: متوقف'
                    : 'שופר: כבוי'}
            </span>
          </button>

          <button
            type="button"
            disabled={!shofarEnabled}
            onClick={() => onTriggerShofar('tekiah')}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-100 hover:bg-amber-500/25 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {language === 'en' ? 'Test Shofar' : language === 'ar' ? 'تجربة الشوفار' : 'בדיקת שופר'}
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
        {MUSIC_TRACK_ORDER.map((id) => {
          const track = MUSIC_TRACKS[id];
          const active = selectedTrack === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelectTrack(id)}
              className={`rounded-lg border px-2.5 py-1.5 text-start transition-colors cursor-pointer ${
                active
                  ? 'border-amber-300 bg-amber-500/20 text-white'
                  : 'border-white/10 bg-white/5 text-stone-300 hover:bg-white/10'
              }`}
            >
              <div className="text-xs font-semibold leading-snug">{track.label[language]}</div>
              <div className="text-[10px] text-stone-400 leading-snug">{track.mood[language]}</div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/10">
        <span className="text-[10px] text-stone-400 me-1 whitespace-nowrap">
          {language === 'en' ? 'Shofar Calls:' : language === 'ar' ? 'نداءات الشوفار:' : 'קולות שופר:'}
        </span>
        {CALL_OPTIONS.map((call) => (
          <button
            key={call.kind}
            type="button"
            disabled={!shofarEnabled}
            onClick={() => onTriggerShofar(call.kind)}
            className="rounded-md border border-white/10 bg-white/5 hover:border-amber-400/40 hover:bg-amber-500/15 disabled:opacity-40 disabled:cursor-not-allowed px-2 py-0.5 text-[10px] font-medium text-stone-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            {call.label[language]}
          </button>
        ))}
      </div>
    </div>
  );
}
