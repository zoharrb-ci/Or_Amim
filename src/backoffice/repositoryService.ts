import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, isFirebaseReady } from '../firebase';
import { OperationType } from '../types';
import {
  isValidHttpOrDoiUrl,
  isValidIsoDateString,
  REPOSITORY_LIMITS,
  validateL2L3SafetyGate,
  type DirectedProcess,
  type EdgeStatus,
  type EditorialLifecycleStatus,
  type EditorialRecommendation,
  type EvidenceBasis,
  type IntensityLevel,
  type KnowledgeEdge,
  type PathwayStage,
  type PedagogicalLayerId,
  type ProposedEdgeSnippet,
  type RecommendationKind,
  type RecommendationStatus,
  type RepositoryImportDryRunReport,
  type RepositoryMetadata,
  type RepositoryQueryRule,
  type SafetyLevel,
  type SourceKind,
} from './repositoryTypes';
import {
  BACKOFFICE_LIMITS,
  parseBackofficeRole,
  sanitizeBackofficeId,
  type BackofficeContentType,
  type BackofficeRole,
  type EditorAccessState,
} from './types';

function toMillis(val: unknown): number {
  if (
    val &&
    typeof val === 'object' &&
    'toMillis' in val &&
    typeof (val as Timestamp).toMillis === 'function'
  ) {
    return (val as Timestamp).toMillis();
  }
  if (typeof val === 'number') return val;
  return Date.now();
}

function clampDisplayName(name: string | null | undefined): string {
  const clean = (name ?? '').trim();
  return (clean || 'Editor').slice(0, BACKOFFICE_LIMITS.DISPLAY_NAME_MAX);
}

function sanitizeTags(arr: unknown): string[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((x) => String(x).trim().slice(0, REPOSITORY_LIMITS.MAX_TAG_LEN))
    .filter(Boolean)
    .slice(0, REPOSITORY_LIMITS.MAX_TAGS_PER_LAYER);
}

function sanitizeAliases(arr: unknown): string[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((x) => String(x).trim().slice(0, REPOSITORY_LIMITS.MAX_ALIAS_LEN))
    .filter(Boolean)
    .slice(0, REPOSITORY_LIMITS.MAX_ALIASES);
}

function sanitizeProcesses(arr: unknown): DirectedProcess[] {
  if (!Array.isArray(arr)) return ['pedagogical'];
  const valid = arr.filter(
    (p): p is DirectedProcess => p === 'pedagogical' || p === 'research' || p === 'coaching',
  );
  return valid.length > 0 ? Array.from(new Set(valid)).slice(0, 3) : ['pedagogical'];
}

function parseLayerId(raw: unknown): PedagogicalLayerId {
  if (
    raw === 'L1_Multidisciplinary' ||
    raw === 'L2_BodyOriented' ||
    raw === 'L3_Emotional' ||
    raw === 'L4_Meta_System'
  ) {
    return raw;
  }
  return 'L1_Multidisciplinary';
}

