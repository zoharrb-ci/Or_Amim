import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { prophetVoice } from '../audio/prophetVoice';
import { DIALOGUE_CARDS, HISTORICAL_SOURCES } from '../data/content';
import type { HistoricalSource } from '../types';
import { ShofarNarrationButton } from './ShofarNarrationButton';
import { SourceImageCard } from './SourceImageCard';

interface DialogueCardsModalProps {
  onZoomSource: (source: HistoricalSource) => void;
  onClose: () => void;
}

export function DialogueCardsModal({ onZoomSource, onClose }: DialogueCardsModalProps) {
  const [index, setIndex] = useState(0);
  const card = DIALOGUE_CARDS[index];
  const source = HISTORICAL_SOURCES.find((s) => s.id === card.sourceId);

  useEffect(() => {
    return () => {
      prophetVoice.stop();
    };
  }, []);

  const go = (next: number) => {
    prophetVoice.stop();
    setIndex(next);
  };

  const narrationText = `${card.title}. ${card.story} שְׁאֵלָה לְשִׂיחַ: ${card.question}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="כַּרְטִיסִיּוֹת שִׂיחַ"
      className="no-print fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#070c16]/75"
    >
      <div className="hud-surface-strong max-w-2xl w-full rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto subtle-scroll p-6 text-right space-y-5 border border-white/15">
        <div className="flex items-start justify-between gap-3 border-b hairline-divider pb-3">
          <div>
            <p className="text-xs font-semibold text-sky-300 tabular-nums">
              כַּרְטִיסִיָּה {index + 1} מִתּוֹךְ {DIALOGUE_CARDS.length}
            </p>
            <h2 className="font-display text-2xl font-bold text-[#f8f3e8]">
              כַּרְטִיסִיּוֹת שִׂיחַ
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              prophetVoice.stop();
              onClose();
            }}
            aria-label="סְגִירַת הַחַלּוֹן"
            className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          <div className="rounded-2xl bg-slate-900/70 border hairline-divider p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-stone-400">{card.tag}</span>
              <ShofarNarrationButton
                id={`dialogue_${card.id}`}
                text={narrationText}
                label="שְׁמַע"
                compact
              />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-amber-300">
              {card.title}
            </h3>
            <p className="text-xs text-stone-400">{card.sourceCite}</p>
            <p className="text-sm sm:text-base text-stone-100 leading-relaxed">{card.story}</p>
            <div className="pt-3 border-t hairline-divider space-y-1">
              <div className="text-xs font-bold text-emerald-300">שְׁאֵלָה לְשִׂיחַ:</div>
              <p className="text-sm text-stone-100 leading-relaxed">{card.question}</p>
            </div>
          </div>

          {source && <SourceImageCard source={source} onZoom={onZoomSource} />}
        </div>

        <div className="flex items-center justify-between pt-3 border-t hairline-divider">
          <button
            type="button"
            onClick={() => go((index - 1 + DIALOGUE_CARDS.length) % DIALOGUE_CARDS.length)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs sm:text-sm font-medium text-stone-200 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
            <span>הַקּוֹדֶמֶת</span>
          </button>
          <div className="flex items-center gap-1.5">
            {DIALOGUE_CARDS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                aria-label={`מַעֲבָר לְכַרְטִיסִיָּה ${i + 1}`}
                onClick={() => go(i)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  i === index ? 'w-6 bg-amber-400' : 'w-2.5 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go((index + 1) % DIALOGUE_CARDS.length)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-bold cursor-pointer"
          >
            <span>הַבָּאָה</span>
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
