import { Check, MailPlus, Pencil, RefreshCw, Shield, Trash2, UserCheck, UserX } from 'lucide-react';
import { useState } from 'react';
import {
  ALL_BACKOFFICE_ROLES,
  ALL_CONTENT_TYPES,
  BACKOFFICE_LIMITS,
  CONTENT_TYPE_LABELS,
  INVITABLE_ROLES,
  isValidBackofficeEmail,
  ROLE_LABELS,
  type BackofficeContentType,
  type BackofficeLanguage,
  type BackofficeRole,
  type EditorInvite,
  type EditorProfile,
  type EditorRequest,
  type EditorStatus,
} from '../../backoffice/types';
import { ALL_LAYER_IDS, OR_AMIM_LAYERS } from '../../backoffice/repositoryTypes';
import { HALL_COMMUNITIES } from '../../data/communitiesAndCharacters';
import { HALL_COMMUNITY_IDS } from '../../data/contentMatrixTypes';
import type { LanguageCode } from '../../types';

const SCOPE_COMMUNITY_OPTIONS: readonly string[] = ['universal', ...HALL_COMMUNITY_IDS];

interface BackOfficeEditorsPanelProps {
  language: LanguageCode;
  currentUserUid?: string | null;
  availableLanguages: BackofficeLanguage[];
  editors: EditorProfile[];
  invites: EditorInvite[];
  requests: EditorRequest[];
  loading: boolean;
  busy: boolean;
  onRefresh: () => void;
  onCreateInvite: (input: {
    email: string;
    displayName: string;
    role: Exclude<BackofficeRole, 'super_admin'>;
    allowedLanguages: string[];
    allowedContentTypes: BackofficeContentType[];
    allowedCommunities?: string[];
    allowedLayers?: string[];
    note: string;
  }) => Promise<void>;
  onUpdateInvite: (
    inviteId: string,
    patch: {
      email: string;
      displayName: string;
      role: Exclude<BackofficeRole, 'super_admin'>;
      status: 'invited' | 'revoked';
      allowedLanguages: string[];
      allowedContentTypes: BackofficeContentType[];
      allowedCommunities?: string[];
      allowedLayers?: string[];
      note: string;
    },
  ) => Promise<void>;
  onDeleteInvite: (inviteId: string) => Promise<void>;
  onRevokeInvite: (inviteId: string) => Promise<void>;
  onApproveRequest: (
    req: EditorRequest,
    config: {
      displayName?: string;
      affiliation?: string;
      note?: string;
      role: BackofficeRole;
      allowedLanguages: string[];
      allowedContentTypes: BackofficeContentType[];
      allowedCommunities?: string[];
      allowedLayers?: string[];
      reviewNote: string;
    },
  ) => Promise<void>;
  onRejectRequest: (requesterId: string, reviewNote: string) => Promise<void>;
  onUpdateEditor: (
    uid: string,
    patch: {
      displayName: string;
      affiliation: string;
      note: string;
      role: BackofficeRole;
      status: EditorStatus;
      allowedLanguages: string[];
      allowedContentTypes: BackofficeContentType[];
      allowedCommunities?: string[];
      allowedLayers?: string[];
    },
  ) => Promise<void>;
  onDeleteEditor: (uid: string) => Promise<void>;
}

