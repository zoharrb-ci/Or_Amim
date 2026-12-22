import {
  CheckCircle2,
  Clock,
  KeyRound,
  LogIn,
  LogOut,
  MailCheck,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ALL_CONTENT_TYPES,
  CONTENT_TYPE_LABELS,
  ROLE_LABELS,
  type BackofficeContentType,
  type BackofficeLanguage,
  type EditorAccessState,
} from '../../backoffice/types';
import type { LanguageCode } from '../../types';

export interface OtpChallengeViewState {
  codeSent: boolean;
  maskedEmail: string | null;
  deliveryMode: 'resend' | 'smtp' | 'preview_setup' | null;
  previewCode: string | null;
  cooldownSec: number;
  expiresInSec: number;
  attemptsRemaining: number | null;
}

interface BackOfficeAuthGateProps {
  language: LanguageCode;
  access: EditorAccessState;
  availableLanguages: BackofficeLanguage[];
  busy: boolean;
  errorMsg: string | null;
  requireOtpVerification?: boolean;
  otpState?: OtpChallengeViewState;
  onRequestOtpCode?: () => void;
  onVerifyOtpCode?: (code: string) => void;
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
    he: 'התחברו עם חשבון ה־Gmail שלכם בדפדפן. לאחר הזיהוי בחשבון Google, יתבצע אימות דו־שלבי עם קוד חד־פעמי לדוא״ל להבטחת כניסת עורכים מאובטחת.',
    ar: 'سجّلوا الدخول بحساب Gmail في المتصفح. بعد التحقق من حساب Google، يُطلب رمز تحقق لمرة واحدة يُرسل إلى البريد الإلكتروني لحماية دخول المحررين.',
    en: 'Sign in with your Google (Gmail) account. After Google sign-in, a one-time 6-digit email verification code protects editor access.',
  },
  signInBtn: {
    he: 'כניסה / הרשמה עם חשבון Google (Gmail)',
    ar: 'الدخول / التسجيل عبر حساب Google (Gmail)',
    en: 'Sign in / Register with Google (Gmail)',
  },
  otpStepBadge: {
    he: 'שלב 2 מתוך 2 · אימות דו־שלבי לדוא״ל',
    ar: 'الخطوة 2 من 2 · التحقق الثنائي عبر البريد',
    en: 'Step 2 of 2 · Email Verification Code',
  },
  otpTitle: {
    he: 'אימות כניסת עורך באמצעות קוד חד־פעמי לדוא״ל',
    ar: 'تأكيد دخول المحرر برمز تحقق عبر البريد الإلكتروني',
    en: 'Confirm Editor Sign-In with Email Code',
  },
  otpDesc: {
    he: 'זיהינו את חשבון ה־Gmail והרשאות העריכה שלך. לשמירה על אבטחת התכנים גם במחשבים משותפים, נשלח כעת קוד בן 6 ספרות לכתובת הדוא״ל שלך.',
    ar: 'تم التحقق من حساب Gmail وصلاحيات التحرير الخاصة بك. لحماية المحتوى حتى على الأجهزة المشتركة، سنرسل رمزاً مكوّناً من 6 أرقام إلى بريدك الإلكتروني.',
    en: 'Your Gmail account and editor permissions are verified. To protect editorial access on shared devices, send a single-use 6-digit code to your email.',
  },
  otpSendBtn: {
    he: 'שלח קוד אימות לדוא״ל',
    ar: 'إرسال رمز التحقق إلى البريد',
    en: 'Send 6-Digit Code to Email',
  },
  otpResendBtn: {
    he: 'שלח קוד חדש',
    ar: 'إعادة إرسال الرمز',
    en: 'Send New Code',
  },
  otpResendWait: {
    he: 'ניתן לשלוח שוב בעוד',
    ar: 'يمكن إعادة الإرسال خلال',
    en: 'Resend available in',
  },
  otpSentBanner: {
    he: 'נשלח קוד בן 6 ספרות לכתובת',
    ar: 'تم إرسال رمز مكوّن من 6 أرقام إلى',
    en: 'A 6-digit code was sent to',
  },
  otpValidMinutes: {
    he: 'הקוד תקף ל־5 דקות ולשימוש חד־פעמי.',
    ar: 'الرمز صالح لمدة 5 دقائق وللاستخدام مرة واحدة.',
    en: 'Valid for 5 minutes (single use).',
  },
  otpPreviewTitle: {
    he: 'מצב תצוגה מקדימה (שרת דוא״ל טרם חובר)',
    ar: 'وضع المعاينة (لم يتم ربط خادم البريد بعد)',
    en: 'Preview Mode (Email Provider Not Yet Configured)',
  },
  otpPreviewBody: {
    he: 'לשליחה אמיתית לתיבת הדוא״ל, הגדירו RESEND_API_KEY או פרטי SMTP בהגדרות Secrets. לבדיקה מיידית בסביבת הפיתוח, הקוד החד־פעמי שנוצר הוא:',
    ar: 'لإرسال الرسائل فعلياً إلى البريد، أضف RESEND_API_KEY أو إعدادات SMTP في Secrets. للاختبار الفوري في وضع المعاينة، الرمز المُنشأ هو:',
    en: 'For live inbox delivery, set RESEND_API_KEY or SMTP credentials in Secrets. For immediate preview testing, your generated one-time code is:',
  },
  otpInputLabel: {
    he: 'הזינו את הקוד בן 6 הספרות',
    ar: 'أدخل الرمز المكوّن من 6 أرقام',
    en: 'Enter 6-Digit Verification Code',
  },
  otpVerifyBtn: {
    he: 'אמת קוד והיכנס ל־Back Office',
    ar: 'تأكيد الرمز والدخول إلى لوحة الإدارة',
    en: 'Verify Code & Enter Back Office',
  },
  otpAttemptsLeft: {
    he: 'ניסיונות שנותרו לקוד זה:',
    ar: 'المحاولات المتبقية لهذا الرمز:',
    en: 'Attempts remaining for this code:',
  },
  inviteHeading: {
    he: 'נמצאה הזמנת עריכה עבור חשבון ה־Gmail שלך',
    ar: 'تم العثور على دعوة تحرير لحساب Gmail الخاص بك',
    en: 'Editorial Invitation Ready for Your Gmail',
  },
  claimBtn: {
    he: 'הפעל הרשאות והמשך לאימות דוא״ל',
    ar: 'تفعيل الصلاحيات والمتابعة للتحقق بالبريد',
    en: 'Activate Permissions & Continue to Email Code',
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
  requireOtpVerification = false,
  otpState,
  onRequestOtpCode,
  onVerifyOtpCode,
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
  const [otpInput, setOtpInput] = useState('');

  useEffect(() => {
    if (!requireOtpVerification) {
      setOtpInput('');
    }
  }, [requireOtpVerification]);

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
  const cleanedOtpDigits = otpInput.replace(/\D/g, '').slice(0, 6);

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

      {requireOtpVerification && (access.kind === 'super_admin' || access.kind === 'active_editor') && (
        <div className="rounded-xl border border-amber-400/35 bg-[#121a2a] p-6 space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{GATE_COPY.otpStepBadge[language]}</span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#f8f3e8]">
              {GATE_COPY.otpTitle[language]}
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              {GATE_COPY.otpDesc[language]}
            </p>
            <p className="text-xs text-stone-400 font-mono">
              {access.email} · {access.role ? ROLE_LABELS[access.role][language] : ''}
            </p>
          </div>

          <div className="border-t hairline-divider pt-4 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={busy || (otpState?.cooldownSec ?? 0) > 0}
                onClick={onRequestOtpCode}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-55 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                {otpState?.codeSent ? (
                  <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <MailCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {otpState?.codeSent
                    ? GATE_COPY.otpResendBtn[language]
                    : GATE_COPY.otpSendBtn[language]}
                </span>
              </button>

              {(otpState?.cooldownSec ?? 0) > 0 && (
                <span className="text-xs text-stone-400 font-mono tabular-nums">
                  {GATE_COPY.otpResendWait[language]} {otpState?.cooldownSec}s
                </span>
              )}
            </div>

            {otpState?.codeSent && (
              <div className="space-y-3">
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-100 space-y-1">
                  <p className="font-semibold">
                    {GATE_COPY.otpSentBanner[language]}{' '}
                    <span className="font-mono" dir="ltr">
                      {otpState.maskedEmail || access.email}
                    </span>
                  </p>
                  <p className="text-emerald-200/85">{GATE_COPY.otpValidMinutes[language]}</p>
                </div>

                {otpState.deliveryMode === 'preview_setup' && otpState.previewCode && (
                  <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-100 space-y-2">
                    <p className="font-semibold">{GATE_COPY.otpPreviewTitle[language]}</p>
                    <p className="text-amber-100/85 leading-relaxed">
                      {GATE_COPY.otpPreviewBody[language]}
                    </p>
                    <div
                      dir="ltr"
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0b111c] border border-amber-400/40 font-mono text-base font-bold tracking-[0.28em] text-amber-200 select-all"
                    >
                      {otpState.previewCode}
                    </div>
                  </div>
                )}

                <form
                  className="space-y-3 pt-1"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (cleanedOtpDigits.length === 6) {
                      onVerifyOtpCode?.(cleanedOtpDigits);
                    }
                  }}
                >
                  <label className="block text-xs font-medium text-stone-200" htmlFor="backoffice-otp-code">
                    {GATE_COPY.otpInputLabel[language]}
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      id="backoffice-otp-code"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      required
                      dir="ltr"
                      placeholder="000000"
                      value={cleanedOtpDigits}
                      onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="w-full sm:w-48 rounded-xl border hairline-divider bg-[#0b111c] px-4 py-2.5 text-center font-mono text-lg tracking-[0.35em] text-amber-100 focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="submit"
                      disabled={busy || cleanedOtpDigits.length !== 6}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-55 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <KeyRound className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{GATE_COPY.otpVerifyBtn[language]}</span>
                    </button>
                  </div>
                  {typeof otpState.attemptsRemaining === 'number' && (
                    <p className="text-[11px] text-amber-200/90">
                      {GATE_COPY.otpAttemptsLeft[language]}{' '}
                      <span className="font-mono font-bold">{otpState.attemptsRemaining}</span>
                    </p>
                  )}
                </form>
              </div>
            )}
          </div>

          <div className="border-t hairline-divider pt-3 flex items-center justify-end">
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-medium text-stone-300 cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{GATE_COPY.signOut[language]}</span>
            </button>
          </div>
        </div>
      )}

      {!requireOtpVerification && access.kind === 'offline' && (
        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-6 space-y-2">
          <p className="text-sm font-semibold text-amber-200">{GATE_COPY.offlineTitle[language]}</p>
          <p className="text-xs text-stone-300 leading-relaxed">
            {language === 'en'
              ? 'Firebase configuration is unavailable in this environment. The learner app continues in offline local mode.'
              : 'חיבור Firebase אינו זמין בסביבה זו. אפליקציית הלומדים ממשיכה לפעול במצב מקומי.'}
          </p>
        </div>
      )}

      {!requireOtpVerification && access.kind === 'signed_out' && (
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

      {!requireOtpVerification && access.kind === 'unverified' && (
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

      {!requireOtpVerification && access.kind === 'invite_ready' && access.pendingInvite && (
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

      {!requireOtpVerification && access.kind === 'suspended' && (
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

      {!requireOtpVerification &&
        (access.kind === 'guest' ||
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
                <p className="text-sm font-semibold text-rose-200">
                  {GATE_COPY.rejectedTitle[language]}
                </p>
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
