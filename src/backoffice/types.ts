import type { CommunityId, LanguageCode, LocalizedText, TextDirection } from '../types';
import type { HallCommunityId, PlaceId, UniversalIdeaId } from '../data/contentMatrixTypes';

export type BackofficeRole = 'peer' | 'editor' | 'reviewer' | 'domain_manager' | 'super_admin';

export type BackofficeContentType =
  | 'concept'
  | 'card'
  | 'source'
  | 'mission'
  | 'character'
  | 'timeline';

export type EditorStatus = 'active' | 'suspended';
export type InviteStatus = 'invited' | 'claimed' | 'revoked';
export type RequestStatus = 'pending' | 'approved' | 'rejected';
export type DraftStatus = 'draft' | 'pending_review' | 'approved' | 'rejected';

// Verbatim validation boundaries synced with firebase-blueprint.json & firestore.rules
export const BACKOFFICE_LIMITS = {
  ID_MAX: 128,
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  LANG_CODE_MIN: 2,
  LANG_CODE_MAX: 12,
  LANG_CODE_PATTERN: /^[a-z]{2,8}(-[a-zA-Z0-9]{2,4})?$/,
  EMAIL_MIN: 5,
  EMAIL_MAX: 160,
  EMAIL_PATTERN: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
  HEX_PATTERN: /^#[0-9a-fA-F]{3,8}$/,
  DISPLAY_NAME_MAX: 80,
  AFFILIATION_MAX: 120,
  NOTE_MAX: 300,
  BIO_NOTE_MAX: 500,
  CHANGE_SUMMARY_MAX: 300,
  REVIEW_NOTE_MAX: 400,
  LANG_NAME_MAX: 60,
  LANG_SHORT_MAX: 8,
  MAX_LANGUAGES: 20,
  MAX_CONTENT_TYPES: 6,
  MAX_COMMUNITIES: 10,
  MAX_LAYERS: 4,
  MAX_IDEAS: 7,
  MAX_FIELDS: 20,
  FIELD_TEXT_MAX: 1800,
} as const;

export const ALL_CONTENT_TYPES: readonly BackofficeContentType[] = [
  'concept',
  'card',
  'source',
  'mission',
  'character',
  'timeline',
] as const;

export const CONTENT_TYPE_LABELS: Record<BackofficeContentType, LocalizedText> = {
  concept: {
    he: 'מושגים גופניים־ערכיים',
    ar: 'المفاهيم الجسدية والقيمية',
    en: 'Embodied Concepts',
  },
  card: {
    he: 'כרטיסיות שיח',
    ar: 'بطاقات الحوار',
    en: 'Dialogue Cards',
  },
  source: {
    he: 'מקורות ומילון',
    ar: 'المصادر والقاموس',
    en: 'Sources & Glossary',
  },
  mission: {
    he: 'משימות וחידות',
    ar: 'المهام والتحديات',
    en: 'Missions & Quests',
  },
  character: {
    he: 'דמויות',
    ar: 'الشخصيات',
    en: 'Figures & Characters',
  },
  timeline: {
    he: 'ציר הזמן ההיסטורי',
    ar: 'الخط الزمني التاريخي',
    en: 'Historical Timeline',
  },
};

export const ROLE_LABELS: Record<BackofficeRole, LocalizedText> = {
  peer: {
    he: 'עמית/ה (המלצות וביקורת עמיתים)',
    ar: 'زميل/ة (توصيات ومراجعة أقران)',
    en: 'Peer (Recommendations & Reviews)',
  },
  editor: {
    he: 'עורך תוכן (מגיש לאישור)',
    ar: 'محرّر محتوى (يُرسل للمراجعة)',
    en: 'Editor (Submits for Review)',
  },
  reviewer: {
    he: 'מבקר ומפרסם (בתחום ההרשאה)',
    ar: 'مراجع وناشر (ضمن الصلاحية)',
    en: 'Reviewer (Publishes in Scope)',
  },
  domain_manager: {
    he: 'מנהל/ת תחום (קהילה ושכבות)',
    ar: 'مدير/ة مجال (مجتمع وطبقات)',
    en: 'Domain Manager (Community & Layers)',
  },
  super_admin: {
    he: 'מנהל־על (גישה מלאה)',
    ar: 'مدير عام (صلاحية كاملة)',
    en: 'Super Admin (Full Access)',
  },
};

