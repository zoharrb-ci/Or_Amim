import { Loader2, Square } from 'lucide-react';
import { useEffect, useState } from 'react';
import { prophetVoice, type VoiceState } from '../audio/prophetVoice';
import { ShofarIcon } from './ShofarIcon';

interface ShofarNarrationButtonProps {
  id: string;
  text: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function ShofarNarrationButton({
  id,
  text,
  label = 'הַקְרָאָה',
  compact = false,
  className = '',
}: ShofarNarrationButtonProps) {
  const [voice, setVoice] = useState<VoiceState>(prophetVoice.getState());

  useEffect(() => prophetVoice.subscribe(setVoice), []);

  const isLoading = voice.loadingId === id;
  const isPlaying = voice.activeId === id;

  return (
    <button
      type="button"
      onClick={() => void prophetVoice.toggle(id, text)}
      aria-label={isPlaying ? 'עֲצִירַת הַקְרָאַת הַנָּבִיא' : `שׁוֹפָר — הַקְרָאַת הַנָּבִיא: ${label}`}
      aria-pressed={isPlaying}
      title={isPlaying ? 'עצירת ההקראה' : 'האזנה בקולו הרך של הנביא'}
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
      <span>{isPlaying ? 'עֲצֹר' : isLoading ? 'טוֹעֵן...' : label}</span>
    </button>
  );
}
