import { CheckCircle2, Clock, LogIn, LogOut, ShieldAlert, UserCheck, UserPlus } from 'lucide-react';
import { useState } from 'react';
import {
  ALL_CONTENT_TYPES,
  CONTENT_TYPE_LABELS,
  ROLE_LABELS,
  type BackofficeContentType,
  type BackofficeLanguage,
  type EditorAccessState,
} from '../../backoffice/types';
import type { LanguageCode } from '../../types';

interface BackOfficeAuthGateProps {
  language: LanguageCode;
  access: EditorAccessState;
  availableLanguages: BackofficeLanguage[];
  busy: boolean;
  errorMsg: string | null;
  onSignInGoogle: () => void;
  onSignOut: () => void;
  onClaimInvite: () => void;
  onSubmitRequest: (input: {
    displayName: string;
    requestedLanguages: string[];
    requestedContentTypes: BackofficeContentType[];
    bioNote: string;
  }) => void;
}

const GATE_COPY = {
  title: {
    he: 'מערכת ניהול תוכן בינלאומית — אור עמים',
    ar: 'نظام إدارة المحتوى الدولي — نور الأمم',
    en: 'Or Amim — International Back Office',
  },
  signedOutDesc: {
    he: 'התחברו עם חשבון ה־Gmail שלכם בדפדפן. עורכים שהוזמנו מראש יופעלו אוטומטית; משתפי פעולה חדשים יכולים להגיש בקשת הרשאה לפי שפות ותחומי תוכן.',
    ar: 'سجّلوا الدخول بحساب Gmail في المتصفح. يتم تفعيل المحررين المدعوين تلقائياً، ويمكن للمساهمين الجدد إرسال طلب صلاحية حسب اللغات والمجالات.',
    en: 'Sign in with your browser Gmail account. Pre-invited editors activate automatically; new international collaborators can submit a role request by language and content scope.',
  },
  signInBtn: {
    he: 'כניסה / הרשמה עם חשבון Google (Gmail)',
    ar: 'الدخول / التسجيل عبر حساب Google (Gmail)',
    en: 'Sign in / Register with Google (Gmail)',
  },
  inviteHeading: {
    he: 'נמצאה הזמנת עריכה עבור חשבון ה־Gmail שלך',
    ar: 'تم العثور على دعوة تحرير لحساب Gmail الخاص بك',
    en: 'Editorial Invitation Ready for Your Gmail',
  },
  claimBtn: {
    he: 'הפעל הרשאות והיכנס ל־Back Office',
    ar: 'تفعيل الصلاحيات والدخول إلى لوحة الإدارة',
    en: 'Activate Permissions & Enter Back Office',
  },
  requestHeading: {
    he: 'הרשמה כעורך/ת בינלאומי/ת',
    ar: 'التسجيل كمحرر/ة في المشروع الدولي',
    en: 'Request Back Office Editor Access',
  },
  requestSub: {
    he: 'חשבון ה־Gmail שלך זוהה בדפדפן. בחרו את השפות וסוגי התכנים שתרצו לערוך — מנהל המערכת יאשר ויפעיל את ההרשאה.',
    ar: 'تم التعرف على حساب Gmail الخاص بك. اختر اللغات وأنواع المحتوى التي تود تحريرها ليقوم المدير باعتماد الصلاحية.',
    en: 'Your Gmail identity is verified. Choose the languages and content types you wish to collaborate on so the super-admin can approve your scope.',
  },
  pendingTitle: {
    he: 'בקשת ההצטרפות שלך ממתינה לאישור מנהל',
    ar: 'طلب انضمامك قيد المراجعة لدى المدير',
    en: 'Your Access Request Is Pending Approval',
  },
  rejectedTitle: {
    he: 'הבקשה הקודמת לא אושרה — ניתן לפנות למנהל הפרויקט',
    ar: 'لم تتم الموافقة على الطلب السابق — يمكن التواصل مع مدير المشروع',
    en: 'Previous Request Not Approved',
  },
  suspendedTitle: {
    he: 'הרשאת העריכה שלך מושהית כרגע',
    ar: 'صلاحية التحرير الخاصة بك معلّقة حالياً',
    en: 'Editor Access Currently Suspended',
  },
  offlineTitle: {
    he: 'חיבור הענן (Firebase) אינו זמין כרגע',
    ar: 'اتصال السحابة غير متاح حالياً',
    en: 'Cloud Connection Unavailable',
  },
  unverifiedTitle: {
    he: 'נדרש חשבון Gmail מאומת',
    ar: 'يلزم حساب Gmail موثّق',
    en: 'Verified Gmail Account Required',
  },
  signOut: { he: 'החלף חשבון / התנתק', ar: 'تبديل الحساب / خروج', en: 'Switch Account / Sign Out' },
  displayName: { he: 'שם מלא להצגה', ar: 'الاسم الكامل للعرض', en: 'Display Name' },
  selectLangs: { he: 'שפות עריכה מבוקשות', ar: 'لغات التحرير المطلوبة', en: 'Requested Languages' },
  selectTypes: { he: 'סוגי מושגים ותכנים מבוקשים', ar: 'أنواع المحتوى المطلوبة', en: 'Requested Content Types' },
  bioLabel: { he: 'היכרות קצרה / ניסיון פדגוגי או שפתי', ar: 'نبذة قصيرة / الخبرة اللغوية أو التربوية', en: 'Short Background / Language Experience' },
  submitRequest: { he: 'שלח בקשת הרשאה', ar: 'إرسال طلب الصلاحية', en: 'Submit Access Request' },
  updateRequest: { he: 'עדכן בקשה', ar: 'تحديث الطلب', en: 'Update Request' },
};

