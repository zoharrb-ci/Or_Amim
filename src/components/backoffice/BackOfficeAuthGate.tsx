import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  HelpCircle,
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
import firebaseConfig from '../../../firebase-applet-config.json';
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
  authErrorCode?: string | null;
  isStaticHost?: boolean;
  requireOtpVerification?: boolean;
  otpState?: OtpChallengeViewState;
  onConfirmStaticAccess?: () => void;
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
  loginGuideTitle: {
    he: 'הסבר כניסה למערכת ה־Back Office (3 שלבים)',
    ar: 'شرح الدخول إلى لوحة الإدارة (3 خطوات)',
    en: 'Back Office Sign-In Guide (3 Steps)',
  },
  loginGuideSteps: {
    he: [
      'שלב 1 — כניסה עם Google (Gmail): לחצו על הכפתור הכתום למעלה ובחרו חשבון Gmail מורשה (מנהל־על או עורך מוזמן). אין צורך בסיסמה נפרדת.',
      'שלב 2 — אימות דו־שלבי לדוא״ל: לאחר הזיהוי ב־Google, לחצו על „שלח קוד אימות לדוא״ל” והזינו את הקוד החד־פעמי בן 6 הספרות (תקף ל־5 דקות). בסביבת פיתוח ללא RESEND_API_KEY הקוד יוצג ישירות על המסך.',
      'שלב 3 — הרשאות עבודה: עורכים חדשים שלא הוזמנו מראש יכולים למלא טופס בקשת הצטרפות מיד לאחר הכניסה (בחירת שפות וסוגי תכנים) ולהמתין לאישור המנהל.',
    ],
    ar: [
      'الخطوة 1 — الدخول بحساب Google (Gmail): اضغطوا على الزر أعلاه واختاروا حساب Gmail مصرحاً به (مدير عام أو محرر مدعو). لا حاجة لكلمة مرور منفصلة.',
      'الخطوة 2 — التحقق الثنائي عبر البريد: بعد تسجيل الدخول عبر Google، اضغطوا على «إرسال رمز التحقق إلى البريد» وأدخلوا الرمز المكوّن من 6 أرقام (صالح 5 دقائق).',
      'الخطوة 3 — الصلاحيات: المحررون الجدد الذين لم تُرسل لهم دعوة مسبقة يمكنهم إرسال طلب انضمام واختيار اللغات وأنواع المحتوى لاعتماده من المدير.',
    ],
    en: [
      'Step 1 — Sign in with Google (Gmail): Click the button above and select an authorized Gmail account (Super-Admin or invited editor). No separate password is required.',
      'Step 2 — 2FA Email Code: After Google sign-in, click "Send 6-Digit Code to Email" and enter the single-use code (valid 5 minutes). In dev preview without RESEND_API_KEY, the code is shown on screen.',
      'Step 3 — Permissions: New collaborators without an invite can submit an access request right after signing in (picking languages & content types) for admin approval.',
    ],
  },
  domainFixToggle: {
    he: 'פתרון שגיאת auth/unauthorized-domain (הוספת דומיין מורשה)',
    ar: 'حل خطأ auth/unauthorized-domain (إضافة نطاق مصرح)',
    en: 'Fix auth/unauthorized-domain (Add Authorized Domain)',
  },
  domainFixTitle: {
    he: 'כיצד מאשרים את הדומיין הנוכחי ב־Firebase?',
    ar: 'كيف يتم اعتماد النطاق الحالي في Firebase؟',
    en: 'How to authorize this domain in Firebase',
  },
  domainFixIntro: {
    he: 'שגיאת auth/unauthorized-domain מופיעה כאשר כתובת האתר שממנה פתחתם את המערכת אינה מופיעה ברשימת הדומיינים המורשים ב־Firebase Authentication.',
    ar: 'يظهر خطأ auth/unauthorized-domain عندما لا يكون عنوان الموقع الحالي مضافاً إلى قائمة النطاقات المصرح بها في Firebase Authentication.',
    en: 'The auth/unauthorized-domain error appears when the domain you opened the app on is not yet listed under Authorized domains in Firebase Authentication.',
  },
  currentDomainLabel: {
    he: 'הדומיין שצריך להוסיף:',
    ar: 'النطاق المطلوب إضافته:',
    en: 'Domain to add:',
  },
  copyDomain: { he: 'העתק', ar: 'نسخ', en: 'Copy' },
  copiedDomain: { he: 'הועתק!', ar: 'تم النسخ!', en: 'Copied!' },
  domainFixSteps: {
    he: [
      'פתחו את הגדרות Authentication בקונסולת Firebase (דרך הקישור למטה).',
      'גללו לסעיף Authorized domains (דומיינים מורשים) ולחצו על Add domain.',
      'הדביקו את הדומיין שמופיע למעלה (וללא https:// או נתיב נוסף).',
      'לחצו Add, המתינו מספר שניות, ונסו שוב ללחוץ על כפתור הכניסה עם Google.',
    ],
    ar: [
      'افتحوا إعدادات Authentication في لوحة Firebase عبر الرابط أدناه.',
      'انتقلوا إلى قسم Authorized domains واضغطوا على Add domain.',
      'الصقوا النطاق الظاهر أعلاه (بدون https:// أو مسار إضافي).',
      'اضغطوا Add، انتظروا بضع ثوانٍ، ثم أعيدوا الضغط على زر الدخول عبر Google.',
    ],
    en: [
      'Open Firebase Authentication Settings using the link below.',
      'Scroll to Authorized domains and click Add domain.',
      'Paste the domain shown above (hostname only, without https:// or path).',
      'Click Add, wait a few seconds, and click the Google Sign-In button again.',
    ],
  },
  openFirebaseConsole: {
    he: 'פתיחת הגדרות Firebase Authentication',
    ar: 'فتح إعدادات Firebase Authentication',
    en: 'Open Firebase Authentication Settings',
  },
  popupNote: {
    he: 'טיפ: אם חלון ההתחברות של Google לא נפתח, ודאו שחוסם החלונות הקופצים (Popups) אינו חוסם את האתר.',
    ar: 'ملاحظة: إذا لم تفتح نافذة Google، تأكدوا من السماح بالنوافذ المنبثقة لهذا الموقع.',
    en: 'Tip: If the Google sign-in window does not appear, allow popups for this site in your browser.',
  },
  staticBadge: {
    he: 'זיהוי Google הושלם · אירוח סטטי (GitHub Pages)',
    ar: 'تم التحقق عبر Google · استضافة ثابتة (GitHub Pages)',
    en: 'Google Verified · Static Hosting (GitHub Pages)',
  },
  staticTitle: {
    he: 'כניסה ישירה עם חשבון Google מאומת',
    ar: 'دخول مباشر بحساب Google موثّق',
    en: 'Continue with Verified Google Sign-In',
  },
  staticDesc: {
    he: 'זיהינו את חשבון ה־Gmail והרשאות העריכה שלך. מכיוון ש־GitHub Pages הוא אירוח סטטי ללא שרת דוא״ל לקוד חד־פעמי (OTP), הכניסה כאן מאובטחת ישירות באמצעות Google Sign-In וכללי ההרשאה של Firestore.',
    ar: 'تم التحقق من حساب Gmail وصلاحيات التحرير الخاصة بك. نظراً لأن GitHub Pages استضافة ثابتة بدون خادم بريد لرمز التحقق (OTP)، يتم تأمين الدخول مباشرة عبر Google Sign-In وقواعد صلاحيات Firestore.',
    en: 'Your Gmail account and editor permissions are verified. Because GitHub Pages is static hosting without an email OTP backend, access here is protected directly by verified Google Sign-In and Firestore RBAC security rules.',
  },
  staticEnterBtn: {
    he: 'כניסה ל־Back Office',
    ar: 'الدخول إلى لوحة الإدارة',
    en: 'Enter Back Office',
  },
  staticNote: {
    he: 'לאימות דו־שלבי מלא עם קוד דוא״ל חד־פעמי, פתחו את ה־Back Office משרת האפליקציה המלא.',
    ar: 'للتحقق الثنائي الكامل عبر رمز البريد الإلكتروني، افتحوا لوحة الإدارة من خادم التطبيق الكامل.',
    en: 'For full two-step email OTP verification, open the Back Office from the full-stack app server.',
  },
};

