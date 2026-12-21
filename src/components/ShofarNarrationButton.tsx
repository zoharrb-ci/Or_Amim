import { Loader2, Square } from 'lucide-react';
import { useEffect, useState } from 'react';
import { prophetVoice, type VoiceState } from '../audio/prophetVoice';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import type { LanguageCode } from '../types';
import { ShofarIcon } from './ShofarIcon';

interface ShofarNarrationButtonProps {
  id: string;
  text: string;
  label?: string;
  language?: LanguageCode;
  compact?: boolean;
  className?: string;
}

const STOP_LABEL: Record<LanguageCode, string> = {
  he: 'עֲצֹר',
  ar: 'إيقاف',
  en: 'Stop',
};

const LOADING_LABEL: Record<LanguageCode, string> = {
  he: 'טוֹעֵן...',
  ar: 'جارٍ التحميل...',
  en: 'Loading...',
};

export function ShofarNarrationButton({
  id,
  text,
  label = 'הַקְרָאָה',
  language = 'he',
  compact = false,
  className = '',
}: ShofarNarrationButtonProps) {
  const [voice, setVoice] = useState<VoiceState>(prophetVoice.getState());
  const { speechSpeed, formatHebrew } = useReadingSupport();

  useEffect(() => prophetVoice.subscribe(setVoice), []);

  const isLoading = voice.loadingId === id;
  const isPlaying = voice.activeId === id;
  const displayLabel = language === 'he' ? formatHebrew(label) : label;
  const displayStop = language === 'he' ? formatHebrew(STOP_LABEL[language]) : STOP_LABEL[language];
  const displayLoading =
    language === 'he' ? formatHebrew(LOADING_LABEL[language]) : LOADING_LABEL[language];

  return (
    <button
      type="button"
      onClick={() => void prophetVoice.toggle(id, text, { language, speed: speechSpeed })}
      aria-label={isPlaying ? displayStop : displayLabel}
      aria-pressed={isPlaying}
      title={isPlaying ? displayStop : displayLabel}
      className={`inline-flex items-center gap-1.5 rounded-xl border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
        compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-xs sm:text-sm font-semibold'
      } ${
        isPlaying
          ? 'bg-amber-400 border-amber-300 text-slate-950 font-bold'
          : isLoading
            ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
            : 'bg-amber-500/12 hover:bg-amber-500/25 border-amber-400/35 text-amber-200'
      } ${className}`}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
      ) : isPlaying ? (
        <Square className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
      ) : (
        <ShofarIcon className="w-4 h-4 shrink-0" />
      )}
      <span>{isPlaying ? displayStop : isLoading ? displayLoading : displayLabel}</span>
    </button>
  );
}
