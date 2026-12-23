import { ExternalLink, Globe, ShieldCheck } from 'lucide-react';
import {
  DRUZE_PUBLIC_ONLY_SOURCE_NOTE,
  type HeritageSiteLink,
} from '../data/heritageLinks';
import type { LanguageCode } from '../types';

interface HeritageLinksListProps {
  links: HeritageSiteLink[];
  language: LanguageCode;
  theme?: 'dark' | 'light';
  compact?: boolean;
  showDruzePublicNote?: boolean;
  title?: string;
}

const LABELS = {
  title: {
    he: 'קישורים לאתרי מורשת רשמיים',
    ar: 'روابط لمواقع تراث رسمية',
    en: 'Official Heritage Site Links',
  },
  publicBadge: {
    he: 'גלוי/ציבורי',
    ar: 'عام/متاح',
    en: 'Public',
  },
  langTag: {
    en: 'EN',
    ar: 'AR',
    he: 'HE',
  },
};

export function HeritageLinksList({
  links,
  language,
  theme = 'dark',
  compact = false,
  showDruzePublicNote = false,
  title,
}: HeritageLinksListProps) {
  if (links.length === 0 && !showDruzePublicNote) return null;

  const isLight = theme === 'light';
  const heading = title ?? LABELS.title[language];

  if (links.length === 0 && showDruzePublicNote) {
    return (
      <div
        className={`rounded-xl border p-3 text-xs leading-relaxed flex items-start gap-2 ${
          isLight
            ? 'border-emerald-600/35 bg-emerald-50 text-emerald-950'
            : 'border-emerald-400/35 bg-emerald-950/45 text-emerald-100'
        }`}
      >
        <ShieldCheck
          className={`w-4 h-4 shrink-0 mt-0.5 ${isLight ? 'text-emerald-700' : 'text-emerald-300'}`}
          aria-hidden="true"
        />
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold">{heading}</span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                isLight
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500/40'
                  : 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
              }`}
            >
              {LABELS.publicBadge[language]}
            </span>
          </div>
          <p>{DRUZE_PUBLIC_ONLY_SOURCE_NOTE[language]}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border ${compact ? 'p-2.5 space-y-1.5' : 'p-3 space-y-2'} ${
        isLight
          ? 'border-sky-500/30 bg-sky-50/70 text-stone-800'
          : 'border-sky-400/25 bg-slate-950/55 text-stone-100'
      }`}
    >
      <p
        className={`text-[11px] font-bold flex items-center gap-1.5 ${
          isLight ? 'text-sky-900' : 'text-sky-300'
        }`}
      >
        <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{heading}</span>
      </p>
      <div className="grid grid-cols-1 gap-1.5">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-start justify-between gap-2 rounded-lg border px-2.5 py-2 transition-colors ${
              isLight
                ? 'border-sky-300/60 bg-white hover:bg-sky-50 text-stone-900'
                : 'border-white/12 bg-white/[0.04] hover:bg-white/[0.09] text-stone-100'
            }`}
          >
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`text-xs font-bold underline decoration-dotted underline-offset-2 ${
                    isLight ? 'text-sky-900 group-hover:text-sky-700' : 'text-amber-200 group-hover:text-amber-100'
                  }`}
                >
                  {link.shortLabel[language]}
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                    isLight
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-400/50'
                      : 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35'
                  }`}
                >
                  {LABELS.publicBadge[language]}
                </span>
                <span
                  dir="ltr"
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                    isLight
                      ? 'bg-stone-100 text-stone-700 border-stone-300'
                      : 'bg-white/10 text-stone-200 border-white/15'
                  }`}
                >
                  {LABELS.langTag[link.sourceLang]}
                </span>
              </div>
              {!compact && (
                <p
                  className={`text-[11px] leading-snug ${
                    isLight ? 'text-stone-600' : 'text-stone-300'
                  }`}
                >
                  {link.description[language]}
                </p>
              )}
            </div>
            <ExternalLink
              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                isLight ? 'text-sky-700' : 'text-sky-300'
              }`}
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