export function BackOfficeAuthGate({
  language,
  access,
  availableLanguages,
  busy,
  errorMsg,
  onSignInGoogle,
  onSignOut,
  onClaimInvite,
  onSubmitRequest,
}: BackOfficeAuthGateProps) {
  const [displayName, setDisplayName] = useState(
    access.ownRequest?.displayName || access.displayName || '',
  );
  const [selectedLangs, setSelectedLangs] = useState<string[]>(
    access.ownRequest?.requestedLanguages ?? [language],
  );
  const [selectedTypes, setSelectedTypes] = useState<BackofficeContentType[]>(
    access.ownRequest?.requestedContentTypes ?? ['concept', 'card'],
  );
  const [bioNote, setBioNote] = useState(access.ownRequest?.bioNote ?? '');

  const toggleLang = (code: string) => {
    setSelectedLangs((prev) =>
      prev.includes(code)
        ? prev.length > 1
          ? prev.filter((c) => c !== code)
          : prev
        : [...prev, code],
    );
  };

  const toggleType = (ct: BackofficeContentType) => {
    setSelectedTypes((prev) =>
      prev.includes(ct)
        ? prev.length > 1
          ? prev.filter((t) => t !== ct)
          : prev
        : [...prev, ct],
    );
  };

  const editableLanguages = availableLanguages.filter((l) => l.enabledForEditing);

  return (
    <div className="max-w-2xl mx-auto py-8 sm:py-12 px-4 sm:px-6 space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-amber-300/90">
          {language === 'ar'
            ? 'نور الأمم · بوابة المحررين'
            : language === 'en'
              ? 'Or Amim · Editorial Access'
              : 'אור עמים · כניסת עורכים'}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f8f3e8]">
          {GATE_COPY.title[language]}
        </h2>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200 leading-relaxed"
        >
          {errorMsg}
        </div>
      )}

      {access.kind === 'offline' && (
        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-6 space-y-2">
          <p className="text-sm font-semibold text-amber-200">{GATE_COPY.offlineTitle[language]}</p>
          <p className="text-xs text-stone-300 leading-relaxed">
            {language === 'en'
              ? 'Firebase configuration is unavailable in this environment. The learner app continues in offline local mode.'
              : 'חיבור Firebase אינו זמין בסביבה זו. אפליקציית הלומדים ממשיכה לפעול במצב מקומי.'}
          </p>
        </div>
      )}

      {access.kind === 'signed_out' && (
        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-6 space-y-5">
          <p className="text-sm text-stone-200 leading-relaxed">
            {GATE_COPY.signedOutDesc[language]}
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={onSignInGoogle}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{GATE_COPY.signInBtn[language]}</span>
          </button>
        </div>
      )}

      {access.kind === 'unverified' && (
        <div className="rounded-xl border border-amber-400/35 bg-[#121a2a] p-6 space-y-4">
          <div className="flex items-center gap-2 text-amber-200 font-semibold text-sm">
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{GATE_COPY.unverifiedTitle[language]}</span>
          </div>
          <p className="text-xs text-stone-300">
            {access.email || '—'}
          </p>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-semibold text-stone-200 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{GATE_COPY.signOut[language]}</span>
          </button>
        </div>
      )}

      {access.kind === 'invite_ready' && access.pendingInvite && (
        <div className="rounded-xl border border-emerald-400/35 bg-[#121a2a] p-6 space-y-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-emerald-300 font-semibold text-base">
              <UserCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{GATE_COPY.inviteHeading[language]}</span>
            </div>
            <p className="text-xs text-stone-400 font-mono">
              {access.email} · {ROLE_LABELS[access.pendingInvite.role][language]}
            </p>
          </div>

          <div className="border-t hairline-divider pt-4 space-y-2 text-xs text-stone-200">
            <p>
              <span className="text-stone-400">{GATE_COPY.selectLangs[language]}: </span>
              <span className="font-mono">{access.pendingInvite.allowedLanguages.join(' · ')}</span>
            </p>
            <p>
              <span className="text-stone-400">{GATE_COPY.selectTypes[language]}: </span>
              <span>
                {access.pendingInvite.allowedContentTypes
                  .map((ct) => CONTENT_TYPE_LABELS[ct][language])
                  .join(' · ')}
              </span>
            </p>
            {access.pendingInvite.note && (
              <p className="text-stone-300 pt-1">{access.pendingInvite.note}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={busy}
              onClick={onClaimInvite}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{GATE_COPY.claimBtn[language]}</span>
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-semibold text-stone-300 cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{GATE_COPY.signOut[language]}</span>
            </button>
          </div>
        </div>
      )}

      {access.kind === 'suspended' && (
        <div className="rounded-xl border border-rose-400/35 bg-[#121a2a] p-6 space-y-4">
          <p className="text-sm font-semibold text-rose-200">{GATE_COPY.suspendedTitle[language]}</p>
          <p className="text-xs text-stone-400 font-mono">{access.email}</p>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-semibold text-stone-200 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{GATE_COPY.signOut[language]}</span>
          </button>
        </div>
      )}

      {(access.kind === 'guest' ||
        access.kind === 'request_pending' ||
        access.kind === 'request_rejected') && (
        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-6 space-y-5">
          {access.kind === 'request_pending' && (
            <div className="pb-4 border-b hairline-divider space-y-1">
              <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{GATE_COPY.pendingTitle[language]}</span>
              </div>
              <p className="text-xs text-stone-400 font-mono">
                {access.email} · {access.ownRequest?.requestedLanguages.join(' / ')}
              </p>
            </div>
          )}

          {access.kind === 'request_rejected' && (
            <div className="pb-4 border-b hairline-divider space-y-1">
              <p className="text-sm font-semibold text-rose-200">{GATE_COPY.rejectedTitle[language]}</p>
              {access.ownRequest?.reviewNote && (
                <p className="text-xs text-stone-300">{access.ownRequest.reviewNote}</p>
              )}
            </div>
          )}

          {access.kind !== 'request_rejected' && (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                onSubmitRequest({
                  displayName: displayName || access.displayName || 'Editor',
                  requestedLanguages: selectedLangs,
                  requestedContentTypes: selectedTypes,
                  bioNote: bioNote.trim() || 'International language collaborator',
                });
              }}
            >
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#f8f3e8] flex items-center gap-2">
                  <UserPlus className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                  <span>{GATE_COPY.requestHeading[language]}</span>
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {GATE_COPY.requestSub[language]}
                </p>
                <p className="text-xs text-stone-400 font-mono pt-0.5">{access.email}</p>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-stone-200">
                  {GATE_COPY.displayName[language]}
                </label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-sm text-stone-100"
                />
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-medium text-stone-200">
                  {GATE_COPY.selectLangs[language]}
                </span>
                <div className="flex flex-wrap gap-2">
                  {editableLanguages.map((lang) => {
                    const active = selectedLangs.includes(lang.code);
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => toggleLang(lang.code)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                            : 'hairline-divider bg-[#0b111c] text-stone-300 hover:text-white'
                        }`}
                      >
                        {lang.nativeName} ({lang.code.toUpperCase()})
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-medium text-stone-200">
                  {GATE_COPY.selectTypes[language]}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ALL_CONTENT_TYPES.map((ct) => {
                    const active = selectedTypes.includes(ct);
                    return (
                      <label
                        key={ct}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                          active
                            ? 'border-amber-400/70 bg-amber-500/12 text-stone-100'
                            : 'hairline-divider bg-[#0b111c] text-stone-300 hover:text-white'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={active}
                          onChange={() => toggleType(ct)}
                          className="accent-amber-400"
                        />
                        <span>{CONTENT_TYPE_LABELS[ct][language]}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-stone-200">
                  {GATE_COPY.bioLabel[language]}
                </label>
                <textarea
                  rows={3}
                  required
                  maxLength={500}
                  value={bioNote}
                  onChange={(e) => setBioNote(e.target.value)}
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-sm text-stone-100 leading-relaxed"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {access.kind === 'request_pending'
                      ? GATE_COPY.updateRequest[language]
                      : GATE_COPY.submitRequest[language]}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-medium text-stone-300 cursor-pointer whitespace-nowrap"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{GATE_COPY.signOut[language]}</span>
                </button>
              </div>
            </form>
          )}

          {access.kind === 'request_rejected' && (
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-semibold text-stone-200 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{GATE_COPY.signOut[language]}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