export function BackOfficeAuthGate({
  language,
  access,
  availableLanguages,
  busy,
  errorMsg,
  authErrorCode = null,
  isStaticHost = false,
  requireOtpVerification = false,
  otpState,
  onConfirmStaticAccess,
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
  const [domainCopied, setDomainCopied] = useState(false);
  const [showDomainHelp, setShowDomainHelp] = useState(
    authErrorCode === 'auth/unauthorized-domain',
  );

  const currentHostname = typeof window !== 'undefined' ? window.location.hostname : '';
  const projectId = firebaseConfig?.projectId || '';
  const firebaseAuthSettingsUrl = projectId
    ? `https://console.firebase.google.com/project/${projectId}/authentication/settings`
    : 'https://console.firebase.google.com/';

  useEffect(() => {
    if (authErrorCode === 'auth/unauthorized-domain') {
      setShowDomainHelp(true);
    }
  }, [authErrorCode]);

  const handleCopyDomain = async () => {
    if (!currentHostname) return;
    try {
      await navigator.clipboard.writeText(currentHostname);
      setDomainCopied(true);
      window.setTimeout(() => setDomainCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked inside iframe
    }
  };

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

      {requireOtpVerification &&
        isStaticHost &&
        (access.kind === 'super_admin' || access.kind === 'active_editor') && (
          <div className="rounded-xl border border-emerald-400/35 bg-[#121a2a] p-6 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{GATE_COPY.staticBadge[language]}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#f8f3e8]">
                {GATE_COPY.staticTitle[language]}
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                {GATE_COPY.staticDesc[language]}
              </p>
              <p className="text-xs text-stone-400 font-mono">
                {access.email} · {access.role ? ROLE_LABELS[access.role][language] : ''}
              </p>
            </div>

            <div className="border-t hairline-divider pt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={onConfirmStaticAccess}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-55 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{GATE_COPY.staticEnterBtn[language]}</span>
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

            <p className="text-[11px] text-stone-400">{GATE_COPY.staticNote[language]}</p>
          </div>
        )}

      {requireOtpVerification &&
        !isStaticHost &&
        (access.kind === 'super_admin' || access.kind === 'active_editor') && (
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
        <div className="space-y-4">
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

          {/* Actionable Unauthorized Domain Fix Card (auto-opens on auth/unauthorized-domain) */}
          <div
            className={`rounded-xl border bg-[#121a2a] overflow-hidden ${
              authErrorCode === 'auth/unauthorized-domain'
                ? 'border-amber-400/60 ring-2 ring-amber-400/20'
                : 'hairline-divider'
            }`}
          >
            <button
              type="button"
              aria-expanded={showDomainHelp}
              onClick={() => setShowDomainHelp((v) => !v)}
              className="w-full px-5 py-3.5 flex items-center justify-between gap-2 text-start hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold text-amber-200">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{GATE_COPY.domainFixToggle[language]}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-stone-400 transition-transform ${
                  showDomainHelp ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {showDomainHelp && (
              <div className="px-5 pb-5 pt-2 border-t hairline-divider space-y-3.5 text-xs text-stone-200">
                <p className="font-semibold text-amber-100">{GATE_COPY.domainFixTitle[language]}</p>
                <p className="text-stone-300 leading-relaxed">
                  {GATE_COPY.domainFixIntro[language]}
                </p>

                {currentHostname && (
                  <div className="rounded-lg border border-amber-400/35 bg-[#0b111c] p-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-[11px] text-stone-400">
                        {GATE_COPY.currentDomainLabel[language]}
                      </p>
                      <p
                        dir="ltr"
                        className="font-mono text-xs sm:text-sm font-bold text-amber-200 select-all break-all"
                      >
                        {currentHostname}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopyDomain()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-100 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                    >
                      {domainCopied ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {domainCopied
                          ? GATE_COPY.copiedDomain[language]
                          : GATE_COPY.copyDomain[language]}
                      </span>
                    </button>
                  </div>
                )}

                <ol className="list-decimal list-inside space-y-1.5 text-stone-300 leading-relaxed">
                  {GATE_COPY.domainFixSteps[language].map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={firebaseAuthSettingsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border hairline-divider text-amber-200 text-xs font-bold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{GATE_COPY.openFirebaseConsole[language]}</span>
                  </a>
                  {projectId && (
                    <span dir="ltr" className="font-mono text-[11px] text-stone-400">
                      Project: {projectId}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Step-by-Step Login Guide */}
          <div className="rounded-xl border hairline-divider bg-[#121a2a]/80 p-5 space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-[#f8f3e8] flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
              <span>{GATE_COPY.loginGuideTitle[language]}</span>
            </h3>
            <ul className="space-y-2 text-xs text-stone-300 leading-relaxed">
              {GATE_COPY.loginGuideSteps[language].map((step, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-200 text-[10px] font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-stone-400 pt-1 border-t hairline-divider">
              {GATE_COPY.popupNote[language]}
            </p>
          </div>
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
