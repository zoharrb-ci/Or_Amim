import { CheckCircle2, RefreshCw, Trash2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  canPublishOrVerify,
  CONTENT_TYPE_LABELS,
  FIELD_SPECS_BY_TYPE,
  isWithinOptionalScope,
  type ContentDraft,
  type DraftStatus,
  type EditorAccessState,
  type UnifiedBackofficeRecord,
} from '../../backoffice/types';
import type { LanguageCode } from '../../types';

interface BackOfficeReviewQueueProps {
  uiLanguage: LanguageCode;
  access: EditorAccessState;
  drafts: ContentDraft[];
  catalogRecords: UnifiedBackofficeRecord[];
  loading: boolean;
  busy: boolean;
  onRefresh: () => void;
  onApproveDraft: (draft: ContentDraft, reviewNote: string) => Promise<void>;
  onRejectDraft: (draftId: string, reviewNote: string) => Promise<void>;
  onDeleteDraft: (draftId: string) => Promise<void>;
}

const QUEUE_COPY = {
  heading: { he: 'תור אישורים וטיוטות עריכה', ar: 'قائمة المراجعة والمسودات', en: 'Review Queue & Drafts' },
  empty: {
    he: 'אין הצעות עריכה בתצוגה זו כרגע.',
    ar: 'لا توجد مقترحات تعديل في هذا العرض حالياً.',
    en: 'No drafts or proposals in this filter.',
  },
  before: { he: 'הגרסה החיה כעת', ar: 'النسخة الحالية', en: 'Current Live' },
  after: { he: 'ההצעה החדשה', ar: 'المقترح الجديد', en: 'Proposed Change' },
  notePlaceholder: {
    he: 'הערת משוב לעורך (אופציונלי)...',
    ar: 'ملاحظة للمحرّر (اختياري)...',
    en: 'Feedback note for editor (optional)...',
  },
  approveBtn: { he: 'אשר ופרסם לאפליקציה', ar: 'اعتماد ونشر مباشر', en: 'Approve & Publish' },
  rejectBtn: { he: 'החזר לתיקון', ar: 'إعادة للتعديل', en: 'Return for Revision' },
  deleteDraft: { he: 'מחק טיוטה', ar: 'حذف المسودة', en: 'Delete Draft' },
};

const STATUS_LABELS: Record<DraftStatus, { he: string; ar: string; en: string; cls: string }> = {
  draft: { he: 'טיוטה', ar: 'مسودة', en: 'Draft', cls: 'text-stone-300' },
  pending_review: { he: 'ממתין לאישור', ar: 'بانتظار المراجعة', en: 'Pending Review', cls: 'text-amber-300' },
  approved: { he: 'אושר ופורסם', ar: 'معتمد ومنشور', en: 'Approved & Live', cls: 'text-emerald-400' },
  rejected: { he: 'הוחזר לתיקון', ar: 'أُعيد للتعديل', en: 'Returned', cls: 'text-rose-400' },
};

