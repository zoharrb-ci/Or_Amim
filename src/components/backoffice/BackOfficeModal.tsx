import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  Activity,
  BarChart3,
  BookOpenCheck,
  CheckSquare,
  Globe2,
  LogOut,
  Users,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  deleteTrafficSessionForAdmin,
  fetchTrafficSessionsForAdmin,
} from '../../analytics/trafficService';
import type { TrafficSessionRecord } from '../../analytics/trafficTypes';
import {
  approveDraftAndPublish,
  approveEditorRequest,
  claimEditorInvite,
  createOrUpdateEditorInvite,
  deleteEditorInvite,
  deleteEditorProfile,
  deleteOwnDraft,
  fetchAdminEditorDirectory,
  fetchContentDrafts,
  publishContentDirectly,
  rejectDraft,
  rejectEditorRequest,
  resolveEditorAccess,
  revokeEditorInvite,
  saveBackofficeLanguage,
  saveContentDraft,
  submitEditorRequest,
  updateEditorInvite,
  updateEditorPermissions,
} from '../../backoffice/backofficeService';
import {
  OtpApiError,
  logoutBackofficeOtp,
  requestBackofficeOtp,
  verifyBackofficeOtp,
} from '../../backoffice/otpService';
import {
  ROLE_LABELS,
  type ContentDraft,
  type EditorAccessState,
  type EditorInvite,
  type EditorProfile,
  type EditorRequest,
} from '../../backoffice/types';
import { auth, isFirebaseReady, signInWithGoogle, signOutUser } from '../../firebase';
import { isStaticNoBackendHost } from '../../game/prophetTips';
import { useLiveContent } from '../../hooks/LiveContentContext';
import { LANGUAGE_DIRECTION } from '../../i18n/translations';
import type { AnonymousTelemetryState, LanguageCode } from '../../types';
import { AdminDashboardModal } from '../AdminDashboardModal';
import { HelpGuidanceButton } from '../HelpGuidanceButton';
import { BackOfficeAuthGate, type OtpChallengeViewState } from './BackOfficeAuthGate';
import { BackOfficeContentStudio } from './BackOfficeContentStudio';
import { BackOfficeEditorsPanel } from './BackOfficeEditorsPanel';
import { BackOfficeLanguagesPanel } from './BackOfficeLanguagesPanel';
import { BackOfficeReviewQueue } from './BackOfficeReviewQueue';
import { BackOfficeTrafficPanel } from './BackOfficeTrafficPanel';

type BackOfficeSection = 'content' | 'queue' | 'editors' | 'languages' | 'traffic' | 'metrics';

interface BackOfficeModalProps {
  language: LanguageCode;
  telemetry: AnonymousTelemetryState;
  selectedTourIds: string[];
  onResetTelemetry: () => void;
  onClose: () => void;
}

const SHELL_COPY = {
  brand: { he: 'אור עמים · Back Office', ar: 'نور الأمم · لوحة الإدارة', en: 'Or Amim · Back Office' },
  sections: {
    content: { he: 'ספריית תכנים', ar: 'مكتبة المحتوى', en: 'Content Library' },
    queue: { he: 'תור אישורים וטיוטות', ar: 'المراجعة والمسودات', en: 'Review Queue' },
    editors: { he: 'עורכים והרשאות', ar: 'المحررون والصلاحيات', en: 'Editors & RBAC' },
    languages: { he: 'שפות בינלאומיות', ar: 'اللغات الدولية', en: 'Languages' },
    traffic: { he: 'ניטור תנועה', ar: 'مراقبة الزيارات', en: 'Traffic Monitor' },
    metrics: { he: 'מדדים פדגוגיים', ar: 'مؤشرات تربوية', en: 'Anonymous Metrics' },
  },
  returnToWorld: { he: 'חזרה לעולם התלת־ממד', ar: 'العودة للعالم ثلاثي الأبعاد', en: 'Return to 3D World' },
  signOut: { he: 'התנתק', ar: 'خروج', en: 'Sign Out' },
  savedOk: { he: 'השינוי נשמר בהצלחה.', ar: 'تم الحفظ بنجاح.', en: 'Saved successfully.' },
  publishedOk: {
    he: 'פורסם לאפליקציה החיה והתוכן עודכן.',
    ar: 'تم النشر المباشر وتحديث المحتوى.',
    en: 'Published live and synced to the app.',
  },
  otpVerifiedOk: {
    he: 'האימות הדו־שלבי הושלם בהצלחה. ברוכים הבאים למערכת העריכה.',
    ar: 'تم التحقق الثنائي بنجاح. أهلاً بك في لوحة الإدارة.',
    en: 'Two-step email verification succeeded. Welcome to the Back Office.',
  },
  staticVerifiedOk: {
    he: 'זיהוי Google אומת. ברוכים הבאים למערכת ה־Back Office.',
    ar: 'تم التحقق من حساب Google. أهلاً بك في لوحة الإدارة.',
    en: 'Google identity verified. Welcome to the Back Office.',
  },
};