export const INVITABLE_ROLES: readonly Exclude<BackofficeRole, 'super_admin'>[] = [
  'peer',
  'editor',
  'reviewer',
  'domain_manager',
] as const;

export const ALL_BACKOFFICE_ROLES: readonly BackofficeRole[] = [
  'peer',
  'editor',
  'reviewer',
  'domain_manager',
  'super_admin',
] as const;

export interface BackofficeLanguage {
  code: string;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  direction: TextDirection;
  fallbackLang: LanguageCode;
  enabledInApp: boolean;
  enabledForEditing: boolean;
  isCore?: boolean;
  updatedAtMs?: number;
}

export const CORE_LANGUAGES: readonly BackofficeLanguage[] = [
  {
    code: 'he',
    nativeName: 'עברית',
    englishName: 'Hebrew',
    shortLabel: 'עב',
    direction: 'rtl',
    fallbackLang: 'he',
    enabledInApp: true,
    enabledForEditing: true,
    isCore: true,
  },
  {
    code: 'ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    shortLabel: 'ع',
    direction: 'rtl',
    fallbackLang: 'ar',
    enabledInApp: true,
    enabledForEditing: true,
    isCore: true,
  },
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    shortLabel: 'EN',
    direction: 'ltr',
    fallbackLang: 'en',
    enabledInApp: true,
    enabledForEditing: true,
    isCore: true,
  },
] as const;

export const SUGGESTED_INTL_LANGUAGES: readonly Omit<
  BackofficeLanguage,
  'enabledInApp' | 'enabledForEditing'