export function BackOfficeReviewQueue({
  uiLanguage,
  access,
  drafts,
  catalogRecords,
  loading,
  busy,
  onRefresh,
  onApproveDraft,
  onRejectDraft,
  onDeleteDraft,
}: BackOfficeReviewQueueProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | DraftStatus>('pending_review');
  const [notesByDraft, setNotesByDraft] = useState<Record<string, string>>({});

  const visibleDrafts = drafts.filter((d) =>
    filterStatus === 'all' ? true : d.status === filterStatus,
  );

  const pendingCount = drafts.filter((d) => d.status === 'pending_review').length;

  const canReviewDraft = (draft: ContentDraft): boolean => {
    if (draft.status !== 'pending_review') return false;
    if (access.kind === 'super_admin') return true;
    if (!canPublishOrVerify(access.role)) return false;
    const langOk = access.allowedLanguages.includes(draft.languageCode);
    const typeOk = access.allowedContentTypes.includes(draft.contentType);
    const liveRec = catalogRecords.find((r) => r.itemId === draft.targetItemId);
    const commOk = isWithinOptionalScope(
      access.allowedCommunities,
      liveRec?.communityId,
    );
    return langOk && typeOk && commOk;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold text-[#f8f3e8]">
            {QUEUE_COPY.heading[uiLanguage]}
          </h2>
          <p className="text-xs text-stone-300 tabular-nums">
            <strong className="font-mono text-amber-300">{pendingCount}</strong>{' '}
            {STATUS_LABELS.pending_review[uiLanguage]}
            <span className="mx-1.5 text-stone-500">·</span>
            <span className="font-mono text-stone-400">{drafts.length}</span>{' '}
            {uiLanguage === 'en' ? 'total' : 'סה״כ'}
          </p>
        </div>
        <button
          type="button"
          disabled={loading || busy}
          onClick={onRefresh}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline-divider hover:bg-white/10 text-xs font-medium text-stone-200 cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{uiLanguage === 'en' ? 'Refresh' : 'רענון'}</span>
        </button>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b hairline-divider pb-3">
        {(['pending_review', 'draft', 'approved', 'rejected', 'all'] as const).map((st) => {
          const active = filterStatus === st;
          const count =
            st === 'all' ? drafts.length : drafts.filter((d) => d.status === st).length;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap tabular-nums ${
                active
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-[#121a2a] text-stone-300 border hairline-divider hover:text-white'
              }`}
            >
              {st === 'all'
                ? uiLanguage === 'en'
                  ? 'All'
                  : 'הכל'
                : STATUS_LABELS[st][uiLanguage]}{' '}
              ({count})
            </button>
          );
        })}
      </div>

      {visibleDrafts.length === 0 ? (
        <p className="text-xs text-stone-400 py-8 text-center border-t border-b hairline-divider">
          {QUEUE_COPY.empty[uiLanguage]}
        </p>
      ) : (
        <div className="space-y-4">
          {visibleDrafts.map((draft) => {
            const liveRec = catalogRecords.find((r) => r.itemId === draft.targetItemId);
            const liveFields = liveRec?.mergedTranslations[draft.languageCode] ?? {};
            const specs = FIELD_SPECS_BY_TYPE[draft.contentType];
            const changedSpecs = specs.filter(
              (sp) =>
                (draft.proposedFields[sp.key] ?? '').trim() !==
                (liveFields[sp.key] ?? '').trim(),
            );
            const reviewerAllowed = canReviewDraft(draft);

            return (
              <article
                key={draft.draftId}
                className="rounded-xl border hairline-divider bg-[#121a2a] p-5 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b hairline-divider">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-stone-100">
                      {draft.proposedFields.title ||
                        draft.proposedFields.name ||
                        draft.targetItemId}
                    </p>
                    <p className="text-xs text-stone-400">
                      <span>{CONTENT_TYPE_LABELS[draft.contentType][uiLanguage]}</span>
                      <span className="mx-1.5">·</span>
                      <span className="font-mono uppercase text-amber-200">
                        {draft.languageCode}
                      </span>
                      <span className="mx-1.5">·</span>
                      <span>{draft.authorName}</span>
                      <span className="mx-1.5">·</span>
                      <span className={`font-semibold ${STATUS_LABELS[draft.status].cls}`}>
                        {STATUS_LABELS[draft.status][uiLanguage]}
                      </span>
                    </p>
                    <p className="text-xs text-stone-300">{draft.changeSummary}</p>
                  </div>

                  {draft.authorId === access.uid && draft.status === 'draft' && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void onDeleteDraft(draft.draftId)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-400/35 text-rose-300 hover:bg-rose-500/15 text-xs cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{QUEUE_COPY.deleteDraft[uiLanguage]}</span>
                    </button>
                  )}
                </div>

                {/* Before vs After Diff Columns */}
                <div className="divide-y hairline-divider text-xs">
                  {(changedSpecs.length > 0 ? changedSpecs : specs.slice(0, 3)).map((sp) => {
                    const beforeVal = (liveFields[sp.key] ?? '').trim();
                    const afterVal = (draft.proposedFields[sp.key] ?? '').trim();
                    const changed = beforeVal !== afterVal;
                    return (
                      <div
                        key={sp.key}
                        className="py-3 grid grid-cols-1 lg:grid-cols-2 gap-3"
                      >
                        <div className="space-y-1">
                          <p className="text-[11px] font-medium text-stone-400">
                            {sp.label[uiLanguage]} · {QUEUE_COPY.before[uiLanguage]}
                          </p>
                          <p className="text-stone-300 bg-[#0b111c] border hairline-divider rounded-lg px-3 py-2 whitespace-pre-line min-h-[2.25rem]">
                            {beforeVal || '—'}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[11px] font-semibold text-amber-300">
                            {sp.label[uiLanguage]} · {QUEUE_COPY.after[uiLanguage]}
                            {changed && (
                              <span className="ms-1.5 text-emerald-300 font-normal">
                                ({uiLanguage === 'en' ? 'modified' : uiLanguage === 'ar' ? 'معدّل' : 'עודכן'})
                              </span>
                            )}
                          </p>
                          <p
                            className={`rounded-lg px-3 py-2 whitespace-pre-line min-h-[2.25rem] border ${
                              changed
                                ? 'text-[#f8f3e8] bg-amber-500/8 border-amber-400/40'
                                : 'text-stone-200 bg-[#0b111c] hairline-divider'
                            }`}
                          >
                            {afterVal || '—'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {draft.reviewNote && (
                  <p className="text-xs text-stone-300 pt-2 border-t hairline-divider">
                    {draft.reviewNote}
                  </p>
                )}

                {reviewerAllowed && (
                  <div className="pt-3 border-t hairline-divider flex flex-wrap items-center gap-2.5">
                    <input
                      type="text"
                      maxLength={400}
                      placeholder={QUEUE_COPY.notePlaceholder[uiLanguage]}
                      value={notesByDraft[draft.draftId] ?? ''}
                      onChange={(e) =>
                        setNotesByDraft((prev) => ({ ...prev, [draft.draftId]: e.target.value }))
                      }
                      className="flex-1 min-w-[200px] rounded-lg border hairline-divider bg-[#0b111c] px-3 py-1.5 text-xs text-stone-100"
                    />
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        void onApproveDraft(draft, notesByDraft[draft.draftId] ?? '')
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{QUEUE_COPY.approveBtn[uiLanguage]}</span>
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        void onRejectDraft(draft.draftId, notesByDraft[draft.draftId] ?? '')
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-rose-400/40 bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{QUEUE_COPY.rejectBtn[uiLanguage]}</span>
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
