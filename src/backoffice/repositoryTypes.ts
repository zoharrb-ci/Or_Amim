import { evaluateRespectCheck } from '../game/respectCheck';
import type { LocalizedText } from '../types';
import {
  sanitizeBackofficeId,
  type BackofficeContentType,
  type BackofficeRole,
  type UnifiedBackofficeRecord,
} from './types';

// ------------------------------------------------------------------
// Canonical L1–L4 Layer IDs (Template v2.0 compatible) mapped to Or Amim
// ------------------------------------------------------------------
export type PedagogicalLayerId =
  | 'L1_Multidisciplinary'
  | 'L2_BodyOriented'
  | 'L3_Emotional'
  | 'L4_Meta_System';

export type EditorialLifecycleStatus =
  | 'ai_draft'
  | 'pending_review'
  | 'peer_approved'
  | 'editor_verified'
  | 'archived';

export type DirectedProcess = 'pedagogical' | 'research' | 'coaching';

export type SafetyLevel =
  | 'none_required'
  | 'trauma_informed_optional'
  | 'trauma_informed_verified';

export type EvidenceBasis = 'research_based' | 'field_tested' | 'ai_hypothesis';
export type IntensityLevel = 'low' | 'medium' | 'high';
export type PathwayStage = 'opening' | 'deepening' | 'integration';

export type RecommendationKind =
  | 'edit_suggestion'
  | 'peer_review'
  | 'field_note'
  | 'edge_proposal';

export type RecommendationStatus =
  | 'ai_draft'
  | 'open'
  | 'peer_approved'
  | 'accepted'
  | 'dismissed'
  | 'archived';

export type EdgeStatus = 'proposed' | 'verified' | 'archived';

export type EdgeRelationType =
  | 'supports_regulation_for'
  | 'prepares_for'
  | 'deepens_context'
  | 'bridges_traditions'
  | 'grounds_dialogue'
  | 'evidences_practice';

export type EdgeSequenceRole = 'before' | 'during' | 'after';

export type SourceKind = 'editorial' | 'academic' | 'community' | 'primary_text' | 'web';

// Synced verbatim with firebase-blueprint.json and firestore.rules
export const REPOSITORY_LIMITS = {
  ID_MAX: 128,
  SUMMARY_MAX: 1200,
  SHORT_TEXT_MAX: 240,
  URL_MAX: 400,
  AUTHOR_MAX: 160,
  ADAPTATIONS_MAX: 600,
  ACTIVITY_STEP_MAX: 500,
  REVIEW_NOTE_MAX: 400,
  EXPRESSION_MAX: 400,
  TITLE_MAX: 140,
  LABEL_MAX: 160,
  MAX_TAGS_PER_LAYER: 12,
  MAX_TAG_LEN: 60,
  MAX_ALIASES: 12,
  MAX_ALIAS_LEN: 80,
  MAX_PROCESSES: 3,
  MAX_SUGGESTED_CHANGES: 12,
  MAX_IMPORT_NODES: 60,
  MAX_IMPORT_EDGES: 80,
  MAX_IMPORT_RULES: 40,
  MAX_BATCH_OPS: 400,
  DATE_PATTERN: /^\d{4}-\d{2}-\d{2}$/,
  URL_PATTERN: /^(https?:\/\/[^\s]+|doi:10\.[^\s]+)$/i,
} as const;

export const ALL_LAYER_IDS: readonly PedagogicalLayerId[] = [
  'L1_Multidisciplinary',
  'L2_BodyOriented',
  'L3_Emotional',
  'L4_Meta_System',
] as const;

export const OR_AMIM_LAYERS: Record<
  PedagogicalLayerId,
  {
    id: PedagogicalLayerId;
    shortCode: 'L1' | 'L2' | 'L3' | 'L4';
    title: LocalizedText;
    subtitle: LocalizedText;
    requiresSafetyGate: boolean;
    accentClass: string;
  }
> = {
  L1_Multidisciplinary: {
    id: 'L1_Multidisciplinary',
    shortCode: 'L1',
    title: {
      he: 'מסורות, היסטוריה ושפה',
      ar: 'التقاليد والتاريخ واللغة',
      en: 'Traditions, History & Language',
    },
    subtitle: {
      he: 'יהדות, נצרות, אסלאם, קהילות המיעוט, מקורות, דמויות, שפה וסמלים תרבותיים',
      ar: 'اليهودية والمسيحية والإسلام ومجتمعات الأقليات والمصادر والشخصيات والرموز الثقافية',
      en: 'Judaism, Christianity, Islam, minority communities, sources, figures, language, and symbols',
    },
    requiresSafetyGate: false,
    accentClass: 'text-sky-300',
  },
  L2_BodyOriented: {
    id: 'L2_BodyOriented',
    shortCode: 'L2',
    title: {
      he: 'חוויה גופנית־חושית ותרגול רגוע',
      ar: 'تجربة جسدية حسية وممارسة هادئة',
      en: 'Embodied Practice & Calm Grounding',
    },
    subtitle: {
      he: 'נשימה, עיגון, קשב גופני, קצב המתנה, מיקוד ותנועה עדינה',
      ar: 'التنفس والتجذّر والإصغاء الجسدي ووتيرة الانتظار والتركيز والحركة اللطيفة',
      en: 'Breathing, grounding, somatic awareness, pacing, focus, and gentle movement',
    },
    requiresSafetyGate: true,
    accentClass: 'text-emerald-300',
  },
  L3_Emotional: {
    id: 'L3_Emotional',
    shortCode: 'L3',
    title: {
      he: 'קשר, אמפתיה ושיח בין־קהילתי',
      ar: 'العلاقة والتعاطف والحوار بين المجتمعات',
      en: 'Connection, Empathy & Dialogue',
    },
    subtitle: {
      he: 'כרטיסיות שיח, כבוד הדדי, ויסות משותף, תחושת שייכות ובטיחות רגשית',
      ar: 'بطاقات الحوار والاحترام المتبادل والتنظيم المشترك والشعور بالانتماء والأمان العاطفي',
      en: 'Dialogue cards, mutual respect, co-regulation, belonging, and emotional safety',
    },
    requiresSafetyGate: true,
    accentClass: 'text-amber-300',
  },
  L4_Meta_System: {
    id: 'L4_Meta_System',
    shortCode: 'L4',
    title: {
      he: 'מחקר, זיכרון מסורתי והובלה חינוכית',
      ar: 'البحث والذاكرة التراثية والقيادة التربوية',
      en: 'Research, Heritage Memory & Leadership',
    },
    subtitle: {
      he: 'ציר הזמן האחוד, שקיפות בין מסורת למחקר, ביסוס ראייתי, הנגשה והנחיה למורים',
      ar: 'الخط الزمني الموحّد والشفافية بين التراث والبحث والتوثيق العلمي والإرشاد للمعلمين',
      en: 'Unified timeline, tradition vs. research transparency, evidence basis, and educator guidance',
    },
    requiresSafetyGate: false,
    accentClass: 'text-violet-300',
  },
};