function parseRecommendation(recId: string, data: Record<string, unknown>): EditorialRecommendation {
  const rawEdge =
    data.proposedEdge && typeof data.proposedEdge === 'object'
      ? (data.proposedEdge as Record<string, unknown>)
      : undefined;
  return {
    recId,
    targetItemId: String(data.targetItemId ?? ''),
    draftId: String(data.draftId ?? ''),
    kind: (['edit_suggestion', 'peer_review', 'field_note', 'edge_proposal'].includes(
      String(data.kind),
    )
      ? data.kind
      : 'edit_suggestion') as RecommendationKind,
    primaryLayer: parseLayerId(data.primaryLayer),
    communityId: String(data.communityId ?? 'universal'),
    contentType: (['concept', 'card', 'source', 'mission', 'character', 'timeline'].includes(
      String(data.contentType),
    )
      ? data.contentType
      : 'concept') as BackofficeContentType,
    languageCode: String(data.languageCode ?? 'he'),
    summary: String(data.summary ?? ''),
    suggestedChanges:
      data.suggestedChanges && typeof data.suggestedChanges === 'object'
        ? (data.suggestedChanges as Record<string, string>)
        : {},
    evidenceUrl: String(data.evidenceUrl ?? ''),
    evidenceBasis: (['research_based', 'field_tested', 'ai_hypothesis'].includes(
      String(data.evidenceBasis),
    )
      ? data.evidenceBasis
      : 'field_tested') as EvidenceBasis,
    ...(rawEdge && rawEdge.fromId && rawEdge.toId && rawEdge.relationLabelHe
      ? {
          proposedEdge: {
            fromId: String(rawEdge.fromId),
            toId: String(rawEdge.toId),
            relationLabelHe: String(rawEdge.relationLabelHe),
            relationLabelAr: String(rawEdge.relationLabelAr ?? ''),
            relationLabelEn: String(rawEdge.relationLabelEn ?? ''),
          },
        }
      : {}),
    status: (['ai_draft', 'open', 'peer_approved', 'accepted', 'dismissed', 'archived'].includes(
      String(data.status),
    )
      ? data.status
      : 'open') as RecommendationStatus,
    authorId: String(data.authorId ?? ''),
    authorName: String(data.authorName ?? 'Editor'),
    authorRole: parseBackofficeRole(data.authorRole),
    reviewedByUid: String(data.reviewedByUid ?? ''),
    reviewNote: String(data.reviewNote ?? ''),
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

function parseMetadata(itemId: string, data: Record<string, unknown>): RepositoryMetadata {
  const layersRaw =
    data.layers && typeof data.layers === 'object'
      ? (data.layers as Record<string, unknown>)
      : {};
  const audienceRaw =
    data.audience && typeof data.audience === 'object'
      ? (data.audience as Record<string, unknown>)
      : {};
  const activityRaw =
    data.activityPlan && typeof data.activityPlan === 'object'
      ? (data.activityPlan as Record<string, unknown>)
      : {};
  const sourceRaw =
    data.source && typeof data.source === 'object'
      ? (data.source as Record<string, unknown>)
      : {};

  return {
    itemId,
    primaryLayer: parseLayerId(data.primaryLayer),
    layers: {
      L1_multidisciplinary: sanitizeTags(layersRaw.L1_multidisciplinary),
      L2_body_oriented: sanitizeTags(layersRaw.L2_body_oriented),
      L3_emotional: sanitizeTags(layersRaw.L3_emotional),
      L4_meta_system: sanitizeTags(layersRaw.L4_meta_system),
    },
    lifecycleStatus: (['ai_draft', 'pending_review', 'peer_approved', 'editor_verified', 'archived'].includes(
      String(data.lifecycleStatus),
    )
      ? data.lifecycleStatus
      : 'pending_review') as EditorialLifecycleStatus,
    directedProcess: sanitizeProcesses(data.directedProcess),
    evidenceBasis: (['research_based', 'field_tested', 'ai_hypothesis'].includes(
      String(data.evidenceBasis),
    )
      ? data.evidenceBasis
      : 'field_tested') as EvidenceBasis,
    certaintyScore: Math.max(0, Math.min(100, Math.round(Number(data.certaintyScore ?? 80) || 80))),
    reliabilityScore: Math.max(1, Math.min(5, Math.round(Number(data.reliabilityScore ?? 4) || 4))),
    intensityLevel: (['low', 'medium', 'high'].includes(String(data.intensityLevel))
      ? data.intensityLevel
      : 'low') as IntensityLevel,
    pathwayStage: (['opening', 'deepening', 'integration'].includes(String(data.pathwayStage))
      ? data.pathwayStage
      : 'opening') as PathwayStage,
    normalizedAliases: sanitizeAliases(data.normalizedAliases),
    audience: {
      ages: String(audienceRaw.ages ?? '7-18').slice(0, 80),
      setting: String(audienceRaw.setting ?? '').slice(0, 120),
      groupSize: String(audienceRaw.groupSize ?? '').slice(0, 80),
    },
    durationMinutes: Math.max(1, Math.min(240, Math.round(Number(data.durationMinutes ?? 15) || 15))),
    activityPlan: {
      opening: String(activityRaw.opening ?? '').slice(0, REPOSITORY_LIMITS.ACTIVITY_STEP_MAX),
      exploration: String(activityRaw.exploration ?? '').slice(0, REPOSITORY_LIMITS.ACTIVITY_STEP_MAX),
      reflection: String(activityRaw.reflection ?? '').slice(0, REPOSITORY_LIMITS.ACTIVITY_STEP_MAX),
    },
    safetyLevel: (['none_required', 'trauma_informed_optional', 'trauma_informed_verified'].includes(
      String(data.safetyLevel),
    )
      ? data.safetyLevel
      : 'none_required') as SafetyLevel,
    adaptationsAndBoundaries: String(data.adaptationsAndBoundaries ?? '').slice(
      0,
      REPOSITORY_LIMITS.ADAPTATIONS_MAX,
    ),
    source: {
      type: (['editorial', 'academic', 'community', 'primary_text', 'web'].includes(
        String(sourceRaw.type),
      )
        ? sourceRaw.type
        : 'editorial') as SourceKind,
      author: String(sourceRaw.author ?? '').slice(0, REPOSITORY_LIMITS.AUTHOR_MAX),
      url: String(sourceRaw.url ?? '').slice(0, REPOSITORY_LIMITS.URL_MAX),
      linkHealthy: Boolean(sourceRaw.linkHealthy ?? true),
    },
    reviewDueAt: String(data.reviewDueAt ?? ''),
    usageCount: Math.max(0, Math.round(Number(data.usageCount ?? 0) || 0)),
    usefulnessVotes: Math.max(0, Math.round(Number(data.usefulnessVotes ?? 0) || 0)),
    updatedByUid: String(data.updatedByUid ?? ''),
    updatedByName: String(data.updatedByName ?? ''),
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

function parseEdge(edgeId: string, data: Record<string, unknown>): KnowledgeEdge {
  return {
    edgeId,
    fromId: String(data.fromId ?? ''),
    toId: String(data.toId ?? ''),
    relationLabelHe: String(data.relationLabelHe ?? ''),
    relationLabelAr: String(data.relationLabelAr ?? ''),
    relationLabelEn: String(data.relationLabelEn ?? ''),
    layerFocus: parseLayerId(data.layerFocus),
    evidenceUrl: String(data.evidenceUrl ?? ''),
    status: (['proposed', 'verified', 'archived'].includes(String(data.status))
      ? data.status
      : 'proposed') as EdgeStatus,
    createdByUid: String(data.createdByUid ?? ''),
    verifiedByUid: String(data.verifiedByUid ?? ''),
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

function parseQueryRule(ruleId: string, data: Record<string, unknown>): RepositoryQueryRule {
  const scopeRaw = String(data.layerScope ?? 'all');
  return {
    ruleId,
    title: String(data.title ?? ''),
    expression: String(data.expression ?? ''),
    layerScope:
      scopeRaw === 'all' ? 'all' : parseLayerId(scopeRaw),
    communityScope: String(data.communityScope ?? 'all'),
    active: Boolean(data.active),
    updatedByUid: String(data.updatedByUid ?? ''),
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

export interface RepositoryWorkspaceBundle {
  recommendations: EditorialRecommendation[];
  metadataById: Record<string, RepositoryMetadata>;
  edges: KnowledgeEdge[];
  queryRules: RepositoryQueryRule[];
}

export async function fetchRepositoryWorkspaceBundle(
  access: EditorAccessState,
): Promise<RepositoryWorkspaceBundle> {
  if (!isFirebaseReady || !access.uid) {
    return { recommendations: [], metadataById: {}, edges: [], queryRules: [] };
  }

  let recommendations: EditorialRecommendation[] = [];
  const metadataById: Record<string, RepositoryMetadata> = {};
  let edges: KnowledgeEdge[] = [];
  let queryRules: RepositoryQueryRule[] = [];

  try {
    const recCol = collection(db, 'editorialRecommendations');
    if (access.kind === 'super_admin' || access.role === 'domain_manager') {
      const snap = await getDocs(query(recCol, orderBy('updatedAt', 'desc'), limit(120)));
      recommendations = snap.docs.map((d) =>
        parseRecommendation(d.id, d.data() as Record<string, unknown>),
      );
    } else {
      const byId = new Map<string, EditorialRecommendation>();
      const [ownSnap, openSnap] = await Promise.all([
        getDocs(query(recCol, where('authorId', '==', access.uid), limit(60))),
        access.role === 'peer' || access.role === 'reviewer'
          ? getDocs(
              query(
                recCol,
                where('status', 'in', ['open', 'peer_approved']),
                limit(60),
              ),
            )
          : Promise.resolve(null),
      ]);
      for (const d of ownSnap.docs) {
        byId.set(d.id, parseRecommendation(d.id, d.data() as Record<string, unknown>));
      }
      if (openSnap) {
        for (const d of openSnap.docs) {
          byId.set(d.id, parseRecommendation(d.id, d.data() as Record<string, unknown>));
        }
      }
      recommendations = Array.from(byId.values()).sort((a, b) => b.updatedAtMs - a.updatedAtMs);
    }
  } catch (err) {
    console.warn('Could not fetch editorialRecommendations:', err);
  }

  try {
    const [metaSnap, edgeSnap, ruleSnap] = await Promise.all([
      getDocs(query(collection(db, 'repositoryMetadata'), limit(200))),
      getDocs(query(collection(db, 'knowledgeEdges'), orderBy('updatedAt', 'desc'), limit(150))),
      getDocs(query(collection(db, 'repositoryQueryRules'), orderBy('updatedAt', 'desc'), limit(60))),
    ]);
    for (const d of metaSnap.docs) {
      metadataById[d.id] = parseMetadata(d.id, d.data() as Record<string, unknown>);
    }
    edges = edgeSnap.docs.map((d) => parseEdge(d.id, d.data() as Record<string, unknown>));
    queryRules = ruleSnap.docs.map((d) => parseQueryRule(d.id, d.data() as Record<string, unknown>));
  } catch (err) {
    console.warn('Could not fetch repository metadata/edges/rules:', err);
  }

  return { recommendations, metadataById, edges, queryRules };
}

export async function createEditorialRecommendation(
  user: User,
  authorRole: BackofficeRole,
  input: {
    targetItemId: string;
    draftId?: string;
    kind: RecommendationKind;
    primaryLayer: PedagogicalLayerId;
    communityId: string;
    contentType: BackofficeContentType;
    languageCode: string;
    summary: string;
    suggestedChanges?: Record<string, string>;
    evidenceUrl?: string;
    evidenceBasis: EvidenceBasis;
    proposedEdge?: ProposedEdgeSnippet;
    initialStatus?: 'ai_draft' | 'open';
  },
): Promise<string> {
  const safeTargetId = sanitizeBackofficeId(input.targetItemId);
  const recId = sanitizeBackofficeId(`rec_${safeTargetId}_${Date.now().toString(36)}`);
  const cleanUrl = (input.evidenceUrl ?? '').trim().slice(0, REPOSITORY_LIMITS.URL_MAX);
  if (!isValidHttpOrDoiUrl(cleanUrl)) {
    throw new Error('כתובת מקור אינה תקינה. השתמשו ב-https:// או doi:');
  }
  const cleanSummary = input.summary.trim().slice(0, REPOSITORY_LIMITS.SUMMARY_MAX);
  if (!cleanSummary) {
    throw new Error('יש להזין תיאור להמלצה.');
  }

  const suggested: Record<string, string> = {};
  for (const [k, v] of Object.entries(input.suggestedChanges ?? {}).slice(
    0,
    REPOSITORY_LIMITS.MAX_SUGGESTED_CHANGES,
  )) {
    if (!BACKOFFICE_LIMITS.ID_PATTERN.test(k)) continue;
    suggested[k] = String(v ?? '').trim().slice(0, 600);
  }

  const payload: Record<string, unknown> = {
    recId,
    targetItemId: safeTargetId,
    draftId: input.draftId ? sanitizeBackofficeId(input.draftId) : '',
    kind: input.kind,
    primaryLayer: input.primaryLayer,
    communityId: input.communityId.slice(0, 40) || 'universal',
    contentType: input.contentType,
    languageCode: input.languageCode.trim().toLowerCase() || 'he',
    summary: cleanSummary,
    suggestedChanges: suggested,
    evidenceUrl: cleanUrl,
    evidenceBasis: input.evidenceBasis,
    status: input.initialStatus === 'ai_draft' ? 'ai_draft' : 'open',
    authorId: user.uid,
    authorName: clampDisplayName(user.displayName || user.email?.split('@')[0]),
    authorRole,
    reviewedByUid: '',
    reviewNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (input.proposedEdge?.fromId && input.proposedEdge?.toId && input.proposedEdge?.relationLabelHe) {
    payload.proposedEdge = {
      fromId: sanitizeBackofficeId(input.proposedEdge.fromId),
      toId: sanitizeBackofficeId(input.proposedEdge.toId),
      relationLabelHe: input.proposedEdge.relationLabelHe.trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX),
      relationLabelAr: (input.proposedEdge.relationLabelAr ?? '').trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX),
      relationLabelEn: (input.proposedEdge.relationLabelEn ?? '').trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX),
    };
  }

  try {
    await setDoc(doc(db, 'editorialRecommendations', recId), payload);
    return recId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `editorialRecommendations/${recId}`);
  }
}

export async function updateRecommendationStatus(
  user: User,
  recId: string,
  status: RecommendationStatus,
  reviewNote: string,
  draftId?: string,
): Promise<void> {
  const safeId = sanitizeBackofficeId(recId);
  const patch: Record<string, unknown> = {
    status,
    reviewNote: reviewNote.trim().slice(0, REPOSITORY_LIMITS.REVIEW_NOTE_MAX),
    reviewedByUid: user.uid,
    updatedAt: serverTimestamp(),
  };
  if (draftId !== undefined) {
    patch.draftId = draftId ? sanitizeBackofficeId(draftId) : '';
  }
  try {
    await updateDoc(doc(db, 'editorialRecommendations', safeId), patch);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `editorialRecommendations/${safeId}`);
  }
}

export async function deleteEditorialRecommendation(recId: string): Promise<void> {
  const safeId = sanitizeBackofficeId(recId);
  try {
    await deleteDoc(doc(db, 'editorialRecommendations', safeId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `editorialRecommendations/${safeId}`);
  }
}

export async function saveRepositoryMetadata(
  user: User,
  meta: Omit<RepositoryMetadata, 'updatedByUid' | 'updatedByName' | 'createdAtMs' | 'updatedAtMs'>,
  isSuperAdminRole: boolean,
): Promise<void> {
  const safeItemId = sanitizeBackofficeId(meta.itemId);
  if (!isValidHttpOrDoiUrl(meta.source.url)) {
    throw new Error('קישור המקור אינו תקין (נדרש https:// או doi:).');
  }
  if (!isValidIsoDateString(meta.reviewDueAt)) {
    throw new Error('פורמט תאריך ריענון נדרש: YYYY-MM-DD.');
  }
  const safetyGate = validateL2L3SafetyGate(
    meta.primaryLayer,
    meta.lifecycleStatus,
    meta.safetyLevel,
    meta.adaptationsAndBoundaries,
  );
  if (!safetyGate.ok) {
    throw new Error(safetyGate.reason?.he ?? 'L2/L3 safety gate blocked verification.');
  }

  const ref = doc(db, 'repositoryMetadata', safeItemId);
  const basePayload = {
    primaryLayer: meta.primaryLayer,
    layers: {
      L1_multidisciplinary: sanitizeTags(meta.layers.L1_multidisciplinary),
      L2_body_oriented: sanitizeTags(meta.layers.L2_body_oriented),
      L3_emotional: sanitizeTags(meta.layers.L3_emotional),
      L4_meta_system: sanitizeTags(meta.layers.L4_meta_system),
    },
    lifecycleStatus: meta.lifecycleStatus,
    directedProcess: sanitizeProcesses(meta.directedProcess),
    evidenceBasis: meta.evidenceBasis,
    certaintyScore: Math.max(0, Math.min(100, Math.round(meta.certaintyScore))),
    reliabilityScore: Math.max(1, Math.min(5, Math.round(meta.reliabilityScore))),
    intensityLevel: meta.intensityLevel,
    pathwayStage: meta.pathwayStage,
    normalizedAliases: sanitizeAliases(meta.normalizedAliases),
    audience: {
      ages: meta.audience.ages.trim().slice(0, 80),
      setting: meta.audience.setting.trim().slice(0, 120),
      groupSize: meta.audience.groupSize.trim().slice(0, 80),
    },
    durationMinutes: Math.max(1, Math.min(240, Math.round(meta.durationMinutes))),
    activityPlan: {
      opening: meta.activityPlan.opening.trim().slice(0, REPOSITORY_LIMITS.ACTIVITY_STEP_MAX),
      exploration: meta.activityPlan.exploration.trim().slice(0, REPOSITORY_LIMITS.ACTIVITY_STEP_MAX),
      reflection: meta.activityPlan.reflection.trim().slice(0, REPOSITORY_LIMITS.ACTIVITY_STEP_MAX),
    },
    safetyLevel: meta.safetyLevel,
    adaptationsAndBoundaries: meta.adaptationsAndBoundaries
      .trim()
      .slice(0, REPOSITORY_LIMITS.ADAPTATIONS_MAX),
    source: {
      type: meta.source.type,
      author: meta.source.author.trim().slice(0, REPOSITORY_LIMITS.AUTHOR_MAX),
      url: meta.source.url.trim().slice(0, REPOSITORY_LIMITS.URL_MAX),
      linkHealthy: Boolean(meta.source.linkHealthy),
    },
    reviewDueAt: meta.reviewDueAt.trim(),
    updatedByUid: user.uid,
    updatedByName: clampDisplayName(user.displayName || user.email?.split('@')[0]),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        itemId: safeItemId,
        ...basePayload,
        usageCount: Math.max(0, Math.round(meta.usageCount)),
        usefulnessVotes: Math.max(0, Math.round(meta.usefulnessVotes)),
        createdAt: serverTimestamp(),
      });
    } else if (isSuperAdminRole) {
      await updateDoc(ref, {
        ...basePayload,
        usageCount: Math.max(0, Math.round(meta.usageCount)),
        usefulnessVotes: Math.max(0, Math.round(meta.usefulnessVotes)),
      });
    } else {
      await updateDoc(ref, basePayload);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `repositoryMetadata/${safeItemId}`);
  }
}

export async function saveKnowledgeEdge(
  user: User,
  canVerify: boolean,
  input: {
    edgeId?: string;
    fromId: string;
    toId: string;
    relationLabelHe: string;
    relationLabelAr: string;
    relationLabelEn: string;
    layerFocus: PedagogicalLayerId;
    evidenceUrl: string;
    status: EdgeStatus;
  },
): Promise<string> {
  const fromId = sanitizeBackofficeId(input.fromId);
  const toId = sanitizeBackofficeId(input.toId);
  if (fromId === toId) {
    throw new Error('לא ניתן ליצור קשר בין פריט לעצמו.');
  }
  const cleanHe = input.relationLabelHe.trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX);
  if (!cleanHe) {
    throw new Error('יש להזין תיאור קשר בעברית.');
  }
  const cleanUrl = input.evidenceUrl.trim().slice(0, REPOSITORY_LIMITS.URL_MAX);
  if (!isValidHttpOrDoiUrl(cleanUrl)) {
    throw new Error('קישור ראיות אינו תקין.');
  }
  const edgeId = input.edgeId
    ? sanitizeBackofficeId(input.edgeId)
    : sanitizeBackofficeId(`edge_${fromId}_${toId}_${Date.now().toString(36)}`);
  const targetStatus: EdgeStatus = canVerify ? input.status : 'proposed';
  const ref = doc(db, 'knowledgeEdges', edgeId);

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        edgeId,
        fromId,
        toId,
        relationLabelHe: cleanHe,
        relationLabelAr: input.relationLabelAr.trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX),
        relationLabelEn: input.relationLabelEn.trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX),
        layerFocus: input.layerFocus,
        evidenceUrl: cleanUrl,
        status: targetStatus,
        createdByUid: user.uid,
        verifiedByUid: targetStatus === 'verified' && canVerify ? user.uid : '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else if (canVerify) {
      await updateDoc(ref, {
        relationLabelHe: cleanHe,
        relationLabelAr: input.relationLabelAr.trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX),
        relationLabelEn: input.relationLabelEn.trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX),
        layerFocus: input.layerFocus,
        evidenceUrl: cleanUrl,
        status: targetStatus,
        verifiedByUid: user.uid,
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        relationLabelHe: cleanHe,
        relationLabelAr: input.relationLabelAr.trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX),
        relationLabelEn: input.relationLabelEn.trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX),
        layerFocus: input.layerFocus,
        evidenceUrl: cleanUrl,
        updatedAt: serverTimestamp(),
      });
    }
    return edgeId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `knowledgeEdges/${edgeId}`);
  }
}

