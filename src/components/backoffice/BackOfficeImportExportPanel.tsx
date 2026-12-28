import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileJson,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import { useState } from 'react';
import {
  buildRepositoryV2Payload,
  evaluateRepositoryImportDryRun,
  OR_AMIM_LAYERS,
  type KnowledgeEdge,
  type RepositoryImportDryRunReport,
  type RepositoryMetadata,
  type RepositoryQueryRule,
} from '../../backoffice/repositoryTypes';
import type { EditorAccessState, UnifiedBackofficeRecord } from '../../backoffice/types';
import type { LanguageCode } from '../../types';

interface BackOfficeImportExportPanelProps {
  uiLanguage: LanguageCode;
  access: EditorAccessState;
  catalogRecords: UnifiedBackofficeRecord[];
  metadataById: Record<string, RepositoryMetadata>;
  edges: KnowledgeEdge[];
  queryRules: RepositoryQueryRule[];
  busy: boolean;
  onConfirmImport: (
    report: RepositoryImportDryRunReport,
    options: {
      skipDuplicates: boolean;
      importEdges: boolean;
      importRules: boolean;
    },
  ) => Promise<void>;
}

function downloadJsonFile(filename: string, payload: unknown) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function BackOfficeImportExportPanel({
  uiLanguage,
  access,
  catalogRecords,
  metadataById,
  edges,
  queryRules,
  busy,
  onConfirmImport,
}: BackOfficeImportExportPanelProps) {
  const [rawJson, setRawJson] = useState('');
  const [report, setReport] = useState<RepositoryImportDryRunReport | null>(null);
  const [skipDuplicates, setSkipDuplicates] = useState(true);
  const [importEdges, setImportEdges] = useState(true);
  const [importRules, setImportRules] = useState(true);

  const canImportRules =
    access.kind === 'super_admin' || access.role === 'domain_manager';

  const handleExport = (mode: 'template' | 'full') => {
    const payload = buildRepositoryV2Payload(mode, {
      records: catalogRecords,
      metadataById,
      edges,
      queryRules,
    });
    const stamp = new Date().toISOString().slice(0, 10);
    const filename =
      mode === 'template'
        ? `or-amim-repository-template-v2-${stamp}.json`
        : `or-amim-repository-full-v2-${stamp}.json`;
    downloadJsonFile(filename, payload);
  };

  const runDryRun = (text: string) => {
    setRawJson(text);
    if (!text.trim()) {
      setReport(null);
      return;
    }
    const evaluated = evaluateRepositoryImportDryRun(text, catalogRecords, metadataById);
    setReport(evaluated);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      runDryRun(content);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const readyNodeCount = report
    ? report.nodes.filter(
        (n) => n.respectStatus !== 'block' && (!skipDuplicates || !n.duplicateReason),
      ).length
    : 0;
  const readyEdgeCount = report && importEdges ? report.counts.validEdges : 0;
  const readyRuleCount = report && importRules && canImportRules ? report.counts.totalRules : 0;
  const totalToImport = readyNodeCount + readyEdgeCount + readyRuleCount;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-[#f8f3e8]">
          {uiLanguage === 'en'
            ? 'JSON v2.0 Import & Export Engine'
            : 'ייבוא וייצוא מאגר פדגוגי (JSON v2.0)'}
        </h2>
        <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
          {uiLanguage === 'en'
            ? 'Imports run in Dry Run preview with canonical ID & alias duplicate checks and RespectCheck. New entries are queued as recommendations/drafts and never overwrite live published content.'
            : 'ייבוא קובץ v2.0 מציג תחילה בדיקה מקדימה (Dry Run) עם זיהוי כפילויות לפי מזהה ושמות נרדפים ובדיקת RespectCheck. כל הצמתים נקלטים כהמלצות או טיוטות בלבד ואינם דורסים תוכן חי.'}
        </p>
      </div>

      {/* Export Controls */}
      <section className="rounded-xl border hairline-divider bg-[#121a2a] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-[#f8f3e8] flex items-center gap-2">
            <FileJson className="w-4 h-4 text-amber-300" aria-hidden="true" />
            <span>{uiLanguage === 'en' ? 'Export Repository (v2.0)' : 'ייצוא קובץ v2.0'}</span>
          </h3>
          <p className="text-xs text-stone-400 tabular-nums">
            {catalogRecords.length} {uiLanguage === 'en' ? 'items' : 'פריטים'} ·{' '}
            {Object.keys(metadataById).length} {uiLanguage === 'en' ? 'classified' : 'מסווגים'} ·{' '}
            {edges.length} {uiLanguage === 'en' ? 'edges' : 'קשרים'} · {queryRules.length}{' '}
            {uiLanguage === 'en' ? 'rules' : 'חוקים'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleExport('template')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border hairline-divider hover:bg-white/10 text-xs font-semibold text-stone-200 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{uiLanguage === 'en' ? 'Clean Template v2.0' : 'הורד תבנית נקייה v2.0'}</span>
          </button>
          <button
            type="button"
            onClick={() => handleExport('full')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{uiLanguage === 'en' ? 'Export Full Repository' : 'ייצא מאגר מלא v2.0'}</span>
          </button>
        </div>
      </section>

      {/* Import Dry Run Zone */}
      <section className="rounded-xl border hairline-divider bg-[#121a2a] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-[#f8f3e8] flex items-center gap-2">
            <Upload className="w-4 h-4 text-sky-300" aria-hidden="true" />
            <span>{uiLanguage === 'en' ? 'Import JSON v2.0 (Dry Run)' : 'ייבוא JSON v2.0 ובדיקה מקדימה'}</span>
          </h3>

          <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-sky-400/45 bg-sky-500/15 hover:bg-sky-500/25 text-xs font-semibold text-sky-100 cursor-pointer whitespace-nowrap">
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{uiLanguage === 'en' ? 'Upload .json File' : 'בחר קובץ JSON'}</span>
            <input
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        <textarea
          rows={6}
          dir="ltr"
          value={rawJson}
          onChange={(e) => runDryRun(e.target.value)}
          placeholder='{ "format": "dynamic-pedagogical-repository", "schemaVersion": "2.0", "data": { "nodes": [], "edges": [], "queryRules": [] } }'
          className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs font-mono text-stone-200 leading-relaxed"
        />

        {report && !report.validSchema && (
          <div role="alert" className="rounded-lg border border-rose-400/40 bg-rose-500/10 p-3 text-xs text-rose-200 space-y-1">
            {report.schemaErrors.map((err, i) => (
              <p key={i} className="flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{err}</span>
              </p>
            ))}
          </div>
        )}

        {report && report.validSchema && (
          <div className="space-y-4 pt-2 border-t hairline-divider">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <p className="text-stone-200 tabular-nums">
                {report.counts.totalNodes} צמתים ({report.counts.newNodes} חדשים ·{' '}
                {report.counts.duplicateNodes} כפולים · {report.counts.blockedNodes} חסומים ·{' '}
                {report.counts.warnedNodes} התראות) · {report.counts.validEdges}/
                {report.counts.totalEdges} קשרים תקינים · {report.counts.totalRules} חוקי חיפוש
              </p>

              <div className="flex flex-wrap items-center gap-4 text-stone-300">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={skipDuplicates}
                    onChange={(e) => setSkipDuplicates(e.target.checked)}
                  />
                  <span>דלג על כפילויות</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={importEdges}
                    onChange={(e) => setImportEdges(e.target.checked)}
                  />
                  <span>קלוט קשרים</span>
                </label>
                {canImportRules && (
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={importRules}
                      onChange={(e) => setImportRules(e.target.checked)}
                    />
                    <span>קלוט חוקי חיפוש</span>
                  </label>
                )}
              </div>
            </div>

            {report.nodes.length > 0 && (
              <div className="overflow-x-auto border-t border-b hairline-divider">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b hairline-divider text-stone-400 text-start">
                      <th className="py-2 pe-3 text-start font-medium">צומת</th>
                      <th className="py-2 pe-3 text-start font-medium">שכבה · יעד</th>
                      <th className="py-2 pe-3 text-start font-medium">בדיקות (כפילות / Respect / L2-L3)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y hairline-divider">
                    {report.nodes.map((n) => (
                      <tr key={n.rawId}>
                        <td className="py-2.5 pe-3">
                          <p className="font-semibold text-stone-100">{n.title}</p>
                          <p className="font-mono text-[10px] text-stone-500">{n.sanitizedId}</p>
                        </td>
                        <td className="py-2.5 pe-3 whitespace-nowrap">
                          <span className={OR_AMIM_LAYERS[n.primaryLayer].accentClass}>
                            {OR_AMIM_LAYERS[n.primaryLayer].shortCode}
                          </span>
                          <span className="mx-1.5 text-stone-600">·</span>
                          <span className="text-stone-300">
                            {n.importAsStatus === 'ai_draft' ? 'ai_draft' : 'open'}
                          </span>
                        </td>
                        <td className="py-2.5 pe-3 space-y-0.5">
                          {n.respectStatus === 'block' ? (
                            <span className="text-rose-300 inline-flex items-center gap-1">
                              <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>חסום ע״י RespectCheck</span>
                            </span>
                          ) : n.duplicateReason ? (
                            <span className="text-amber-300 inline-flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>
                                כפילות ({n.duplicateReason === 'id_match' ? 'מזהה' : 'שם נרדף'} →{' '}
                                {n.duplicateTargetId})
                              </span>
                            </span>
                          ) : (
                            <span className="text-emerald-400 inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>תקין לקליטה</span>
                            </span>
                          )}
                          {n.safetyGateWarning && (
                            <p className="text-[11px] text-amber-300/90">
                              דגל בטיחות L2/L3 ממתין לאימות
                            </p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setRawJson('');
                  setReport(null);
                }}
                className="px-3.5 py-2 rounded-lg border hairline-divider text-xs text-stone-300 hover:bg-white/10 cursor-pointer"
              >
                {uiLanguage === 'en' ? 'Clear' : 'נקה'}
              </button>
              <button
                type="button"
                disabled={busy || totalToImport === 0}
                onClick={async () => {
                  await onConfirmImport(report, {
                    skipDuplicates,
                    importEdges,
                    importRules: importRules && canImportRules,
                  });
                  setRawJson('');
                  setReport(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tabular-nums">
                  {uiLanguage === 'en'
                    ? `Import ${totalToImport} Items as Proposals`
                    : `קלוט ${totalToImport} רשומות כהמלצות וטיוטות`}
                </span>
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
