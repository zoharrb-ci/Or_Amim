import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  BarChart3,
  BookOpenCheck,
  CheckSquare,
  Globe2,
  LogOut,
  Users,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  approveDraftAndPublish,
  approveEditorRequest,
  claimEditorInvite,
  createOrUpdateEditorInvite,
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
  updateEditorPermissions,
} from '../../backoffice/backofficeService';
import {
  ROLE_LABELS,
  type ContentDraft,
  type EditorAccessState,
  type EditorInvite,
  type EditorProfile,
  type EditorRequest,
} from '../../backoffice/types';
import { auth, isFirebaseReady, signInWithGoogle, signOutUser } from '../../firebase';
import { useLiveContent } from '../../hooks/LiveContentContext';
import { LANGUAGE_DIRECTION } from '../../i18n/translations';
import type { AnonymousTelemetryState, LanguageCode } from '../../types';
import { AdminDashboardModal } from '../AdminDashboardModal';
import { BackOfficeAuthGate } from './BackOfficeAuthGate';
import { BackOfficeContentStudio } from './BackOfficeContentStudio';
import { BackOfficeEditorsPanel } from './BackOfficeEditorsPanel';
import { BackOfficeLanguagesPanel } from './BackOfficeLanguagesPanel';
import { BackOfficeReviewQueue } from './BackOfficeReviewQueue';

type BackOfficeSection = 'content' | 'queue' | 'editors' | 'languages' | 'metrics';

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
};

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

  const [drafts, setDrafts] = useState<ContentDraft[]>([]);
  const [editors, setEditors] = useState<EditorProfile[]>([]);
  const [invites, setInvites] = useState<EditorInvite[]>([]);
  const [requests, setRequests] = useState<EditorRequest[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [busy, setBusy] = useState(false);
  const [bannerError, setBannerError] = useState<string | null>(null);
  const [bannerOk, setBannerOk] = useState<string | null>(null);
  const [showMetricsModal, setShowMetricsModal] = useState(false);

  const flashOk = (msg: string) => {
    setBannerError(null);
    setBannerOk(msg);
    window.setTimeout(() => setBannerOk(null), 3500);
  };

  useEffect(() => {
    if (!isFirebaseReady) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setFirebaseUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadAccessAndWorkspace = useCallback(
    async (user: User | null) => {
      setBannerError(null);
      try {
        const langCodes = bundle.languages.map((l) => l.code);
        const resolved = await resolveEditorAccess(user, langCodes);
        setAccess(resolved);

        if (resolved.kind === 'super_admin' || resolved.kind === 'active_editor') {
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
        }
      } catch (err) {
        setBannerError(err instanceof Error ? err.message : String(err));
      }
    },
    [bundle.languages],
  );

  useEffect(() => {
    if (!authReady) return;
    void loadAccessAndWorkspace(firebaseUser);
  }, [authReady, firebaseUser, loadAccessAndWorkspace]);

  const handleSignIn = async () => {
    setBusy(true);
    setBannerError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    try {
      await signOutUser();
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
      await loadAccessAndWorkspace(firebaseUser);
      flashOk(SHELL_COPY.savedOk[language]);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : String(err));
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
      await loadAccessAndWorkspace(firebaseUser);
      flashOk(SHELL_COPY.savedOk[language]);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  const isAuthorized = access.kind === 'super_admin' || access.kind === 'active_editor';
  const isSuperAdmin = access.kind === 'super_admin';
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
          {isAuthorized && (
            <span className="hidden md:inline text-xs text-stone-400 truncate">
              / {SHELL_COPY.sections[section][language]}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {isAuthorized && access.email && (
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
      {!isAuthorized ? (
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
                      setBannerError(err instanceof Error ? err.message : String(err));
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
                      setBannerError(err instanceof Error ? err.message : String(err));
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
                  onRefresh={() => void loadAccessAndWorkspace(firebaseUser)}
                  onApproveDraft={async (draft, reviewNote) => {
                    if (!firebaseUser) return;
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await approveDraftAndPublish(firebaseUser, isSuperAdmin, draft, reviewNote);
                      await Promise.all([
                        refreshLiveContent(),
                        loadAccessAndWorkspace(firebaseUser),
                      ]);
                      flashOk(SHELL_COPY.publishedOk[language]);
                    } catch (err) {
                      setBannerError(err instanceof Error ? err.message : String(err));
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
                      await loadAccessAndWorkspace(firebaseUser);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(err instanceof Error ? err.message : String(err));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onDeleteDraft={async (draftId) => {
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await deleteOwnDraft(draftId);
                      await loadAccessAndWorkspace(firebaseUser);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(err instanceof Error ? err.message : String(err));
                    } finally {
                      setBusy(false);
                    }
                  }}
                />
              )}

              {section === 'editors' && isSuperAdmin && (
                <BackOfficeEditorsPanel
                  language={language}
                  availableLanguages={bundle.languages}
                  editors={editors}
                  invites={invites}
                  requests={requests}
                  loading={loadingData}
                  busy={busy}
                  onRefresh={() => void loadAccessAndWorkspace(firebaseUser)}
                  onCreateInvite={async (input) => {
                    if (!access.email) return;
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await createOrUpdateEditorInvite(access.email, input);
                      await loadAccessAndWorkspace(firebaseUser);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(err instanceof Error ? err.message : String(err));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onRevokeInvite={async (inviteId) => {
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await revokeEditorInvite(inviteId);
                      await loadAccessAndWorkspace(firebaseUser);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(err instanceof Error ? err.message : String(err));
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
                      await loadAccessAndWorkspace(firebaseUser);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(err instanceof Error ? err.message : String(err));
                    } finally {
                      setBusy(false);
                    }
                  }}
                  onRejectRequest={async (requesterId, reviewNote) => {
                    setBusy(true);
                    setBannerError(null);
                    try {
                      await rejectEditorRequest(requesterId, reviewNote);
                      await loadAccessAndWorkspace(firebaseUser);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(err instanceof Error ? err.message : String(err));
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
                      await loadAccessAndWorkspace(firebaseUser);
                      flashOk(SHELL_COPY.savedOk[language]);
                    } catch (err) {
                      setBannerError(err instanceof Error ? err.message : String(err));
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
                      setBannerError(err instanceof Error ? err.message : String(err));
                    } finally {
                      setBusy(false);
                    }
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