export const LIFECYCLE_STATUS_LABELS: Record<EditorialLifecycleStatus, LocalizedText> = {
  ai_draft: { he: 'טיוטת AI / מערכת', ar: 'مسودة ذكاء اصطناعي', en: 'AI / System Draft' },
  pending_review: { he: 'ממתין לביקורת עמיתים', ar: 'بانتظار مراجعة الأقران', en: 'Pending Peer Review' },
  peer_approved: { he: 'מאושר עמיתים', ar: 'معتمد من الأقران', en: 'Peer Approved' },
  editor_verified: { he: 'מאומת עורך / מנהל תחום', ar: 'موثّق من المحرّر', en: 'Editor Verified' },
  archived: { he: 'ארכיון', ar: 'أرشيف', en: 'Archived' },
};

export const DIRECTED_PROCESS_LABELS: Record<DirectedProcess, LocalizedText> = {
  pedagogical: { he: 'פדגוגי', ar: 'تربوي', en: 'Pedagogical' },
  research: { he: 'מחקרי', ar: 'بحثي', en: 'Research' },
  coaching: { he: 'אימוני / הנחייתי', ar: 'إرشادي / تدريبي', en: 'Coaching' },
};

export const SAFETY_LEVEL_LABELS: Record<SafetyLevel, LocalizedText> = {
  none_required: {
    he: 'ללא דרישת בטיחות גופנית מיוחדת',
    ar: 'لا يتطلب اشتراط سلامة جسدية خاص',
    en: 'No special somatic safety requirement',
  },
  trauma_informed_optional: {
    he: 'השתתפות מדורגת מותאמת (ממתין לאימות)',
    ar: 'مشاركة متدرجة ملائمة (بانتظار التوثيق)',
    en: 'Graduated opt-in (pending verification)',
  },
  trauma_informed_verified: {
    he: 'מאומת בטיחות גופנית־רגשית והסכמה מדעת',
    ar: 'موثّق للسلامة الجسدية والعاطفية والموافقة الواعية',
    en: 'Verified somatic-emotional safety & opt-in',
  },
};

export const EVIDENCE_BASIS_LABELS: Record<EvidenceBasis, LocalizedText> = {
  research_based: { he: 'מבוסס מחקר', ar: 'مستند إلى البحث', en: 'Research-based' },
  field_tested: { he: 'מבוסס ניסיון שדה', ar: 'مجرّب ميدانياً', en: 'Field-tested' },
  ai_hypothesis: { he: 'טיוטת השערה / AI', ar: 'مسودة فرضية / AI', en: 'AI Hypothesis Draft' },
};

export const INTENSITY_LABELS: Record<IntensityLevel, LocalizedText> = {
  low: { he: 'נמוכה (פתיחה מיידית)', ar: 'منخفضة (متاحة فوراً)', en: 'Low (Immediate)' },
  medium: { he: 'בינונית (תיאום ציפיות)', ar: 'متوسطة (تنسيق توقعات)', en: 'Medium (Set Expectations)' },
  high: { he: 'גבוהה (מוכנות ובטיחות)', ar: 'مرتفعة (جاهزية وسلامة)', en: 'High (Requires Safety)' },
};

export const PATHWAY_STAGE_LABELS: Record<PathwayStage, LocalizedText> = {
  opening: { he: '1. עיגון ופתיחה', ar: '1. تجذّر وبداية', en: '1. Opening & Grounding' },
  deepening: { he: '2. העמקה והרחבה', ar: '2. تعميق وتوسيع', en: '2. Deepening' },
  integration: { he: '3. הטמעה וקהילה', ar: '3. دمج ومجتمع', en: '3. Integration & Community' },
};

export const RECOMMENDATION_KIND_LABELS: Record<RecommendationKind, LocalizedText> = {
  edit_suggestion: { he: 'המלצת עריכה', ar: 'اقتراح تعديل', en: 'Edit Suggestion' },
  peer_review: { he: 'ביקורת עמיתים', ar: 'مراجعة أقران', en: 'Peer Review' },
  field_note: { he: 'הערת שדה', ar: 'ملاحظة ميدانية', en: 'Field Note' },
  edge_proposal: { he: 'הצעת קשר ידע', ar: 'اقتراح رابط معرفي', en: 'Edge Proposal' },
};

export const RECOMMENDATION_STATUS_LABELS: Record<RecommendationStatus, LocalizedText> = {
  ai_draft: { he: 'טיוטת AI', ar: 'مسودة AI', en: 'AI Draft' },
  open: { he: 'פתוחה לביקורת', ar: 'مفتوحة للمراجعة', en: 'Open' },
  peer_approved: { he: 'מאושרת עמיתים', ar: 'معتمدة من الأقران', en: 'Peer Approved' },
  accepted: { he: 'אומתה והתקבלה', ar: 'مقبولة وموثّقة', en: 'Accepted' },
  dismissed: { he: 'נדחתה', ar: 'مرفوضة', en: 'Dismissed' },
  archived: { he: 'ארכיון', ar: 'أرشيف', en: 'Archived' },
};

export const EDGE_STATUS_LABELS: Record<EdgeStatus, LocalizedText> = {
  proposed: { he: 'מוצע', ar: 'مقترح', en: 'Proposed' },
  verified: { he: 'מאומת', ar: 'موثّق', en: 'Verified' },
  archived: { he: 'ארכיון', ar: 'أرشيف', en: 'Archived' },
};

export const EDGE_RELATION_TYPE_LABELS: Record<EdgeRelationType, LocalizedText> = {
  supports_regulation_for: {
    he: 'תומך בוויסות',
    ar: 'يدعم التنظيم',
    en: 'Supports regulation',
  },
  prepares_for: {
    he: 'מכין לקראת',
    ar: 'يهيّئ لـ',
    en: 'Prepares for',
  },
  deepens_context: {
    he: 'מעמיק הקשר',
    ar: 'يعمّق السياق',
    en: 'Deepens context',
  },
  bridges_traditions: {
    he: 'מגשר בין מסורות',
    ar: 'يجسر بين التقاليد',
    en: 'Bridges traditions',
  },
  grounds_dialogue: {
    he: 'מעגן שיח',
    ar: 'يُرسّخ الحوار',
    en: 'Grounds dialogue',
  },
  evidences_practice: {
    he: 'מבסס פרקטיקה',
    ar: 'يوثّق الممارسة',
    en: 'Evidences practice',
  },
};

export const EDGE_SEQUENCE_ROLE_LABELS: Record<EdgeSequenceRole, LocalizedText> = {
  before: { he: 'לפני', ar: 'قبل', en: 'Before' },
  during: { he: 'תוך כדי', ar: 'أثناء', en: 'During' },
  after: { he: 'אחרי', ar: 'بعد', en: 'After' },
};

export interface RepositoryLayerTags {
  L1_multidisciplinary: string[];
  L2_body_oriented: string[];
  L3_emotional: string[];
  L4_meta_system: string[];
}

export interface RepositoryActivityPlan {
  opening: string;
  exploration: string;
  reflection: string;
}

export interface RepositoryAudience {
  ages: string;
  setting: string;
  groupSize: string;
}

export interface RepositorySourceMeta {
  type: SourceKind;
  author: string;
  url: string;
  linkHealthy: boolean;
}