export async function updateKnowledgeEdgeStatus(
  user: User,
  edgeId: string,
  status: EdgeStatus,
): Promise<void> {
  const safeId = sanitizeBackofficeId(edgeId);
  try {
    await updateDoc(doc(db, 'knowledgeEdges', safeId), {
      status,
      verifiedByUid: user.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `knowledgeEdges/${safeId}`);
  }
}

export async function deleteKnowledgeEdge(edgeId: string): Promise<void> {
  const safeId = sanitizeBackofficeId(edgeId);
  try {
    await deleteDoc(doc(db, 'knowledgeEdges', safeId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `knowledgeEdges/${safeId}`);
  }
}

export async function saveRepositoryQueryRule(
  user: User,
  input: {
    ruleId?: string;
    title: string;
    expression: string;
    layerScope: PedagogicalLayerId | 'all';
    communityScope: string;
    active: boolean;
  },
): Promise<string> {
  const title = input.title.trim().slice(0, REPOSITORY_LIMITS.TITLE_MAX);
  const expression = input.expression.trim().slice(0, REPOSITORY_LIMITS.EXPRESSION_MAX);
  if (!title || !expression) {
    throw new Error('יש להזין כותרת וביטוי חיפוש.');
  }
  const ruleId = input.ruleId
    ? sanitizeBackofficeId(input.ruleId)
    : sanitizeBackofficeId(`rule_${Date.now().toString(36)}`);
  const ref = doc(db, 'repositoryQueryRules', ruleId);

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ruleId,
        title,
        expression,
        layerScope: input.layerScope,
        communityScope: input.communityScope.slice(0, 40) || 'all',
        active: Boolean(input.active),
        updatedByUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        title,
        expression,
        layerScope: input.layerScope,
        communityScope: input.communityScope.slice(0, 40) || 'all',
        active: Boolean(input.active),
        updatedByUid: user.uid,
        updatedAt: serverTimestamp(),
      });
    }
    return ruleId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `repositoryQueryRules/${ruleId}`);
  }
}

