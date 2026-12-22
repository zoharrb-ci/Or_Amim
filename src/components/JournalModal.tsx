import { Copy, Printer, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import {
  LANGUAGE_DIRECTION,
  THREE_FAITHS_STATIONS,
  UI_TRANSLATIONS,
} from '../i18n/translations';
import type {
  LanguageCode,
  ThreeFaithsJournalEntry,
  ThreeFaithsStation,
} from '../types';
import { HelpGuidanceButton } from './HelpGuidanceButton';

interface JournalModalProps {
  language: LanguageCode;
  entries: ThreeFaithsJournalEntry[];
  onDeleteEntry: (timestamp: number) => void;
  onCopyAll: () => void;
  onPrintPDF: () => void;
  onClose: () => void;
}

export function JournalModal({
  language,
  entries,
  onDeleteEntry,
  onCopyAll,
  onPrintPDF,
  onClose,
}: JournalModalProps) {
  const [filter, setFilter] = useState<'all' | ThreeFaithsStation['id']>('all');
  const dir = LANGUAGE_DIRECTION[language];
  const filtered =
    filter === 'all' ? entries : entries.filter((e) => e.stationId === filter);

  const localeTag =
    language === 'ar' ? 'ar-EG' : language === 'en' ? 'en-US' : 'he-IL';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={UI_TRANSLATIONS.journalTitle[language]}
      dir={dir}
      className="no-print fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#070c16]/76"
    >
      <div className="hud-surface-strong max-w-2xl w-full rounded-2xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b hairline-divider">
          <div>
            <p className="text-xs text-emerald-300 tabular-nums">
              {entries.length} · {UI_TRANSLATIONS.appShortTitle[language]}
            </p>
            <h2 className="font-display text-2xl font-bold text-[#f8f3e8]">
              {UI_TRANSLATIONS.journalTitle[language]}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <HelpGuidanceButton topic="journal" language={language} />
            <button
              type="button"
              onClick={onClose}
              aria-label={UI_TRANSLATIONS.close[language]}
              className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Station filter bar */}
        <div className="px-6 py-3 border-b hairline-divider flex items-center gap-1.5 overflow-x-auto subtle-scroll">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
              filter === 'all'
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'text-stone-300 hover:bg-white/10'
            }`}
          >
            {UI_TRANSLATIONS.allFilter[language]}
          </button>
          {THREE_FAITHS_STATIONS.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setFilter(st.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                filter === st.id
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'text-stone-300 hover:bg-white/10'
              }`}
            >
              {st.title[language]}
            </button>
          ))}
        </div>

        {/* Entries list */}
        <div className="flex-1 overflow-y-auto subtle-scroll p-6 space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-sm text-stone-400">
              {UI_TRANSLATIONS.journalEmpty[language]}
            </div>
          ) : (
            filtered.map((entry, idx) => {
              const st = THREE_FAITHS_STATIONS.find((s) => s.id === entry.stationId);
              return (
                <article
                  key={`${entry.timestamp}-${idx}`}
                  className="rounded-xl bg-slate-900/70 border hairline-divider p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="font-semibold"
                        style={{ color: st?.accentColorHex ?? '#f59e0b' }}
                      >
                        {st ? st.title[language] : entry.stationId}
                      </span>
                      <span className="text-stone-500" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-stone-400 uppercase">
                        {entry.language} · {entry.ageTier === 'junior' ? '7–11' : '12+'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] text-stone-400 tabular-nums">
                        {new Date(entry.timestamp).toLocaleString(localeTag, {
                          hour: '2-digit',
                          minute: '2-digit',
                          day: '2-digit',
                          month: '2-digit',
                        })}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.timestamp)}
                        aria-label="Delete"
                        className="p-1 text-stone-500 hover:text-rose-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-stone-200 leading-relaxed whitespace-pre-wrap">
                    {entry.text}
                  </p>
                </article>
              );
            })
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t hairline-divider bg-slate-950/50 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onCopyAll}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-medium text-stone-200 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{UI_TRANSLATIONS.copyAll[language]}</span>
          </button>
          <button
            type="button"
            onClick={onPrintPDF}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{UI_TRANSLATIONS.printPdf[language]}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