export interface RepositoryMetadata {
  itemId: string;
  primaryLayer: PedagogicalLayerId;
  layers: RepositoryLayerTags;
  lifecycleStatus: EditorialLifecycleStatus;
  directedProcess: DirectedProcess[];
  evidenceBasis: EvidenceBasis;
  certaintyScore: number; // 0..100
  reliabilityScore: number; // 1..5
  intensityLevel: IntensityLevel;
  pathwayStage: PathwayStage;
  normalizedAliases: string[];
  audience: RepositoryAudience;
  durationMinutes: number;
  activityPlan: RepositoryActivityPlan;
  safetyLevel: SafetyLevel;
  adaptationsAndBoundaries: string;
  source: RepositorySourceMeta;
  reviewDueAt: string; // YYYY-MM-DD or ''
  usageCount: number;
  usefulnessVotes: number;
  updatedByUid: string;
  updatedByName: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ProposedEdgeSnippet {
  fromId: string;
  toId: string;
  relationLabelHe: string;
  relationLabelAr: string;
  relationLabelEn: string;
}

export interface EditorialRecommendation {
  recId: string;
  targetItemId: string;
  draftId: string;
  kind: RecommendationKind;
  primaryLayer: PedagogicalLayerId;
  communityId: string;
  contentType: BackofficeContentType;
  languageCode: string;
  summary: string;
  suggestedChanges: Record<string, string>;
  evidenceUrl: string;
  evidenceBasis: EvidenceBasis;
  proposedEdge?: ProposedEdgeSnippet;
  status: RecommendationStatus;
  authorId: string;
  authorName: string;
  authorRole: BackofficeRole;
  reviewedByUid: string;
  reviewNote: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface KnowledgeEdge {
  edgeId: string;
  fromId: string;
  toId: string;
  relationLabelHe: string;
  relationLabelAr: string;
  relationLabelEn: string;
  layerFocus: PedagogicalLayerId;
  evidenceUrl: string;
  status: EdgeStatus;
  createdByUid: string;
  verifiedByUid: string;
  createdAtMs: number;
  updatedAtMs: number;
  // Optional v2.1 multilayer semantics (derived client-side for legacy Firestore docs)
  relationType?: EdgeRelationType;
  isInterlayer?: boolean;
  weight?: number;
  sequenceRole?: EdgeSequenceRole;
}

export interface RepositoryQueryRule {
  ruleId: string;
  title: string;
  expression: string;
  layerScope: PedagogicalLayerId | 'all';
  communityScope: string; // 'all' or communityId
  active: boolean;
  updatedByUid: string;
  createdAtMs: number;
  updatedAtMs: number;
}

// ------------------------------------------------------------------
// Helpers & Safety Gates
// ------------------------------------------------------------------
export function defaultLayerForContentType(contentType: BackofficeContentType): PedagogicalLayerId {
  switch (contentType) {
    case 'concept':
      return 'L2_BodyOriented';
    case 'card':
      return 'L3_Emotional';
    case 'timeline':
      return 'L4_Meta_System';
    case 'source':
    case 'character':
    case 'mission':
    default:
      return 'L1_Multidisciplinary';
  }
}

export function createDefaultMetadata(
  itemId: string,
  contentType: BackofficeContentType,
): RepositoryMetadata {
  const primaryLayer = defaultLayerForContentType(contentType);
  const nextYear = new Date();
  nextYear.setUTCFullYear(nextYear.getUTCFullYear() + 1);
  return {
    itemId,
    primaryLayer,
    layers: {
      L1_multidisciplinary: [],
      L2_body_oriented: [],
      L3_emotional: [],
      L4_meta_system: [],
    },
    lifecycleStatus: 'pending_review',
    directedProcess: ['pedagogical'],
    evidenceBasis: 'field_tested',
    certaintyScore: 80,
    reliabilityScore: 4,
    intensityLevel: 'low',
    pathwayStage: 'opening',
    normalizedAliases: [],
    audience: { ages: '7-18', setting: 'כיתה או מפגש קבוצתי', groupSize: 'פרטני או קבוצה' },
    durationMinutes: 15,
    activityPlan: { opening: '', exploration: '', reflection: '' },
    safetyLevel: OR_AMIM_LAYERS[primaryLayer].requiresSafetyGate
      ? 'trauma_informed_optional'
      : 'none_required',
    adaptationsAndBoundaries: '',
    source: { type: 'editorial', author: '', url: '', linkHealthy: true },
    reviewDueAt: nextYear.toISOString().slice(0, 10),
    usageCount: 0,
    usefulnessVotes: 0,
    updatedByUid: '',
    updatedByName: '',
    createdAtMs: Date.now(),
    updatedAtMs: Date.now(),
  };
}

export function isValidHttpOrDoiUrl(url: string): boolean {
  const clean = url.trim();
  if (!clean) return true;
  if (clean.length > REPOSITORY_LIMITS.URL_MAX) return false;
  return REPOSITORY_LIMITS.URL_PATTERN.test(clean);
}

export function isValidIsoDateString(dateStr: string): boolean {
  const clean = dateStr.trim();
  if (!clean) return true;
  return REPOSITORY_LIMITS.DATE_PATTERN.test(clean);
}

export function normalizeAlias(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[\u0591-\u05C7]/g, '') // strip Hebrew niqqud for dedup matching
    .replace(/\s+/g, ' ')
    .slice(0, REPOSITORY_LIMITS.MAX_ALIAS_LEN);
}

export function parseCommaList(raw: string, maxItems: number, maxLen: number): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(/[,;\n]/)) {
    const clean = part.trim().slice(0, maxLen);
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(clean);
    if (out.length >= maxItems) break;
  }
  return out;
}

export function isReviewOverdue(reviewDueAt: string, nowDateIso?: string): boolean {
  if (!reviewDueAt || !REPOSITORY_LIMITS.DATE_PATTERN.test(reviewDueAt)) return false;
  const today = nowDateIso ?? new Date().toISOString().slice(0, 10);
  return reviewDueAt < today;
}

export function isReviewDueSoon(
  reviewDueAt: string,
  windowDays = 30,
  nowMs?: number,
): boolean {
  if (!reviewDueAt || !REPOSITORY_LIMITS.DATE_PATTERN.test(reviewDueAt)) return false;
  const now = nowMs ?? Date.now();
  const dueMs = Date.parse(`${reviewDueAt}T00:00:00Z`);
  if (!Number.isFinite(dueMs)) return false;
  const diffDays = (dueMs - now) / (24 * 60 * 60 * 1000);
  return diffDays >= 0 && diffDays <= windowDays;
}

export function hasEvidenceSource(meta?: RepositoryMetadata): boolean {
  return Boolean(meta?.source.url && meta.source.url.trim().length > 0 && meta.source.linkHealthy);
}

/**
 * Enforces Decision 4: Items with primaryLayer L2 or L3 cannot transition to editor_verified
 * unless safetyLevel is 'trauma_informed_verified' (or 'none_required' with explicit note).
 */
