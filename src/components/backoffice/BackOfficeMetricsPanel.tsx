import { BarChart3, Download, RotateCcw, ShieldCheck } from 'lucide-react';
import { HALL_COMMUNITIES } from '../../data/communitiesAndCharacters';
import { THREE_FAITHS_STATIONS } from '../../i18n/translations';
import type { AnonymousTelemetryState, LanguageCode } from '../../types';

interface BackOfficeMetricsPanelProps {
  language: LanguageCode;
  telemetry: AnonymousTelemetryState;
  selectedTourIds: string[];
  onResetTelemetry: () => void;
}

const METRICS_COPY = {
  title: {
    he: 'מדדי שימוש פדגוגיים (אנונימי)',
    ar: 'مؤشرات الاستخدام التربوي (مجهولة الهوية)',
    en: 'Pedagogical Insights (Anonymous)',
  },
  privacyBanner: {
    he: 'פרטיות מלאה: לשונית זו שומרת מונים אנונימיים מקומיים בלבד (שפה, שכבת גיל, זמן שהייה בתחנות וסיורים שנבחרו) — ללא שמות תלמידים וללא מידע מזהה.',
    ar: 'خصوصية كاملة: تحفظ هذه اللوحة إحصاءات محلية مجهولة الهوية فقط — دون أي أسماء أو بيانات شخصية.',
    en: 'Privacy-first: anonymous local aggregate metrics only (language, age tier, station dwell times, and selected tours) — zero personal identifiers (No PII).',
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

/**
 * Embedded anonymous pedagogical metrics panel inside Back Office ("בקרה ופרטיות").
 * Replaces the duplicate standalone AdminDashboardModal while keeping export & reset intact.
 */
export function BackOfficeMetricsPanel({
  language,
  telemetry,
  selectedTourIds,
  onResetTelemetry,
}: BackOfficeMetricsPanelProps) {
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
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#f8f3e8] flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
            <span>{METRICS_COPY.title[language]}</span>
          </h2>
          <p className="text-xs text-stone-400 mt-1 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{METRICS_COPY.privacyBanner[language]}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{METRICS_COPY.exportJson[language]}</span>
          </button>
          <button
            type="button"
            onClick={onResetTelemetry}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-400/35 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{METRICS_COPY.reset[language]}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-3">
          <h3 className="text-xs font-bold text-amber-300">{METRICS_COPY.languageDist[language]}</h3>
          <div className="grid grid-cols-3 gap-2 text-center">
            {(['he', 'ar', 'en'] as LanguageCode[]).map((code) => (
              <div key={code} className="rounded-lg bg-[#0b111c] border hairline-divider py-2.5">
                <p className="text-[11px] font-mono uppercase text-stone-400">{code}</p>
                <p className="text-xl font-bold text-stone-100 tabular-nums font-mono mt-0.5">
                  {telemetry.languageCounts[code] ?? 0}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-3">
          <h3 className="text-xs font-bold text-sky-300">{METRICS_COPY.ageDist[language]}</h3>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-lg bg-[#0b111c] border hairline-divider py-2.5">
              <p className="text-[11px] text-stone-400">7–11 · Junior</p>
              <p className="text-xl font-bold text-stone-100 tabular-nums font-mono mt-0.5">
                {telemetry.ageTierCounts.junior ?? 0}
              </p>
            </div>
            <div className="rounded-lg bg-[#0b111c] border hairline-divider py-2.5">
              <p className="text-[11px] text-stone-400">12+ · Explorer</p>
              <p className="text-xl font-bold text-stone-100 tabular-nums font-mono mt-0.5">
                {telemetry.ageTierCounts.explorer ?? 0}
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-2.5">
        <h3 className="text-xs font-bold text-amber-300">{METRICS_COPY.dwellTitle[language]}</h3>
        <div className="divide-y hairline-divider">
          {THREE_FAITHS_STATIONS.map((st) => {
            const stats = computeStats(telemetry.stationDwellSeconds[st.id] ?? []);
            return (
              <div
                key={st.id}
                className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <span className="font-semibold text-stone-100">{st.title[language]}</span>
                <span className="text-stone-300 tabular-nums font-mono">
                  {METRICS_COPY.visits[language]}: <strong>{stats.count}</strong> ·{' '}
                  {METRICS_COPY.median[language]}: <strong>{stats.median}s</strong> ·{' '}
                  {METRICS_COPY.avg[language]}: <strong>{stats.avg}s</strong>
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-2">
          <h3 className="text-xs font-bold text-amber-300">{METRICS_COPY.respectTitle[language]}</h3>
          <div className="flex items-center justify-between text-xs text-stone-200 py-1.5 border-b hairline-divider">
            <span>{METRICS_COPY.warnings[language]}</span>
            <span className="font-bold text-amber-300 tabular-nums font-mono">
              {telemetry.respectWarnings}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-stone-200 py-1.5">
            <span>{METRICS_COPY.blocks[language]}</span>
            <span className="font-bold text-rose-300 tabular-nums font-mono">
              {telemetry.respectBlocks}
            </span>
          </div>
        </section>

        <section className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-2">
          <h3 className="text-xs font-bold text-emerald-300">
            {METRICS_COPY.toursTitle[language]}{' '}
            <span className="tabular-nums font-mono">({savedTours.length})</span>
          </h3>
          {savedTours.length === 0 ? (
            <p className="text-xs text-stone-400">{METRICS_COPY.noneYet[language]}</p>
          ) : (
            <ul className="divide-y hairline-divider text-xs text-stone-200">
              {savedTours.map((c) => (
                <li key={c.tourProposal.id} className="py-1.5 truncate">
                  {c.tourProposal.siteName[language]}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
