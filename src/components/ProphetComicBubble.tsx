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
      className="no-print fixed left-3 sm:left-6 bottom-[164px] sm:bottom-[170px] z-20 max-w-[300px] sm:max-w-[340px] w-[calc(100vw-24px)] pointer-events-auto"
    >
      <div
        className="relative rounded-3xl border-[3px] border-[#132038] bg-[#fff8e6] text-[#132038] p-4 shadow-[6px_6px_0_#132038] text-right"
        style={{
          backgroundImage:
            'radial-gradient(rgba(212, 160, 23, 0.22) 1px, transparent 1px)',
          backgroundSize: '10px 10px',
        }}
      >
        {/* Hero comic badge protruding cleanly at top-right */}
        <div className="flex items-start justify-between gap-2 -mt-7 mb-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[#132038] bg-[#0ea5e9] text-white text-[11px] font-extrabold shadow-[2px_2px_0_#132038] whitespace-nowrap">
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5 fill-none stroke-current shrink-0"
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
            className="w-7 h-7 rounded-full border-2 border-[#132038] bg-white hover:bg-amber-200 text-[#132038] inline-flex items-center justify-center shadow-[2px_2px_0_#132038] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <h3 className="font-display text-lg font-extrabold text-[#132038] leading-tight">
          {tip.headline}
        </h3>
        <p className="text-xs sm:text-[13px] font-semibold text-[#23324f] leading-relaxed mt-1">
          {tip.text}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2 border-t-2 border-dashed border-[#132038]/20">
          <button
            type="button"
            onClick={() => onOpenGallery(tip.targetTab)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border-2 border-[#132038] bg-[#f59e0b] hover:bg-[#fbbf24] text-[#132038] text-xs font-extrabold shadow-[3px_3px_0_#132038] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0_#132038] transition-all cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{tip.ctaLabel}</span>
          </button>

          <div className="rounded-xl bg-[#132038] p-0.5 shadow-[2px_2px_0_rgba(19,32,56,0.35)]">
            <ShofarNarrationButton
              id={`comic_${tip.id}`}
              text={`${tip.headline} ${tip.text}`}
              label="שְׁמַע"
              compact
            />
          </div>
        </div>

        {/* Classic comic speech bubble tail pointing downward toward the guide strip */}
        <span
          aria-hidden="true"
          className="absolute -bottom-[17px] left-9 w-0 h-0 border-l-[14px] border-l-transparent border-r-[6px] border-r-transparent border-t-[17px] border-t-[#132038]"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-[11px] left-[38px] w-0 h-0 border-l-[11px] border-l-transparent border-r-[4px] border-r-transparent border-t-[13px] border-t-[#fff8e6]"
        />
      </div>
    </aside>
  );
}