export function validateL2L3SafetyGate(
  primaryLayer: PedagogicalLayerId,
  lifecycleStatus: EditorialLifecycleStatus,
  safetyLevel: SafetyLevel,
  adaptationsAndBoundaries: string,
): { ok: boolean; reason?: LocalizedText } {
  if (lifecycleStatus !== 'editor_verified') return { ok: true };
  if (!OR_AMIM_LAYERS[primaryLayer].requiresSafetyGate) return { ok: true };
  if (safetyLevel === 'trauma_informed_verified') return { ok: true };
  if (safetyLevel === 'none_required' && adaptationsAndBoundaries.trim().length >= 8) {
    return { ok: true };
  }
  return {
    ok: false,
    reason: {
      he: 'חסימת בטיחות L2/L3: כדי לאמת פריט בשכבה גופנית או רגשית, יש לסמן "מאומת בטיחות גופנית־רגשית והסכמה מדעת" (או "ללא דרישה" עם נימוק מפורש של מנהל תחום).',
      ar: 'قفل السلامة L2/L3: لتوثيق عنصر في الطبقة الجسدية أو العاطفية يجب اعتماد السلامة الجسدية والعاطفية (أو تبرير واضح من مدير المجال).',
      en: 'L2/L3 Safety Gate: to mark an embodied or emotional item as editor_verified, set safetyLevel to trauma_informed_verified (or none_required with an explicit rationale).',
    },
  };
}

export interface NormalizedEdgeSemantics {
  relationType: EdgeRelationType;
  isInterlayer: boolean;
  weight: number;
  sequenceRole: EdgeSequenceRole;
}

/**
 * Infers multilayer edge semantics safely for legacy Firestore edges without
 * modifying stored documents or requiring Firestore rules changes.
 */
export function normalizeKnowledgeEdgeSemantics(
  edge: Pick<
    KnowledgeEdge,
    | 'layerFocus'
    | 'relationLabelHe'
    | 'relationLabelEn'
    | 'evidenceUrl'
    | 'status'
    | 'relationType'
    | 'isInterlayer'
    | 'weight'
    | 'sequenceRole'
  >,
  fromLayer?: PedagogicalLayerId,
  toLayer?: PedagogicalLayerId,
): NormalizedEdgeSemantics {
  const combinedLabel = `${edge.relationLabelHe} ${edge.relationLabelEn}`.toLowerCase();

  let relationType: EdgeRelationType;
  if (edge.relationType) {
    relationType = edge.relationType;
  } else if (edge.layerFocus === 'L2_BodyOriented' || /וויסות|ויסות|נשימ|גופנ|regulat|breath|somatic/.test(combinedLabel)) {
    relationType = 'supports_regulation_for';
  } else if (edge.layerFocus === 'L3_Emotional' || /שיח|הקשב|אמפת|dialogue|empath|listen/.test(combinedLabel)) {
    relationType = 'grounds_dialogue';
  } else if (edge.layerFocus === 'L4_Meta_System' || /מקור|מחקר|ראי|ציר זמן|source|evidence|timeline/.test(combinedLabel)) {
    relationType = 'evidences_practice';
  } else if (/גשר|מסור|קהיל|bridge|tradition|communit/.test(combinedLabel)) {
    relationType = 'bridges_traditions';
  } else if (/לפני|מכין|פתיח|prepare|before|opening/.test(combinedLabel)) {
    relationType = 'prepares_for';
  } else {
    relationType = 'deepens_context';
  }

  const isInterlayer =
    typeof edge.isInterlayer === 'boolean'
      ? edge.isInterlayer
      : fromLayer && toLayer
        ? fromLayer !== toLayer
        : edge.layerFocus === 'L2_BodyOriented' || edge.layerFocus === 'L3_Emotional';

  const rawWeight =
    typeof edge.weight === 'number' && Number.isFinite(edge.weight)
      ? edge.weight
      : edge.status === 'verified'
        ? edge.evidenceUrl.trim().length > 0
          ? 0.9
          : 0.78
        : edge.status === 'archived'
          ? 0.25
          : 0.55;
  const weight = Math.max(0.1, Math.min(1, Number(rawWeight.toFixed(2))));

  const sequenceRole: EdgeSequenceRole =
    edge.sequenceRole ??
    (relationType === 'prepares_for' || relationType === 'supports_regulation_for'
      ? 'before'
      : relationType === 'grounds_dialogue'
        ? 'during'
        : 'after');

  return { relationType, isInterlayer, weight, sequenceRole };
}

