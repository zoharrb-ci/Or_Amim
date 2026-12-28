import { Download } from 'lucide-react';
import { useState } from 'react';
import { HALL_COMMUNITIES } from '../data/communitiesAndCharacters';
import { exportContentMatrixJson } from '../data/contentMatrix';
import {
  getPlaceMeta,
  getUniversalIdea,
  pickBandText,
  type CommunityFilterValue,
  type ExplorerTab,
  type MatrixOverviewRow,
  type MatrixRowEntityType,
  type PlaceId,
  type UniversalIdeaId,
} from '../data/contentMatrixTypes';
import { normalizeComplexityBand } from '../game/complexity';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import type { AgeTier, ComplexityBand, LanguageCode } from '../types';

interface ExplorerMatrixViewProps {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  rows: MatrixOverviewRow[];
  onOpenRow: (tab: ExplorerTab, communityId: CommunityFilterValue) => void;
  onSelectIdea: (idea: 'all' | UniversalIdeaId) => void;
  onSelectPlace: (place: 'all' | PlaceId) => void;
}

const COPY = {
  intro: {
    he: 'כאן אפשר לראות יחד את כל המקורות, הדמויות, הכרטיסיות והמשימות — מסודרים לפי קהילה, ערך ומקום.',
    ar: 'هنا يمكن رؤية كل المصادر والشخصيات والبطاقات والمهام معاً — مرتبة حسب المجتمع والقيمة والمكان.',
    en: 'Browse all sources, figures, cards, and missions together — organized by community, value, and place.',
  },
  exportJson: { he: 'הורדת רשימה (JSON)', ar: 'تنزيل القائمة (JSON)', en: 'Download List (JSON)' },
  allTypes: { he: 'כל הסוגים', ar: 'كل الأنواع', en: 'All Types' },
  types: {
    source: { he: 'מקור', ar: 'مصدر', en: 'Source' },
    glossary: { he: 'מילון', ar: 'مصطلح', en: 'Glossary' },
    character: { he: 'דמות', ar: 'شخصية', en: 'Character' },
    dialogue: { he: 'שיח', ar: 'حوار', en: 'Dialogue' },
    mission: { he: 'משימה', ar: 'مهمة', en: 'Mission' },
  },
  cols: {
    item: { he: 'פריט / סוג', ar: 'العنصر', en: 'Item' },
    community: { he: 'עדה / דת', ar: 'الطائفة', en: 'Community' },
    idea: { he: 'ערך משותף', ar: 'قيمة مشتركة', en: 'Shared Value' },
    place: { he: 'מקום', ar: 'المكان', en: 'Place' },
  },
  universal: { he: 'משותף לכולם', ar: 'مشترك للجميع', en: 'Shared' },
  exportedNotice: {
    he: 'הקובץ הורד בהצלחה.',
    ar: 'تم تنزيل الملف بنجاح.',
    en: 'File downloaded successfully.',
  },
};

export function ExplorerMatrixView({
  language,
  ageTier,
  complexityBand,
  rows,
  onOpenRow,
  onSelectIdea,
  onSelectPlace,
}: ExplorerMatrixViewProps) {
  const [typeFilter, setTypeFilter] = useState<'all' | MatrixRowEntityType>('all');
  const [exported, setExported] = useState(false);
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);
  const band = complexityBand ?? normalizeComplexityBand(ageTier);

  const visible = rows.filter((r) => typeFilter === 'all' || r.entityType === typeFilter);

  const handleExport = () => {
    const json = exportContentMatrixJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'or-amim-content-matrix.json';
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    window.setTimeout(() => setExported(false), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-stone-300 max-w-2xl">{COPY.intro[language]}</p>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{COPY.exportJson[language]}</span>
        </button>
      </div>

      {exported && (
        <p className="text-xs text-emerald-300 font-medium">{COPY.exportedNotice[language]}</p>
      )}

      {/* Entity type filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(['all', 'source', 'glossary', 'character', 'dialogue', 'mission'] as const).map((t) => {
          const active = typeFilter === t;
          const count =
            t === 'all' ? rows.length : rows.filter((r) => r.entityType === t).length;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-900/70 text-stone-300 hover:text-white border hairline-divider'
              }`}
            >
              {t === 'all' ? COPY.allTypes[language] : COPY.types[t][language]}{' '}
              <span className="tabular-nums opacity-80">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Responsive matrix table */}
      <div className="rounded-xl border hairline-divider overflow-x-auto bg-slate-950/55">
        <table className="w-full text-xs sm:text-sm text-start border-collapse">
          <thead>
            <tr className="border-b hairline-divider bg-slate-900/80 text-stone-300 text-xs">
              <th className="py-2.5 px-3 font-semibold text-start">{COPY.cols.item[language]}</th>
              <th className="py-2.5 px-3 font-semibold text-start">{COPY.cols.community[language]}</th>
              <th className="py-2.5 px-3 font-semibold text-start">{COPY.cols.idea[language]}</th>
              <th className="py-2.5 px-3 font-semibold text-start">{COPY.cols.place[language]}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => {
              const comm =
                row.communityId === 'universal'
                  ? null
                  : HALL_COMMUNITIES.find((c) => c.id === row.communityId);
              const firstIdea = getUniversalIdea(row.universalIdeas[0]);
              const place = getPlaceMeta(row.placeId);
              return (
                <tr
                  key={row.id}
                  className="border-b border-white/5 hover:bg-slate-800/45 transition-colors"
                >
                  <td className="py-2.5 px-3 align-top max-w-[300px]">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenRow(
                          row.explorerTab,
                          row.communityId === 'universal' ? 'all' : row.communityId,
                        )
                      }
                      className="text-start group cursor-pointer"
                    >
                      <span className="block font-semibold text-stone-100 group-hover:text-amber-300 leading-snug">
                        {fmt(row.title[language])}
                      </span>
                      <span className="block text-[11px] text-stone-400 line-clamp-1 mt-0.5">
                        {COPY.types[row.entityType][language]}
                        <span aria-hidden="true"> · </span>
                        {fmt(pickBandText(row.summary, language, band))}
                      </span>
                    </button>
                  </td>
                  <td className="py-2.5 px-3 align-top whitespace-nowrap">
                    <span
                      className="font-medium text-xs"
                      style={{ color: comm?.accentColorHex ?? '#d4a843' }}
                    >
                      {comm ? comm.name[language] : COPY.universal[language]}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 align-top">
                    <button
                      type="button"
                      onClick={() => onSelectIdea(firstIdea.id)}
                      className="text-xs text-sky-300 hover:underline cursor-pointer text-start"
                    >
                      {firstIdea.label[language]}
                    </button>
                  </td>
                  <td className="py-2.5 px-3 align-top">
                    <button
                      type="button"
                      onClick={() => onSelectPlace(row.placeId)}
                      className="text-xs text-stone-300 hover:text-amber-200 hover:underline cursor-pointer text-start"
                    >
                      {place.label[language]}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
