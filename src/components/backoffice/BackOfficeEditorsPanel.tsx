import { Check, MailPlus, RefreshCw, Shield, Trash2, UserCheck, UserX } from 'lucide-react';
import { useState } from 'react';
import {
  ALL_CONTENT_TYPES,
  CONTENT_TYPE_LABELS,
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
import type { LanguageCode } from '../../types';

interface BackOfficeEditorsPanelProps {
  language: LanguageCode;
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
    role: BackofficeRole;
    allowedLanguages: string[];
    allowedContentTypes: BackofficeContentType[];
    note: string;
  }) => Promise<void>;
  onRevokeInvite: (inviteId: string) => Promise<void>;
  onApproveRequest: (
    req: EditorRequest,
    config: {
      role: BackofficeRole;
      allowedLanguages: string[];
      allowedContentTypes: BackofficeContentType[];
      reviewNote: string;
    },
  ) => Promise<void>;
  onRejectRequest: (requesterId: string, reviewNote: string) => Promise<void>;
  onUpdateEditor: (
    uid: string,
    patch: {
      displayName: string;
      role: BackofficeRole;
      status: EditorStatus;
      allowedLanguages: string[];
      allowedContentTypes: BackofficeContentType[];
    },
  ) => Promise<void>;
}

const TEAM_COPY = {
  heading: { he: 'ניהול עורכים והרשאות (Gmail RBAC)', ar: 'إدارة المحررين والصلاحيات', en: 'Editors & Permissions (Gmail RBAC)' },
  inviteTitle: { he: 'הזמנת עורך/ת חדש/ה לפי Gmail', ar: 'دعوة محرر جديد عبر Gmail', en: 'Pre-Invite Collaborator by Gmail' },
  emailLabel: { he: 'כתובת Gmail', ar: 'بريد Gmail', en: 'Gmail Address' },
  nameLabel: { he: 'שם העורך/ת', ar: 'اسم المحرر', en: 'Display Name' },
  roleLabel: { he: 'תפקיד והרשאת פרסום', ar: 'الدور وصلاحية النشر', en: 'Editorial Role' },
  langsLabel: { he: 'שפות מורשות לעריכה', ar: 'اللغات المسموح بتحريرها', en: 'Allowed Languages' },
  typesLabel: { he: 'סוגי תכנים מורשים', ar: 'أنواع المحتوى المسموحة', en: 'Allowed Content Types' },
  noteLabel: { he: 'הערה פנימית (אופציונלי)', ar: 'ملاحظة داخلية (اختياري)', en: 'Optional Note' },
  sendInvite: { he: 'שמור הזמנה', ar: 'حفظ الدعوة', en: 'Create Invite' },
  pendingTitle: { he: 'בקשות הצטרפות ממתינות', ar: 'طلبات انضمام قيد الانتظار', en: 'Pending Access Requests' },
  editorsTitle: { he: 'צוות העורכים הפעיל', ar: 'فريق المحررين النشط', en: 'Active & Suspended Editors' },
  invitesTitle: { he: 'הזמנות Gmail שנשלחו', ar: 'دعوات Gmail المرسلة', en: 'Gmail Invitations' },
  nonePending: { he: 'אין בקשות הצטרפות ממתינות כרגע.', ar: 'لا توجد طلبات انضمام حالياً.', en: 'No pending access requests.' },
  noneEditors: { he: 'טרם נוספו עורכים מלבד מנהל־העל הראשי.', ar: 'لم يُضف محررون بعد.', en: 'No additional editors configured yet.' },
  approve: { he: 'אשר והפעל', ar: 'موافقة وتفعيل', en: 'Approve & Activate' },
  reject: { he: 'דחה', ar: 'رفض', en: 'Reject' },
  revoke: { he: 'בטל הזמנה', ar: 'إلغاء الدعوة', en: 'Revoke' },
  editPerms: { he: 'ערוך הרשאות', ar: 'تعديل الصلاحيات', en: 'Edit Scope' },
  savePerms: { he: 'שמור הרשאות', ar: 'حفظ الصلاحيات', en: 'Save Permissions' },
  cancel: { he: 'ביטול', ar: 'إلغاء', en: 'Cancel' },
  active: { he: 'פעיל', ar: 'نشط', en: 'Active' },
  suspended: { he: 'מושהה', ar: 'معلّق', en: 'Suspended' },
};

