import {
  Archive,
  CheckCircle2,
  GitBranch,
  Play,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ALL_LAYER_IDS,
  EDGE_RELATION_TYPE_LABELS,
  EDGE_STATUS_LABELS,
  evaluateQueryRuleOnItem,
  normalizeKnowledgeEdgeSemantics,
  OR_AMIM_LAYERS,
  REPOSITORY_LIMITS,
  type EdgeStatus,
  type KnowledgeEdge,
  type PedagogicalLayerId,
  type RepositoryMetadata,
  type RepositoryQueryRule,
} from '../../backoffice/repositoryTypes';
import {
  analyzeKnowledgeGraphHealth,
  KNOWLEDGE_NODE_LAYERS,
  MULTILAYER_KNOWLEDGE_LINKS,
} from '../../data/knowledgeLinks';
import {
  canManageDomainScope,
  type EditorAccessState,
  type UnifiedBackofficeRecord,
} from '../../backoffice/types';
import { HALL_COMMUNITIES } from '../../data/communitiesAndCharacters';
import { HALL_COMMUNITY_IDS } from '../../data/contentMatrixTypes';
import type { LanguageCode } from '../../types';

interface BackOfficeGraphPanelProps {
  uiLanguage: LanguageCode;
  access: EditorAccessState;
  catalogRecords: UnifiedBackofficeRecord[];
  metadataById: Record<string, RepositoryMetadata>;
  edges: KnowledgeEdge[];
  queryRules: RepositoryQueryRule[];
  loading: boolean;
  busy: boolean;
  onRefresh: () => void;
  onSaveEdge: (input: {
    fromId: string;
    toId: string;
    relationLabelHe: string;
    relationLabelAr: string;
    relationLabelEn: string;
    layerFocus: PedagogicalLayerId;
    evidenceUrl: string;
    status: EdgeStatus;
  }) => Promise<void>;
  onUpdateEdgeStatus: (edgeId: string, status: EdgeStatus) => Promise<void>;
  onDeleteEdge: (edgeId: string) => Promise<void>;
  onSaveQueryRule: (input: {
    ruleId?: string;
    title: string;
    expression: string;
    layerScope: PedagogicalLayerId | 'all';
    communityScope: string;
    active: boolean;
  }) => Promise<void>;
  onDeleteQueryRule: (ruleId: string) => Promise<void>;
  onApplyRuleToLibrary: (rule: RepositoryQueryRule) => void;
}

