import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  MessageSquarePlus,
  RefreshCw,
  ShieldAlert,
  ThumbsUp,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ALL_LAYER_IDS,
  EVIDENCE_BASIS_LABELS,
  isReviewDueSoon,
  isReviewOverdue,
  isValidHttpOrDoiUrl,
  OR_AMIM_LAYERS,
  RECOMMENDATION_KIND_LABELS,
  RECOMMENDATION_STATUS_LABELS,
  REPOSITORY_LIMITS,
  type EditorialRecommendation,
  type EvidenceBasis,
  type PedagogicalLayerId,
  type RecommendationKind,
  type RecommendationStatus,
  type RepositoryMetadata,
} from '../../backoffice/repositoryTypes';
import {
  canManageDomainScope,
  CONTENT_TYPE_LABELS,
  ROLE_LABELS,
  type BackofficeContentType,
  type EditorAccessState,
  type UnifiedBackofficeRecord,
} from '../../backoffice/types';
import { HALL_COMMUNITIES } from '../../data/communitiesAndCharacters';
import { HALL_COMMUNITY_IDS } from '../../data/contentMatrixTypes';
import { evaluateRespectCheck } from '../../game/respectCheck';
import type { LanguageCode } from '../../types';

interface BackOfficeRecommendationsPanelProps {
  uiLanguage: LanguageCode;
  access: EditorAccessState;
  catalogRecords: UnifiedBackofficeRecord[];
  metadataById: Record<string, RepositoryMetadata>;
  recommendations: EditorialRecommendation[];
  loading: boolean;
  busy: boolean;
  initialTargetItemId?: string | null;
  onClearInitialTarget?: () => void;
  onRefresh: () => void;
  onCreateRecommendation: (input: {
    targetItemId: string;
    kind: RecommendationKind;
    primaryLayer: PedagogicalLayerId;
    communityId: string;
    contentType: BackofficeContentType;
    languageCode: string;
    summary: string;
    evidenceUrl: string;
    evidenceBasis: EvidenceBasis;
    proposedEdge?: {
      fromId: string;
      toId: string;
      relationLabelHe: string;
      relationLabelAr: string;
      relationLabelEn: string;
    };
  }) => Promise<void>;
  onUpdateStatus: (
    recId: string,
    status: RecommendationStatus,
    reviewNote: string,
  ) => Promise<void>;
  onDeleteRecommendation: (recId: string) => Promise<void>;
  onAcceptProposedEdge: (rec: EditorialRecommendation) => Promise<void>;
}

const STATUS_FILTERS: readonly ('all' | RecommendationStatus)[] = [
  'open',
  'peer_approved',
  'ai_draft',
  'accepted',
  'dismissed',
  'archived',
  'all',
];

const STATUS_TEXT_CLASS: Record<RecommendationStatus, string> = {
  ai_draft: 'text-violet-300',
  open: 'text-amber-300',
  peer_approved: 'text-sky-300',
  accepted: 'text-emerald-400',
  dismissed: 'text-rose-400',
  archived: 'text-stone-400',
};