// ------------------------------------------------------------------
// Query Rules Evaluator (AND / OR / Quoted Phrases)
// ------------------------------------------------------------------
export function evaluateQueryRuleOnItem(
  rule: Pick<RepositoryQueryRule, 'expression' | 'layerScope' | 'communityScope' | 'active'>,
  record: UnifiedBackofficeRecord,
  meta?: RepositoryMetadata,
): boolean {
  if (!rule.active) return false;
  if (rule.layerScope !== 'all') {
    const itemLayer = meta?.primaryLayer ?? defaultLayerForContentType(record.contentType);
    if (itemLayer !== rule.layerScope) return false;
  }
  if (rule.communityScope && rule.communityScope !== 'all' && record.communityId !== rule.communityScope) {
    return false;
  }

  const expr = rule.expression.trim();
  if (!expr) return true;

  const haystackParts: string[] = [
    record.itemId,
    record.communityId,
    record.contentType,
    ...Object.values(record.mergedTranslations).flatMap((m) => Object.values(m)),
  ];
  if (meta) {
    haystackParts.push(
      meta.primaryLayer,
      meta.evidenceBasis,
      meta.safetyLevel,
      meta.pathwayStage,
      meta.source.author,
      meta.source.url,
      meta.adaptationsAndBoundaries,
      ...meta.normalizedAliases,
      ...meta.layers.L1_multidisciplinary,
      ...meta.layers.L2_body_oriented,
      ...meta.layers.L3_emotional,
      ...meta.layers.L4_meta_system,
    );
  }
  const haystack = haystackParts.join(' ').toLowerCase();

  // Split OR groups first, then require all AND tokens inside at least one group
  const orGroups = expr
    .split(/\s+OR\s+/i)
    .map((g) => g.trim())
    .filter(Boolean);
  if (orGroups.length === 0) return true;

  return orGroups.some((group) => {
    const andTerms = group
      .split(/\s+AND\s+/i)
      .map((t) => t.trim().replace(/^["'()]+|["'()]+$/g, '').toLowerCase())
      .filter(Boolean);
    return andTerms.every((term) => haystack.includes(term));
  });
}

// ------------------------------------------------------------------
// Pedagogical Repository v2.0 JSON Serializer & Dry-Run Importer
// ------------------------------------------------------------------
export interface RepositoryV2Node {
  id: string;
  title: string;
  englishTerm?: string;
  primaryLayer: PedagogicalLayerId;
  status: EditorialLifecycleStatus;
  directedProcess: DirectedProcess[];
  evidenceBasis: EvidenceBasis;
  certaintyScore: number;
  intensityLevel: IntensityLevel;
  pathwayStage: PathwayStage;
  normalizedAliases: string[];
  reviewDueAt: string;
  audience: RepositoryAudience;
  durationMinutes: number;
  layers: RepositoryLayerTags;
  summary: string;
  activityPlan: RepositoryActivityPlan;
  safetyLevel: SafetyLevel;
  adaptationsAndBoundaries: string;
  source: RepositorySourceMeta;
  reliabilityScore: number;
  usageCount: number;
  usefulnessVotes: number;
  updatedAt: string;
  contentType?: BackofficeContentType;
  communityId?: string;
  fieldNotes: string[];
  peerReviews: string[];
}

export interface RepositoryV2Edge {
  fromId: string;
  toId: string;
  relationLabelHe: string;
  relationLabelAr?: string;
  relationLabelEn?: string;
  layerFocus?: PedagogicalLayerId;
  evidenceUrl?: string;
  status?: EdgeStatus;
  relationType?: EdgeRelationType;
  isInterlayer?: boolean;
  weight?: number;
  sequenceRole?: EdgeSequenceRole;
}

export interface PedagogicalRepositoryV2Payload {
  format: 'dynamic-pedagogical-repository';
  schemaVersion: '2.0';
  exportedAt: string;
  exportMode: 'template' | 'full';
  appName: string;
  schema: {
    layers: Record<PedagogicalLayerId, { shortCode: string; titleHe: string; subtitleHe: string }>;
    editorialStatuses: Record<EditorialLifecycleStatus, string>;
    directedProcesses: Record<DirectedProcess, string>;
    safetyLevels: Record<SafetyLevel, string>;
    evidenceBases: Record<EvidenceBasis, string>;
    intensityLevels: Record<IntensityLevel, string>;
    pathwayStages: Record<PathwayStage, string>;
    roles: Record<string, { titleHe: string; permissionsHe: string }>;
    requiredNodeFields: string[];
    requiredEdgeFields: string[];
  };
  data: {
    nodes: RepositoryV2Node[];
    edges: RepositoryV2Edge[];
    queryRules: string[];
  };
}

export function buildRepositoryV2Payload(
  mode: 'template' | 'full',
  params?: {
    records?: UnifiedBackofficeRecord[];
    metadataById?: Record<string, RepositoryMetadata>;
    edges?: KnowledgeEdge[];
    queryRules?: RepositoryQueryRule[];
  },
): PedagogicalRepositoryV2Payload {
  const today = new Date().toISOString().slice(0, 10);
  const nextYear = `${new Date().getUTCFullYear() + 1}-${today.slice(5)}`;

  const schema: PedagogicalRepositoryV2Payload['schema'] = {
    layers: {
      L1_Multidisciplinary: {
        shortCode: 'L1',
        titleHe: OR_AMIM_LAYERS.L1_Multidisciplinary.title.he,
        subtitleHe: OR_AMIM_LAYERS.L1_Multidisciplinary.subtitle.he,
      },
      L2_BodyOriented: {
        shortCode: 'L2',
        titleHe: OR_AMIM_LAYERS.L2_BodyOriented.title.he,
        subtitleHe: OR_AMIM_LAYERS.L2_BodyOriented.subtitle.he,
      },
      L3_Emotional: {
        shortCode: 'L3',
        titleHe: OR_AMIM_LAYERS.L3_Emotional.title.he,
        subtitleHe: OR_AMIM_LAYERS.L3_Emotional.subtitle.he,
      },
      L4_Meta_System: {
        shortCode: 'L4',
        titleHe: OR_AMIM_LAYERS.L4_Meta_System.title.he,
        subtitleHe: OR_AMIM_LAYERS.L4_Meta_System.subtitle.he,
      },
    },
    editorialStatuses: {
      ai_draft: LIFECYCLE_STATUS_LABELS.ai_draft.he,
      pending_review: LIFECYCLE_STATUS_LABELS.pending_review.he,
      peer_approved: LIFECYCLE_STATUS_LABELS.peer_approved.he,
      editor_verified: LIFECYCLE_STATUS_LABELS.editor_verified.he,
      archived: LIFECYCLE_STATUS_LABELS.archived.he,
    },
    directedProcesses: {
      pedagogical: DIRECTED_PROCESS_LABELS.pedagogical.he,
      research: DIRECTED_PROCESS_LABELS.research.he,
      coaching: DIRECTED_PROCESS_LABELS.coaching.he,
    },
    safetyLevels: {
      none_required: SAFETY_LEVEL_LABELS.none_required.he,
      trauma_informed_optional: SAFETY_LEVEL_LABELS.trauma_informed_optional.he,
      trauma_informed_verified: SAFETY_LEVEL_LABELS.trauma_informed_verified.he,
    },
    evidenceBases: {
      research_based: EVIDENCE_BASIS_LABELS.research_based.he,
      field_tested: EVIDENCE_BASIS_LABELS.field_tested.he,
      ai_hypothesis: EVIDENCE_BASIS_LABELS.ai_hypothesis.he,
    },
    intensityLevels: {
      low: INTENSITY_LABELS.low.he,
      medium: INTENSITY_LABELS.medium.he,
      high: INTENSITY_LABELS.high.he,
    },
    pathwayStages: {
      opening: PATHWAY_STAGE_LABELS.opening.he,
      deepening: PATHWAY_STAGE_LABELS.deepening.he,
      integration: PATHWAY_STAGE_LABELS.integration.he,
    },
    roles: {
      reader: {
        titleHe: 'קורא/ת (לומד/ת)',
        permissionsHe: 'חיפוש לפי שכבה/גיל/זמן, צפייה בתכנים מאומתים',
      },
      peer: {
        titleHe: 'עמית/ה (קהילה)',
        permissionsHe: 'המלצות עריכה, הערות שדה, ביקורת עמיתים והצעות קישור',
      },
      editor: {
        titleHe: 'עורך/ת תוכן',
        permissionsHe: 'כתיבה ותרגום טיוטות בתחום השפה וסוגי התוכן המורשים',
      },
      reviewer: {
        titleHe: 'מבקר/ת ומפרסם/ת',
        permissionsHe: 'אישור ופרסום טיוטות בתחום השפה וסוגי התוכן המורשים',
      },
      domain_manager: {
        titleHe: 'מנהל/ת תחום (קהילה ונושאים)',
        permissionsHe: 'אימות בטיחות L2/L3, קשרי ידע, קידום המלצות וניהול תאריכי ריענון',
      },
      super_admin: {
        titleHe: 'מנהל/ת־על',
        permissionsHe: 'ניהול צוות, שפות, חוקי חיפוש וייבוא/ייצוא מלא',
      },
    },
    requiredNodeFields: ['id', 'title', 'primaryLayer', 'summary'],
    requiredEdgeFields: ['fromId', 'toId', 'relationLabelHe'],
  };

  if (mode === 'template') {
    return {
      format: 'dynamic-pedagogical-repository',
      schemaVersion: '2.0',
      exportedAt: new Date().toISOString(),
      exportMode: 'template',
      appName: 'אור עמים — מאגר פדגוגי דינאמי רב־שכבתי (תבנית נקייה)',
      schema,
      data: {
        nodes: [
          {
            id: 'EXAMPLE-L1-2026-001',
            title: 'שם מושג לדוגמה (להחלפה)',
            englishTerm: 'Example Concept Title',
            primaryLayer: 'L1_Multidisciplinary',
            status: 'pending_review',
            directedProcess: ['pedagogical'],
            evidenceBasis: 'field_tested',
            certaintyScore: 80,
            intensityLevel: 'low',
            pathwayStage: 'opening',
            normalizedAliases: ['מונח נרדף ראשון', 'מונח נרדף שני'],
            reviewDueAt: nextYear,
            audience: {
              ages: '7-18',
              setting: 'כיתה או מפגש קבוצתי',
              groupSize: 'פרטני או קבוצה',
            },
            durationMinutes: 15,
            layers: {
              L1_multidisciplinary: ['מסורת', 'שפה'],
              L2_body_oriented: ['נשימה'],
              L3_emotional: ['כבוד הדדי'],
              L4_meta_system: ['ציר הזמן'],
            },
            summary: 'תיאור תמציתי של המושג (עד 3 שורות) המסביר את הקשרו לשכבות אור עמים.',
            activityPlan: {
              opening: 'עיגון קצר (3 דק׳): נשימה ומיקוד.',
              exploration: 'חקירה והתנסות (8 דק׳): מפגש עם המקור.',
              reflection: 'שיתוף וסיכום (4 דק׳): שאלה פתוחה לשיח.',
            },
            safetyLevel: 'trauma_informed_optional',
            adaptationsAndBoundaries: 'השתתפות מדורגת, בחירה חופשית ושמירת גבולות קהילה.',
            source: {
              type: 'editorial',
              author: 'צוות אור עמים',
              url: 'https://example.org/source-doi',
              linkHealthy: true,
            },
            reliabilityScore: 4,
            usageCount: 0,
            usefulnessVotes: 0,
            updatedAt: today,
            contentType: 'concept',
            communityId: 'universal',
            fieldNotes: [],
            peerReviews: [],
          },
        ],
        edges: [],
        queryRules: [
          '"הקשבה" AND "נשימה"',
          '"ציר הזמן" AND "research_based"',
        ],
      },
    };
  }

  const records = params?.records ?? [];
  const metadataById = params?.metadataById ?? {};
  const edges = params?.edges ?? [];
  const queryRules = params?.queryRules ?? [];

  const nodes: RepositoryV2Node[] = records.map((rec) => {
    const meta = metadataById[rec.itemId] ?? createDefaultMetadata(rec.itemId, rec.contentType);
    const heFields = rec.mergedTranslations.he ?? {};
    const enFields = rec.mergedTranslations.en ?? {};
    const title =
      heFields.title || heFields.name || enFields.title || enFields.name || rec.itemId;
    const englishTerm = enFields.title || enFields.name || '';
    const summary =
      heFields.summaryExplorer ||
      heFields.descriptionExplorer ||
      heFields.description ||
      heFields.storyExplorer ||
      heFields.bodyCue ||
      enFields.summaryExplorer ||
      enFields.description ||
      '';

    return {
      id: rec.itemId,
      title: title.slice(0, 140),
      englishTerm: englishTerm.slice(0, 140),
      primaryLayer: meta.primaryLayer,
      status: meta.lifecycleStatus,
      directedProcess: meta.directedProcess,
      evidenceBasis: meta.evidenceBasis,
      certaintyScore: meta.certaintyScore,
      intensityLevel: meta.intensityLevel,
      pathwayStage: meta.pathwayStage,
      normalizedAliases: meta.normalizedAliases,
      reviewDueAt: meta.reviewDueAt,
      audience: meta.audience,
      durationMinutes: meta.durationMinutes,
      layers: meta.layers,
      summary: summary.slice(0, REPOSITORY_LIMITS.SUMMARY_MAX),
      activityPlan: meta.activityPlan,
      safetyLevel: meta.safetyLevel,
      adaptationsAndBoundaries: meta.adaptationsAndBoundaries,
      source: meta.source,
      reliabilityScore: meta.reliabilityScore,
      usageCount: meta.usageCount,
      usefulnessVotes: meta.usefulnessVotes,
      updatedAt: new Date(meta.updatedAtMs || Date.now()).toISOString().slice(0, 10),
      contentType: rec.contentType,
      communityId: rec.communityId,
      fieldNotes: [],
      peerReviews: [],
    };
  });

  const exportEdges: RepositoryV2Edge[] = edges.map((e) => ({
    fromId: e.fromId,
    toId: e.toId,
    relationLabelHe: e.relationLabelHe,
    relationLabelAr: e.relationLabelAr,
    relationLabelEn: e.relationLabelEn,
    layerFocus: e.layerFocus,
    evidenceUrl: e.evidenceUrl,
    status: e.status,
  }));

  return {
    format: 'dynamic-pedagogical-repository',
    schemaVersion: '2.0',
    exportedAt: new Date().toISOString(),
    exportMode: 'full',
    appName: 'אור עמים — מאגר פדגוגי דינאמי רב־שכבתי',
    schema,
    data: {
      nodes,
      edges: exportEdges,
      queryRules: queryRules.filter((r) => r.active).map((r) => r.expression),
    },
  };
}

export interface ImportNodePreview {
  rawId: string;
  sanitizedId: string;
  title: string;
  primaryLayer: PedagogicalLayerId;
  contentType: BackofficeContentType;
  communityId: string;
  summary: string;
  evidenceBasis: EvidenceBasis;
  evidenceUrl: string;
  safetyLevel: SafetyLevel;
  reviewDueAt: string;
  duplicateReason: 'id_match' | 'alias_match' | null;
  duplicateTargetId: string | null;
  respectStatus: 'ok' | 'warn' | 'block';
  respectMessage: string | null;
  safetyGateWarning: string | null;
  importAsStatus: 'ai_draft' | 'open';
  node: RepositoryV2Node;
}

export interface ImportEdgePreview {
  fromId: string;
  toId: string;
  relationLabelHe: string;
  relationLabelAr: string;
  relationLabelEn: string;
  layerFocus: PedagogicalLayerId;
  evidenceUrl: string;
  respectStatus: 'ok' | 'warn' | 'block';
  valid: boolean;
  issue: string | null;
}

export interface RepositoryImportDryRunReport {
  validSchema: boolean;
  schemaErrors: string[];
  nodes: ImportNodePreview[];
  edges: ImportEdgePreview[];
  queryRules: string[];
  counts: {
    totalNodes: number;
    newNodes: number;
    duplicateNodes: number;
    blockedNodes: number;
    warnedNodes: number;
    totalEdges: number;
    validEdges: number;
    totalRules: number;
  };
}

function coerceLayer(raw: unknown): PedagogicalLayerId {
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

function coerceContentType(raw: unknown): BackofficeContentType {
  if (
    raw === 'concept' ||
    raw === 'card' ||
    raw === 'source' ||
    raw === 'mission' ||
    raw === 'character' ||
    raw === 'timeline'
  ) {
    return raw;
  }
  return 'concept';
}

function coerceEvidenceBasis(raw: unknown): EvidenceBasis {
  if (raw === 'research_based' || raw === 'field_tested' || raw === 'ai_hypothesis') {
    return raw;
  }
  return 'field_tested';
}

function coerceSafetyLevel(raw: unknown): SafetyLevel {
  if (
    raw === 'none_required' ||
    raw === 'trauma_informed_optional' ||
    raw === 'trauma_informed_verified'
  ) {
    return raw;
  }
  return 'trauma_informed_optional';
}

export function evaluateRepositoryImportDryRun(
  rawJsonText: string,
  existingRecords: UnifiedBackofficeRecord[],
  existingMetadataById: Record<string, RepositoryMetadata>,
): RepositoryImportDryRunReport {
  const schemaErrors: string[] = [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJsonText);
  } catch {
    return {
      validSchema: false,
      schemaErrors: ['קובץ ה־JSON אינו תקין תחבירית (שגיאת פענוח).'],
      nodes: [],
      edges: [],
      queryRules: [],
      counts: {
        totalNodes: 0,
        newNodes: 0,
        duplicateNodes: 0,
        blockedNodes: 0,
        warnedNodes: 0,
        totalEdges: 0,
        validEdges: 0,
        totalRules: 0,
      },
    };
  }

  if (!parsed || typeof parsed !== 'object') {
    schemaErrors.push('מבנה הקובץ חייב להיות אובייקט JSON.');
  }
  const root = (parsed ?? {}) as Record<string, unknown>;
  if (root.format !== 'dynamic-pedagogical-repository') {
    schemaErrors.push('שדה format חייב להיות "dynamic-pedagogical-repository".');
  }
  if (root.schemaVersion !== '2.0') {
    schemaErrors.push('גרסת schemaVersion נתמכת היא "2.0" בלבד.');
  }
  const dataObj =
    root.data && typeof root.data === 'object' ? (root.data as Record<string, unknown>) : null;
  if (!dataObj) {
    schemaErrors.push('חסר מקטע data בקובץ הייבוא.');
  }

  if (schemaErrors.length > 0 || !dataObj) {
    return {
      validSchema: false,
      schemaErrors,
      nodes: [],
      edges: [],
      queryRules: [],
      counts: {
        totalNodes: 0,
        newNodes: 0,
        duplicateNodes: 0,
        blockedNodes: 0,
        warnedNodes: 0,
        totalEdges: 0,
        validEdges: 0,
        totalRules: 0,
      },
    };
  }

  // Build existing ID & alias lookup maps
  const existingIds = new Set<string>(existingRecords.map((r) => r.itemId.toLowerCase()));
  const aliasToId = new Map<string, string>();
  for (const r of existingRecords) {
    const heTitle = r.mergedTranslations.he?.title || r.mergedTranslations.he?.name || '';
    const enTitle = r.mergedTranslations.en?.title || r.mergedTranslations.en?.name || '';
    if (heTitle) aliasToId.set(normalizeAlias(heTitle), r.itemId);
    if (enTitle) aliasToId.set(normalizeAlias(enTitle), r.itemId);
    const meta = existingMetadataById[r.itemId];
    if (meta) {
      for (const a of meta.normalizedAliases) {
        const norm = normalizeAlias(a);
        if (norm) aliasToId.set(norm, r.itemId);
      }
    }
  }

  const rawNodes = Array.isArray(dataObj.nodes)
    ? dataObj.nodes.slice(0, REPOSITORY_LIMITS.MAX_IMPORT_NODES)
    : [];
  const rawEdges = Array.isArray(dataObj.edges)
    ? dataObj.edges.slice(0, REPOSITORY_LIMITS.MAX_IMPORT_EDGES)
    : [];
  const rawRules = Array.isArray(dataObj.queryRules)
    ? dataObj.queryRules
        .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
        .map((s) => s.trim().slice(0, REPOSITORY_LIMITS.EXPRESSION_MAX))
        .slice(0, REPOSITORY_LIMITS.MAX_IMPORT_RULES)
    : [];

  const nodes: ImportNodePreview[] = [];
  for (const item of rawNodes) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const rawId = String(obj.id ?? '').trim();
    const title = String(obj.title ?? '').trim().slice(0, REPOSITORY_LIMITS.TITLE_MAX);
    const summary = String(obj.summary ?? '').trim().slice(0, REPOSITORY_LIMITS.SUMMARY_MAX);
    if (!rawId || !title || !summary) {
      schemaErrors.push(`צומת חסר שדה חובה (id/title/summary): ${rawId || title || 'ללא מזהה'}`);
      continue;
    }

    const sanitizedId = sanitizeBackofficeId(rawId);
    const primaryLayer = coerceLayer(obj.primaryLayer);
    const contentType = coerceContentType(obj.contentType);
    const communityId = String(obj.communityId ?? 'universal').slice(0, 40) || 'universal';
    const evidenceBasis = coerceEvidenceBasis(obj.evidenceBasis);
    const safetyLevel = coerceSafetyLevel(obj.safetyLevel);
    const rawSource =
      obj.source && typeof obj.source === 'object' ? (obj.source as Record<string, unknown>) : {};
    const evidenceUrl = String(rawSource.url ?? '').trim().slice(0, REPOSITORY_LIMITS.URL_MAX);
    const reviewDueAt = isValidIsoDateString(String(obj.reviewDueAt ?? ''))
      ? String(obj.reviewDueAt ?? '').trim()
      : '';
    const aliases = Array.isArray(obj.normalizedAliases)
      ? obj.normalizedAliases.map((x) => String(x).trim()).filter(Boolean).slice(0, REPOSITORY_LIMITS.MAX_ALIASES)
      : [];

    // Duplicate detection by canonical ID first, then normalizedAliases/title
    let duplicateReason: 'id_match' | 'alias_match' | null = null;
    let duplicateTargetId: string | null = null;
    if (existingIds.has(sanitizedId.toLowerCase()) || existingIds.has(rawId.toLowerCase())) {
      duplicateReason = 'id_match';
      duplicateTargetId = sanitizedId;
    } else {
      const candidates = [title, String(obj.englishTerm ?? ''), ...aliases]
        .map(normalizeAlias)
        .filter(Boolean);
      for (const cand of candidates) {
        const hit = aliasToId.get(cand);
        if (hit) {
          duplicateReason = 'alias_match';
          duplicateTargetId = hit;
          break;
        }
      }
    }

    const respectRes = evaluateRespectCheck(
      [title, summary, String(obj.adaptationsAndBoundaries ?? '')].join(' '),
      'he',
      communityId === 'druze' ? 'nabi_shuayb_covenant' : 'temple_mount',
    );

    const safetyCheck = validateL2L3SafetyGate(
      primaryLayer,
      'editor_verified',
      safetyLevel,
      String(obj.adaptationsAndBoundaries ?? ''),
    );

    const normalizedNode: RepositoryV2Node = {
      id: sanitizedId,
      title,
      englishTerm: String(obj.englishTerm ?? '').slice(0, 140),
      primaryLayer,
      status: evidenceBasis === 'ai_hypothesis' ? 'ai_draft' : 'pending_review',
      directedProcess: Array.isArray(obj.directedProcess)
        ? (obj.directedProcess.filter(
            (p) => p === 'pedagogical' || p === 'research' || p === 'coaching',
          ) as DirectedProcess[]).slice(0, 3)
        : ['pedagogical'],
      evidenceBasis,
      certaintyScore: Math.max(0, Math.min(100, Number(obj.certaintyScore ?? 75) || 75)),
      intensityLevel:
        obj.intensityLevel === 'medium' || obj.intensityLevel === 'high'
          ? obj.intensityLevel
          : 'low',
      pathwayStage:
        obj.pathwayStage === 'deepening' || obj.pathwayStage === 'integration'
          ? obj.pathwayStage
          : 'opening',
      normalizedAliases: aliases,
      reviewDueAt,
      audience: {
        ages: String((obj.audience as Record<string, unknown> | undefined)?.ages ?? '7-18').slice(0, 80),
        setting: String((obj.audience as Record<string, unknown> | undefined)?.setting ?? '').slice(0, 120),
        groupSize: String((obj.audience as Record<string, unknown> | undefined)?.groupSize ?? '').slice(0, 80),
      },
      durationMinutes: Math.max(1, Math.min(240, Number(obj.durationMinutes ?? 15) || 15)),
      layers: {
        L1_multidisciplinary: Array.isArray((obj.layers as Record<string, unknown> | undefined)?.L1_multidisciplinary)
          ? ((obj.layers as Record<string, unknown>).L1_multidisciplinary as unknown[]).map(String).slice(0, REPOSITORY_LIMITS.MAX_TAGS_PER_LAYER)
          : [],
        L2_body_oriented: Array.isArray((obj.layers as Record<string, unknown> | undefined)?.L2_body_oriented)
          ? ((obj.layers as Record<string, unknown>).L2_body_oriented as unknown[]).map(String).slice(0, REPOSITORY_LIMITS.MAX_TAGS_PER_LAYER)
          : [],
        L3_emotional: Array.isArray((obj.layers as Record<string, unknown> | undefined)?.L3_emotional)
          ? ((obj.layers as Record<string, unknown>).L3_emotional as unknown[]).map(String).slice(0, REPOSITORY_LIMITS.MAX_TAGS_PER_LAYER)
          : [],
        L4_meta_system: Array.isArray((obj.layers as Record<string, unknown> | undefined)?.L4_meta_system)
          ? ((obj.layers as Record<string, unknown>).L4_meta_system as unknown[]).map(String).slice(0, REPOSITORY_LIMITS.MAX_TAGS_PER_LAYER)
          : [],
      },
      summary,
      activityPlan: {
        opening: String((obj.activityPlan as Record<string, unknown> | undefined)?.opening ?? '').slice(0, REPOSITORY_LIMITS.ACTIVITY_STEP_MAX),
        exploration: String((obj.activityPlan as Record<string, unknown> | undefined)?.exploration ?? '').slice(0, REPOSITORY_LIMITS.ACTIVITY_STEP_MAX),
        reflection: String((obj.activityPlan as Record<string, unknown> | undefined)?.reflection ?? '').slice(0, REPOSITORY_LIMITS.ACTIVITY_STEP_MAX),
      },
      safetyLevel,
      adaptationsAndBoundaries: String(obj.adaptationsAndBoundaries ?? '').slice(
        0,
        REPOSITORY_LIMITS.ADAPTATIONS_MAX,
      ),
      source: {
        type:
          rawSource.type === 'academic' ||
          rawSource.type === 'community' ||
          rawSource.type === 'primary_text' ||
          rawSource.type === 'web'
            ? rawSource.type
            : 'editorial',
        author: String(rawSource.author ?? '').slice(0, REPOSITORY_LIMITS.AUTHOR_MAX),
        url: isValidHttpOrDoiUrl(evidenceUrl) ? evidenceUrl : '',
        linkHealthy: Boolean(rawSource.linkHealthy ?? true),
      },
      reliabilityScore: Math.max(1, Math.min(5, Math.round(Number(obj.reliabilityScore ?? 4) || 4))),
      usageCount: 0,
      usefulnessVotes: 0,
      updatedAt: new Date().toISOString().slice(0, 10),
      contentType,
      communityId,
      fieldNotes: [],
      peerReviews: [],
    };

    nodes.push({
      rawId,
      sanitizedId,
      title,
      primaryLayer,
      contentType,
      communityId,
      summary,
      evidenceBasis,
      evidenceUrl: normalizedNode.source.url,
      safetyLevel,
      reviewDueAt,
      duplicateReason,
      duplicateTargetId,
      respectStatus: respectRes.status,
      respectMessage: respectRes.reason?.he ?? null,
      safetyGateWarning: safetyCheck.ok ? null : safetyCheck.reason?.he ?? null,
      importAsStatus: evidenceBasis === 'ai_hypothesis' ? 'ai_draft' : 'open',
      node: normalizedNode,
    });
  }

  const edges: ImportEdgePreview[] = rawEdges.map((edge) => {
    const obj = (edge && typeof edge === 'object' ? edge : {}) as Record<string, unknown>;
    const fromId = sanitizeBackofficeId(String(obj.fromId ?? ''));
    const toId = sanitizeBackofficeId(String(obj.toId ?? ''));
    const relationLabelHe = String(obj.relationLabelHe ?? '').trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX);
    const relationLabelAr = String(obj.relationLabelAr ?? '').trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX);
    const relationLabelEn = String(obj.relationLabelEn ?? '').trim().slice(0, REPOSITORY_LIMITS.LABEL_MAX);
    const evidenceUrl = String(obj.evidenceUrl ?? '').trim().slice(0, REPOSITORY_LIMITS.URL_MAX);
    const layerFocus = coerceLayer(obj.layerFocus);
    const respectRes = evaluateRespectCheck(`${relationLabelHe} ${relationLabelAr} ${relationLabelEn}`, 'he');

    let issue: string | null = null;
    if (!obj.fromId || !obj.toId || !relationLabelHe) {
      issue = 'חסר שדה חובה בקשר (fromId / toId / relationLabelHe).';
    } else if (fromId === toId) {
      issue = 'לא ניתן ליצור קשר עצמי (fromId == toId).';
    } else if (evidenceUrl && !isValidHttpOrDoiUrl(evidenceUrl)) {
      issue = 'קישור מקור אינו תקין (נדרש http(s):// או doi:).';
    } else if (respectRes.status === 'block') {
      issue = respectRes.reason?.he ?? 'RespectCheck חסם את הקשר.';
    }

    return {
      fromId,
      toId,
      relationLabelHe,
      relationLabelAr,
      relationLabelEn,
      layerFocus,
      evidenceUrl: isValidHttpOrDoiUrl(evidenceUrl) ? evidenceUrl : '',
      respectStatus: respectRes.status,
      valid: !issue,
      issue,
    };
  });

  return {
    validSchema: true,
    schemaErrors,
    nodes,
    edges,
    queryRules: rawRules,
    counts: {
      totalNodes: nodes.length,
      newNodes: nodes.filter((n) => !n.duplicateReason).length,
      duplicateNodes: nodes.filter((n) => Boolean(n.duplicateReason)).length,
      blockedNodes: nodes.filter((n) => n.respectStatus === 'block').length,
      warnedNodes: nodes.filter((n) => n.respectStatus === 'warn' || Boolean(n.safetyGateWarning)).length,
      totalEdges: edges.length,
      validEdges: edges.filter((e) => e.valid).length,
      totalRules: rawRules.length,
    },
  };
}