const TEAM_COPY = {
  heading: { he: 'ניהול עורכים והרשאות (Gmail RBAC)', ar: 'إدارة المحررين والصلاحيات', en: 'Editors & Permissions (Gmail RBAC)' },
  inviteTitle: { he: 'הזמנת עורך/ת חדש/ה לפי Gmail', ar: 'دعوة محرر جديد عبر Gmail', en: 'Pre-Invite Collaborator by Gmail' },
  emailLabel: { he: 'כתובת Gmail', ar: 'بريد Gmail', en: 'Gmail Address' },
  emailVerifiedHint: {
    he: 'כתובת Google מאומתת (קבועה לחשבון)',
    ar: 'بريد Google موثّق (ثابت للحساب)',
    en: 'Verified Google email (bound to account)',
  },
  nameLabel: { he: 'שם העורך/ת', ar: 'اسم المحرر', en: 'Display Name' },
  affiliationLabel: {
    he: 'שיוך / תפקיד מקצועי (אופציונלי)',
    ar: 'الجهة / المسمى المهني (اختياري)',
    en: 'Affiliation / Title (optional)',
  },
  affiliationPlaceholder: {
    he: 'לדוגמה: מורה לערבית · מרכזת תרגום',
    ar: 'مثال: معلم لغة عربية · منسق ترجمة',
    en: 'e.g. Arabic teacher · Translation lead',
  },
  roleLabel: { he: 'תפקיד והרשאת פרסום', ar: 'الدور وصلاحية النشر', en: 'Editorial Role' },
  statusLabel: { he: 'סטטוס חשבון', ar: 'حالة الحساب', en: 'Account Status' },
  inviteStatusLabel: { he: 'סטטוס הזמנה', ar: 'حالة الدعوة', en: 'Invite Status' },
  langsLabel: { he: 'שפות מורשות לעריכה', ar: 'اللغات المسموح بتحريرها', en: 'Allowed Languages' },
  typesLabel: { he: 'סוגי תכנים מורשים', ar: 'أنواع المحتوى المسموحة', en: 'Allowed Content Types' },
  noteLabel: { he: 'הערה פנימית (אופציונלי)', ar: 'ملاحظة داخلية (اختياري)', en: 'Internal Note (optional)' },
  reviewNoteLabel: { he: 'הודעת החלטה למבקש (אופציונלי)', ar: 'ملاحظة القرار لمقدّم الطلب (اختياري)', en: 'Decision Note for Applicant (optional)' },
  sendInvite: { he: 'שמור הזמנה', ar: 'حفظ الدعوة', en: 'Create Invite' },
  pendingTitle: { he: 'בקשות הצטרפות ממתינות', ar: 'طلبات انضمام قيد الانتظار', en: 'Pending Access Requests' },
  editorsTitle: { he: 'צוות העורכים הפעיל', ar: 'فريق المحررين النشط', en: 'Active & Suspended Editors' },
  invitesTitle: { he: 'הזמנות Gmail שנשלחו', ar: 'دعوات Gmail المرسلة', en: 'Gmail Invitations' },
  nonePending: { he: 'אין בקשות הצטרפות ממתינות כרגע.', ar: 'لا توجد طلبات انضمام حالياً.', en: 'No pending access requests.' },
  noneEditors: { he: 'טרם נוספו עורכים מלבד מנהל־העל הראשי.', ar: 'لم يُضف محررون بعد.', en: 'No additional editors configured yet.' },
  approve: { he: 'אשר והפעל', ar: 'موافقة وتفعيل', en: 'Approve & Activate' },
  reject: { he: 'דחה', ar: 'رفض', en: 'Reject' },
  revoke: { he: 'בטל הזמנה', ar: 'إلغاء الدعوة', en: 'Revoke' },
  editDetails: { he: 'ערוך פרטים', ar: 'تعديل البيانات', en: 'Edit Details' },
  saveDetails: { he: 'שמור שינויים', ar: 'حفظ التغييرات', en: 'Save Changes' },
  cancel: { he: 'ביטול', ar: 'إلغاء', en: 'Cancel' },
  active: { he: 'פעיל', ar: 'نشط', en: 'Active' },
  suspended: { he: 'מושהה', ar: 'معلّق', en: 'Suspended' },
  youBadge: { he: 'את/ה', ar: 'أنت', en: 'You' },
  inviteStatuses: {
    invited: { he: 'ממתינה למימוש', ar: 'بانتظار القبول', en: 'Invited' },
    claimed: { he: 'מומשה', ar: 'مفعّلة', en: 'Claimed' },
    revoked: { he: 'בוטלה', ar: 'ملغاة', en: 'Revoked' },
  },
  deleteEditor: { he: 'הסר עורך', ar: 'إزالة المحرر', en: 'Remove Editor' },
  confirmDeleteEditor: {
    he: 'להסיר עורך זה מהמערכת?',
    ar: 'هل تريد إزالة هذا المحرر؟',
    en: 'Remove this editor?',
  },
  confirmYes: { he: 'כן, הסר', ar: 'نعم، إزالة', en: 'Yes, Remove' },
  deleteInvite: { he: 'מחק הזמנה', ar: 'حذف الدعوة', en: 'Delete Invite' },
  confirmDeleteInvite: {
    he: 'למחוק הזמנה זו לצמיתות?',
    ar: 'حذف هذه الدعوة نهائياً؟',
    en: 'Delete this invite permanently?',
  },
  nameRequired: {
    he: 'יש להזין שם עורך תקין.',
    ar: 'يرجى إدخال اسم محرر صالح.',
    en: 'Please enter a display name.',
  },
  invalidEmail: {
    he: 'יש להזין כתובת Gmail תקינה.',
    ar: 'يرجى إدخال بريد Gmail صالح.',
    en: 'Please enter a valid Gmail address.',
  },
  inviteSuperAdminHint: {
    he: 'קידום לתפקיד מנהל־על מתבצע לאחר הכניסה הראשונה מתוך רשימת צוות העורכים.',
    ar: 'الترقية إلى مدير عام تتم بعد أول تسجيل دخول من قائمة فريق المحررين.',
    en: 'Promotion to Super Admin is available in Active Editors after first sign-in.',
  },
  communitiesLabel: {
    he: 'תחום קהילות (אופציונלי — ריק = כלל הקהילות)',
    ar: 'نطاق المجتمعات (اختياري — فارغ = الكل)',
    en: 'Community Scope (optional — empty = all)',
  },
  layersLabel: {
    he: 'שכבות פדגוגיות מורשות (אופציונלי — ריק = L1–L4)',
    ar: 'الطبقات التربوية المسموحة (اختياري — فارغ = L1–L4)',
    en: 'Pedagogical Layers (optional — empty = L1–L4)',
  },
  universalComm: {
    he: 'משותף',
    ar: 'مشترك',
    en: 'Universal',
  },
};

function formatCommunityLabel(cid: string, language: LanguageCode): string {
  if (cid === 'universal') return TEAM_COPY.universalComm[language];
  const prof = HALL_COMMUNITIES.find((c) => c.id === cid);
  return prof ? prof.name[language] : cid;
}

