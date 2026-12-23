import { BookOpen, Image as ImageIcon, Layers, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { prophetVoice } from '../audio/prophetVoice';
import { HISTORICAL_SOURCES } from '../data/content';
import { GLOSSARY_ITEMS } from '../data/glossary';
import { ALL_HERITAGE_LINKS } from '../data/heritageLinks';
import type { GalleryTab } from '../game/prophetTips';
import type { HistoricalSource } from '../types';
import { HeritageLinksList } from './HeritageLinksList';
import { SourceImageCard } from './SourceImageCard';

interface SourcesGalleryModalProps {
  initialTab?: GalleryTab;
  onZoomSource: (source: HistoricalSource) => void;
  onClose: () => void;
}

export function SourcesGalleryModal({
  initialTab = 'glossary',
  onZoomSource,
  onClose,
}: SourcesGalleryModalProps) {
  const [activeTab, setActiveTab] = useState<GalleryTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    return () => {
      prophetVoice.stop();
    };
  }, []);

  const items: HistoricalSource[] =
    activeTab === 'glossary'
      ? GLOSSARY_ITEMS
      : activeTab === 'sources'
        ? HISTORICAL_SOURCES
        : [...GLOSSARY_ITEMS, ...HISTORICAL_SOURCES];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="גלריית מקורות ומילון מושגים"
      className="no-print fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-4 bg-[#070c16]/78"
    >
      <div className="hud-surface-strong max-w-5xl w-full rounded-2xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden text-right border border-white/15">
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b hairline-divider">
          <div className="space-y-1">
            <p className="text-xs text-amber-300">
              {GLOSSARY_ITEMS.length} מוּשָּׂגִים מְנֻקָּדִים וּמְאֻיָּרִים · {HISTORICAL_SOURCES.length} מְקוֹרוֹת הִיסְטוֹרִיִּים · לַחֲצוּ עַל תְּמוּנָה לְהַגְדָּלָה
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f8f3e8]">
              גַּלֶּרְיַת הַמְּקוֹרוֹת וּמִלּוֹן הַמּוּשָּׂגִים
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              prophetVoice.stop();
              onClose();
            }}
            aria-label="סגירת החלון"
            className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean segmented tabs */}
        <div
          className="flex flex-wrap items-center gap-2 px-5 sm:px-6 py-3 border-b hairline-divider bg-slate-950/45"
          role="tablist"
          aria-label="סִנּוּן גַּלֶּרְיָה"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'glossary'}
            onClick={() => setActiveTab('glossary')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'glossary'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900/70 text-stone-200 hover:bg-slate-800 border hairline-divider'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>מִלּוֹן מוּשָּׂגִים ({GLOSSARY_ITEMS.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'sources'}
            onClick={() => setActiveTab('sources')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'sources'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900/70 text-stone-200 hover:bg-slate-800 border hairline-divider'
            }`}
          >
            <ImageIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>מְקוֹרוֹת הִיסְטוֹרִיִּים ({HISTORICAL_SOURCES.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'all'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900/70 text-stone-200 hover:bg-slate-800 border hairline-divider'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>הַכֹּל ({GLOSSARY_ITEMS.length + HISTORICAL_SOURCES.length})</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto subtle-scroll p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((source) => (
              <SourceImageCard
                key={source.id}
                source={source}
                onZoom={onZoomSource}
                showNarration
              />
            ))}
          </div>
          <div className="space-y-2.5 pt-2 border-t hairline-divider">
            <HeritageLinksList
              links={ALL_HERITAGE_LINKS}
              language="he"
              theme="dark"
            />
            <HeritageLinksList
              links={[]}
              language="he"
              theme="dark"
              showDruzePublicNote
            />
          </div>
        </div>
      </div>
    </div>
  );
}
