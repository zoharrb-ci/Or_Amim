import { BarChart3, Download, RotateCcw, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { HALL_COMMUNITIES } from '../data/communitiesAndCharacters';
import { LANGUAGE_DIRECTION, THREE_FAITHS_STATIONS } from '../i18n/translations';
import type { AnonymousTelemetryState, LanguageCode } from '../types';

interface AdminDashboardModalProps {
  language: LanguageCode;
  telemetry: AnonymousTelemetryState;
  selectedTourIds: string[];
  onResetTelemetry: () => void;
  onOpenBackOffice?: () => void;
  onClose: () => void;
}

const ADMIN_COPY = {
  title: {
    he: 'מדדי שימוש פדגוגיים (אנונימי)',
    ar: 'مؤشرات الاستخدام التربوي (مجهولة الهوية)',
    en: 'Pedagogical Insights (Anonymous)',
  },
  privacyBanner: {
    he: 'פרטיות מלאה: לוח זה שומר אך ורק מונים אנונימיים מקומיים (שפה, גיל, זמן שהייה בתחנות וסיורים שנבחרו) — ללא שמות תלמידים וללא פרטים מזהים.',
    ar: 'خصوصية كاملة: تحفظ هذه اللوحة إحصاءات محلية مجهولة الهوية فقط — دون أي أسماء أو بيانات شخصية.',
    en: 'Privacy-first: stores anonymous local aggregate metrics only (language, age tier, station dwell times, and selected tours) — zero personal identifiers (No PII).',
  },
  languageDist: { he: 'התפלגות שפות', ar: 'توزيع اللغات', en: 'Language Distribution' },
  ageDist: { he: 'שכבות גיל', ar: 'الفئات العمرية', en: 'Age Tier Distribution' },
  dwellTitle: { he: 'זמן שהייה בתחנות (שניות)', ar: 'مدة البقاء في المحطات (ثوانٍ)', en: 'Station Dwell Time (seconds)' },
  respectTitle: { he: 'בקרת אי־דורסנות (RespectCheck)', ar: 'فحص الاحترام (RespectCheck)', en: 'RespectCheck Safeguards' },
  toursTitle: { he: 'הצעות סיור שנשמרו', ar: 'اقتراحات الزيارات المحفوظة', en: 'Saved Tour Proposals' },
  warnings: { he: 'אזהרות ניסוח מחדש', ar: 'تنبيهات إعادة صياغة', en: 'Reframe Warnings' },
  blocks: { he: 'חסימות הגנה/סודיות', ar: 'حالات حجب لحماية الخصوصية', en: 'Respect/Privacy Blocks' },
  visits: { he: 'ביקורים', ar: 'زيارات', en: 'Visits' },
  median: { he: 'חציון', ar: 'الوسيط', en: 'Median' },
  avg: { he: 'ממוצע', ar: 'المتوسط', en: 'Avg' },
  noneYet: { he: 'טרם נאספו נתונים', ar: 'لا توجد بيانات بعد', en: 'No data recorded yet' },
  exportJson: { he: 'ייצוא JSON אנונימי', ar: 'تصدير JSON مجهول', en: 'Export Anonymous JSON' },
  reset: { he: 'איפוס מדדים', ar: 'إعادة ضبط المؤشرات', en: 'Reset Metrics' },
  close: { he: 'סגור', ar: 'إغلاق', en: 'Close' },
};

function computeStats(samples: number[]): { count: number; median: number; avg: number } {
  if (!samples || samples.length === 0) return { count: 0, median: 0, avg: 0 };
  const sorted = [...samples].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median =
    sorted.length % 2 === 0
      ? Math.round((sorted[mid - 1] + sorted[mid]) / 2)
      : Math.round(sorted[mid]);
  const avg = Math.round(sorted.reduce((sum, v) => sum + v, 0) / sorted.length);
  return { count: sorted.length, median, avg };
}

export function AdminDashboardModal({
  language,
  telemetry,
  selectedTourIds,
  onResetTelemetry,
  onOpenBackOffice,
  onClose,
}: AdminDashboardModalProps) {
  const direction = LANGUAGE_DIRECTION[language];

  const handleExportJson = () => {
    const payload = {
      schema: 'hoshen-hosen-anonymous-telemetry-v1',
      exportedAtIso: new Date().toISOString(),
      piiIncluded: false,
      telemetry: {
        ...telemetry,
        selectedTourIds,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hoshen-hosen-anonymous-metrics.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const savedTours = HALL_COMMUNITIES.filter((c) =>
    selectedTourIds.includes(c.tourProposal.id),
  );

  return (
    <div
      dir={direction}
      className="no-print fixed inset-0 z-50 bg-[#070c16]/82 flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-dashboard-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="hud-surface-strong w-full max-w-2xl max-h-[90vh] rounded-2xl border border-amber-400/30 shadow-2xl flex flex-col overflow-hidden">
        <header className="px-4 sm:px-6 pt-4 pb-3 border-b hairline-divider flex items-center justify-between gap-3">
          <h2
            id="admin-dashboard-title"
            className="font-display text-lg sm:text-xl font-bold text-amber-200 flex items-center gap-2"
          >
            <BarChart3 className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
            <span>{ADMIN_COPY.title[language]}</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={ADMIN_COPY.close[language]}
            className="p-2 rounded-xl text-stone-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto subtle-scroll p-4 sm:p-6 space-y-4">
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-3 flex items-start gap-2.5 text-xs text-emerald-100 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{ADMIN_COPY.privacyBanner[language]}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Language Usage */}
            <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-2">
              <h3 className="text-xs font-bold text-amber-300">{ADMIN_COPY.languageDist[language]}</h3>
              <div className="grid grid-cols-3 gap-2 text-center">
                {(['he', 'ar', 'en'] as LanguageCode[]).map((code) => (
                  <div key={code} className="rounded-lg bg-slate-950/60 border border-white/10 py-2">
                    <p className="text-[11px] text-stone-400 uppercase">{code}</p>
                    <p className="text-lg font-bold text-stone-100 tabular-nums">
                      {telemetry.languageCounts[code] ?? 0}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Age Tier Usage */}
            <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-2">
              <h3 className="text-xs font-bold text-sky-300">{ADMIN_COPY.ageDist[language]}</h3>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="rounded-lg bg-slate-950/60 border border-white/10 py-2">
                  <p className="text-[11px] text-stone-400">7–11 (Junior)</p>
                  <p className="text-lg font-bold text-stone-100 tabular-nums">
                    {telemetry.ageTierCounts.junior ?? 0}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-950/60 border border-white/10 py-2">
                  <p className="text-[11px] text-stone-400">12+ (Explorer)</p>
                  <p className="text-lg font-bold text-stone-100 tabular-nums">
                    {telemetry.ageTierCounts.explorer ?? 0}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Station Dwell Times */}
          <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-2.5">
            <h3 className="text-xs font-bold text-amber-300">{ADMIN_COPY.dwellTitle[language]}</h3>
            <div className="space-y-1.5">
              {THREE_FAITHS_STATIONS.map((st) => {
                const stats = computeStats(telemetry.stationDwellSeconds[st.id] ?? []);
                return (
                  <div
                    key={st.id}
                    className="rounded-lg bg-slate-950/55 border border-white/10 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-semibold text-stone-100 flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: st.accentColorHex }}
                      />
                      <span>{st.title[language]}</span>
                    </span>
                    <span className="text-stone-300 tabular-nums">
                      {ADMIN_COPY.visits[language]}: <strong>{stats.count}</strong> ·{' '}
                      {ADMIN_COPY.median[language]}: <strong>{stats.median}s</strong> ·{' '}
                      {ADMIN_COPY.avg[language]}: <strong>{stats.avg}s</strong>
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* RespectCheck & Saved Tours */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-2">
              <h3 className="text-xs font-bold text-amber-300">{ADMIN_COPY.respectTitle[language]}</h3>
              <div className="flex items-center justify-between text-xs text-stone-200 py-1">
                <span>{ADMIN_COPY.warnings[language]}</span>
                <span className="font-bold text-amber-300 tabular-nums">
                  {telemetry.respectWarnings}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-stone-200 py-1 border-t border-white/10">
                <span>{ADMIN_COPY.blocks[language]}</span>
                <span className="font-bold text-rose-300 tabular-nums">
                  {telemetry.respectBlocks}
                </span>
              </div>
            </section>

            <section className="rounded-xl bg-white/[0.04] border hairline-divider p-3.5 space-y-2">
              <h3 className="text-xs font-bold text-emerald-300">
                {ADMIN_COPY.toursTitle[language]} ({savedTours.length})
              </h3>
              {savedTours.length === 0 ? (
                <p className="text-xs text-stone-400">{ADMIN_COPY.noneYet[language]}</p>
              ) : (
                <ul className="space-y-1 text-xs text-stone-200">
                  {savedTours.map((c) => (
                    <li key={c.tourProposal.id} className="truncate">
                      • {c.tourProposal.siteName[language]}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>

        <footer className="px-4 sm:px-6 py-3 border-t hairline-divider bg-slate-950/60 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onResetTelemetry}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-400/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{ADMIN_COPY.reset[language]}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenBackOffice && (
              <button
                type="button"
                onClick={onOpenBackOffice}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-400/40 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {language === 'ar'
                    ? 'فتح لوحة Back Office'
                    : language === 'en'
                      ? 'Open Back Office CMS'
                      : 'פתיחת ניהול תוכן (Back Office)'}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{ADMIN_COPY.exportJson[language]}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-xs font-semibold text-stone-200 transition-colors cursor-pointer"
            >
              {ADMIN_COPY.close[language]}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