>[] = [
  { code: 'fr', nativeName: 'Français', englishName: 'French', shortLabel: 'FR', direction: 'ltr', fallbackLang: 'en' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', shortLabel: 'ES', direction: 'ltr', fallbackLang: 'en' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', shortLabel: 'RU', direction: 'ltr', fallbackLang: 'en' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', shortLabel: 'DE', direction: 'ltr', fallbackLang: 'en' },
  { code: 'am', nativeName: 'አማርኛ', englishName: 'Amharic', shortLabel: 'AM', direction: 'ltr', fallbackLang: 'he' },
  { code: 'it', nativeName: 'Italiano', englishName: 'Italian', shortLabel: 'IT', direction: 'ltr', fallbackLang: 'en' },
] as const;

export interface EditorProfile {
  uid: string;
  email: string;
  displayName: string;
  role: BackofficeRole;
  status: EditorStatus;
  allowedLanguages: string[];
  allowedContentTypes: BackofficeContentType[];
  allowedCommunities?: string[];
  allowedLayers?: string[];
  approvedBy: string;
  affiliation: string;
  note: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface EditorInvite {
  inviteId: string;
  email: string;
  displayName: string;
  role: BackofficeRole;
  allowedLanguages: string[];
  allowedContentTypes: BackofficeContentType[];
  allowedCommunities?: string[];
  allowedLayers?: string[];
  status: InviteStatus;
  invitedBy: string;
  claimedByUid: string;
  note: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface EditorRequest {
  requesterId: string;
  email: string;
  displayName: string;
  requestedLanguages: string[];
  requestedContentTypes: BackofficeContentType[];
  bioNote: string;
  status: RequestStatus;
  reviewNote: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export type EditorialFieldMap = Record<string, string>;

export interface PublishedContentItem {
  itemId: string;
  contentType: BackofficeContentType;
  communityId: HallCommunityId | CommunityId | 'universal';
  universalIdeas: UniversalIdeaId[];
  placeId: PlaceId;
  accentHex: string;
  isCustom: boolean;
  lastEditedLanguage: string;
  translations: Record<string, EditorialFieldMap>;
  version: number;
  updatedByName: string;
  updatedByUid: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ContentDraft {
  draftId: string;
  targetItemId: string;
  isCustom: boolean;
  contentType: BackofficeContentType;
  languageCode: string;
  communityId: HallCommunityId | CommunityId | 'universal';
  universalIdeas: UniversalIdeaId[];
  placeId: PlaceId;
  accentHex: string;
  proposedFields: EditorialFieldMap;
  changeSummary: string;
  status: DraftStatus;
  authorId: string;
  authorName: string;
  reviewNote: string;
  reviewedByUid: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface EditorialFieldSpec {
  key: string;
  label: LocalizedText;
  multiline?: boolean;
  ageGroup?: 'junior' | 'explorer' | 'shared';
  required?: boolean;
  placeholder?: LocalizedText;
}

export const FIELD_SPECS_BY_TYPE: Record<BackofficeContentType, readonly EditorialFieldSpec[]> = {
  concept: [
    { key: 'title', label: { he: 'שם המושג', ar: 'عنوان المفهوم', en: 'Concept Title' }, ageGroup: 'shared', required: true },
    { key: 'friendlyJunior', label: { he: 'כינוי פשוט (7–11)', ar: 'تسمية بسيطة (7–11)', en: 'Friendly Label (7–11)' }, ageGroup: 'junior', required: true },
    { key: 'friendlyExplorer', label: { he: 'כינוי מעמיק (12+)', ar: 'تسمية متقدمة (12+)', en: 'Explorer Label (12+)' }, ageGroup: 'explorer', required: true },
    { key: 'bodyCue', label: { he: 'סימן בגוף', ar: 'إشارة الجسد', en: 'Body Cue' }, multiline: true, ageGroup: 'shared', required: true },
    { key: 'socialLink', label: { he: 'חיבור חברתי וערכי', ar: 'الرابط الاجتماعي والقيمي', en: 'Social & Value Link' }, multiline: true, ageGroup: 'shared' },
    { key: 'activityJunior', label: { he: 'פעילות גופנית (7–11)', ar: 'نشاط جسدي (7–11)', en: 'Embodied Activity (7–11)' }, multiline: true, ageGroup: 'junior', required: true },
    { key: 'activityExplorer', label: { he: 'פעילות גופנית (12+)', ar: 'نشاط جسدي (12+)', en: 'Embodied Activity (12+)' }, multiline: true, ageGroup: 'explorer', required: true },
    { key: 'level1Label', label: { he: 'רמה 1 — כותרת', ar: 'مستوى 1 — عنوان', en: 'Level 1 Label' }, ageGroup: 'shared' },
    { key: 'level1Task', label: { he: 'רמה 1 — הנחיה', ar: 'مستوى 1 — توجيه', en: 'Level 1 Task' }, multiline: true, ageGroup: 'shared' },
    { key: 'level2Label', label: { he: 'רמה 2 — כותרת', ar: 'مستوى 2 — عنوان', en: 'Level 2 Label' }, ageGroup: 'shared' },
    { key: 'level2Task', label: { he: 'רמה 2 — הנחיה', ar: 'مستوى 2 — توجيه', en: 'Level 2 Task' }, multiline: true, ageGroup: 'shared' },
    { key: 'level3Label', label: { he: 'רמה 3 — כותרת', ar: 'مستوى 3 — عنوان', en: 'Level 3 Label' }, ageGroup: 'shared' },
    { key: 'level3Task', label: { he: 'רמה 3 — הנחיה', ar: 'مستوى 3 — توجيه', en: 'Level 3 Task' }, multiline: true, ageGroup: 'shared' },
  ],
  card: [
    { key: 'tag', label: { he: 'תגית קצרה', ar: 'وسم قصير', en: 'Short Tag' }, ageGroup: 'shared', required: true },
    { key: 'title', label: { he: 'כותרת כרטיסיית השיח', ar: 'عنوان بطاقة الحوار', en: 'Dialogue Card Title' }, ageGroup: 'shared', required: true },
    { key: 'sourceCite', label: { he: 'מראה מקום / מסורת', ar: 'المرجع / التراث', en: 'Source Citation' }, ageGroup: 'shared' },
    { key: 'storyJunior', label: { he: 'סיפור קצר (7–11)', ar: 'قصة قصيرة (7–11)', en: 'Story (7–11)' }, multiline: true, ageGroup: 'junior', required: true },
    { key: 'storyExplorer', label: { he: 'רקע מעמיק (12+)', ar: 'سياق متعمق (12+)', en: 'Story (12+)' }, multiline: true, ageGroup: 'explorer', required: true },
    { key: 'questionJunior', label: { he: 'שאלת שיח (7–11)', ar: 'سؤال حوار (7–11)', en: 'Dialogue Question (7–11)' }, multiline: true, ageGroup: 'junior', required: true },
    { key: 'questionExplorer', label: { he: 'שאלת שיח (12+)', ar: 'سؤال حوار (12+)', en: 'Dialogue Question (12+)' }, multiline: true, ageGroup: 'explorer', required: true },
  ],
  source: [
    { key: 'stationTag', label: { he: 'שיוך / מדור', ar: 'القسم / التصنيف', en: 'Section Tag' }, ageGroup: 'shared', required: true },
    { key: 'title', label: { he: 'כותרת המקור / המונח', ar: 'عنوان المصدر / المصطلح', en: 'Source / Term Title' }, ageGroup: 'shared', required: true },
    { key: 'subtitle', label: { he: 'כותרת משנה', ar: 'عنوان فرعي', en: 'Subtitle' }, ageGroup: 'shared' },
    { key: 'descriptionJunior', label: { he: 'הסבר פשוט (7–11)', ar: 'شرح بسيط (7–11)', en: 'Description (7–11)' }, multiline: true, ageGroup: 'junior', required: true },
    { key: 'descriptionExplorer', label: { he: 'הסבר מורחב (12+)', ar: 'شرح موسع (12+)', en: 'Description (12+)' }, multiline: true, ageGroup: 'explorer', required: true },
    { key: 'noteJunior', label: { he: 'נקודת למידה (7–11)', ar: 'ملاحظة تعلّم (7–11)', en: 'Key Note (7–11)' }, multiline: true, ageGroup: 'junior' },
    { key: 'noteExplorer', label: { he: 'נקודת למידה (12+)', ar: 'ملاحظة تعلّم (12+)', en: 'Key Note (12+)' }, multiline: true, ageGroup: 'explorer' },
  ],
  mission: [
    { key: 'title', label: { he: 'שם המשימה', ar: 'عنوان المهمة', en: 'Mission Title' }, ageGroup: 'shared', required: true },
    { key: 'instructionJunior', label: { he: 'הנחיה קצרה (7–11)', ar: 'توجيه قصير (7–11)', en: 'Instruction (7–11)' }, multiline: true, ageGroup: 'junior', required: true },
    { key: 'instructionExplorer', label: { he: 'הנחיה מלאה (12+)', ar: 'توجيه كامل (12+)', en: 'Instruction (12+)' }, multiline: true, ageGroup: 'explorer', required: true },
    { key: 'encouragementNote', label: { he: 'משפט עידוד והנגשה', ar: 'عبارة تشجيعية', en: 'Encouragement Note' }, multiline: true, ageGroup: 'shared' },
    { key: 'stepsText', label: { he: 'שלבי ביצוע (שורה לכל שלב)', ar: 'خطوات التنفيذ (سطر لكل خطوة)', en: 'Steps (one per line)' }, multiline: true, ageGroup: 'shared' },
  ],
  character: [
    { key: 'name', label: { he: 'שם הדמות', ar: 'اسم الشخصية', en: 'Figure Name' }, ageGroup: 'shared', required: true },
    { key: 'role', label: { he: 'תפקיד / ייצוג', ar: 'الدور / التمثيل', en: 'Role' }, ageGroup: 'shared', required: true },
    { key: 'period', label: { he: 'תקופה', ar: 'الحقبة', en: 'Period' }, ageGroup: 'shared' },
    { key: 'summaryJunior', label: { he: 'היכרות קצרה (7–11)', ar: 'تعريف قصير (7–11)', en: 'Summary (7–11)' }, multiline: true, ageGroup: 'junior', required: true },
    { key: 'summaryExplorer', label: { he: 'תיאור מלא (12+)', ar: 'وصف كامل (12+)', en: 'Summary (12+)' }, multiline: true, ageGroup: 'explorer', required: true },
    { key: 'learningFocusJunior', label: { he: 'מה לומדים ממנה (7–11)', ar: 'ماذا نتعلّم منها (7–11)', en: 'Learning Focus (7–11)' }, multiline: true, ageGroup: 'junior' },
    { key: 'learningFocusExplorer', label: { he: 'מוקד למידה (12+)', ar: 'محور التعلّم (12+)', en: 'Learning Focus (12+)' }, multiline: true, ageGroup: 'explorer' },
    { key: 'dialoguePromptJunior', label: { he: 'שאלת שיח (7–11)', ar: 'سؤال حوار (7–11)', en: 'Dialogue Prompt (7–11)' }, multiline: true, ageGroup: 'junior' },
    { key: 'dialoguePromptExplorer', label: { he: 'שאלת שיח (12+)', ar: 'سؤال حوار (12+)', en: 'Dialogue Prompt (12+)' }, multiline: true, ageGroup: 'explorer' },
    { key: 'attireNote', label: { he: 'לבוש ומאפיינים', ar: 'اللباس والملامح', en: 'Attire & Traits' }, multiline: true, ageGroup: 'shared' },
    { key: 'ethicalNote', label: { he: 'כלל כבוד וגבול אתי', ar: 'قاعدة الاحترام والحد الأخلاقي', en: 'Respect & Ethical Note' }, multiline: true, ageGroup: 'shared' },
  ],
  timeline: [
    { key: 'yearLabel', label: { he: 'תיארוך / שנה', ar: 'التأريخ / السنة', en: 'Year / Era Label' }, ageGroup: 'shared', required: true },
    { key: 'title', label: { he: 'כותרת תחנת הזמן', ar: 'عنوان المحطة الزمنية', en: 'Milestone Title' }, ageGroup: 'shared', required: true },
    { key: 'description', label: { he: 'תיאור היסטורי־מסורתי', ar: 'الوصف التاريخي والتراثي', en: 'Historical Description' }, multiline: true, ageGroup: 'shared', required: true },
    { key: 'unifyingValue', label: { he: 'ערך מאחד ודיאלוגי', ar: 'قيمة جامعة وحوارية', en: 'Unifying Value' }, multiline: true, ageGroup: 'shared' },
    { key: 'embodiedCueJunior', label: { he: 'תרגול גופני (7–11)', ar: 'تطبيق جسدي (7–11)', en: 'Embodied Cue (7–11)' }, multiline: true, ageGroup: 'junior' },
    { key: 'embodiedCueExplorer', label: { he: 'תרגול גופני (12+)', ar: 'تطبيق جسدي (12+)', en: 'Embodied Cue (12+)' }, multiline: true, ageGroup: 'explorer' },
    { key: 'dialoguePromptJunior', label: { he: 'שאלת שיח (7–11)', ar: 'سؤال حوار (7–11)', en: 'Dialogue Prompt (7–11)' }, multiline: true, ageGroup: 'junior' },
    { key: 'dialoguePromptExplorer', label: { he: 'שאלת שיח (12+)', ar: 'سؤال حوار (12+)', en: 'Dialogue Prompt (12+)' }, multiline: true, ageGroup: 'explorer' },
  ],
};

export interface UnifiedBackofficeRecord {
  itemId: string;
  contentType: BackofficeContentType;
  communityId: HallCommunityId | CommunityId | 'universal';
  universalIdeas: UniversalIdeaId[];
  placeId: PlaceId;
  accentHex: string;
  isCustom: boolean;
  builtInTranslations: Record<string, EditorialFieldMap>;
  publishedOverride?: PublishedContentItem;
  mergedTranslations: Record<string, EditorialFieldMap>;
}

export type EditorAccessKind =
  | 'loading'
  | 'offline'
  | 'signed_out'
  | 'unverified'
  | 'super_admin'
  | 'active_editor'
  | 'suspended'
  | 'invite_ready'
  | 'request_pending'
  | 'request_rejected'
  | 'guest';

export interface EditorAccessState {
  kind: EditorAccessKind;
  uid: string | null;
  email: string | null;
  displayName: string | null;
  role: BackofficeRole | null;
  allowedLanguages: string[];
  allowedContentTypes: BackofficeContentType[];
  allowedCommunities?: string[];
  allowedLayers?: string[];
  profile: EditorProfile | null;
  pendingInvite: EditorInvite | null;
  ownRequest: EditorRequest | null;
}

export function parseBackofficeRole(raw: unknown): BackofficeRole {
  if (
    raw === 'peer' ||
    raw === 'editor' ||
    raw === 'reviewer' ||
    raw === 'domain_manager' ||
    raw === 'super_admin'
  ) {
    return raw;
  }
  return 'editor';
}

export function canAuthorEditorialDraft(role: BackofficeRole | null): boolean {
  return (
    role === 'editor' ||
    role === 'reviewer' ||
    role === 'domain_manager' ||
    role === 'super_admin'
  );
}

export function canPublishOrVerify(role: BackofficeRole | null): boolean {
  return role === 'reviewer' || role === 'domain_manager' || role === 'super_admin';
}

export function isDomainManagerOrAdmin(role: BackofficeRole | null): boolean {
  return role === 'domain_manager' || role === 'super_admin';
}

export function isWithinOptionalScope(
  allowed: string[] | undefined,
  target: string | undefined,
): boolean {
  // Backward compatibility: omitting allowedCommunities/allowedLayers grants full scope
  if (!allowed || allowed.length === 0) return true;
  if (!target) return true;
  return allowed.includes(target);
}

export function canManageDomainScope(
  access: Pick<EditorAccessState, 'kind' | 'role' | 'allowedCommunities' | 'allowedLayers'>,
  communityId?: string,
  primaryLayer?: string,
): boolean {
  if (access.kind === 'super_admin' || access.role === 'super_admin') return true;
  if (access.role !== 'domain_manager') return false;
  return (
    isWithinOptionalScope(access.allowedCommunities, communityId) &&
    isWithinOptionalScope(access.allowedLayers, primaryLayer)
  );
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

// Guaranteed identical to firestore.rules authEmailKey()
export function normalizeEmailKey(email: string): string {
  return normalizeEmail(email).replace(/[^a-z0-9]/g, '_');
}

export function isValidBackofficeEmail(email: string): boolean {
  const norm = normalizeEmail(email);
  return (
    norm.length >= BACKOFFICE_LIMITS.EMAIL_MIN &&
    norm.length <= BACKOFFICE_LIMITS.EMAIL_MAX &&
    BACKOFFICE_LIMITS.EMAIL_PATTERN.test(norm)
  );
}

export function isValidLanguageCode(code: string): boolean {
  const norm = code.trim().toLowerCase();
  return (
    norm.length >= BACKOFFICE_LIMITS.LANG_CODE_MIN &&
    norm.length <= BACKOFFICE_LIMITS.LANG_CODE_MAX &&
    BACKOFFICE_LIMITS.LANG_CODE_PATTERN.test(norm)
  );
}

export function sanitizeBackofficeId(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');
  return (cleaned || `item_${Date.now()}`).slice(0, BACKOFFICE_LIMITS.ID_MAX);
}

export function sanitizeFieldMap(raw: EditorialFieldMap): EditorialFieldMap {
  const out: EditorialFieldMap = {};
  const entries = Object.entries(raw).slice(0, BACKOFFICE_LIMITS.MAX_FIELDS);
  for (const [k, v] of entries) {
    if (!BACKOFFICE_LIMITS.ID_PATTERN.test(k)) continue;
    const str = String(v ?? '').trim().slice(0, BACKOFFICE_LIMITS.FIELD_TEXT_MAX);
    out[k] = str;
  }
  return out;
}