function ScopeSelectors({
  language,
  selectedCommunities,
  selectedLayers,
  onToggleCommunity,
  onToggleLayer,
}: {
  language: LanguageCode;
  selectedCommunities: string[];
  selectedLayers: string[];
  onToggleCommunity: (cid: string) => void;
  onToggleLayer: (lid: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="space-y-1.5">
        <span className="block text-xs text-stone-300">
          {TEAM_COPY.communitiesLabel[language]}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {SCOPE_COMMUNITY_OPTIONS.map((cid) => {
            const active = selectedCommunities.includes(cid);
            return (
              <button
                key={cid}
                type="button"
                onClick={() => onToggleCommunity(cid)}
                className={`px-2 py-1 rounded-md border text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                    : 'hairline-divider bg-[#0b111c] text-stone-400 hover:text-stone-200'
                }`}
              >
                {formatCommunityLabel(cid, language)}
              </button>
            );
          })}
        </div>
      </div>
      <div className="space-y-1.5">
        <span className="block text-xs text-stone-300">
          {TEAM_COPY.layersLabel[language]}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {ALL_LAYER_IDS.map((lid) => {
            const layer = OR_AMIM_LAYERS[lid];
            const active = selectedLayers.includes(lid);
            return (
              <button
                key={lid}
                type="button"
                onClick={() => onToggleLayer(lid)}
                className={`px-2 py-1 rounded-md border text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-violet-400 bg-violet-500/20 text-violet-100'
                    : 'hairline-divider bg-[#0b111c] text-stone-400 hover:text-stone-200'
                }`}
              >
                {layer.shortCode} · {layer.title[language]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function BackOfficeEditorsPanel({
  language,
  currentUserUid,
  availableLanguages,
  editors,
  invites,
  requests,
  loading,
  busy,
  onRefresh,
  onCreateInvite,
  onUpdateInvite,
  onDeleteInvite,
  onRevokeInvite,
  onApproveRequest,
  onRejectRequest,
  onUpdateEditor,
  onDeleteEditor,
}: BackOfficeEditorsPanelProps) {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [inviteRole, setInviteRole] = useState<Exclude<BackofficeRole, 'super_admin'>>('editor');
  const [inviteLangs, setInviteLangs] = useState<string[]>(['en']);
  const [inviteTypes, setInviteTypes] = useState<BackofficeContentType[]>(['concept', 'card']);
  const [inviteCommunities, setInviteCommunities] = useState<string[]>([]);
  const [inviteLayers, setInviteLayers] = useState<string[]>([]);
  const [inviteNote, setInviteNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  // Inline approval customization per pending request
  const [reviewingReqId, setReviewingReqId] = useState<string | null>(null);
  const [reqName, setReqName] = useState('');
  const [reqAffiliation, setReqAffiliation] = useState('');
  const [reqInternalNote, setReqInternalNote] = useState('');
  const [reqRole, setReqRole] = useState<BackofficeRole>('editor');
  const [reqLangs, setReqLangs] = useState<string[]>(['en']);
  const [reqTypes, setReqTypes] = useState<BackofficeContentType[]>(['concept']);
  const [reqCommunities, setReqCommunities] = useState<string[]>([]);
  const [reqLayers, setReqLayers] = useState<string[]>([]);
  const [reqNote, setReqNote] = useState('');

  // Inline full-details editor for an existing editor profile
  const [editingUid, setEditingUid] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAffiliation, setEditAffiliation] = useState('');
  const [editNote, setEditNote] = useState('');
  const [editRole, setEditRole] = useState<BackofficeRole>('editor');
  const [editStatus, setEditStatus] = useState<EditorStatus>('active');
  const [editLangs, setEditLangs] = useState<string[]>([]);
  const [editTypes, setEditTypes] = useState<BackofficeContentType[]>([]);
  const [editCommunities, setEditCommunities] = useState<string[]>([]);
  const [editLayers, setEditLayers] = useState<string[]>([]);
  const [editError, setEditError] = useState<string | null>(null);
  const [confirmDeleteUid, setConfirmDeleteUid] = useState<string | null>(null);

  // Inline full-details editor for a Gmail invitation
  const [editingInviteId, setEditingInviteId] = useState<string | null>(null);
  const [editInvEmail, setEditInvEmail] = useState('');
  const [editInvName, setEditInvName] = useState('');
  const [editInvRole, setEditInvRole] = useState<Exclude<BackofficeRole, 'super_admin'>>('editor');
  const [editInvStatus, setEditInvStatus] = useState<'invited' | 'revoked'>('invited');
  const [editInvLangs, setEditInvLangs] = useState<string[]>(['en']);
  const [editInvTypes, setEditInvTypes] = useState<BackofficeContentType[]>(['concept']);
  const [editInvCommunities, setEditInvCommunities] = useState<string[]>([]);
  const [editInvLayers, setEditInvLayers] = useState<string[]>([]);
  const [editInvNote, setEditInvNote] = useState('');
  const [editInvError, setEditInvError] = useState<string | null>(null);
  const [confirmDeleteInviteId, setConfirmDeleteInviteId] = useState<string | null>(null);

  const toggleItem = <T extends string>(arr: T[], value: T, setter: (v: T[]) => void) => {
    if (arr.includes(value)) {
      if (arr.length > 1) setter(arr.filter((x) => x !== value));
    } else {
      setter([...arr, value]);
    }
  };

  const toggleOptionalScope = (
    arr: string[],
    value: string,
    max: number,
    setter: (v: string[]) => void,
  ) => {
    if (arr.includes(value)) {
      setter(arr.filter((x) => x !== value));
    } else if (arr.length < max) {
      setter([...arr, value]);
    }
  };

  const pendingRequests = requests.filter((r) => r.status === 'pending');

  const handleInviteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!isValidBackofficeEmail(inviteEmail)) {
      setFormError(TEAM_COPY.invalidEmail[language]);
      return;
    }
    await onCreateInvite({
      email: inviteEmail,
      displayName: inviteName.trim() || inviteEmail.split('@')[0],
      role: inviteRole,
      allowedLanguages: inviteLangs,
      allowedContentTypes: inviteTypes,
      allowedCommunities: inviteCommunities.length > 0 ? inviteCommunities : [],
      allowedLayers: inviteLayers.length > 0 ? inviteLayers : [],
      note: inviteNote,
    });
    setInviteEmail('');
    setInviteName('');
    setInviteCommunities([]);
    setInviteLayers([]);
    setInviteNote('');
  };

  const startReviewRequest = (req: EditorRequest) => {
    setReviewingReqId(req.requesterId);
    setReqName(req.displayName);
    setReqAffiliation('');
    setReqInternalNote(req.bioNote.slice(0, BACKOFFICE_LIMITS.NOTE_MAX));
    setReqRole('editor');
    setReqLangs(req.requestedLanguages.length > 0 ? req.requestedLanguages : ['en']);
    setReqTypes(req.requestedContentTypes.length > 0 ? req.requestedContentTypes : ['concept']);
    setReqCommunities([]);
    setReqLayers([]);
    setReqNote('');
  };

  const startEditEditor = (ed: EditorProfile) => {
    setEditingUid(ed.uid);
    setEditName(ed.displayName);
    setEditAffiliation(ed.affiliation ?? '');
    setEditNote(ed.note ?? '');
    setEditRole(ed.role);
    setEditStatus(ed.status);
    setEditLangs([...ed.allowedLanguages]);
    setEditTypes([...ed.allowedContentTypes]);
    setEditCommunities(ed.allowedCommunities ? [...ed.allowedCommunities] : []);
    setEditLayers(ed.allowedLayers ? [...ed.allowedLayers] : []);
    setEditError(null);
    setConfirmDeleteUid(null);
  };

  const startEditInvite = (inv: EditorInvite) => {
    setEditingInviteId(inv.inviteId);
    setEditInvEmail(inv.email);
    setEditInvName(inv.displayName);
    setEditInvRole(inv.role === 'super_admin' ? 'domain_manager' : inv.role);
    setEditInvStatus(inv.status === 'revoked' ? 'revoked' : 'invited');
    setEditInvLangs(inv.allowedLanguages.length > 0 ? [...inv.allowedLanguages] : ['en']);
    setEditInvTypes(inv.allowedContentTypes.length > 0 ? [...inv.allowedContentTypes] : ['concept']);
    setEditInvCommunities(inv.allowedCommunities ? [...inv.allowedCommunities] : []);
    setEditInvLayers(inv.allowedLayers ? [...inv.allowedLayers] : []);
    setEditInvNote(inv.note ?? '');
    setEditInvError(null);
    setConfirmDeleteInviteId(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#f8f3e8]">
            {language === 'en'
              ? 'Team & Permissions'
              : language === 'ar'
                ? 'الفريق والصلاحيات'
                : 'צוות והרשאות'}
          </h2>
          <p className="text-xs text-stone-400 tabular-nums mt-0.5">
            {editors.length} {TEAM_COPY.editorsTitle[language]} · {pendingRequests.length}{' '}
            {TEAM_COPY.pendingTitle[language]} · {invites.filter((i) => i.status === 'invited').length}{' '}
            {TEAM_COPY.invitesTitle[language]}
            <span className="mx-1.5 text-stone-600">·</span>
            <span>
              {language === 'en'
                ? 'Invites, requests, community & L1–L4 scopes'
                : language === 'ar'
                  ? 'الدعوات والطلبات ونطاقات الطائفة والطبقات'
                  : 'הזמנות, בקשות והיקפי קהילה ושכבות L1–L4'}
            </span>
          </p>
        </div>
        <button
          type="button"
          disabled={loading || busy}
          onClick={onRefresh}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline-divider hover:bg-white/10 text-xs font-medium text-stone-200 cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{language === 'en' ? 'Refresh' : language === 'ar' ? 'تحديث' : 'רענון'}</span>
        </button>
      </div>

      {/* Section 1: Pending Self-Registration Requests */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-amber-300">
          {TEAM_COPY.pendingTitle[language]} ({pendingRequests.length})
        </h3>
        {pendingRequests.length === 0 ? (
          <p className="text-xs text-stone-400 py-3 border-t border-b hairline-divider">
            {TEAM_COPY.nonePending[language]}
          </p>
        ) : (
          <div className="divide-y hairline-divider border-t border-b hairline-divider">
            {pendingRequests.map((req) => {
              const isOpen = reviewingReqId === req.requesterId;
              return (
                <div key={req.requesterId} className="py-4 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-stone-100">{req.displayName}</p>
                      <p className="text-xs text-stone-400 font-mono">
                        {req.email} · {req.requestedLanguages.join(', ').toUpperCase()}
                      </p>
                      <p className="text-xs text-stone-300 leading-relaxed">{req.bioNote}</p>
                    </div>
                    {!isOpen && (
                      <button
                        type="button"
                        onClick={() => startReviewRequest(req)}
                        className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
                      >
                        {TEAM_COPY.approve[language]} / {TEAM_COPY.reject[language]}
                      </button>
                    )}
                  </div>

                  {isOpen && (
                    <div className="bg-[#121a2a] border hairline-divider rounded-xl p-4 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.nameLabel[language]}
                          </label>
                          <input
                            type="text"
                            maxLength={BACKOFFICE_LIMITS.DISPLAY_NAME_MAX}
                            value={reqName}
                            onChange={(e) => setReqName(e.target.value)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.affiliationLabel[language]}
                          </label>
                          <input
                            type="text"
                            maxLength={BACKOFFICE_LIMITS.AFFILIATION_MAX}
                            placeholder={TEAM_COPY.affiliationPlaceholder[language]}
                            value={reqAffiliation}
                            onChange={(e) => setReqAffiliation(e.target.value)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.roleLabel[language]}
                          </label>
                          <select
                            value={reqRole}
                            onChange={(e) => setReqRole(e.target.value as BackofficeRole)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          >
                            {ALL_BACKOFFICE_ROLES.map((r) => (
                              <option key={r} value={r}>
                                {ROLE_LABELS[r][language]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.noteLabel[language]}
                          </label>
                          <input
                            type="text"
                            maxLength={BACKOFFICE_LIMITS.NOTE_MAX}
                            value={reqInternalNote}
                            onChange={(e) => setReqInternalNote(e.target.value)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.reviewNoteLabel[language]}
                          </label>
                          <input
                            type="text"
                            maxLength={BACKOFFICE_LIMITS.NOTE_MAX}
                            value={reqNote}
                            onChange={(e) => setReqNote(e.target.value)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-xs text-stone-300">{TEAM_COPY.langsLabel[language]}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {availableLanguages.map((l) => (
                            <button
                              key={l.code}
                              type="button"
                              onClick={() => toggleItem(reqLangs, l.code, setReqLangs)}
                              className={`px-2.5 py-1 rounded-md border text-xs cursor-pointer ${
                                reqLangs.includes(l.code)
                                  ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                                  : 'hairline-divider bg-[#0b111c] text-stone-400'
                              }`}
                            >
                              {l.nativeName} ({l.code})
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-xs text-stone-300">{TEAM_COPY.typesLabel[language]}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {ALL_CONTENT_TYPES.map((ct) => (
                            <button
                              key={ct}
                              type="button"
                              onClick={() => toggleItem(reqTypes, ct, setReqTypes)}
                              className={`px-2.5 py-1 rounded-md border text-xs cursor-pointer ${
                                reqTypes.includes(ct)
                                  ? 'border-sky-400 bg-sky-500/20 text-sky-100'
                                  : 'hairline-divider bg-[#0b111c] text-stone-400'
                              }`}
                            >
                              {CONTENT_TYPE_LABELS[ct][language]}
                            </button>
                          ))}
                        </div>
                      </div>

                      <ScopeSelectors
                        language={language}
                        selectedCommunities={reqCommunities}
                        selectedLayers={reqLayers}
                        onToggleCommunity={(cid) =>
                          toggleOptionalScope(
                            reqCommunities,
                            cid,
                            BACKOFFICE_LIMITS.MAX_COMMUNITIES,
                            setReqCommunities,
                          )
                        }
                        onToggleLayer={(lid) =>
                          toggleOptionalScope(
                            reqLayers,
                            lid,
                            BACKOFFICE_LIMITS.MAX_LAYERS,
                            setReqLayers,
                          )
                        }
                      />

                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => {
                            await onApproveRequest(req, {
                              displayName: reqName.trim() || req.displayName,
                              affiliation: reqAffiliation.trim(),
                              note: reqInternalNote.trim(),
                              role: reqRole,
                              allowedLanguages: reqLangs,
                              allowedContentTypes: reqTypes,
                              allowedCommunities: reqCommunities.length > 0 ? reqCommunities : [],
                              allowedLayers: reqLayers.length > 0 ? reqLayers : [],
                              reviewNote: reqNote,
                            });
                            setReviewingReqId(null);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
                        >
                          <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{TEAM_COPY.approve[language]}</span>
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => {
                            await onRejectRequest(req.requesterId, reqNote);
                            setReviewingReqId(null);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-rose-400/40 bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <UserX className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{TEAM_COPY.reject[language]}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setReviewingReqId(null)}
                          className="px-3 py-1.5 rounded-lg border hairline-divider text-xs text-stone-300 hover:bg-white/10 cursor-pointer"
                        >
                          {TEAM_COPY.cancel[language]}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Pre-Invite by Gmail */}
      <section className="rounded-xl border hairline-divider bg-[#121a2a] p-5 space-y-4">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-[#f8f3e8] flex items-center gap-2">
            <MailPlus className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span>{TEAM_COPY.inviteTitle[language]}</span>
          </h3>
          <p className="text-[11px] text-stone-400">{TEAM_COPY.inviteSuperAdminHint[language]}</p>
        </div>

        {formError && <p className="text-xs text-rose-300">{formError}</p>}

        <form onSubmit={handleInviteSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-stone-300 mb-1">
                {TEAM_COPY.emailLabel[language]}
              </label>
              <input
                type="email"
                required
                dir="ltr"
                placeholder="translator@gmail.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs text-stone-300 mb-1">
                {TEAM_COPY.nameLabel[language]}
              </label>
              <input
                type="text"
                maxLength={BACKOFFICE_LIMITS.DISPLAY_NAME_MAX}
                value={inviteName}
                onChange={(e) => setInviteName(e.target.value)}
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
              />
            </div>
            <div>
              <label className="block text-xs text-stone-300 mb-1">
                {TEAM_COPY.roleLabel[language]}
              </label>
              <select
                value={inviteRole}
                onChange={(e) =>
                  setInviteRole(e.target.value as Exclude<BackofficeRole, 'super_admin'>)
                }
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
              >
                {INVITABLE_ROLES.map((r) => (
                  <option key={r} value={r}>
                    {ROLE_LABELS[r][language]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="block text-xs text-stone-300">{TEAM_COPY.langsLabel[language]}</span>
              <div className="flex flex-wrap gap-1.5">
                {availableLanguages.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => toggleItem(inviteLangs, l.code, setInviteLangs)}
                    className={`px-2.5 py-1.5 rounded-md border text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      inviteLangs.includes(l.code)
                        ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                        : 'hairline-divider bg-[#0b111c] text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {l.nativeName} ({l.code.toUpperCase()})
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs text-stone-300">{TEAM_COPY.typesLabel[language]}</span>
              <div className="flex flex-wrap gap-1.5">
                {ALL_CONTENT_TYPES.map((ct) => (
                  <button
                    key={ct}
                    type="button"
                    onClick={() => toggleItem(inviteTypes, ct, setInviteTypes)}
                    className={`px-2.5 py-1.5 rounded-md border text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      inviteTypes.includes(ct)
                        ? 'border-sky-400 bg-sky-500/20 text-sky-100'
                        : 'hairline-divider bg-[#0b111c] text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {CONTENT_TYPE_LABELS[ct][language]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ScopeSelectors
            language={language}
            selectedCommunities={inviteCommunities}
            selectedLayers={inviteLayers}
            onToggleCommunity={(cid) =>
              toggleOptionalScope(
                inviteCommunities,
                cid,
                BACKOFFICE_LIMITS.MAX_COMMUNITIES,
                setInviteCommunities,
              )
            }
            onToggleLayer={(lid) =>
              toggleOptionalScope(
                inviteLayers,
                lid,
                BACKOFFICE_LIMITS.MAX_LAYERS,
                setInviteLayers,
              )
            }
          />

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex-1 min-w-[220px]">
              <label className="block text-xs text-stone-300 mb-1">
                {TEAM_COPY.noteLabel[language]}
              </label>
              <input
                type="text"
                maxLength={BACKOFFICE_LIMITS.NOTE_MAX}
                value={inviteNote}
                onChange={(e) => setInviteNote(e.target.value)}
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              {TEAM_COPY.sendInvite[language]}
            </button>
          </div>
        </form>
      </section>

      {/* Section 3: Active & Suspended Editors Table */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-[#f8f3e8] flex items-center gap-2">
          <Shield className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
          <span>
            {TEAM_COPY.editorsTitle[language]} ({editors.length})
          </span>
        </h3>

        {editors.length === 0 ? (
          <p className="text-xs text-stone-400 py-3 border-t border-b hairline-divider">
            {TEAM_COPY.noneEditors[language]}
          </p>
        ) : (
          <div className="divide-y hairline-divider border-t border-b hairline-divider">
            {editors.map((ed) => {
              const isEditing = editingUid === ed.uid;
              const isSelf = Boolean(currentUserUid && ed.uid === currentUserUid);
              return (
                <div key={ed.uid} className="py-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-semibold text-stone-100 flex flex-wrap items-center gap-1.5">
                        <span>{ed.displayName}</span>
                        {isSelf && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/35 text-[10px] font-bold text-amber-200">
                            {TEAM_COPY.youBadge[language]}
                          </span>
                        )}
                        <span className="text-stone-500">·</span>
                        <span
                          className={`text-xs font-medium ${
                            ed.status === 'active' ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {ed.status === 'active'
                            ? TEAM_COPY.active[language]
                            : TEAM_COPY.suspended[language]}
                        </span>
                      </p>
                      <p className="text-xs text-stone-400 font-mono truncate">
                        {ed.email} · {ROLE_LABELS[ed.role][language]}
                      </p>
                      {ed.affiliation && (
                        <p className="text-xs text-sky-200/90">{ed.affiliation}</p>
                      )}
                      <p className="text-xs text-stone-300">
                        <span className="font-mono text-amber-200/90">
                          {ed.allowedLanguages.join(', ').toUpperCase()}
                        </span>
                        <span className="text-stone-500 mx-2">·</span>
                        <span>
                          {ed.allowedContentTypes
                            .map((ct) => CONTENT_TYPE_LABELS[ct][language])
                            .join(', ')}
                        </span>
                        {(ed.allowedCommunities && ed.allowedCommunities.length > 0) && (
                          <>
                            <span className="text-stone-500 mx-2">·</span>
                            <span className="text-emerald-300/90">
                              {ed.allowedCommunities
                                .map((cid) => formatCommunityLabel(cid, language))
                                .join(', ')}
                            </span>
                          </>
                        )}
                        {(ed.allowedLayers && ed.allowedLayers.length > 0) && (
                          <>
                            <span className="text-stone-500 mx-2">·</span>
                            <span className="font-mono text-violet-300/90">
                              {ed.allowedLayers
                                .map((lid) =>
                                  lid in OR_AMIM_LAYERS
                                    ? OR_AMIM_LAYERS[lid as keyof typeof OR_AMIM_LAYERS].shortCode
                                    : lid,
                                )
                                .join(', ')}
                            </span>
                          </>
                        )}
                      </p>
                      {ed.note && (
                        <p className="text-[11px] text-stone-400 italic">{ed.note}</p>
                      )}
                    </div>
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => startEditEditor(ed)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline-divider hover:bg-white/10 text-xs font-medium text-stone-200 cursor-pointer whitespace-nowrap"
                      >
                        <Pencil className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                        <span>{TEAM_COPY.editDetails[language]}</span>
                      </button>
                    )}
                  </div>

                  {isEditing && (
                    <div className="bg-[#121a2a] border hairline-divider rounded-xl p-4 space-y-3.5">
                      {editError && <p className="text-xs text-rose-300">{editError}</p>}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.nameLabel[language]}
                          </label>
                          <input
                            type="text"
                            maxLength={BACKOFFICE_LIMITS.DISPLAY_NAME_MAX}
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.emailLabel[language]}{' '}
                            <span className="text-[11px] text-stone-500">
                              ({TEAM_COPY.emailVerifiedHint[language]})
                            </span>
                          </label>
                          <input
                            type="email"
                            dir="ltr"
                            value={ed.email}
                            readOnly
                            disabled
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c]/60 px-3 py-2 text-xs text-stone-400 font-mono cursor-not-allowed"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.affiliationLabel[language]}
                          </label>
                          <input
                            type="text"
                            maxLength={BACKOFFICE_LIMITS.AFFILIATION_MAX}
                            placeholder={TEAM_COPY.affiliationPlaceholder[language]}
                            value={editAffiliation}
                            onChange={(e) => setEditAffiliation(e.target.value)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.roleLabel[language]}
                          </label>
                          <select
                            value={editRole}
                            onChange={(e) => setEditRole(e.target.value as BackofficeRole)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          >
                            {ALL_BACKOFFICE_ROLES.map((r) => (
                              <option key={r} value={r}>
                                {ROLE_LABELS[r][language]}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.statusLabel[language]}
                          </label>
                          <select
                            value={editStatus}
                            disabled={isSelf}
                            onChange={(e) => setEditStatus(e.target.value as EditorStatus)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100 disabled:opacity-60 disabled:cursor-not-allowed"
                          >
                            <option value="active">{TEAM_COPY.active[language]}</option>
                            <option value="suspended">{TEAM_COPY.suspended[language]}</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-stone-300 mb-1">
                          {TEAM_COPY.noteLabel[language]}
                        </label>
                        <input
                          type="text"
                          maxLength={BACKOFFICE_LIMITS.NOTE_MAX}
                          value={editNote}
                          onChange={(e) => setEditNote(e.target.value)}
                          className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-xs text-stone-300">{TEAM_COPY.langsLabel[language]}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {availableLanguages.map((l) => (
                            <button
                              key={l.code}
                              type="button"
                              onClick={() => toggleItem(editLangs, l.code, setEditLangs)}
                              className={`px-2.5 py-1 rounded-md border text-xs cursor-pointer ${
                                editLangs.includes(l.code)
                                  ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                                  : 'hairline-divider bg-[#0b111c] text-stone-400'
                              }`}
                            >
                              {l.nativeName} ({l.code})
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-xs text-stone-300">{TEAM_COPY.typesLabel[language]}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {ALL_CONTENT_TYPES.map((ct) => (
                            <button
                              key={ct}
                              type="button"
                              onClick={() => toggleItem(editTypes, ct, setEditTypes)}
                              className={`px-2.5 py-1 rounded-md border text-xs cursor-pointer ${
                                editTypes.includes(ct)
                                  ? 'border-sky-400 bg-sky-500/20 text-sky-100'
                                  : 'hairline-divider bg-[#0b111c] text-stone-400'
                              }`}
                            >
                              {CONTENT_TYPE_LABELS[ct][language]}
                            </button>
                          ))}
                        </div>
                      </div>

                      <ScopeSelectors
                        language={language}
                        selectedCommunities={editCommunities}
                        selectedLayers={editLayers}
                        onToggleCommunity={(cid) =>
                          toggleOptionalScope(
                            editCommunities,
                            cid,
                            BACKOFFICE_LIMITS.MAX_COMMUNITIES,
                            setEditCommunities,
                          )
                        }
                        onToggleLayer={(lid) =>
                          toggleOptionalScope(
                            editLayers,
                            lid,
                            BACKOFFICE_LIMITS.MAX_LAYERS,
                            setEditLayers,
                          )
                        }
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t hairline-divider">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={async () => {
                              if (!editName.trim()) {
                                setEditError(TEAM_COPY.nameRequired[language]);
                                return;
                              }
                              setEditError(null);
                              await onUpdateEditor(ed.uid, {
                                displayName: editName.trim(),
                                affiliation: editAffiliation.trim(),
                                note: editNote.trim(),
                                role: editRole,
                                status: isSelf ? 'active' : editStatus,
                                allowedLanguages: editLangs,
                                allowedContentTypes: editTypes,
                                allowedCommunities: editCommunities,
                                allowedLayers: editLayers,
                              });
                              setEditingUid(null);
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{TEAM_COPY.saveDetails[language]}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingUid(null);
                              setConfirmDeleteUid(null);
                            }}
                            className="px-3 py-1.5 rounded-lg border hairline-divider text-xs text-stone-300 hover:bg-white/10 cursor-pointer"
                          >
                            {TEAM_COPY.cancel[language]}
                          </button>
                        </div>

                        {!isSelf && (
                          <div className="flex items-center gap-2">
                            {confirmDeleteUid === ed.uid ? (
                              <>
                                <span className="text-xs text-rose-200 font-medium">
                                  {TEAM_COPY.confirmDeleteEditor[language]}
                                </span>
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={async () => {
                                    await onDeleteEditor(ed.uid);
                                    setEditingUid(null);
                                    setConfirmDeleteUid(null);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                                >
                                  {TEAM_COPY.confirmYes[language]}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteUid(null)}
                                  className="px-2.5 py-1 rounded-lg border hairline-divider text-xs text-stone-300 hover:bg-white/10 cursor-pointer"
                                >
                                  {TEAM_COPY.cancel[language]}
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => setConfirmDeleteUid(ed.uid)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-400/35 text-rose-300 hover:bg-rose-500/15 text-xs cursor-pointer whitespace-nowrap"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{TEAM_COPY.deleteEditor[language]}</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 4: Gmail Invitations */}
      {invites.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold text-stone-200">
            {TEAM_COPY.invitesTitle[language]} ({invites.length})
          </h3>
          <div className="divide-y hairline-divider border-t border-b hairline-divider">
            {invites.map((inv) => {
              const isEditingInv = editingInviteId === inv.inviteId;
              const isClaimed = inv.status === 'claimed';
              return (
                <div key={inv.inviteId} className="py-3.5 space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-stone-100 font-medium">
                        {inv.displayName}{' '}
                        <span className="text-stone-400 font-mono">({inv.email})</span>
                      </p>
                      <p className="text-stone-400">
                        {ROLE_LABELS[inv.role][language]} ·{' '}
                        <span className="font-mono text-amber-200/90">
                          {inv.allowedLanguages.join(', ').toUpperCase()}
                        </span>{' '}
                        ·{' '}
                        <span>
                          {inv.allowedContentTypes
                            .map((ct) => CONTENT_TYPE_LABELS[ct][language])
                            .join(', ')}
                        </span>
                        {(inv.allowedCommunities && inv.allowedCommunities.length > 0) && (
                          <>
                            {' '}·{' '}
                            <span className="text-emerald-300/90">
                              {inv.allowedCommunities
                                .map((cid) => formatCommunityLabel(cid, language))
                                .join(', ')}
                            </span>
                          </>
                        )}
                        {(inv.allowedLayers && inv.allowedLayers.length > 0) && (
                          <>
                            {' '}·{' '}
                            <span className="font-mono text-violet-300/90">
                              {inv.allowedLayers
                                .map((lid) =>
                                  lid in OR_AMIM_LAYERS
                                    ? OR_AMIM_LAYERS[lid as keyof typeof OR_AMIM_LAYERS].shortCode
                                    : lid,
                                )
                                .join(', ')}
                            </span>
                          </>
                        )}{' '}
                        ·{' '}
                        <span
                          className={
                            inv.status === 'invited'
                              ? 'text-amber-300 font-medium'
                              : inv.status === 'claimed'
                                ? 'text-emerald-400 font-medium'
                                : 'text-rose-400 font-medium'
                          }
                        >
                          {TEAM_COPY.inviteStatuses[inv.status][language]}
                        </span>
                      </p>
                      {inv.note && <p className="text-[11px] text-stone-400 italic">{inv.note}</p>}
                    </div>

                    {!isClaimed && !isEditingInv && (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => startEditInvite(inv)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border hairline-divider hover:bg-white/10 text-stone-200 font-medium cursor-pointer whitespace-nowrap"
                        >
                          <Pencil className="w-3 h-3 text-amber-300 shrink-0" aria-hidden="true" />
                          <span>{TEAM_COPY.editDetails[language]}</span>
                        </button>
                        {inv.status === 'invited' && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => void onRevokeInvite(inv.inviteId)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-400/35 text-rose-300 hover:bg-rose-500/15 cursor-pointer whitespace-nowrap"
                          >
                            <Trash2 className="w-3 h-3" aria-hidden="true" />
                            <span>{TEAM_COPY.revoke[language]}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {isEditingInv && !isClaimed && (
                    <div className="bg-[#121a2a] border hairline-divider rounded-xl p-4 space-y-3.5">
                      {editInvError && <p className="text-xs text-rose-300">{editInvError}</p>}

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.emailLabel[language]}
                          </label>
                          <input
                            type="email"
                            dir="ltr"
                            value={editInvEmail}
                            onChange={(e) => setEditInvEmail(e.target.value)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100 font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.nameLabel[language]}
                          </label>
                          <input
                            type="text"
                            maxLength={BACKOFFICE_LIMITS.DISPLAY_NAME_MAX}
                            value={editInvName}
                            onChange={(e) => setEditInvName(e.target.value)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.roleLabel[language]}
                          </label>
                          <select
                            value={editInvRole}
                            onChange={(e) =>
                              setEditInvRole(e.target.value as Exclude<BackofficeRole, 'super_admin'>)
                            }
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          >
                            {INVITABLE_ROLES.map((r) => (
                              <option key={r} value={r}>
                                {ROLE_LABELS[r][language]}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.inviteStatusLabel[language]}
                          </label>
                          <select
                            value={editInvStatus}
                            onChange={(e) =>
                              setEditInvStatus(e.target.value === 'revoked' ? 'revoked' : 'invited')
                            }
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          >
                            <option value="invited">{TEAM_COPY.inviteStatuses.invited[language]}</option>
                            <option value="revoked">{TEAM_COPY.inviteStatuses.revoked[language]}</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-stone-300 mb-1">
                          {TEAM_COPY.noteLabel[language]}
                        </label>
                        <input
                          type="text"
                          maxLength={BACKOFFICE_LIMITS.NOTE_MAX}
                          value={editInvNote}
                          onChange={(e) => setEditInvNote(e.target.value)}
                          className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-xs text-stone-300">{TEAM_COPY.langsLabel[language]}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {availableLanguages.map((l) => (
                            <button
                              key={l.code}
                              type="button"
                              onClick={() => toggleItem(editInvLangs, l.code, setEditInvLangs)}
                              className={`px-2.5 py-1 rounded-md border text-xs cursor-pointer ${
                                editInvLangs.includes(l.code)
                                  ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                                  : 'hairline-divider bg-[#0b111c] text-stone-400'
                              }`}
                            >
                              {l.nativeName} ({l.code})
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-xs text-stone-300">{TEAM_COPY.typesLabel[language]}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {ALL_CONTENT_TYPES.map((ct) => (
                            <button
                              key={ct}
                              type="button"
                              onClick={() => toggleItem(editInvTypes, ct, setEditInvTypes)}
                              className={`px-2.5 py-1 rounded-md border text-xs cursor-pointer ${
                                editInvTypes.includes(ct)
                                  ? 'border-sky-400 bg-sky-500/20 text-sky-100'
                                  : 'hairline-divider bg-[#0b111c] text-stone-400'
                              }`}
                            >
                              {CONTENT_TYPE_LABELS[ct][language]}
                            </button>
                          ))}
                        </div>
                      </div>

                      <ScopeSelectors
                        language={language}
                        selectedCommunities={editInvCommunities}
                        selectedLayers={editInvLayers}
                        onToggleCommunity={(cid) =>
                          toggleOptionalScope(
                            editInvCommunities,
                            cid,
                            BACKOFFICE_LIMITS.MAX_COMMUNITIES,
                            setEditInvCommunities,
                          )
                        }
                        onToggleLayer={(lid) =>
                          toggleOptionalScope(
                            editInvLayers,
                            lid,
                            BACKOFFICE_LIMITS.MAX_LAYERS,
                            setEditInvLayers,
                          )
                        }
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t hairline-divider">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={async () => {
                              if (!isValidBackofficeEmail(editInvEmail)) {
                                setEditInvError(TEAM_COPY.invalidEmail[language]);
                                return;
                              }
                              if (!editInvName.trim()) {
                                setEditInvError(TEAM_COPY.nameRequired[language]);
                                return;
                              }
                              setEditInvError(null);
                              await onUpdateInvite(inv.inviteId, {
                                email: editInvEmail,
                                displayName: editInvName.trim(),
                                role: editInvRole,
                                status: editInvStatus,
                                allowedLanguages: editInvLangs,
                                allowedContentTypes: editInvTypes,
                                allowedCommunities: editInvCommunities,
                                allowedLayers: editInvLayers,
                                note: editInvNote.trim(),
                              });
                              setEditingInviteId(null);
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{TEAM_COPY.saveDetails[language]}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingInviteId(null);
                              setConfirmDeleteInviteId(null);
                            }}
                            className="px-3 py-1.5 rounded-lg border hairline-divider text-xs text-stone-300 hover:bg-white/10 cursor-pointer"
                          >
                            {TEAM_COPY.cancel[language]}
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          {confirmDeleteInviteId === inv.inviteId ? (
                            <>
                              <span className="text-xs text-rose-200 font-medium">
                                {TEAM_COPY.confirmDeleteInvite[language]}
                              </span>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={async () => {
                                  await onDeleteInvite(inv.inviteId);
                                  setEditingInviteId(null);
                                  setConfirmDeleteInviteId(null);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                              >
                                {TEAM_COPY.confirmYes[language]}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteInviteId(null)}
                                className="px-2.5 py-1 rounded-lg border hairline-divider text-xs text-stone-300 hover:bg-white/10 cursor-pointer"
                              >
                                {TEAM_COPY.cancel[language]}
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => setConfirmDeleteInviteId(inv.inviteId)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-400/35 text-rose-300 hover:bg-rose-500/15 text-xs cursor-pointer whitespace-nowrap"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{TEAM_COPY.deleteInvite[language]}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