export function BackOfficeEditorsPanel({
  language,
  availableLanguages,
  editors,
  invites,
  requests,
  loading,
  busy,
  onRefresh,
  onCreateInvite,
  onRevokeInvite,
  onApproveRequest,
  onRejectRequest,
  onUpdateEditor,
}: BackOfficeEditorsPanelProps) {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [inviteRole, setInviteRole] = useState<BackofficeRole>('editor');
  const [inviteLangs, setInviteLangs] = useState<string[]>(['en']);
  const [inviteTypes, setInviteTypes] = useState<BackofficeContentType[]>(['concept', 'card']);
  const [inviteNote, setInviteNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  // Inline approval customization per pending request
  const [reviewingReqId, setReviewingReqId] = useState<string | null>(null);
  const [reqRole, setReqRole] = useState<BackofficeRole>('editor');
  const [reqLangs, setReqLangs] = useState<string[]>(['en']);
  const [reqTypes, setReqTypes] = useState<BackofficeContentType[]>(['concept']);
  const [reqNote, setReqNote] = useState('');

  // Inline permission editor for an existing editor
  const [editingUid, setEditingUid] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState<BackofficeRole>('editor');
  const [editStatus, setEditStatus] = useState<EditorStatus>('active');
  const [editLangs, setEditLangs] = useState<string[]>([]);
  const [editTypes, setEditTypes] = useState<BackofficeContentType[]>([]);

  const toggleItem = <T extends string>(arr: T[], value: T, setter: (v: T[]) => void) => {
    if (arr.includes(value)) {
      if (arr.length > 1) setter(arr.filter((x) => x !== value));
    } else {
      setter([...arr, value]);
    }
  };

  const pendingRequests = requests.filter((r) => r.status === 'pending');

  const handleInviteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!isValidBackofficeEmail(inviteEmail)) {
      setFormError(
        language === 'en'
          ? 'Please enter a valid Gmail address.'
          : 'יש להזין כתובת Gmail תקינה.',
      );
      return;
    }
    await onCreateInvite({
      email: inviteEmail,
      displayName: inviteName.trim() || inviteEmail.split('@')[0],
      role: inviteRole,
      allowedLanguages: inviteLangs,
      allowedContentTypes: inviteTypes,
      note: inviteNote,
    });
    setInviteEmail('');
    setInviteName('');
    setInviteNote('');
  };

  const startReviewRequest = (req: EditorRequest) => {
    setReviewingReqId(req.requesterId);
    setReqRole('editor');
    setReqLangs(req.requestedLanguages.length > 0 ? req.requestedLanguages : ['en']);
    setReqTypes(req.requestedContentTypes.length > 0 ? req.requestedContentTypes : ['concept']);
    setReqNote('');
  };

  const startEditEditor = (ed: EditorProfile) => {
    setEditingUid(ed.uid);
    setEditName(ed.displayName);
    setEditRole(ed.role);
    setEditStatus(ed.status);
    setEditLangs([...ed.allowedLanguages]);
    setEditTypes([...ed.allowedContentTypes]);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#f8f3e8]">
            {TEAM_COPY.heading[language]}
          </h2>
          <p className="text-xs text-stone-400 tabular-nums mt-0.5">
            {editors.length} {TEAM_COPY.editorsTitle[language]} · {pendingRequests.length}{' '}
            {TEAM_COPY.pendingTitle[language]} · {invites.filter((i) => i.status === 'invited').length}{' '}
            {TEAM_COPY.invitesTitle[language]}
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
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.roleLabel[language]}
                          </label>
                          <select
                            value={reqRole}
                            onChange={(e) => setReqRole(e.target.value as BackofficeRole)}
                            className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                          >
                            <option value="editor">{ROLE_LABELS.editor[language]}</option>
                            <option value="reviewer">{ROLE_LABELS.reviewer[language]}</option>
                            <option value="super_admin">{ROLE_LABELS.super_admin[language]}</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-stone-300 mb-1">
                            {TEAM_COPY.noteLabel[language]}
                          </label>
                          <input
                            type="text"
                            maxLength={300}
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

                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => {
                            await onApproveRequest(req, {
                              role: reqRole,
                              allowedLanguages: reqLangs,
                              allowedContentTypes: reqTypes,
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
        <h3 className="text-sm font-semibold text-[#f8f3e8] flex items-center gap-2">
          <MailPlus className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
          <span>{TEAM_COPY.inviteTitle[language]}</span>
        </h3>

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
                maxLength={80}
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
                onChange={(e) => setInviteRole(e.target.value as BackofficeRole)}
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
              >
                <option value="editor">{ROLE_LABELS.editor[language]}</option>
                <option value="reviewer">{ROLE_LABELS.reviewer[language]}</option>
                <option value="super_admin">{ROLE_LABELS.super_admin[language]}</option>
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

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex-1 min-w-[220px]">
              <label className="block text-xs text-stone-300 mb-1">
                {TEAM_COPY.noteLabel[language]}
              </label>
              <input
                type="text"
                maxLength={300}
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
              return (
                <div key={ed.uid} className="py-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-semibold text-stone-100">
                        {ed.displayName}
                        <span className="text-stone-500 mx-2">·</span>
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
                      </p>
                    </div>
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => startEditEditor(ed)}
                        className="px-3 py-1.5 rounded-lg border hairline-divider hover:bg-white/10 text-xs font-medium text-stone-200 cursor-pointer whitespace-nowrap"
                      >
                        {TEAM_COPY.editPerms[language]}
                      </button>
                    )}
                  </div>

                  {isEditing && (
                    <div className="bg-[#121a2a] border hairline-divider rounded-xl p-4 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                        />
                        <select
                          value={editRole}
                          onChange={(e) => setEditRole(e.target.value as BackofficeRole)}
                          className="rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                        >
                          <option value="editor">{ROLE_LABELS.editor[language]}</option>
                          <option value="reviewer">{ROLE_LABELS.reviewer[language]}</option>
                          <option value="super_admin">{ROLE_LABELS.super_admin[language]}</option>
                        </select>
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value as EditorStatus)}
                          className="rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
                        >
                          <option value="active">{TEAM_COPY.active[language]}</option>
                          <option value="suspended">{TEAM_COPY.suspended[language]}</option>
                        </select>
                      </div>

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

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => {
                            await onUpdateEditor(ed.uid, {
                              displayName: editName,
                              role: editRole,
                              status: editStatus,
                              allowedLanguages: editLangs,
                              allowedContentTypes: editTypes,
                            });
                            setEditingUid(null);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{TEAM_COPY.savePerms[language]}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingUid(null)}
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

      {/* Section 4: Gmail Invitations */}
      {invites.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold text-stone-200">
            {TEAM_COPY.invitesTitle[language]} ({invites.length})
          </h3>
          <div className="divide-y hairline-divider border-t border-b hairline-divider">
            {invites.map((inv) => (
              <div
                key={inv.inviteId}
                className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-0.5">
                  <p className="text-stone-100 font-medium">
                    {inv.displayName}{' '}
                    <span className="text-stone-400 font-mono">({inv.email})</span>
                  </p>
                  <p className="text-stone-400">
                    {ROLE_LABELS[inv.role][language]} ·{' '}
                    <span className="font-mono">{inv.allowedLanguages.join(', ').toUpperCase()}</span>{' '}
                    ·{' '}
                    <span
                      className={
                        inv.status === 'invited'
                          ? 'text-amber-300'
                          : inv.status === 'claimed'
                            ? 'text-emerald-400'
                            : 'text-rose-400'
                      }
                    >
                      {inv.status}
                    </span>
                  </p>
                </div>
                {inv.status === 'invited' && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void onRevokeInvite(inv.inviteId)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-400/35 text-rose-300 hover:bg-rose-500/15 cursor-pointer whitespace-nowrap"
                  >
                    <Trash2 className="w-3 h-3" aria-hidden="true" />
                    <span>{TEAM_COPY.revoke[language]}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
