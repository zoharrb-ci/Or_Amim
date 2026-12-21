import { BookOpen, X } from 'lucide-react';
import type { GalleryTab, ProphetSourceTip } from '../game/prophetTips';
import { ShofarNarrationButton } from './ShofarNarrationButton';

interface ProphetComicBubbleProps {
  tip: ProphetSourceTip;
  onOpenGallery: (tab: GalleryTab) => void;
  onDismiss: () => void;
}

/**
 * Playful hero comic-book speech bubble from the Prophet nudging students
 * to explore the illustrated Sources Gallery and Glossary, paired with
 * a Shofar narration trigger for instant deep-voice read-aloud.
 */
export function ProphetComicBubble({
  tip,
  onOpenGallery,
  onDismiss,
}: ProphetComicBubbleProps) {
  return (
    <aside
      role="status"
      aria-live="polite"
      aria-label="טיפ מהנביא בסגנון קומיקס"
      data-testid="prophet-comic-bubble"
      className="no-print fixed left-3 sm:left-5 bottom-[154px] sm:bottom-[158px] z-20 max-w-[235px] sm:max-w-[260px] w-[calc(100vw-24px)] pointer-events-auto"
    >
      <div
        className="relative rounded-2xl border-2 border-[#132038] bg-[#fff8e6] text-[#132038] p-2.5 sm:p-3 shadow-[4px_4px_0_#132038] text-right"
        style={{
          backgroundImage:
            'radial-gradient(rgba(212, 160, 23, 0.18) 1px, transparent 1px)',
          backgroundSize: '9px 9px',
        }}
      >
        {/* Compact comic badge */}
        <div className="flex items-start justify-between gap-2 -mt-5 mb-1">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border-2 border-[#132038] bg-[#0ea5e9] text-white text-[10px] font-extrabold shadow-[2px_2px_0_#132038] whitespace-nowrap">
            <svg
              viewBox="0 0 24 24"
              className="w-3 h-3 fill-none stroke-current shrink-0"
              strokeWidth="2.3"
              aria-hidden="true"
            >
              <polygon points="12,3 20,17 4,17" />
              <polygon points="12,21 20,7 4,7" />
            </svg>
            <span>הַנָּבִיא מַמְלִיץ!</span>
          </span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="סגירת בועת ההמלצה"
            className="w-6 h-6 rounded-full border-2 border-[#132038] bg-white hover:bg-amber-200 text-[#132038] inline-flex items-center justify-center shadow-[1px_1px_0_#132038] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>

        <h3 className="font-display text-sm font-extrabold text-[#132038] leading-tight">
          {tip.headline}
        </h3>
        <p className="text-[11px] font-semibold text-[#23324f] leading-snug mt-0.5">
          {tip.text}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-1.5 mt-2 pt-1.5 border-t border-dashed border-[#132038]/20">
          <button
            type="button"
            onClick={() => onOpenGallery(tip.targetTab)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border-2 border-[#132038] bg-[#f59e0b] hover:bg-[#fbbf24] text-[#132038] text-[11px] font-extrabold shadow-[2px_2px_0_#132038] active:translate-x-[1px] active:translate-y-[1px] transition-all cursor-pointer"
          >
            <BookOpen className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{tip.ctaLabel}</span>
          </button>

          <div className="rounded-lg bg-[#132038] p-0.5 shadow-[1px_1px_0_rgba(19,32,56,0.3)]">
            <ShofarNarrationButton
              id={`comic_${tip.id}`}
              text={`${tip.headline} ${tip.text}`}
              label="שְׁמַע"
              compact
            />
          </div>
        </div>

        {/* Smaller comic tail */}
        <span
          aria-hidden="true"
          className="absolute -bottom-[12px] left-7 w-0 h-0 border-l-[10px] border-l-transparent border-r-[5px] border-r-transparent border-t-[12px] border-t-[#132038]"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-[8px] left-[30px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[3px] border-r-transparent border-t-[9px] border-t-[#fff8e6]"
        />
      </div>
    </aside>
  );
}