export async function deleteRepositoryQueryRule(ruleId: string): Promise<void> {
  const safeId = sanitizeBackofficeId(ruleId);
  try {
    await deleteDoc(doc(db, 'repositoryQueryRules', safeId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `repositoryQueryRules/${safeId}`);
  }
}

/**
 * Decision 5: Import JSON v2.0 nodes ONLY as editorial recommendations / ai_drafts
 * and edges as proposed knowledgeEdges — never overwrites live publishedContent.
 */
export async function importRepositoryV2Batch(
  user: User,
  authorRole: BackofficeRole,
  report: RepositoryImportDryRunReport,
  options: {
    skipDuplicates: boolean;
    importEdges: boolean;
    importRules: boolean;
    canImportRules: boolean;
  },
): Promise<{ createdRecommendations: number; createdEdges: number; createdRules: number }> {
  const batch = writeBatch(db);
  const now = serverTimestamp();
  const authorName = clampDisplayName(user.displayName || user.email?.split('@')[0]);
  const stamp = Date.now().toString(36);
  let ops = 0;
  let createdRecommendations = 0;
  let createdEdges = 0;
  let createdRules = 0;

  for (let i = 0; i < report.nodes.length; i += 1) {
    const item = report.nodes[i];
    if (item.respectStatus === 'block') continue;
    if (options.skipDuplicates && item.duplicateReason) continue;
    if (ops >= REPOSITORY_LIMITS.MAX_BATCH_OPS) break;

    const recId = sanitizeBackofficeId(`imp_${item.sanitizedId}_${stamp}_${i}`);
    const suggested: Record<string, string> = {
      title: item.title.slice(0, 140),
      summary: item.summary.slice(0, 600),
    };
    if (item.reviewDueAt) suggested.reviewDueAt = item.reviewDueAt;
    if (item.safetyLevel) suggested.safetyLevel = item.safetyLevel;

    batch.set(doc(db, 'editorialRecommendations', recId), {
      recId,
      targetItemId: item.sanitizedId,
      draftId: '',
      kind: 'edit_suggestion',
      primaryLayer: item.primaryLayer,
      communityId: item.communityId.slice(0, 40) || 'universal',
      contentType: item.contentType,
      languageCode: 'he',
      summary: `[v2.0 Import] ${item.title}: ${item.summary}`.slice(0, REPOSITORY_LIMITS.SUMMARY_MAX),
      suggestedChanges: suggested,
      evidenceUrl: item.evidenceUrl,
      evidenceBasis: item.evidenceBasis,
      status: item.importAsStatus,
      authorId: user.uid,
      authorName,
      authorRole,
      reviewedByUid: '',
      reviewNote: '',
      createdAt: now,
      updatedAt: now,
    });
    createdRecommendations += 1;
    ops += 1;
  }

  if (options.importEdges) {
    for (let i = 0; i < report.edges.length; i += 1) {
      const edge = report.edges[i];
      if (!edge.valid) continue;
      if (ops >= REPOSITORY_LIMITS.MAX_BATCH_OPS) break;

      const edgeId = sanitizeBackofficeId(`impedge_${edge.fromId}_${edge.toId}_${stamp}_${i}`);
      batch.set(doc(db, 'knowledgeEdges', edgeId), {
        edgeId,
        fromId: edge.fromId,
        toId: edge.toId,
        relationLabelHe: edge.relationLabelHe,
        relationLabelAr: edge.relationLabelAr,
        relationLabelEn: edge.relationLabelEn,
        layerFocus: edge.layerFocus,
        evidenceUrl: edge.evidenceUrl,
        status: 'proposed',
        createdByUid: user.uid,
        verifiedByUid: '',
        createdAt: now,
        updatedAt: now,
      });
      createdEdges += 1;
      ops += 1;
    }
  }

  if (options.importRules && options.canImportRules) {
    for (let i = 0; i < report.queryRules.length; i += 1) {
      const expr = report.queryRules[i].trim().slice(0, REPOSITORY_LIMITS.EXPRESSION_MAX);
      if (!expr) continue;
      if (ops >= REPOSITORY_LIMITS.MAX_BATCH_OPS) break;

      const ruleId = sanitizeBackofficeId(`imprule_${stamp}_${i}`);
      batch.set(doc(db, 'repositoryQueryRules', ruleId), {
        ruleId,
        title: `כלל מיובא #${i + 1}: ${expr.slice(0, 40)}`.slice(0, REPOSITORY_LIMITS.TITLE_MAX),
        expression: expr,
        layerScope: 'all',
        communityScope: 'all',
        active: true,
        updatedByUid: user.uid,
        createdAt: now,
        updatedAt: now,
      });
      createdRules += 1;
      ops += 1;
    }
  }

  if (ops === 0) {
    return { createdRecommendations: 0, createdEdges: 0, createdRules: 0 };
  }

  try {
    await batch.commit();
    return { createdRecommendations, createdEdges, createdRules };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'editorialRecommendations');
  }
}