export function BackOfficeGraphPanel({
  uiLanguage,
  access,
  catalogRecords,
  metadataById,
  edges,
  queryRules,
  loading,
  busy,
  onRefresh,
  onSaveEdge,
  onUpdateEdgeStatus,
  onDeleteEdge,
  onSaveQueryRule,
  onDeleteQueryRule,
  onApplyRuleToLibrary,
}: BackOfficeGraphPanelProps) {
  const [subTab, setSubTab] = useState<'edges' | 'rules'>('edges');
  const [edgeStatusFilter, setEdgeStatusFilter] = useState<'all' | EdgeStatus>('all');
  const [edgeLayerFilter, setEdgeLayerFilter] = useState<'all' | PedagogicalLayerId>('all');

  // New edge form
  const [fromId, setFromId] = useState('');
  const [toId, setToId] = useState('');
  const [labelHe, setLabelHe] = useState('');
  const [labelAr, setLabelAr] = useState('');
  const [labelEn, setLabelEn] = useState('');
  const [layerFocus, setLayerFocus] = useState<PedagogicalLayerId>('L1_Multidisciplinary');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [edgeError, setEdgeError] = useState<string | null>(null);

  // Query rule form
  const [ruleTitle, setRuleTitle] = useState('');
  const [ruleExpr, setRuleExpr] = useState('');
  const [ruleLayer, setRuleLayer] = useState<PedagogicalLayerId | 'all'>('all');
  const [ruleCommunity, setRuleCommunity] = useState('all');
  const [ruleError, setRuleError] = useState<string | null>(null);

  const canManageRules =
    access.kind === 'super_admin' || access.role === 'domain_manager';

  const titlesById = useMemo(() => {
    const map = new Map<string, string>();
    for (const r of catalogRecords) {
      map.set(
        r.itemId,
        r.mergedTranslations[uiLanguage]?.title ||
          r.mergedTranslations[uiLanguage]?.name ||
          r.mergedTranslations.he?.title ||
          r.mergedTranslations.he?.name ||
          r.itemId,
      );
    }
    return map;
  }, [catalogRecords, uiLanguage]);

  const filteredEdges = useMemo(
    () =>
      edges.filter((e) => {
        if (edgeStatusFilter !== 'all' && e.status !== edgeStatusFilter) return false;
        if (edgeLayerFilter !== 'all' && e.layerFocus !== edgeLayerFilter) return false;
        return true;
      }),
    [edgeLayerFilter, edgeStatusFilter, edges],
  );

  const graphHealth = useMemo(() => {
    const combinedInputs = [
      ...MULTILAYER_KNOWLEDGE_LINKS.map((l) => ({
        fromId: l.fromId,
        toId: l.toId,
        relationType: l.relationType,
        isInterlayer: l.isInterlayer,
        weight: l.weight,
        fromLayer: l.fromLayer,
        toLayer: l.toLayer,
        evidenceUrl: l.evidenceUrl,
      })),
      ...edges.map((edge) => {
        const fromLayer = metadataById[edge.fromId]?.primaryLayer ?? KNOWLEDGE_NODE_LAYERS[edge.fromId];
        const toLayer = metadataById[edge.toId]?.primaryLayer ?? KNOWLEDGE_NODE_LAYERS[edge.toId];
        const sem = normalizeKnowledgeEdgeSemantics(edge, fromLayer, toLayer);
        return {
          fromId: edge.fromId,
          toId: edge.toId,
          relationType: sem.relationType,
          isInterlayer: sem.isInterlayer,
          weight: sem.weight,
          fromLayer,
          toLayer: toLayer ?? edge.layerFocus,
          evidenceUrl: edge.evidenceUrl,
        };
      }),
    ];
    return analyzeKnowledgeGraphHealth(combinedInputs, Object.keys(KNOWLEDGE_NODE_LAYERS));
  }, [edges, metadataById]);

  const handleEdgeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEdgeError(null);
    if (!fromId.trim() || !toId.trim() || !labelHe.trim()) {
      setEdgeError('יש למלא מזהה מקור, מזהה יעד ותיאור קשר בעברית.');
      return;
    }
    if (fromId.trim() === toId.trim()) {
      setEdgeError('לא ניתן ליצור קשר בין פריט לעצמו.');
      return;
    }
    const canVerify = canManageDomainScope(access, undefined, layerFocus);
    await onSaveEdge({
      fromId: fromId.trim(),
      toId: toId.trim(),
      relationLabelHe: labelHe.trim(),
      relationLabelAr: labelAr.trim(),
      relationLabelEn: labelEn.trim(),
      layerFocus,
      evidenceUrl: evidenceUrl.trim(),
      status: canVerify ? 'verified' : 'proposed',
    });
    setFromId('');
    setToId('');
    setLabelHe('');
    setLabelAr('');
    setLabelEn('');
    setEvidenceUrl('');
  };

  const handleRuleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRuleError(null);
    if (!ruleTitle.trim() || !ruleExpr.trim()) {
      setRuleError('יש למלא כותרת וביטוי חיפוש.');
      return;
    }
    await onSaveQueryRule({
      title: ruleTitle.trim(),
      expression: ruleExpr.trim(),
      layerScope: ruleLayer,
      communityScope: ruleCommunity,
      active: true,
    });
    setRuleTitle('');
    setRuleExpr('');
    setRuleLayer('all');
    setRuleCommunity('all');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#f8f3e8]">
            {uiLanguage === 'en'
              ? 'Knowledge Graph Edges & Query Rules'
              : 'קשרי ידע (Edges) וחוקי חיפוש'}
          </h2>
          <p className="text-xs text-stone-400 tabular-nums mt-0.5">
            {edges.length} {uiLanguage === 'en' ? 'edges' : 'קשרים'} ·{' '}
            {edges.filter((e) => e.status === 'verified').length}{' '}
            {uiLanguage === 'en' ? 'verified' : 'מאומתים'} · {queryRules.length}{' '}
            {uiLanguage === 'en' ? 'query rules' : 'חוקי חיפוש'}
          </p>
        </div>

        <button
          type="button"
          disabled={loading || busy}
          onClick={onRefresh}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline-divider hover:bg-white/10 text-xs font-medium text-stone-200 cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{uiLanguage === 'en' ? 'Refresh' : 'רענון'}</span>
        </button>
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex items-center gap-2 border-b hairline-divider pb-3">
        <button
          type="button"
          onClick={() => setSubTab('edges')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
            subTab === 'edges'
              ? 'bg-amber-500 text-slate-950'
              : 'bg-[#121a2a] text-stone-300 border hairline-divider hover:text-white'
          }`}
        >
          <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{uiLanguage === 'en' ? 'Knowledge Edges' : 'קשרי ידע'}</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('rules')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
            subTab === 'rules'
              ? 'bg-amber-500 text-slate-950'
              : 'bg-[#121a2a] text-stone-300 border hairline-divider hover:text-white'
          }`}
        >
          <Search className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{uiLanguage === 'en' ? 'Saved Query Rules' : 'חוקי חיפוש שמורים'}</span>
        </button>
      </div>

      <datalist id="graph-item-ids">
        {catalogRecords.map((r) => (
          <option key={r.itemId} value={r.itemId}>
            {titlesById.get(r.itemId) ?? r.itemId}
          </option>
        ))}
      </datalist>

      {subTab === 'edges' ? (
        <div className="space-y-6">
          {/* MARA-Inspired Multilayer Graph Health Summary */}
          <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[#f8f3e8]">
                  {uiLanguage === 'en'
                    ? 'Multilayer Graph Health (MARA Check)'
                    : 'בריאות רשת רב־שכבתית (בדיקת פישוט MARA)'}
                </h3>
                <p className="text-[11px] text-stone-400 mt-0.5 tabular-nums">
                  {MULTILAYER_KNOWLEDGE_LINKS.length}{' '}
                  {uiLanguage === 'en' ? 'core mission links' : 'קשרי משימה מובנים'} +{' '}
                  {edges.length}{' '}
                  {uiLanguage === 'en' ? 'stored edges' : 'קשרים שמורים'}
                </p>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-emerald-300">
                {Math.round(graphHealth.interlayerRatio * 100)}%{' '}
                {uiLanguage === 'en' ? 'inter-layer' : 'בין־שכבתי'} ·{' '}
                {uiLanguage === 'en' ? 'avg w=' : 'משקל ממוצע '}
                {graphHealth.averageWeight.toFixed(2)}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t hairline-divider tabular-nums">
              {ALL_LAYER_IDS.map((lid) => (
                <div key={lid} className="space-y-0.5">
                  <p className={`text-[11px] font-semibold ${OR_AMIM_LAYERS[lid].accentClass}`}>
                    {OR_AMIM_LAYERS[lid].shortCode} · {OR_AMIM_LAYERS[lid].title[uiLanguage]}
                  </p>
                  <p className="text-sm font-bold text-stone-100">
                    {graphHealth.layerCoverage[lid]}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 border-t hairline-divider text-[11px] text-stone-300 tabular-nums">
              <span>
                {uiLanguage === 'en' ? 'Duplicates' : 'כפילויות'}:{' '}
                <strong className={graphHealth.duplicatePairs.length > 0 ? 'text-amber-300' : 'text-emerald-300'}>
                  {graphHealth.duplicatePairs.length}
                </strong>
              </span>
              <span>
                {uiLanguage === 'en' ? 'Orphan core nodes' : 'צמתי ליבה מבודדים'}:{' '}
                <strong className={graphHealth.orphanNodeIds.length > 0 ? 'text-amber-300' : 'text-emerald-300'}>
                  {graphHealth.orphanNodeIds.length}
                </strong>
              </span>
              <span>
                {uiLanguage === 'en' ? 'Low-weight (<0.4)' : 'משקל נמוך (<0.4)'}:{' '}
                <strong className={graphHealth.lowWeightCount > 0 ? 'text-amber-300' : 'text-emerald-300'}>
                  {graphHealth.lowWeightCount}
                </strong>
              </span>
              <span>
                {uiLanguage === 'en' ? 'Broken URL/DOI' : 'קישורים שבורים'}:{' '}
                <strong className={graphHealth.brokenLinkCount > 0 ? 'text-rose-300' : 'text-emerald-300'}>
                  {graphHealth.brokenLinkCount}
                </strong>
              </span>
            </div>
          </div>

          {/* Create Edge Form */}
          <form
            onSubmit={handleEdgeSubmit}
            className="rounded-xl border hairline-divider bg-[#121a2a] p-5 space-y-4 text-xs"
          >
            <h3 className="text-sm font-semibold text-[#f8f3e8] flex items-center gap-2">
              <Plus className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>{uiLanguage === 'en' ? 'Add Knowledge Edge' : 'הוספת קשר חדש בין פריטים'}</span>
            </h3>
            {edgeError && <p className="text-rose-300">{edgeError}</p>}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-stone-300 mb-1">
                  {uiLanguage === 'en' ? 'From Item ID' : 'מפריט (fromId)'}
                </label>
                <input
                  list="graph-item-ids"
                  type="text"
                  dir="ltr"
                  value={fromId}
                  onChange={(e) => setFromId(e.target.value)}
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 font-mono text-stone-100"
                />
              </div>
              <div>
                <label className="block text-stone-300 mb-1">
                  {uiLanguage === 'en' ? 'To Item ID' : 'אל פריט (toId)'}
                </label>
                <input
                  list="graph-item-ids"
                  type="text"
                  dir="ltr"
                  value={toId}
                  onChange={(e) => setToId(e.target.value)}
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 font-mono text-stone-100"
                />
              </div>
              <div>
                <label className="block text-stone-300 mb-1">
                  {uiLanguage === 'en' ? 'Layer Focus' : 'שכבת מיקוד'}
                </label>
                <select
                  value={layerFocus}
                  onChange={(e) => setLayerFocus(e.target.value as PedagogicalLayerId)}
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100"
                >
                  {ALL_LAYER_IDS.map((lid) => (
                    <option key={lid} value={lid}>
                      {OR_AMIM_LAYERS[lid].shortCode} · {OR_AMIM_LAYERS[lid].title[uiLanguage]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-stone-300 mb-1">תיאור קשר (עברית) *</label>
                <input
                  type="text"
                  maxLength={REPOSITORY_LIMITS.LABEL_MAX}
                  value={labelHe}
                  onChange={(e) => setLabelHe(e.target.value)}
                  placeholder="למשל: מעמיק את הערך של..."
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100"
                />
              </div>
              <div>
                <label className="block text-stone-300 mb-1">وصف الرابط (العربية)</label>
                <input
                  type="text"
                  maxLength={REPOSITORY_LIMITS.LABEL_MAX}
                  value={labelAr}
                  onChange={(e) => setLabelAr(e.target.value)}
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100"
                />
              </div>
              <div>
                <label className="block text-stone-300 mb-1">Relation Label (EN)</label>
                <input
                  type="text"
                  dir="ltr"
                  maxLength={REPOSITORY_LIMITS.LABEL_MAX}
                  value={labelEn}
                  onChange={(e) => setLabelEn(e.target.value)}
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="flex-1 min-w-[220px]">
                <label className="block text-stone-300 mb-1">
                  {uiLanguage === 'en' ? 'Evidence DOI / URL (optional)' : 'קישור ראיות DOI / URL (אופציונלי)'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  maxLength={REPOSITORY_LIMITS.URL_MAX}
                  value={evidenceUrl}
                  onChange={(e) => setEvidenceUrl(e.target.value)}
                  placeholder="https://... or doi:10...."
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 font-mono text-stone-100"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold cursor-pointer whitespace-nowrap"
              >
                {uiLanguage === 'en' ? 'Save Edge' : 'שמור קשר'}
              </button>
            </div>
          </form>

          {/* Edge Filters */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <select
              value={edgeStatusFilter}
              onChange={(e) => setEdgeStatusFilter(e.target.value as 'all' | EdgeStatus)}
              className="rounded-lg border hairline-divider bg-[#121a2a] px-3 py-1.5 text-stone-200"
            >
              <option value="all">{uiLanguage === 'en' ? 'All Statuses' : 'כל הסטטוסים'}</option>
              <option value="proposed">{EDGE_STATUS_LABELS.proposed[uiLanguage]}</option>
              <option value="verified">{EDGE_STATUS_LABELS.verified[uiLanguage]}</option>
              <option value="archived">{EDGE_STATUS_LABELS.archived[uiLanguage]}</option>
            </select>

            <select
              value={edgeLayerFilter}
              onChange={(e) => setEdgeLayerFilter(e.target.value as 'all' | PedagogicalLayerId)}
              className="rounded-lg border hairline-divider bg-[#121a2a] px-3 py-1.5 text-stone-200"
            >
              <option value="all">{uiLanguage === 'en' ? 'All Layers' : 'כל השכבות'}</option>
              {ALL_LAYER_IDS.map((lid) => (
                <option key={lid} value={lid}>
                  {OR_AMIM_LAYERS[lid].shortCode} · {OR_AMIM_LAYERS[lid].title[uiLanguage]}
                </option>
              ))}
            </select>
          </div>

          {/* Edges Table */}
          {filteredEdges.length === 0 ? (
            <p className="text-xs text-stone-400 py-8 text-center border-t border-b hairline-divider">
              {uiLanguage === 'en' ? 'No knowledge edges yet.' : 'אין קשרי ידע בסינון זה כרגע.'}
            </p>
          ) : (
            <div className="overflow-x-auto border-t border-b hairline-divider">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b hairline-divider text-stone-400 text-start">
                    <th className="py-2.5 pe-3 text-start font-medium">מקור</th>
                    <th className="py-2.5 pe-3 text-start font-medium">קשר</th>
                    <th className="py-2.5 pe-3 text-start font-medium">יעד</th>
                    <th className="py-2.5 pe-3 text-start font-medium">שכבה · סטטוס</th>
                    <th className="py-2.5 text-end font-medium">פעולות</th>
                  </tr>
                </thead>
                <tbody className="divide-y hairline-divider">
                  {filteredEdges.map((edge) => {
                    const layerMeta = OR_AMIM_LAYERS[edge.layerFocus];
                    const fromLayer = metadataById[edge.fromId]?.primaryLayer ?? KNOWLEDGE_NODE_LAYERS[edge.fromId];
                    const toLayer = metadataById[edge.toId]?.primaryLayer ?? KNOWLEDGE_NODE_LAYERS[edge.toId];
                    const semantics = normalizeKnowledgeEdgeSemantics(edge, fromLayer, toLayer);
                    const canVerify = canManageDomainScope(access, undefined, edge.layerFocus);
                    const canDel =
                      access.kind === 'super_admin' ||
                      (edge.createdByUid === access.uid && edge.status === 'proposed');

                    return (
                      <tr key={edge.edgeId} className="hover:bg-white/[0.025]">
                        <td className="py-3 pe-3">
                          <p className="text-stone-100 font-medium">{titlesById.get(edge.fromId) ?? edge.fromId}</p>
                          <p className="font-mono text-[10px] text-stone-500">{edge.fromId}</p>
                        </td>
                        <td className="py-3 pe-3 text-stone-200">
                          <p>{edge.relationLabelHe}</p>
                          <p className="text-[11px] text-stone-400 tabular-nums">
                            {EDGE_RELATION_TYPE_LABELS[semantics.relationType][uiLanguage]} ·{' '}
                            {semantics.isInterlayer
                              ? uiLanguage === 'en'
                                ? 'Inter-layer'
                                : 'בין־שכבתי'
                              : uiLanguage === 'en'
                                ? 'Intra-layer'
                                : 'תוך־שכבתי'}{' '}
                            · w={semantics.weight.toFixed(2)}
                          </p>
                          {(edge.relationLabelEn || edge.relationLabelAr) && (
                            <p className="text-[11px] text-stone-500">
                              {[edge.relationLabelAr, edge.relationLabelEn].filter(Boolean).join(' · ')}
                            </p>
                          )}
                        </td>
                        <td className="py-3 pe-3">
                          <p className="text-stone-100 font-medium">{titlesById.get(edge.toId) ?? edge.toId}</p>
                          <p className="font-mono text-[10px] text-stone-500">{edge.toId}</p>
                        </td>
                        <td className="py-3 pe-3 whitespace-nowrap">
                          <span className={layerMeta.accentClass}>{layerMeta.shortCode}</span>
                          <span className="mx-1.5 text-stone-600">·</span>
                          <span
                            className={
                              edge.status === 'verified'
                                ? 'text-emerald-400 font-semibold'
                                : edge.status === 'archived'
                                  ? 'text-stone-400'
                                  : 'text-amber-300 font-semibold'
                            }
                          >
                            {EDGE_STATUS_LABELS[edge.status][uiLanguage]}
                          </span>
                        </td>
                        <td className="py-3 text-end whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            {canVerify && edge.status !== 'verified' && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => void onUpdateEdgeStatus(edge.edgeId, 'verified')}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/30 cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>אמת</span>
                              </button>
                            )}
                            {canVerify && edge.status !== 'archived' && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => void onUpdateEdgeStatus(edge.edgeId, 'archived')}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border hairline-divider text-stone-300 hover:bg-white/10 cursor-pointer"
                              >
                                <Archive className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            )}
                            {canDel && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => void onDeleteEdge(edge.edgeId)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-rose-400/35 text-rose-300 hover:bg-rose-500/15 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {canManageRules && (
            <form
              onSubmit={handleRuleSubmit}
              className="rounded-xl border hairline-divider bg-[#121a2a] p-5 space-y-4 text-xs"
            >
              <h3 className="text-sm font-semibold text-[#f8f3e8]">
                {uiLanguage === 'en' ? 'Add Saved Query Rule' : 'הוספת חוק חיפוש וסינון שמור'}
              </h3>
              {ruleError && <p className="text-rose-300">{ruleError}</p>}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1">
                    {uiLanguage === 'en' ? 'Rule Title' : 'כותרת החוק'}
                  </label>
                  <input
                    type="text"
                    maxLength={REPOSITORY_LIMITS.TITLE_MAX}
                    value={ruleTitle}
                    onChange={(e) => setRuleTitle(e.target.value)}
                    placeholder="למשל: תרגולי נשימה מבוססי מחקר"
                    className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1">
                    {uiLanguage === 'en' ? 'Expression (AND / OR / quotes)' : 'ביטוי חיפוש (AND / OR / מירכאות)'}
                  </label>
                  <input
                    type="text"
                    maxLength={REPOSITORY_LIMITS.EXPRESSION_MAX}
                    value={ruleExpr}
                    onChange={(e) => setRuleExpr(e.target.value)}
                    placeholder='"נשימה" AND "כבוד הדדי"'
                    className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 font-mono text-stone-100"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                  <select
                    value={ruleLayer}
                    onChange={(e) => setRuleLayer(e.target.value as PedagogicalLayerId | 'all')}
                    className="rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100"
                  >
                    <option value="all">{uiLanguage === 'en' ? 'All Layers' : 'כל השכבות'}</option>
                    {ALL_LAYER_IDS.map((lid) => (
                      <option key={lid} value={lid}>
                        {OR_AMIM_LAYERS[lid].shortCode} · {OR_AMIM_LAYERS[lid].title[uiLanguage]}
                      </option>
                    ))}
                  </select>
                  <select
                    value={ruleCommunity}
                    onChange={(e) => setRuleCommunity(e.target.value)}
                    className="rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100"
                  >
                    <option value="all">{uiLanguage === 'en' ? 'All Communities' : 'כל הקהילות'}</option>
                    {HALL_COMMUNITY_IDS.map((cid) => (
                      <option key={cid} value={cid}>
                        {HALL_COMMUNITIES.find((c) => c.id === cid)?.name[uiLanguage] ?? cid}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold cursor-pointer whitespace-nowrap"
                >
                  {uiLanguage === 'en' ? 'Save Rule' : 'שמור חוק חיפוש'}
                </button>
              </div>
            </form>
          )}

          {queryRules.length === 0 ? (
            <p className="text-xs text-stone-400 py-8 text-center border-t border-b hairline-divider">
              {uiLanguage === 'en'
                ? 'No saved query rules yet.'
                : 'טרם הוגדרו חוקי חיפוש שמורים.'}
            </p>
          ) : (
            <div className="divide-y hairline-divider border-t border-b hairline-divider">
              {queryRules.map((rule) => {
                const matchCount = catalogRecords.filter((rec) =>
                  evaluateQueryRuleOnItem(rule, rec, metadataById[rec.itemId]),
                ).length;
                return (
                  <div
                    key={rule.ruleId}
                    className="py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-semibold text-stone-100">{rule.title}</p>
                      <p className="font-mono text-amber-200/90">{rule.expression}</p>
                      <p className="text-stone-400 tabular-nums">
                        {rule.layerScope === 'all'
                          ? 'L1–L4'
                          : OR_AMIM_LAYERS[rule.layerScope].shortCode}{' '}
                        · {rule.communityScope} · {matchCount}{' '}
                        {uiLanguage === 'en' ? 'matches' : 'התאמות'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onApplyRuleToLibrary(rule)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/20 border border-sky-400/40 text-sky-200 hover:bg-sky-500/30 font-semibold cursor-pointer whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uiLanguage === 'en' ? 'Apply in Library' : 'הפעל בספרייה'}</span>
                      </button>
                      {access.kind === 'super_admin' && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void onDeleteQueryRule(rule.ruleId)}
                          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-rose-400/35 text-rose-300 hover:bg-rose-500/15 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