export function BackOfficeRecommendationsPanel({
  uiLanguage,
  access,
  catalogRecords,
  metadataById,
  recommendations,
  loading,
  busy,
  initialTargetItemId,
  onClearInitialTarget,
  onRefresh,
  onCreateRecommendation,
  onUpdateStatus,
  onDeleteRecommendation,
  onAcceptProposedEdge,
}: BackOfficeRecommendationsPanelProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | RecommendationStatus>('open');
  const [layerFilter, setLayerFilter] = useState<'all' | PedagogicalLayerId>('all');
  const [kindFilter, setKindFilter] = useState<'all' | RecommendationKind>('all');
  const [onlyEvidence, setOnlyEvidence] = useState(false);
  const [onlySafetyPending, setOnlySafetyPending] = useState(false);
  const [onlyReviewDue, setOnlyReviewDue] = useState(false);
  const [notesById, setNotesById] = useState<Record<string, string>>({});

  // Create form state
  const [showCreate, setShowCreate] = useState(Boolean(initialTargetItemId));
  const [targetItemId, setTargetItemId] = useState(initialTargetItemId ?? catalogRecords[0]?.itemId ?? '');
  const [kind, setKind] = useState<RecommendationKind>('edit_suggestion');
  const [primaryLayer, setPrimaryLayer] = useState<PedagogicalLayerId>('L1_Multidisciplinary');
  const [evidenceBasis, setEvidenceBasis] = useState<EvidenceBasis>('field_tested');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [edgeToId, setEdgeToId] = useState('');
  const [edgeLabelHe, setEdgeLabelHe] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const recordsById = useMemo(() => {
    const map = new Map<string, UnifiedBackofficeRecord>();
    for (const r of catalogRecords) map.set(r.itemId, r);
    return map;
  }, [catalogRecords]);

  // Safety / review KPI counts across metadata
  const kpi = useMemo(() => {
    let safetyPending = 0;
    let reviewDue = 0;
    for (const meta of Object.values(metadataById)) {
      if (
        (meta.primaryLayer === 'L2_BodyOriented' || meta.primaryLayer === 'L3_Emotional') &&
        meta.safetyLevel !== 'trauma_informed_verified' &&
        meta.lifecycleStatus !== 'archived'
      ) {
        safetyPending += 1;
      }
      if (isReviewOverdue(meta.reviewDueAt) || isReviewDueSoon(meta.reviewDueAt, 30)) {
        reviewDue += 1;
      }
    }
    return {
      open: recommendations.filter((r) => r.status === 'open').length,
      peerApproved: recommendations.filter((r) => r.status === 'peer_approved').length,
      aiDraft: recommendations.filter((r) => r.status === 'ai_draft').length,
      safetyPending,
      reviewDue,
    };
  }, [metadataById, recommendations]);

  const filtered = useMemo(() => {
    return recommendations.filter((rec) => {
      if (statusFilter !== 'all' && rec.status !== statusFilter) return false;
      if (layerFilter !== 'all' && rec.primaryLayer !== layerFilter) return false;
      if (kindFilter !== 'all' && rec.kind !== kindFilter) return false;
      if (onlyEvidence && !rec.evidenceUrl.trim()) return false;
      const meta = metadataById[rec.targetItemId];
      if (onlySafetyPending) {
        const needsSafety =
          (rec.primaryLayer === 'L2_BodyOriented' || rec.primaryLayer === 'L3_Emotional') &&
          meta?.safetyLevel !== 'trauma_informed_verified';
        if (!needsSafety) return false;
      }
      if (onlyReviewDue) {
        if (!meta || (!isReviewOverdue(meta.reviewDueAt) && !isReviewDueSoon(meta.reviewDueAt, 30))) {
          return false;
        }
      }
      return true;
    });
  }, [
    kindFilter,
    layerFilter,
    metadataById,
    onlyEvidence,
    onlyReviewDue,
    onlySafetyPending,
    recommendations,
    statusFilter,
  ]);

  const canPeerApprove = (rec: EditorialRecommendation): boolean => {
    if (rec.status !== 'open' || rec.authorId === access.uid) return false;
    return (
      access.kind === 'super_admin' ||
      access.role === 'peer' ||
      access.role === 'reviewer' ||
      access.role === 'domain_manager'
    );
  };

  const canDomainDecide = (rec: EditorialRecommendation): boolean => {
    return canManageDomainScope(access, rec.communityId, rec.primaryLayer);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const chosenId = (targetItemId || initialTargetItemId || '').trim();
    if (!chosenId) {
      setFormError(uiLanguage === 'en' ? 'Select a target item.' : 'יש לבחור פריט יעד.');
      return;
    }
    if (!summary.trim()) {
      setFormError(uiLanguage === 'en' ? 'Please enter a recommendation summary.' : 'יש להזין תקציר המלצה.');
      return;
    }
    if (evidenceUrl.trim() && !isValidHttpOrDoiUrl(evidenceUrl)) {
      setFormError(
        uiLanguage === 'en'
          ? 'Evidence URL must start with https:// or doi:'
          : 'קישור מקור חייב להתחיל ב-https:// או doi:',
      );
      return;
    }
    if (kind === 'edge_proposal' && (!edgeToId.trim() || !edgeLabelHe.trim())) {
      setFormError(
        uiLanguage === 'en'
          ? 'Specify target node and relation label for an edge proposal.'
          : 'להצעת קשר ידע יש לבחור פריט יעד ותיאור קשר בעברית.',
      );
      return;
    }

    const respect = evaluateRespectCheck(`${summary} ${edgeLabelHe}`, uiLanguage);
    if (respect.status === 'block') {
      setFormError(respect.reason?.[uiLanguage] ?? 'RespectCheck blocked this recommendation.');
      return;
    }

    const recMeta = recordsById.get(chosenId);
    await onCreateRecommendation({
      targetItemId: chosenId,
      kind,
      primaryLayer,
      communityId: recMeta?.communityId ?? 'universal',
      contentType: recMeta?.contentType ?? 'concept',
      languageCode: uiLanguage,
      summary: summary.trim(),
      evidenceUrl: evidenceUrl.trim(),
      evidenceBasis,
      ...(kind === 'edge_proposal'
        ? {
            proposedEdge: {
              fromId: chosenId,
              toId: edgeToId.trim(),
              relationLabelHe: edgeLabelHe.trim(),
              relationLabelAr: '',
              relationLabelEn: '',
            },
          }
        : {}),
    });

    setSummary('');
    setEvidenceUrl('');
    setEdgeToId('');
    setEdgeLabelHe('');
    setShowCreate(false);
    onClearInitialTarget?.();
  };

  const getTitle = (itemId: string) => {
    const r = recordsById.get(itemId);
    if (!r) return itemId;
    return (
      r.mergedTranslations[uiLanguage]?.title ||
      r.mergedTranslations[uiLanguage]?.name ||
      r.mergedTranslations.he?.title ||
      r.mergedTranslations.he?.name ||
      itemId
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#f8f3e8]">
            {uiLanguage === 'en'
              ? 'Editorial Recommendations & Peer Review'
              : uiLanguage === 'ar'
                ? 'التوصيات التحريرية ومراجعة الأقران'
                : 'המלצות עריכה וביקורת עמיתים'}
          </h2>
          <p className="text-xs text-stone-400 tabular-nums mt-0.5">
            {kpi.open} {uiLanguage === 'en' ? 'open' : 'פתוחות'} · {kpi.peerApproved}{' '}
            {uiLanguage === 'en' ? 'peer approved' : 'אושרו עמיתים'} · {kpi.aiDraft}{' '}
            {uiLanguage === 'en' ? 'AI drafts' : 'טיוטות מערכת'} · {kpi.safetyPending}{' '}
            {uiLanguage === 'en' ? 'L2/L3 safety pending' : 'ממתינים לאימות בטיחות L2/L3'} ·{' '}
            {kpi.reviewDue} {uiLanguage === 'en' ? 'review due' : 'לריענון'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading || busy}
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline-divider hover:bg-white/10 text-xs font-medium text-stone-200 cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{uiLanguage === 'en' ? 'Refresh' : 'רענון'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowCreate((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {uiLanguage === 'en' ? 'New Recommendation' : uiLanguage === 'ar' ? 'توصية جديدة' : 'הוסף המלצה / הערת שדה'}
            </span>
          </button>
        </div>
      </div>

      {/* Create Recommendation Form */}
      {showCreate && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-amber-400/35 bg-[#121a2a] p-5 space-y-4 text-xs"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#f8f3e8]">
              {uiLanguage === 'en' ? 'Submit Recommendation / Field Note' : 'שליחת המלצה, הערת שדה או הצעת קשר'}
            </h3>
            <button
              type="button"
              onClick={() => {
                setShowCreate(false);
                onClearInitialTarget?.();
              }}
              className="text-stone-400 hover:text-stone-200 cursor-pointer"
            >
              {uiLanguage === 'en' ? 'Close' : 'סגור'}
            </button>
          </div>

          {formError && (
            <p role="alert" className="text-rose-300 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-stone-300 mb-1">
                {uiLanguage === 'en' ? 'Target Item ID' : 'מזהה פריט יעד'}
              </label>
              <input
                list="or-amim-item-ids"
                type="text"
                dir="ltr"
                value={targetItemId}
                onChange={(e) => setTargetItemId(e.target.value)}
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 font-mono text-stone-100"
              />
              <datalist id="or-amim-item-ids">
                {catalogRecords.map((r) => (
                  <option key={r.itemId} value={r.itemId}>
                    {r.mergedTranslations.he?.title || r.mergedTranslations.he?.name || r.itemId}
                  </option>
                ))}
              </datalist>
            </div>
            <div>
              <label className="block text-stone-300 mb-1">
                {uiLanguage === 'en' ? 'Recommendation Type' : 'סוג המלצה'}
              </label>
              <select
                value={kind}
                onChange={(e) => setKind(e.target.value as RecommendationKind)}
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100"
              >
                {(['edit_suggestion', 'field_note', 'peer_review', 'edge_proposal'] as const).map((k) => (
                  <option key={k} value={k}>
                    {RECOMMENDATION_KIND_LABELS[k][uiLanguage]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-stone-300 mb-1">
                {uiLanguage === 'en' ? 'Layer Focus (L1-L4)' : 'שכבת מיקוד (L1–L4)'}
              </label>
              <select
                value={primaryLayer}
                onChange={(e) => setPrimaryLayer(e.target.value as PedagogicalLayerId)}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-stone-300 mb-1">
                {uiLanguage === 'en' ? 'Evidence Basis' : 'ביסוס ראייתי'}
              </label>
              <select
                value={evidenceBasis}
                onChange={(e) => setEvidenceBasis(e.target.value as EvidenceBasis)}
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100"
              >
                {(['field_tested', 'research_based', 'ai_hypothesis'] as const).map((eb) => (
                  <option key={eb} value={eb}>
                    {EVIDENCE_BASIS_LABELS[eb][uiLanguage]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-stone-300 mb-1">
                {uiLanguage === 'en' ? 'Evidence URL / DOI (optional)' : 'קישור מקור / DOI (אופציונלי)'}
              </label>
              <input
                type="text"
                dir="ltr"
                maxLength={REPOSITORY_LIMITS.URL_MAX}
                placeholder="https://... or doi:10...."
                value={evidenceUrl}
                onChange={(e) => setEvidenceUrl(e.target.value)}
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 font-mono text-stone-100"
              />
            </div>
          </div>

          {kind === 'edge_proposal' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 border-t hairline-divider">
              <div>
                <label className="block text-stone-300 mb-1">
                  {uiLanguage === 'en' ? 'Link To Item ID' : 'מקושר אל פריט (מזהה יעד)'}
                </label>
                <input
                  list="or-amim-item-ids"
                  type="text"
                  dir="ltr"
                  value={edgeToId}
                  onChange={(e) => setEdgeToId(e.target.value)}
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 font-mono text-stone-100"
                />
              </div>
              <div>
                <label className="block text-stone-300 mb-1">
                  {uiLanguage === 'en' ? 'Relation Label (HE)' : 'תיאור הקשר בעברית'}
                </label>
                <input
                  type="text"
                  maxLength={REPOSITORY_LIMITS.LABEL_MAX}
                  placeholder="למשל: מתורגל באמצעות..."
                  value={edgeLabelHe}
                  onChange={(e) => setEdgeLabelHe(e.target.value)}
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-stone-300 mb-1">
              {uiLanguage === 'en' ? 'Recommendation Summary' : 'פירוט ההמלצה / הערת השדה'}
            </label>
            <textarea
              rows={3}
              maxLength={REPOSITORY_LIMITS.SUMMARY_MAX}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-stone-100 leading-relaxed"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="submit"
              disabled={busy}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold cursor-pointer whitespace-nowrap"
            >
              {uiLanguage === 'en' ? 'Submit Recommendation' : 'שלח המלצה'}
            </button>
          </div>
        </form>
      )}

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b hairline-divider pb-3">
        {STATUS_FILTERS.map((st) => {
          const active = statusFilter === st;
          const count =
            st === 'all'
              ? recommendations.length
              : recommendations.filter((r) => r.status === st).length;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap tabular-nums ${
                active
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-[#121a2a] text-stone-300 border hairline-divider hover:text-white'
              }`}
            >
              {st === 'all'
                ? uiLanguage === 'en'
                  ? 'All'
                  : 'הכל'
                : RECOMMENDATION_STATUS_LABELS[st][uiLanguage]}{' '}
              ({count})
            </button>
          );
        })}
      </div>

      {/* Secondary Facet & Evidence Filters */}
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <select
          value={layerFilter}
          onChange={(e) => setLayerFilter(e.target.value as 'all' | PedagogicalLayerId)}
          className="rounded-lg border hairline-divider bg-[#121a2a] px-3 py-1.5 text-stone-200"
        >
          <option value="all">{uiLanguage === 'en' ? 'All Layers (L1-L4)' : 'כל השכבות (L1–L4)'}</option>
          {ALL_LAYER_IDS.map((lid) => (
            <option key={lid} value={lid}>
              {OR_AMIM_LAYERS[lid].shortCode} · {OR_AMIM_LAYERS[lid].title[uiLanguage]}
            </option>
          ))}
        </select>

        <select
          value={kindFilter}
          onChange={(e) => setKindFilter(e.target.value as 'all' | RecommendationKind)}
          className="rounded-lg border hairline-divider bg-[#121a2a] px-3 py-1.5 text-stone-200"
        >
          <option value="all">{uiLanguage === 'en' ? 'All Kinds' : 'כל הסוגים'}</option>
          {(['edit_suggestion', 'field_note', 'peer_review', 'edge_proposal'] as const).map((k) => (
            <option key={k} value={k}>
              {RECOMMENDATION_KIND_LABELS[k][uiLanguage]}
            </option>
          ))}
        </select>

        <label className="inline-flex items-center gap-1.5 text-stone-300 cursor-pointer whitespace-nowrap">
          <input
            type="checkbox"
            checked={onlyEvidence}
            onChange={(e) => setOnlyEvidence(e.target.checked)}
          />
          <span>{uiLanguage === 'en' ? 'With DOI/URL' : 'עם ראיות (DOI/URL)'}</span>
        </label>

        <label className="inline-flex items-center gap-1.5 text-stone-300 cursor-pointer whitespace-nowrap">
          <input
            type="checkbox"
            checked={onlySafetyPending}
            onChange={(e) => setOnlySafetyPending(e.target.checked)}
          />
          <span>{uiLanguage === 'en' ? 'L2/L3 Safety Pending' : 'ממתין לבטיחות L2/L3'}</span>
        </label>

        <label className="inline-flex items-center gap-1.5 text-stone-300 cursor-pointer whitespace-nowrap">
          <input
            type="checkbox"
            checked={onlyReviewDue}
            onChange={(e) => setOnlyReviewDue(e.target.checked)}
          />
          <span>{uiLanguage === 'en' ? 'Review Due' : 'דורש ריענון'}</span>
        </label>
      </div>

      {/* Recommendations List */}
      {loading ? (
        <div className="space-y-3">
          <div className="h-24 rounded-xl bg-white/5 animate-pulse" />
          <div className="h-24 rounded-xl bg-white/5 animate-pulse" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-10 border-t border-b hairline-divider space-y-3">
          <p className="text-xs text-stone-400">
            {uiLanguage === 'en'
              ? 'No recommendations match this filter.'
              : 'אין המלצות או ביקורות עמיתים בסינון זה כרגע.'}
          </p>
          <button
            type="button"
            onClick={() => setShowCreate(true)}
            className="px-3.5 py-1.5 rounded-lg border border-amber-400/40 text-amber-200 hover:bg-amber-500/10 text-xs font-semibold cursor-pointer"
          >
            {uiLanguage === 'en' ? 'Add First Recommendation' : 'הוסף המלצה ראשונה'}
          </button>
        </div>
      ) : (
        <div className="divide-y hairline-divider border-t border-b hairline-divider">
          {filtered.map((rec) => {
            const meta = metadataById[rec.targetItemId];
            const commLabel = HALL_COMMUNITY_IDS.includes(rec.communityId as never)
              ? HALL_COMMUNITIES.find((c) => c.id === rec.communityId)?.name[uiLanguage] ?? rec.communityId
              : rec.communityId;
            const layerInfo = OR_AMIM_LAYERS[rec.primaryLayer];
            const safetyUnverified =
              layerInfo.requiresSafetyGate && meta?.safetyLevel !== 'trauma_informed_verified';
            const dueFlag =
              meta && (isReviewOverdue(meta.reviewDueAt) || isReviewDueSoon(meta.reviewDueAt, 30));
            const allowPeer = canPeerApprove(rec);
            const allowDomain = canDomainDecide(rec);
            const isAuthorEditable =
              rec.authorId === access.uid && (rec.status === 'open' || rec.status === 'ai_draft');

            return (
              <article key={rec.recId} className="py-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <p className="text-sm font-semibold text-stone-100">
                      {getTitle(rec.targetItemId)}{' '}
                      <span className="font-mono text-[11px] text-stone-500">
                        ({rec.targetItemId})
                      </span>
                    </p>
                    <p className="text-xs text-stone-400 tabular-nums">
                      <span className={layerInfo.accentClass}>
                        {layerInfo.shortCode} · {layerInfo.title[uiLanguage]}
                      </span>
                      <span className="mx-1.5">·</span>
                      <span>{RECOMMENDATION_KIND_LABELS[rec.kind][uiLanguage]}</span>
                      <span className="mx-1.5">·</span>
                      <span>{CONTENT_TYPE_LABELS[rec.contentType][uiLanguage]}</span>
                      <span className="mx-1.5">·</span>
                      <span>{commLabel}</span>
                      <span className="mx-1.5">·</span>
                      <span>
                        {rec.authorName} ({ROLE_LABELS[rec.authorRole][uiLanguage].split(' ')[0]})
                      </span>
                      <span className="mx-1.5">·</span>
                      <span className={`font-semibold ${STATUS_TEXT_CLASS[rec.status]}`}>
                        {RECOMMENDATION_STATUS_LABELS[rec.status][uiLanguage]}
                      </span>
                    </p>
                    {(safetyUnverified || dueFlag) && (
                      <p className="text-[11px] text-amber-300 flex flex-wrap items-center gap-3">
                        {safetyUnverified && (
                          <span className="inline-flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>
                              {uiLanguage === 'en'
                                ? 'L2/L3 safety verification pending'
                                : 'ממתין לאימות בטיחות L2/L3'}
                            </span>
                          </span>
                        )}
                        {dueFlag && meta?.reviewDueAt && (
                          <span className="tabular-nums">
                            {isReviewOverdue(meta.reviewDueAt)
                              ? `תאריך ריענון עבר (${meta.reviewDueAt})`
                              : `ריענון בקרוב (${meta.reviewDueAt})`}
                          </span>
                        )}
                      </p>
                    )}
                  </div>

                  {(isAuthorEditable || access.kind === 'super_admin') && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void onDeleteRecommendation(rec.recId)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-400/35 text-rose-300 hover:bg-rose-500/15 text-xs cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{uiLanguage === 'en' ? 'Delete' : 'מחק'}</span>
                    </button>
                  )}
                </div>

                <p className="text-xs text-stone-200 leading-relaxed whitespace-pre-line">
                  {rec.summary}
                </p>

                {rec.evidenceUrl && (
                  <p className="text-[11px] text-sky-300 flex items-center gap-1.5 font-mono">
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{rec.evidenceUrl}</span>
                    <span className="text-stone-500">·</span>
                    <span className="font-sans text-stone-400">
                      {EVIDENCE_BASIS_LABELS[rec.evidenceBasis][uiLanguage]}
                    </span>
                  </p>
                )}

                {rec.proposedEdge && (
                  <p className="text-xs text-emerald-200 flex items-center gap-1.5">
                    <GitBranch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="font-mono">{rec.proposedEdge.fromId}</span>
                    <span>→ [{rec.proposedEdge.relationLabelHe}] →</span>
                    <span className="font-mono">{rec.proposedEdge.toId}</span>
                  </p>
                )}

                {rec.reviewNote && (
                  <p className="text-[11px] text-stone-300 border-s-2 border-amber-400/50 ps-2.5">
                    {rec.reviewNote}
                  </p>
                )}

                {(allowPeer || allowDomain) && rec.status !== 'archived' && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <input
                      type="text"
                      maxLength={REPOSITORY_LIMITS.REVIEW_NOTE_MAX}
                      placeholder={
                        uiLanguage === 'en'
                          ? 'Review / peer note (optional)...'
                          : 'הערת ביקורת / משוב (אופציונלי)...'
                      }
                      value={notesById[rec.recId] ?? ''}
                      onChange={(e) =>
                        setNotesById((prev) => ({ ...prev, [rec.recId]: e.target.value }))
                      }
                      className="flex-1 min-w-[180px] rounded-lg border hairline-divider bg-[#0b111c] px-3 py-1.5 text-xs text-stone-100"
                    />

                    {allowPeer && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void onUpdateStatus(rec.recId, 'peer_approved', notesById[rec.recId] ?? '')
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uiLanguage === 'en' ? 'Peer Approve' : 'אשר עמיתים'}</span>
                      </button>
                    )}

                    {allowDomain && rec.status === 'ai_draft' && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void onUpdateStatus(rec.recId, 'open', notesById[rec.recId] ?? '')
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-400/50 text-amber-200 hover:bg-amber-500/15 text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        <span>{uiLanguage === 'en' ? 'Open for Review' : 'פתח לביקורת'}</span>
                      </button>
                    )}

                    {allowDomain && rec.proposedEdge && rec.status !== 'accepted' && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void onAcceptProposedEdge(rec)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
                      >
                        <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uiLanguage === 'en' ? 'Accept & Add Edge' : 'אשר והוסף לגרף'}</span>
                      </button>
                    )}

                    {allowDomain && !rec.proposedEdge && rec.status !== 'accepted' && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void onUpdateStatus(rec.recId, 'accepted', notesById[rec.recId] ?? '')
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uiLanguage === 'en' ? 'Accept' : 'קבל ואמת'}</span>
                      </button>
                    )}

                    {allowDomain && rec.status !== 'dismissed' && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void onUpdateStatus(rec.recId, 'dismissed', notesById[rec.recId] ?? '')
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-400/40 text-rose-200 hover:bg-rose-500/15 text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uiLanguage === 'en' ? 'Dismiss' : 'דחה'}</span>
                      </button>
                    )}

                    {allowDomain && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void onUpdateStatus(rec.recId, 'archived', notesById[rec.recId] ?? '')
                        }
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border hairline-divider text-stone-300 hover:bg-white/10 text-xs cursor-pointer whitespace-nowrap"
                      >
                        <Archive className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uiLanguage === 'en' ? 'Archive' : 'ארכב'}</span>
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
