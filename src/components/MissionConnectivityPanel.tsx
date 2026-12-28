import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
  EDGE_RELATION_TYPE_LABELS,
  EDGE_SEQUENCE_ROLE_LABELS,
  OR_AMIM_LAYERS,
  type EdgeSequenceRole,
} from '../backoffice/repositoryTypes';
import {
  getLinksForNode,
  groupLinksBySequence,
  type KnowledgeNodeTarget,
  type MissionConnectedLink,
} from '../data/knowledgeLinks';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { LanguageCode } from '../types';

interface MissionConnectivityPanelProps {
  nodeId: string;
  language: LanguageCode;
  isYoungest?: boolean;
  onNavigateTarget: (target: KnowledgeNodeTarget) => void;
  defaultOpen?: boolean;
}

const PANEL_COPY = {
  title: {
    he: 'קישורים רב־שכבתיים למשימה זו',
    ar: 'روابط متعددة الطبقات لهذه المهمة',
    en: 'Multilayer Connections for This Mission',
  },
  subtitle: {
    he: 'בחרו מה לשלב לפני, תוך כדי או אחרי — חיבור בין גוף, רגש, ידע ומקורות.',
    ar: 'اختاروا ما يمكن دمجه قبل أو أثناء أو بعد — ربط بين الجسد والمشاعر والمعرفة والمصادر.',
    en: 'Choose what to combine before, during, or after — connecting body, emotion, knowledge, and sources.',
  },
  interlayer: {
    he: 'בין־שכבתי',
    ar: 'بين الطبقات',
    en: 'Inter-layer',
  },
  intralayer: {
    he: 'תוך־שכבתי',
    ar: 'داخل الطبقة',
    en: 'Intra-layer',
  },
  openLabel: {
    he: 'מעבר',
    ar: 'انتقال',
    en: 'Open',
  },
  weightLabel: {
    he: 'חוזק קשר',
    ar: 'قوة الرابط',
    en: 'Link strength',
  },
  safetyPrefix: {
    he: 'בטיחות ובחירה:',
    ar: 'السلامة والاختيار:',
    en: 'Safety & choice:',
  },
  toggleHint: {
    he: (n: number) => `${n} קישורים מומלצים`,
    ar: (n: number) => `${n} روابط مقترحة`,
    en: (n: number) => `${n} suggested links`,
  },
};

const SEQUENCE_ORDER: EdgeSequenceRole[] = ['before', 'during', 'after'];

const SEQUENCE_ACCENT: Record<EdgeSequenceRole, string> = {
  before: 'border-sky-600/30 bg-sky-50/70 text-sky-900',
  during: 'border-amber-600/30 bg-amber-50/70 text-amber-900',
  after: 'border-emerald-600/30 bg-emerald-50/70 text-emerald-900',
};

export function MissionConnectivityPanel({
  nodeId,
  language,
  isYoungest = false,
  onNavigateTarget,
  defaultOpen,
}: MissionConnectivityPanelProps) {
  const links = useMemo(() => getLinksForNode(nodeId), [nodeId]);
  const grouped = useMemo(() => groupLinksBySequence(links), [links]);
  const [expanded, setExpanded] = useState<boolean>(
    defaultOpen !== undefined ? defaultOpen : !isYoungest,
  );

  if (links.length === 0) return null;

  const renderLinkRow = (link: MissionConnectedLink) => {
    const fromCode = OR_AMIM_LAYERS[link.fromLayer].shortCode;
    const toCode = OR_AMIM_LAYERS[link.toLayer].shortCode;
    const weightPct = Math.round(link.weight * 100);

    return (
      <div
        key={link.edgeId}
        className="py-2.5 first:pt-1 last:pb-0 flex flex-col gap-1.5"
      >
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0 space-y-0.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-stone-500">
              <span className="font-mono tabular-nums text-stone-700">
                {fromCode} → {toCode}
              </span>
              <span aria-hidden="true">·</span>
              <span>{link.isInterlayer ? PANEL_COPY.interlayer[language] : PANEL_COPY.intralayer[language]}</span>
              <span aria-hidden="true">·</span>
              <span>{EDGE_RELATION_TYPE_LABELS[link.relationType][language]}</span>
            </div>
            <p className="text-sm font-bold text-stone-900 leading-snug">
              {link.title[language]}
            </p>
            <p className="text-xs text-stone-600 leading-relaxed">
              {link.relationLabel[language]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTarget(link.target)}
            className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white hover:bg-stone-900 hover:border-stone-900 hover:text-amber-200 px-2.5 py-1.5 text-xs font-semibold text-stone-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{PANEL_COPY.openLabel[language]}</span>
            <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-stone-500">
          {link.safetyNote ? (
            <span className="inline-flex items-center gap-1 text-stone-600 min-w-0">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span className="truncate sm:whitespace-normal">
                {PANEL_COPY.safetyPrefix[language]} {link.safetyNote[language]}
              </span>
            </span>
          ) : (
            <span />
          )}

          {!isYoungest && (
            <span
              className="inline-flex items-center gap-1.5 tabular-nums shrink-0"
              title={PANEL_COPY.weightLabel[language]}
            >
              <span className="w-12 h-1 rounded-full bg-stone-200 overflow-hidden" aria-hidden="true">
                <span
                  className="block h-full bg-stone-700 rounded-full"
                  style={{ width: `${weightPct}%` }}
                />
              </span>
              <span>{link.weight.toFixed(2)}</span>
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      dir={LANGUAGE_DIRECTION[language]}
      aria-label={PANEL_COPY.title[language]}
      className="rounded-2xl border border-stone-200 bg-stone-50/90 text-start overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-stone-100/80 transition-colors cursor-pointer text-start"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Layers className="w-4 h-4 text-stone-700 shrink-0" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-bold text-stone-900 truncate">
            {PANEL_COPY.title[language]}
          </span>
          <span className="text-[11px] font-medium text-stone-500 tabular-nums shrink-0">
            · {PANEL_COPY.toggleHint[language](links.length)}
          </span>
        </div>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-stone-600 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4 text-stone-600 shrink-0" aria-hidden="true" />
        )}
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-1 border-t border-stone-200 space-y-3">
          {!isYoungest && (
            <p className="text-xs text-stone-600 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-stone-500 shrink-0" aria-hidden="true" />
              <span>{PANEL_COPY.subtitle[language]}</span>
            </p>
          )}

          <div className="space-y-3">
            {SEQUENCE_ORDER.map((role) => {
              const items = grouped[role];
              if (items.length === 0) return null;
              return (
                <div key={role} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-bold ${SEQUENCE_ACCENT[role]}`}
                    >
                      {EDGE_SEQUENCE_ROLE_LABELS[role][language]}
                    </span>
                    <span className="h-px flex-1 bg-stone-200" aria-hidden="true" />
                  </div>
                  <div className="divide-y divide-stone-200/80">
                    {items.map(renderLinkRow)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