const INITIAL_OTP_STATE: OtpChallengeViewState = {
  codeSent: false,
  maskedEmail: null,
  deliveryMode: null,
  previewCode: null,
  cooldownSec: 0,
  expiresInSec: 300,
  attemptsRemaining: null,
};

function extractFirebaseAuthCode(err: unknown): string | null {
  if (err && typeof err === 'object' && 'code' in err && typeof (err as { code: unknown }).code === 'string') {
    const code = (err as { code: string }).code;
    if (code.startsWith('auth/')) return code;
  }
  const raw = err instanceof Error ? err.message : String(err ?? '');
  const match = raw.match(/auth\/[a-z0-9-]+/i);
  return match ? match[0].toLowerCase() : null;
}

function formatSafeBannerError(err: unknown, language: LanguageCode): string {
  const authCode = extractFirebaseAuthCode(err);
  if (authCode === 'auth/unauthorized-domain') {
    const host = typeof window !== 'undefined' ? window.location.hostname : '';
    const hostPart = host ? ` (${host})` : '';
    return language === 'ar'
      ? `هذا النطاق${hostPart} غير مصرح به بعد في إعدادات Firebase Authentication. اتبعوا الخطوات أدناه لإضافته ثم أعيدوا المحاولة.`
      : language === 'en'
        ? `This domain${hostPart} is not authorized in Firebase Authentication yet. Follow the steps below to add it to Authorized domains and try again.`
        : `הדומיין הזה${hostPart} עדיין אינו מאושר בהגדרות Firebase Authentication. עקבו אחר ההוראות למטה כדי להוסיף אותו לרשימת הדומיינים המורשים ונסו שוב.`;
  }
  if (authCode === 'auth/popup-blocked') {
    return language === 'ar'
      ? 'حظر المتصفح نافذة تسجيل الدخول عبر Google. يرجى السماح بالنوافذ المنبثقة لهذا الموقع والمحاولة مجدداً.'
      : language === 'en'
        ? 'The browser blocked the Google sign-in popup. Allow popups for this site and try again.'
        : 'הדפדפן חסם את חלון הכניסה של Google. יש לאפשר חלונות קופצים (Popups) לאתר זה ולנסות שוב.';
  }
  if (authCode === 'auth/popup-closed-by-user' || authCode === 'auth/cancelled-popup-request') {
    return language === 'ar'
      ? 'تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية. يمكنكم المحاولة مرة أخرى.'
      : language === 'en'
        ? 'The Google sign-in window was closed before completing sign-in. You can try again anytime.'
        : 'חלון ההתחברות של Google נסגר לפני סיום הכניסה. אפשר לנסות שוב בכל רגע.';
  }
  if (authCode === 'auth/network-request-failed') {
    return language === 'ar'
      ? 'تعذر الاتصال بخدمة تسجيل الدخول. تحققوا من الاتصال بالإنترنت وحاولوا مجدداً.'
      : language === 'en'
        ? 'Could not reach the sign-in service. Check your internet connection and try again.'
        : 'לא ניתן להתחבר לשירות הזיהוי. בדקו את החיבור לאינטרנט ונסו שוב.';
  }

  if (err instanceof OtpApiError) {
    if (err.status === 404 || err.status === 405) {
      return language === 'ar'
        ? 'خدمة التحقق بالبريد غير متوفرة في الاستضافة الثابتة (GitHub Pages). للدخول مع التحقق الثنائي افتحوا النظام من خادم التطبيق الكامل.'
        : language === 'en'
          ? 'The email OTP verification server is not available on static hosting (such as GitHub Pages). Open the Back Office from the full-stack app server.'
          : 'שרת אימות הקוד לדוא״ל אינו פעיל באירוח סטטי (כגון GitHub Pages). לכניסה עם אימות דו־שלבי יש לפתוח את ה־Back Office משרת האפליקציה המלא.';
    }
    if (err.code === 'invalid_code') {
      return language === 'ar'
        ? 'رمز التحقق غير صحيح. يرجى المحاولة مرة أخرى.'
        : language === 'en'
          ? 'Incorrect verification code. Please check your email and try again.'
          : 'קוד האימות שגוי. בדקו את הקוד ונסו שוב.';
    }
    if (err.code === 'expired_or_missing') {
      return language === 'ar'
        ? 'انتهت صلاحية الرمز. يرجى طلب رمز جديد.'
        : language === 'en'
          ? 'This code has expired. Please request a new code.'
          : 'תוקף הקוד פג או שלא נמצא קוד פעיל. בקשו קוד חדש.';
    }
    if (err.code === 'locked_out') {
      const wait = err.retryAfterSec ? ` (${err.retryAfterSec}s)` : '';
      return language === 'ar'
        ? `تم إيقاف التحقق مؤقتاً بسبب محاولات خاطئة متعددة${wait}.`
        : language === 'en'
          ? `Too many failed attempts. Please wait before trying again${wait}.`
          : `בוצעו יותר מדי ניסיונות שגויים. המתינו לפני ניסיון נוסף${wait}.`;
    }
    if (err.code === 'cooldown' || err.code === 'rate_limited') {
      const wait = err.retryAfterSec ? ` (${err.retryAfterSec}s)` : '';
      return language === 'ar'
        ? `يرجى الانتظار قليلاً قبل طلب رمز جديد${wait}.`
        : language === 'en'
          ? `Please wait shortly before requesting another code${wait}.`
          : `יש להמתין רגע לפני שליחת קוד נוסף${wait}.`;
    }
    if (err.code === 'email_not_configured') {
      return language === 'ar'
        ? 'لم يتم ضبط خدمة إرسال البريد على الخادم (RESEND_API_KEY أو SMTP).'
        : language === 'en'
          ? 'Email delivery is not configured on the server yet (RESEND_API_KEY or SMTP).'
          : 'שליחת דוא״ל עדיין לא הוגדרה בשרת (יש להגדיר RESEND_API_KEY או SMTP).';
    }
    return err.message;
  }

  const raw = err instanceof Error ? err.message : String(err ?? '');
  if (raw.startsWith('{') && raw.includes('"operationType"')) {
    return language === 'ar'
      ? 'تم رفض العملية بسبب قيود الصلاحيات. تأكد من نطاق اللغات والمحتوى الخاص بك.'
      : language === 'en'
        ? 'Action blocked by permission rules. Check your authorized languages and content scope.'
        : 'הפעולה נחסמה לפי כללי ההרשאות. ודאו שהשפה וסוג התוכן נמצאים בתחום ההרשאה שלכם.';
  }
  if (/permission-denied|insufficient permissions/i.test(raw)) {
    return language === 'ar'
      ? 'ليست لديك صلاحية لتنفيذ هذا الإجراء.'
      : language === 'en'
        ? 'You do not have permission to perform this action.'
        : 'אין הרשאה לבצע פעולה זו.';
  }
  return raw.slice(0, 240);
}

export function BackOfficeModal({
  language,
  telemetry,
  selectedTourIds,
  onResetTelemetry,
  onClose,
}: BackOfficeModalProps) {
  const dir = LANGUAGE_DIRECTION[language];
  const { bundle, refreshLiveContent } = useLiveContent();

  const [section, setSection] = useState<BackOfficeSection>('content');
  const [firebaseUser, setFirebaseUser] = useState<User | null>(
    isFirebaseReady ? auth.currentUser : null,
  );
  const [authReady, setAuthReady] = useState(!isFirebaseReady);
  const [access, setAccess] = useState<EditorAccessState>({
    kind: isFirebaseReady ? 'loading' : 'offline',
    uid: null,
    email: null,
    displayName: null,
    role: null,
    allowedLanguages: [],
    allowedContentTypes: [],
    profile: null,
    pendingInvite: null,
    ownRequest: null,
  });

  // 2FA Email OTP session token kept strictly in React memory (never localStorage/sessionStorage)
  const isStaticHost =
    typeof window !== 'undefined' && isStaticNoBackendHost(window.location.hostname);
  const [otpSessionToken, setOtpSessionToken] = useState<string | null>(null);
  const [staticHostConfirmed, setStaticHostConfirmed] = useState(false);
  const [otpState, setOtpState] = useState<OtpChallengeViewState>(INITIAL_OTP_STATE);
  const activeUidRef = useRef<string | null>(isFirebaseReady ? auth.currentUser?.uid ?? null : null);

  const [drafts, setDrafts] = useState<ContentDraft[]>([]);
  const [editors, setEditors] = useState<EditorProfile[]>([]);
  const [invites, setInvites] = useState<EditorInvite[]>([]);
  const [requests, setRequests] = useState<EditorRequest[]>([]);
  const [trafficSessions, setTrafficSessions] = useState<TrafficSessionRecord[]>([]);
  const [trafficLoaded, setTrafficLoaded] = useState(false);
  const [loadingTraffic, setLoadingTraffic] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [busy, setBusy] = useState(false);
  const [bannerError, setBannerError] = useState<string | null>(null);
  const [authErrorCode, setAuthErrorCode] = useState<string | null>(null);
  const [bannerOk, setBannerOk] = useState<string | null>(null);
  const [showMetricsModal, setShowMetricsModal] = useState(false);

  const loadTrafficSessions = useCallback(async () => {
    setLoadingTraffic(true);
    setBannerError(null);
    try {
      const loaded = await fetchTrafficSessionsForAdmin(500);
      setTrafficSessions(loaded);
      setTrafficLoaded(true);
    } catch (err) {
      setBannerError(formatSafeBannerError(err, language));
    } finally {
      setLoadingTraffic(false);
    }
  }, [language]);

  const flashOk = (msg: string) => {
    setBannerError(null);
    setBannerOk(msg);
    window.setTimeout(() => setBannerOk(null), 3500);
  };

  useEffect(() => {
    if (otpState.cooldownSec <= 0) return;
    const timer = window.setInterval(() => {
      setOtpState((prev) =>
        prev.cooldownSec > 0 ? { ...prev, cooldownSec: prev.cooldownSec - 1 } : prev,
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [otpState.cooldownSec]);

  useEffect(() => {
    if (!isFirebaseReady) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      const nextUid = u?.uid ?? null;
      if (nextUid !== activeUidRef.current) {
        activeUidRef.current = nextUid;
        setOtpSessionToken(null);
        setStaticHostConfirmed(false);
        setOtpState(INITIAL_OTP_STATE);
        setDrafts([]);
        setEditors([]);
        setInvites([]);
        setRequests([]);
        setTrafficSessions([]);
        setTrafficLoaded(false);
      }
      setFirebaseUser(u);
      if (u) setAuthErrorCode(null);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadWorkspaceData = useCallback(async (resolved: EditorAccessState) => {
    if (resolved.kind !== 'super_admin' && resolved.kind !== 'active_editor') return;
    setLoadingData(true);
    try {
      const loadedDrafts = await fetchContentDrafts(resolved);
      setDrafts(loadedDrafts);

      if (resolved.kind === 'super_admin') {
        const dirData = await fetchAdminEditorDirectory();
        setEditors(dirData.editors);
        setInvites(dirData.invites);
        setRequests(dirData.requests);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  const loadAccessAndWorkspace = useCallback(
    async (user: User | null, hasVerifiedOtp: boolean) => {
      setBannerError(null);
      try {
        const langCodes = bundle.languages.map((l) => l.code);
        const resolved = await resolveEditorAccess(user, langCodes);
        setAccess(resolved);

        if (hasVerifiedOtp && (resolved.kind === 'super_admin' || resolved.kind === 'active_editor')) {
          await loadWorkspaceData(resolved);
        }
      } catch (err) {
        setBannerError(formatSafeBannerError(err, language));
      }
    },
    [bundle.languages, language, loadWorkspaceData],
  );

  const hasSessionVerification =
    Boolean(otpSessionToken) || (isStaticHost && staticHostConfirmed);

  useEffect(() => {
    if (!authReady) return;
    void loadAccessAndWorkspace(firebaseUser, hasSessionVerification);
  }, [authReady, firebaseUser, hasSessionVerification, loadAccessAndWorkspace]);

  const handleSignIn = async () => {
    setBusy(true);
    setBannerError(null);
    setAuthErrorCode(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const code = extractFirebaseAuthCode(err);
      setAuthErrorCode(code);
      setBannerError(formatSafeBannerError(err, language));
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    setAuthErrorCode(null);
    try {
      await logoutBackofficeOtp(firebaseUser, otpSessionToken);
      setOtpSessionToken(null);
      setStaticHostConfirmed(false);
      setOtpState(INITIAL_OTP_STATE);
      await signOutUser();
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmStaticAccess = () => {
    if (!isStaticHost) return;
    setBannerError(null);
    setStaticHostConfirmed(true);
    flashOk(SHELL_COPY.staticVerifiedOk[language]);
  };

  const handleRequestOtp = async () => {
    if (!firebaseUser) return;
    setBusy(true);
    setBannerError(null);
    try {
      const resp = await requestBackofficeOtp(firebaseUser, language);
      setOtpState({
        codeSent: true,
        maskedEmail: resp.maskedEmail,
        deliveryMode: resp.deliveryMode,
        previewCode: resp.previewCode ?? null,
        cooldownSec: resp.resendCooldownSec,
        expiresInSec: resp.expiresInSec,
        attemptsRemaining: null,
      });
    } catch (err) {
      if (err instanceof OtpApiError && err.retryAfterSec) {
        setOtpState((prev) => ({ ...prev, cooldownSec: err.retryAfterSec ?? prev.cooldownSec }));
      }
      setBannerError(formatSafeBannerError(err, language));
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async (code: string) => {
    if (!firebaseUser) return;
    setBusy(true);
    setBannerError(null);
    try {
      const resp = await verifyBackofficeOtp(firebaseUser, code);
      setOtpSessionToken(resp.sessionToken);
      setOtpState(INITIAL_OTP_STATE);
      flashOk(SHELL_COPY.otpVerifiedOk[language]);
    } catch (err) {
      if (err instanceof OtpApiError && typeof err.attemptsRemaining === 'number') {
        setOtpState((prev) => ({
          ...prev,
          attemptsRemaining: err.attemptsRemaining ?? null,
          ...(err.code === 'locked_out' ? { codeSent: false, previewCode: null } : {}),
        }));
      }
      setBannerError(formatSafeBannerError(err, language));
    } finally {
      setBusy(false);
    }
  };

  const handleClaimInvite = async () => {
    if (!firebaseUser || !access.pendingInvite) return;
    setBusy(true);
    setBannerError(null);
    try {
      await claimEditorInvite(firebaseUser, access.pendingInvite);
      await loadAccessAndWorkspace(firebaseUser, false);
      flashOk(SHELL_COPY.savedOk[language]);
    } catch (err) {
      setBannerError(formatSafeBannerError(err, language));
    } finally {
      setBusy(false);
    }
  };

  const handleSubmitRequest = async (input: {
    displayName: string;
    requestedLanguages: string[];
    requestedContentTypes: Parameters<typeof submitEditorRequest>[1]['requestedContentTypes'];
    bioNote: string;
  }) => {
    if (!firebaseUser) return;
    setBusy(true);
    setBannerError(null);
    try {
      await submitEditorRequest(firebaseUser, input);
      await loadAccessAndWorkspace(firebaseUser, false);
      flashOk(SHELL_COPY.savedOk[language]);
    } catch (err) {
      setBannerError(formatSafeBannerError(err, language));
    } finally {
      setBusy(false);
    }
  };

  const isRoleAuthorized = access.kind === 'super_admin' || access.kind === 'active_editor';
  const isFullyVerified = isRoleAuthorized && hasSessionVerification;
  const isSuperAdmin = access.kind === 'super_admin' && hasSessionVerification;
  const pendingDraftsCount = drafts.filter((d) => d.status === 'pending_review').length;
  const pendingRequestsCount = requests.filter((r) => r.status === 'pending').length;

  return (
    <div
      dir={dir}
      className="no-print fixed inset-0 z-50 bg-[#0b111c] text-stone-100 flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={SHELL_COPY.brand[language]}
    >
      {/* Clean 3-Zone Top Header */}
      <header className="h-14 px-4 sm:px-6 border-b hairline-divider bg-[#0d1523] flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display text-base sm:text-lg font-bold text-[#f8f3e8] whitespace-nowrap shrink-0">
            {SHELL_COPY.brand[language]}
          </span>
          {isFullyVerified && (
            <span className="hidden md:inline text-xs text-stone-400 truncate">
              / {SHELL_COPY.sections[section][language]}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {isFullyVerified && access.email && (
            <div className="hidden sm:flex items-center gap-2 text-xs text-stone-300">
              <span className="font-mono text-stone-400 truncate max-w-[180px]">
                {access.email}
              </span>
              <span aria-hidden="true" className="text-stone-600">
                ·
              </span>
              <span className="text-amber-300 font-medium whitespace-nowrap">
                {access.role ? ROLE_LABELS[access.role][language] : ''}
              </span>
            </div>
          )}

          <HelpGuidanceButton topic="backoffice_shell" language={language} />

          {firebaseUser && (
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border hairline-divider hover:bg-white/10 text-xs text-stone-300 cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{SHELL_COPY.signOut[language]}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/18 text-xs font-semibold text-stone-100 cursor-pointer whitespace-nowrap"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">{SHELL_COPY.returnToWorld[language]}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Area */}
      {!isFullyVerified ? (
        <div className="flex-1 overflow-y-auto subtle-scroll">
          {access.kind === 'loading' ? (
            <div className="max-w-xl mx-auto py-16 px-6 space-y-3">
              <div className="h-6 w-48 rounded bg-white/10 animate-pulse" />
              <div className="h-24 w-full rounded-xl bg-white/5 animate-pulse" />
            </div>
          ) : (
            <BackOfficeAuthGate
              language={language}
              access={access}
              availableLanguages={bundle.languages}
              busy={busy}
              errorMsg={bannerError}
              authErrorCode={authErrorCode}
              isStaticHost={isStaticHost}
              requireOtpVerification={isRoleAuthorized && !hasSessionVerification}
              otpState={otpState}
              onConfirmStaticAccess={handleConfirmStaticAccess}
              onRequestOtpCode={() => void handleRequestOtp()}
              onVerifyOtpCode={(code) => void handleVerifyOtp(code)}
              onSignInGoogle={() => void handleSignIn()}
              onSignOut={() => void handleSignOut()}
              onClaimInvite={() => void handleClaimInvite()}
              onSubmitRequest={(input) => void handleSubmitRequest(input)}
            />
          )}
        </div>
      ) : (
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
          {/* Sidebar Navigation (256px on Desktop) */}
          <aside className="md:w-64 border-b md:border-b-0 md:border-e hairline-divider bg-[#0d1523] p-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto shrink-0">
            <button
              type="button"
              onClick={() => setSection('content')}
              className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                section === 'content'
                  ? 'bg-amber-500/15 text-amber-200 border border-amber-400/35 font-semibold'
                  : 'text-stone-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <BookOpenCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SHELL_COPY.sections.content[language]}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSection('queue')}
              className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                section === 'queue'
                  ? 'bg-amber-500/15 text-amber-200 border border-amber-400/35 font-semibold'
                  : 'text-stone-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SHELL_COPY.sections.queue[language]}</span>
              </span>
              {pendingDraftsCount > 0 && (
                <span className="font-mono tabular-nums text-amber-300">{pendingDraftsCount}</span>
              )}
            </button>

            {isSuperAdmin && (
              <>
                <button
                  type="button"
                  onClick={() => setSection('editors')}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    section === 'editors'
                      ? 'bg-amber-500/15 text-amber-200 border border-amber-400/35 font-semibold'
                      : 'text-stone-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{SHELL_COPY.sections.editors[language]}</span>
                  </span>
                  {pendingRequestsCount > 0 && (
                    <span className="font-mono tabular-nums text-amber-300">
                      {pendingRequestsCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setSection('languages')}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    section === 'languages'
                      ? 'bg-amber-500/15 text-amber-200 border border-amber-400/35 font-semibold'
                      : 'text-stone-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{SHELL_COPY.sections.languages[language]}</span>
                  </span>
                  <span className="font-mono tabular-nums text-stone-400">
                    {bundle.languages.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSection('traffic');
                    if (!trafficLoaded && !loadingTraffic) {
                      void loadTrafficSessions();
                    }
                  }}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    section === 'traffic'
                      ? 'bg-amber-500/15 text-amber-200 border border-amber-400/35 font-semibold'
                      : 'text-stone-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Activity className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{SHELL_COPY.sections.traffic[language]}</span>
                  </span>
                </button>
              </>
            )}

            <div className="hidden md:block my-2 border-t hairline-divider" />

            <button
              type="button"
              onClick={() => setShowMetricsModal(true)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium text-stone-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{SHELL_COPY.sections.metrics[language]}</span>
            </button>

            {/* Editor Scope Summary in Sidebar Footer */}
            <div className="hidden md:block mt-auto pt-4 border-t hairline-divider px-2 space-y-1 text-[11px] text-stone-400">
              <p className="font-medium text-stone-300">{access.displayName}</p>
              <p className="font-mono uppercase truncate">
                {access.allowedLanguages.join(' · ')}
              </p>
            </div>
          </aside>

          {/* Main Content Viewport */}
          <main className="flex-1 overflow-y-auto subtle-scroll p-4 sm:p-6 lg:p-8">
            <div className="max-w-5xl mx-auto space-y-5">
              {bannerError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
                >
                  {bannerError}
                </div>
              )}
              {bannerOk && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-400/40 bg-emerald-500/12 px-4 py-3 text-xs text-emerald-200"
                >
                  {bannerOk}
                </div>
              )}

              {section === 'content' && (
                <BackOfficeContentStudio
                  uiLanguage={language}
                  access={access}
                  availableLanguages={bundle.languages}
                  catalogRecords={bundle.catalogRecords}
                  drafts={drafts}
                  busy={busy}
                  onSaveDraft={async (input) => {
                    if (!firebaseUser) return;
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await saveContentDraft(firebaseUser, input);
                      const updated = await fetchContentDrafts(access);
                      setDrafts(updated);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onPublishDirect={async (input) => {
                    if (!firebaseUser) return;
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await publishContentDirectly(firebaseUser, isSuperAdmin, input);
                      await refreshLiveContent();
                      flashOk(SHELL_COPY.publishedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                />
              )}

              {section === 'queue' && (
                <BackOfficeReviewQueue
                  uiLanguage={language}
                  access={access}
                  drafts={drafts}
                  catalogRecords={bundle.catalogRecords}
                  loading={loadingData}
                  busy={busy}
                  onRefresh={() => void loadAccessAndWorkspace(firebaseUser, true)}
                  onApproveDraft={async (draft, reviewNote) => {
                    if (!firebaseUser) return;
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await approveDraftAndPublish(firebaseUser, isSuperAdmin, draft, reviewNote);
                      await Promise.all([
                        refreshLiveContent(),
                        loadAccessAndWorkspace(firebaseUser, true),
                      ]);
                      flashOk(SHELL_COPY.publishedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onRejectDraft={async (draftId, reviewNote) => {
                    if (!firebaseUser) return;
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await rejectDraft(firebaseUser, draftId, reviewNote);
                      await loadAccessAndWorkspace(firebaseUser, true);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onDeleteDraft={async (draftId) => {
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await deleteOwnDraft(draftId);
                      await loadAccessAndWorkspace(firebaseUser, true);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                />
              )}

              {section === 'editors' && isSuperAdmin && (
                <BackOfficeEditorsPanel
                  language={language}
                  currentUserUid={access.uid}
                  availableLanguages={bundle.languages}
                  editors={editors}
                  invites={invites}
                  requests={requests}
                  loading={loadingData}
                  busy={busy}
                  onRefresh={() => void loadAccessAndWorkspace(firebaseUser, true)}
                  onCreateInvite={async (input) => {
                    if (!access.email) return;
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await createOrUpdateEditorInvite(access.email, input);
                      await loadAccessAndWorkspace(firebaseUser, true);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onUpdateInvite={async (inviteId, patch) => {
                    if (!access.email) return;
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await updateEditorInvite(access.email, inviteId, patch);
                      await loadAccessAndWorkspace(firebaseUser, true);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onDeleteInvite={async (inviteId) => {
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await deleteEditorInvite(inviteId);
                      await loadAccessAndWorkspace(firebaseUser, true);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onRevokeInvite={async (inviteId) => {
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await revokeEditorInvite(inviteId);
                      await loadAccessAndWorkspace(firebaseUser, true);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onApproveRequest={async (req, config) => {
                    if (!access.email) return;
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await approveEditorRequest(access.email, req, config);
                      await loadAccessAndWorkspace(firebaseUser, true);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onRejectRequest={async (requesterId, reviewNote) => {
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await rejectEditorRequest(requesterId, reviewNote);
                      await loadAccessAndWorkspace(firebaseUser, true);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onUpdateEditor={async (uid, patch) => {
                    if (!access.email) return;
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await updateEditorPermissions(access.email, uid, patch);
                      await loadAccessAndWorkspace(firebaseUser, true);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onDeleteEditor={async (uid) => {
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await deleteEditorProfile(uid);
                      await loadAccessAndWorkspace(firebaseUser, true);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                />
              )}

              {section === 'languages' && isSuperAdmin && (
                <BackOfficeLanguagesPanel
                  language={language}
                  languages={bundle.languages}
                  catalogRecords={bundle.catalogRecords}
                  busy={busy}
                  onSaveLanguage={async (lang) => {
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await saveBackofficeLanguage(lang);
                      await refreshLiveContent();
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(formatSafeBannerError(err, language));
                    } finally {
                      setBusy(false);
                    }
                  }}
                />
              )}

              {section === 'traffic' && isSuperAdmin && (
                <BackOfficeTrafficPanel
                  language={language}
                  sessions={trafficSessions}
                  loading={loadingTraffic}
                  busy={busy}
                  onRefresh={() => void loadTrafficSessions()}
                  onDeleteSession={(sessionId) => {
                    void (async () => {
                      setBusy(true);
                      setBannerError(null);
                      try {
                        await deleteTrafficSessionForAdmin(sessionId);
                        setTrafficSessions((prev) =>
                          prev.filter((item) => item.sessionId !== sessionId),
                        );
                        flashOk(SHELL_COPY.savedOk[language]);
                      } catch (err) {
                        setBannerError(formatSafeBannerError(err, language));
                      } finally {
                        setBusy(false);
                      }
                    })();
                  }}
                />
              )}
            </div>
          </main>
        </div>
      )}

      {showMetricsModal && (
        <AdminDashboardModal
          language={language}
          telemetry={telemetry}
          selectedTourIds={selectedTourIds}
          onResetTelemetry={onResetTelemetry}
          onClose={() => setShowMetricsModal(false)}
        />
      )}
    </div>
  );
}
