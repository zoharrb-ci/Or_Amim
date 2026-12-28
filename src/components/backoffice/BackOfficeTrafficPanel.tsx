import {
  Activity,
  Bot,
  Clock,
  Download,
  ExternalLink,
  FileSpreadsheet,
  GitBranch,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  HOST_KINDS,
  HOST_KIND_LABELS,
  TRAFFIC_SECTION_LABELS,
  computeTrafficSummary,
  formatDurationCompact,
  parseCsvRows,
  trafficSessionsToCsv,
  type HostKind,
  type TrafficDateRange,
  type TrafficSessionRecord,
} from '../../analytics/trafficTypes';
import type { LanguageCode } from '../../types';

const REPO_SLUG = 'zoharrb-ci/Or_Amim';
const GITHUB_TRAFFIC_URL = `https://github.com/${REPO_SLUG}/graphs/traffic`;
const GITHUB_ACTIONS_URL = `https://github.com/${REPO_SLUG}/actions`;
const GITHUB_DEPLOYMENTS_URL = `https://github.com/${REPO_SLUG}/deployments`;

interface BackOfficeTrafficPanelProps {
  language: LanguageCode;
  sessions: TrafficSessionRecord[];
  loading: boolean;
  busy: boolean;
  onRefresh: () => void;
  onDeleteSession: (sessionId: string) => void;
}

const COPY = {
  title: {
    he: 'ניטור תנועה אנונימי ו־GitHub',
    ar: 'مراقبة الزيارات المجهولة وـ GitHub',
    en: 'Anonymous Traffic & GitHub Monitor',
  },
  subtitle: {
    he: 'נתוני שימוש אגרגטיביים מ־Firebase עם פרטיות מותאמת למערכת החינוך.',
    ar: 'بيانات استخدام مجمّعة من Firebase تراعي خصوصية المدارس.',
    en: 'Aggregated Firebase usage data built for school & Ministry of Education privacy.',
  },
  privacyTitle: {
    he: 'מדיניות פרטיות מחמירה (ללא מעקב אישי)',
    ar: 'سياسة خصوصية صارمة (دون تتبع شخصي)',
    en: 'Strict Education Privacy (No Personal Tracking)',
  },
  privacyBody: {
    he: 'ללא כתובות IP, ללא טביעת אצבע של דפדפן/מכשיר, וללא שמירת טקסט רפלקציות תלמידים בענן. מזהה המבקר הוא אקראי ומתחלף אוטומטית מדי יום (UTC). אותות Do Not Track מכובדים.',
    ar: 'دون تسجيل عناوين IP، دون بصمة متصفح أو جهاز، ودون حفظ نصوص تأملات الطلاب في السحابة. معرّف الزائر عشوائي ويتجدد تلقائياً يومياً (UTC).',
    en: 'Zero IP logging, zero browser/device fingerprinting, and zero student reflection text stored in cloud databases. Visitor tokens are random and rotate daily (UTC); Do Not Track is respected.',
  },
  refresh: { he: 'רענן', ar: 'تحديث', en: 'Refresh' },
  exportCsv: { he: 'ייצוא CSV', ar: 'تصدير CSV', en: 'Export CSV' },
  dateRange: {
    '7d': { he: '7 ימים', ar: '7 أيام', en: '7 days' },
    '14d': { he: '14 ימים', ar: '14 يوماً', en: '14 days' },
    '30d': { he: '30 ימים', ar: '30 يوماً', en: '30 days' },
    all: { he: 'הכול', ar: 'الكل', en: 'All' },
  },
  allHosts: { he: 'כל הסביבות', ar: 'كل البيئات', en: 'All hosts' },
  excludeBots: {
    he: 'החרג בדיקות אוטומטיות / בוטים',
    ar: 'استبعاد الفحوصات الآلية',
    en: 'Exclude automated/CI checks',
  },
  kpis: {
    uniqueDailyVisitors: {
      he: 'מבקרים ייחודיים (יומי)',
      ar: 'زوار فريدون (يومي)',
      en: 'Unique Daily Visitors',
    },
    sessions: { he: 'ביקורים / סשנים', ar: 'الجلسات', en: 'Sessions' },
    totalActive: { he: 'זמן פעיל מצטבר', ar: 'الوقت النشط الكلي', en: 'Total Active Time' },
    avgDuration: { he: 'משך ממוצע', ar: 'متوسط المدة', en: 'Avg Duration' },
    medianPrefix: { he: 'חציון', ar: 'وسيط', en: 'Median' },
    excludedBots: {
      he: 'בדיקות אוטומטיות שסוננו',
      ar: 'فحوصات آلية مستبعدة',
      en: 'Automated Filtered',
    },
  },
  dailyHeading: {
    he: 'פעילות יומית (מבקרים ייחודיים)',
    ar: 'النشاط اليومي (زوار فريدون)',
    en: 'Daily Activity (Unique Visitors)',
  },
  sectionsHeading: {
    he: 'זמן וביקורים לפי חלקי המשחק',
    ar: 'الوقت والزيارات حسب أجزاء اللعبة',
    en: 'Time & Visits by Game Section',
  },
  breakdownHeading: {
    he: 'פילוח לפי שפה, שכבת גיל וסביבה',
    ar: 'توزيع حسب اللغة والفئة والبيئة',
    en: 'Language, Age Tier & Host Breakdown',
  },
  recentHeading: {
    he: 'סשנים אחרונים (אנונימיים)',
    ar: 'أحدث الجلسات (مجهولة)',
    en: 'Recent Anonymized Sessions',
  },
  noData: {
    he: 'עדיין לא נרשמו סשנים בטווח שנבחר.',
    ar: 'لا توجد جلسات مسجلة في النطاق المحدد.',
    en: 'No sessions recorded in the selected range yet.',
  },
  visitsSuffix: { he: 'ביקורים', ar: 'زيارة', en: 'visits' },
  langLabels: {
    he: { he: 'עברית', ar: 'العبرية', en: 'Hebrew' },
    ar: { he: 'ערבית', ar: 'العربية', en: 'Arabic' },
    en: { he: 'אנגלית', ar: 'الإنجليزية', en: 'English' },
  },
  tierLabels: {
    junior: { he: 'צעירים (7–11)', ar: 'صغار (7–11)', en: 'Junior (7–11)' },
    explorer: { he: 'חוקרים (12+)', ar: 'مستكشفون (12+)', en: 'Explorer (12+)' },
  },
  cols: {
    date: { he: 'תאריך (UTC)', ar: 'التاريخ', en: 'Date (UTC)' },
    visitor: { he: 'מזהה יומי', ar: 'معرّف يومي', en: 'Daily Token' },
    host: { he: 'סביבה', ar: 'البيئة', en: 'Host' },
    lang: { he: 'שפה', ar: 'اللغة', en: 'Lang' },
    duration: { he: 'זמן פעיל', ar: 'المدة النشطة', en: 'Active Time' },
    sections: { he: 'אזורים', ar: 'الأقسام', en: 'Sections' },
  },
  deleteTitle: { he: 'מחק סשן', ar: 'حذف الجلسة', en: 'Delete session' },
  githubHeading: {
    he: 'ניטור מאגר GitHub והרצות Actions',
    ar: 'مراقبة مستودع GitHub وتشغيلات Actions',
    en: 'GitHub Repository Traffic & Actions Snapshots',
  },
  githubDesc: {
    he: 'לשונית Traffic של GitHub שומרת 14 ימים בלבד. התהליך היומי שומר CSV היסטורי ב־docs/traffic/ ומפריד בין הרצות CI/Pages לבין תנועת תלמידים.',
    ar: 'تحفظ GitHub بيانات 14 يوماً فقط. يصدر السكربت اليومي ملفات CSV تاريخية في docs/traffic/ ويفصل بين تشغيلات CI وحركة الطلاب.',
    en: 'GitHub keeps only a rolling 14-day window. The scheduled workflow archives CSV snapshots in docs/traffic/ and logs CI/Pages runs separately from student traffic.',
  },
  githubLinks: {
    traffic: { he: 'טאב Traffic', ar: 'تبويب Traffic', en: 'Traffic Tab' },
    actions: { he: 'הרצות Actions', ar: 'تشغيلات Actions', en: 'Actions Runs' },
    deployments: { he: 'פריסות Pages', ar: 'عمليات النشر', en: 'Deployments' },
  },
  uploadCsv: {
    he: 'טען קובץ CSV מהארכיון',
    ar: 'تحميل ملف CSV من الأرشيف',
    en: 'Load Snapshot CSV',
  },
  secretHint: {
    he: 'להפעלה אוטומטית יומית: הוסיפו את הסוד TRAFFIC_GITHUB_TOKEN בהגדרות GitHub Secrets (Fine-grained PAT עם הרשאות קריאה ל־Administration, Metadata ו־Actions).',
    ar: 'للتصدير اليومي التلقائي: أضف السر TRAFFIC_GITHUB_TOKEN في إعدادات GitHub Secrets.',
    en: 'For automated daily exports: add TRAFFIC_GITHUB_TOKEN in GitHub Repository Secrets (fine-grained PAT with read access to Administration, Metadata, and Actions).',
  },
  csvLoadedPrefix: {
    he: 'נטען קובץ',
    ar: 'تم تحميل الملف',
    en: 'Loaded file',
  },
  csvRowsLabel: {
    he: 'שורות',
    ar: 'صفوف',
    en: 'rows',
  },
  csvError: {
    he: 'לא ניתן לפענח את קובץ ה־CSV שנבחר.',
    ar: 'تعذّر تحليل ملف CSV المحدد.',
    en: 'Could not parse the selected CSV file.',
  },
};

export function BackOfficeTrafficPanel({
  language,
  sessions,
  loading,
  busy,
  onRefresh,
  onDeleteSession,
}: BackOfficeTrafficPanelProps) {
  const [dateRange, setDateRange] = useState<TrafficDateRange>('14d');
  const [hostKind, setHostKind] = useState<HostKind | 'all'>('all');
  const [excludeAutomated, setExcludeAutomated] = useState(true);

  const [snapshotName, setSnapshotName] = useState<string | null>(null);
  const [snapshotHeaders, setSnapshotHeaders] = useState<string[]>([]);
  const [snapshotRows, setSnapshotRows] = useState<string[][]>([]);
  const [snapshotError, setSnapshotError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const summary = useMemo(
    () => computeTrafficSummary(sessions, { dateRange, hostKind, excludeAutomated }),
    [sessions, dateRange, hostKind, excludeAutomated],
  );

  const maxDailyVisitors = useMemo(
    () => Math.max(1, ...summary.dailySeries.map((d) => d.uniqueVisitors)),
    [summary.dailySeries],
  );

  const maxSectionSeconds = useMemo(
    () => Math.max(1, ...summary.sectionStats.map((s) => s.totalSeconds)),
    [summary.sectionStats],
  );

  const handleExportCsv = () => {
    const csv = trafficSessionsToCsv(summary.filteredSessions);
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `or-amim-traffic-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCsvUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setSnapshotError(null);
    try {
      const text = await file.text();
      const parsed = parseCsvRows(text);
      if (parsed.headers.length === 0) {
        setSnapshotError(COPY.csvError[language]);
        return;
      }
      setSnapshotName(file.name);
      setSnapshotHeaders(parsed.headers.slice(0, 8));
      setSnapshotRows(parsed.rows.slice(0, 40));
    } catch {
      setSnapshotError(COPY.csvError[language]);
    }
  };

  const totalHost = Math.max(
    1,
    Object.values(summary.hostCounts).reduce((acc, v) => acc + v, 0),
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-stone-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-amber-300" aria-hidden="true" />
            <span>{COPY.title[language]}</span>
          </h2>
          <p className="text-xs text-stone-400 mt-1">{COPY.subtitle[language]}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading || busy}
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-stone-200 hover:bg-white/10 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{COPY.refresh[language]}</span>
          </button>
          <button
            type="button"
            disabled={summary.filteredSessions.length === 0}
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 disabled:opacity-40 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{COPY.exportCsv[language]}</span>
          </button>
        </div>
      </div>

      {/* Education Privacy Guarantee */}
      <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/8 p-4 flex gap-3">
        <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1 text-xs">
          <p className="font-semibold text-emerald-200">{COPY.privacyTitle[language]}</p>
          <p className="text-emerald-100/80 leading-relaxed">{COPY.privacyBody[language]}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border hairline-divider bg-[#121a2a] p-3">
        <div className="flex items-center gap-1 bg-[#0b111c] p-1 rounded-lg border hairline-divider">
          {(['7d', '14d', '30d', 'all'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setDateRange(r)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                dateRange === r
                  ? 'bg-amber-500/20 text-amber-200'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              {COPY.dateRange[r][language]}
            </button>
          ))}
        </div>

        <select
          value={hostKind}
          onChange={(e) => setHostKind(e.target.value as HostKind | 'all')}
          className="rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-xs text-stone-200"
        >
          <option value="all">{COPY.allHosts[language]}</option>
          {HOST_KINDS.map((hk) => (
            <option key={hk} value={hk}>
              {HOST_KIND_LABELS[hk][language]}
            </option>
          ))}
        </select>

        <label className="inline-flex items-center gap-2 text-xs text-stone-300 cursor-pointer ms-auto">
          <input
            type="checkbox"
            checked={excludeAutomated}
            onChange={(e) => setExcludeAutomated(e.target.checked)}
            className="rounded border-white/25 accent-amber-400"
          />
          <span>{COPY.excludeBots[language]}</span>
        </label>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] text-stone-400">
            <Users className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
            <span>{COPY.kpis.uniqueDailyVisitors[language]}</span>
          </div>
          <p className="text-2xl font-bold font-mono tabular-nums text-amber-200">
            {summary.uniqueDailyVisitors}
          </p>
        </div>

        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] text-stone-400">
            <Activity className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
            <span>{COPY.kpis.sessions[language]}</span>
          </div>
          <p className="text-2xl font-bold font-mono tabular-nums text-stone-100">
            {summary.totalSessions}
          </p>
        </div>

        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] text-stone-400">
            <Clock className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
            <span>{COPY.kpis.totalActive[language]}</span>
          </div>
          <p className="text-xl font-bold font-mono tabular-nums text-emerald-200">
            {formatDurationCompact(summary.totalActiveSeconds)}
          </p>
        </div>

        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] text-stone-400">
            <Clock className="w-3.5 h-3.5 text-violet-300" aria-hidden="true" />
            <span>{COPY.kpis.avgDuration[language]}</span>
          </div>
          <p className="text-xl font-bold font-mono tabular-nums text-stone-100">
            {formatDurationCompact(summary.avgActiveSeconds)}
          </p>
          <p className="text-[10px] text-stone-400 font-mono tabular-nums">
            {COPY.kpis.medianPrefix[language]}: {formatDurationCompact(summary.medianActiveSeconds)}
          </p>
        </div>

        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-1 col-span-2 lg:col-span-1">
          <div className="flex items-center gap-1.5 text-[11px] text-stone-400">
            <Bot className="w-3.5 h-3.5 text-rose-300" aria-hidden="true" />
            <span>{COPY.kpis.excludedBots[language]}</span>
          </div>
          <p className="text-2xl font-bold font-mono tabular-nums text-rose-200">
            {summary.filteredBotSessions}
          </p>
        </div>
      </div>

      {/* Daily Activity + Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-3">
          <h3 className="text-xs font-semibold text-stone-200">{COPY.dailyHeading[language]}</h3>
          {summary.dailySeries.length === 0 ? (
            <p className="text-xs text-stone-400 py-8 text-center">{COPY.noData[language]}</p>
          ) : (
            <div className="flex items-end gap-2 h-40 pt-4 overflow-x-auto pb-1">
              {summary.dailySeries.map((day) => {
                const heightPct = Math.max(8, Math.round((day.uniqueVisitors / maxDailyVisitors) * 100));
                return (
                  <div
                    key={day.dateKey}
                    className="flex flex-col items-center justify-end gap-1 min-w-[44px] flex-1 h-full"
                    title={`${day.dateKey} • ${day.uniqueVisitors} unique • ${day.sessions} sessions • ${formatDurationCompact(day.totalSeconds)}`}
                  >
                    <span className="text-[10px] font-mono tabular-nums text-amber-200">
                      {day.uniqueVisitors}
                    </span>
                    <div
                      className="w-full max-w-[36px] rounded-t-md bg-gradient-to-t from-amber-600/70 to-amber-300/90 transition-all"
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="text-[9px] font-mono tabular-nums text-stone-400">
                      {day.dateKey.slice(5)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-4">
          <h3 className="text-xs font-semibold text-stone-200">{COPY.breakdownHeading[language]}</h3>

          <div className="space-y-1.5 text-xs">
            {(['he', 'ar', 'en'] as const).map((lc) => (
              <div key={lc} className="flex items-center justify-between text-stone-300">
                <span>{COPY.langLabels[lc][language]}</span>
                <span className="font-mono tabular-nums text-stone-100">
                  {summary.languageCounts[lc]}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t hairline-divider pt-3 space-y-1.5 text-xs">
            {(['junior', 'explorer'] as const).map((tier) => (
              <div key={tier} className="flex items-center justify-between text-stone-300">
                <span>{COPY.tierLabels[tier][language]}</span>
                <span className="font-mono tabular-nums text-stone-100">
                  {summary.ageTierCounts[tier]}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t hairline-divider pt-3 space-y-1.5 text-xs">
            {HOST_KINDS.map((hk) => {
              const count = summary.hostCounts[hk];
              const pct = Math.round((count / totalHost) * 100);
              return (
                <div key={hk} className="space-y-1">
                  <div className="flex items-center justify-between text-stone-300">
                    <span>{HOST_KIND_LABELS[hk][language]}</span>
                    <span className="font-mono tabular-nums text-stone-400">
                      {count} ({pct}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sections Breakdown */}
      <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-3">
        <h3 className="text-xs font-semibold text-stone-200">{COPY.sectionsHeading[language]}</h3>
        {summary.sectionStats.length === 0 ? (
          <p className="text-xs text-stone-400 py-4">{COPY.noData[language]}</p>
        ) : (
          <div className="space-y-2.5">
            {summary.sectionStats.map((stat) => {
              const widthPct = Math.max(3, Math.round((stat.totalSeconds / maxSectionSeconds) * 100));
              return (
                <div key={stat.section} className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-stone-200 font-medium">
                      {TRAFFIC_SECTION_LABELS[stat.section][language]}
                    </span>
                    <span className="font-mono tabular-nums text-stone-400">
                      {formatDurationCompact(stat.totalSeconds)} · {stat.visits}{' '}
                      {COPY.visitsSuffix[language]}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#0b111c] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500/80 to-amber-300/90"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent Sessions Table */}
      <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-3">
        <h3 className="text-xs font-semibold text-stone-200">{COPY.recentHeading[language]}</h3>
        {summary.filteredSessions.length === 0 ? (
          <p className="text-xs text-stone-400 py-4">{COPY.noData[language]}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-start border-collapse">
              <thead>
                <tr className="border-b hairline-divider text-stone-400">
                  <th className="py-2 px-2 text-start font-medium">{COPY.cols.date[language]}</th>
                  <th className="py-2 px-2 text-start font-medium">{COPY.cols.visitor[language]}</th>
                  <th className="py-2 px-2 text-start font-medium">{COPY.cols.host[language]}</th>
                  <th className="py-2 px-2 text-start font-medium">{COPY.cols.lang[language]}</th>
                  <th className="py-2 px-2 text-start font-medium">{COPY.cols.duration[language]}</th>
                  <th className="py-2 px-2 text-start font-medium">{COPY.cols.sections[language]}</th>
                  <th className="py-2 px-2 text-end font-medium" />
                </tr>
              </thead>
              <tbody>
                {summary.filteredSessions.slice(0, 25).map((s) => (
                  <tr
                    key={s.sessionId}
                    className="border-b border-white/5 text-stone-300 hover:bg-white/[0.03]"
                  >
                    <td className="py-2 px-2 font-mono tabular-nums whitespace-nowrap">
                      {s.dateKey}
                    </td>
                    <td className="py-2 px-2 font-mono text-stone-400 whitespace-nowrap">
                      {s.visitorId.slice(0, 10)}…
                    </td>
                    <td className="py-2 px-2 whitespace-nowrap">
                      {HOST_KIND_LABELS[s.hostKind][language]}
                      {s.isAutomated && (
                        <span className="ms-1.5 inline-flex items-center text-[10px] text-rose-300">
                          <Bot className="w-3 h-3" aria-hidden="true" />
                        </span>
                      )}
                    </td>
                    <td className="py-2 px-2 uppercase font-mono">{s.language}</td>
                    <td className="py-2 px-2 font-mono tabular-nums whitespace-nowrap text-amber-200">
                      {formatDurationCompact(s.activeSeconds)}
                    </td>
                    <td className="py-2 px-2 font-mono tabular-nums">
                      {s.sectionsVisited.length}
                    </td>
                    <td className="py-2 px-2 text-end">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onDeleteSession(s.sessionId)}
                        title={COPY.deleteTitle[language]}
                        aria-label={COPY.deleteTitle[language]}
                        className="p-1 rounded hover:bg-rose-500/20 text-stone-400 hover:text-rose-200 disabled:opacity-40 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* GitHub Repository Traffic & Actions Snapshots */}
      <div className="rounded-xl border border-sky-400/25 bg-[#10192b] p-4 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 max-w-2xl">
            <h3 className="text-sm font-semibold text-sky-100 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-sky-300" aria-hidden="true" />
              <span>{COPY.githubHeading[language]}</span>
            </h3>
            <p className="text-xs text-stone-300/90 leading-relaxed">
              {COPY.githubDesc[language]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={GITHUB_TRAFFIC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/12 px-2.5 py-1.5 text-xs text-sky-200 hover:bg-sky-500/20"
            >
              <span>{COPY.githubLinks.traffic[language]}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={GITHUB_ACTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-stone-200 hover:bg-white/10"
            >
              <span>{COPY.githubLinks.actions[language]}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={GITHUB_DEPLOYMENTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-stone-200 hover:bg-white/10"
            >
              <span>{COPY.githubLinks.deployments[language]}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="text-[11px] text-stone-400 bg-[#0b111c] border hairline-divider rounded-lg px-3 py-2">
          {COPY.secretHint[language]}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={(e) => void handleCsvUpload(e)}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-stone-200 hover:bg-white/10 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{COPY.uploadCsv[language]}</span>
          </button>

          {snapshotName && (
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-200">
              <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {COPY.csvLoadedPrefix[language]}: <strong className="font-mono">{snapshotName}</strong>{' '}
                ({snapshotRows.length} {COPY.csvRowsLabel[language]})
              </span>
            </span>
          )}
        </div>

        {snapshotError && (
          <p className="text-xs text-rose-300">{snapshotError}</p>
        )}

        {snapshotHeaders.length > 0 && snapshotRows.length > 0 && (
          <div className="overflow-x-auto rounded-lg border hairline-divider bg-[#0b111c]">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b hairline-divider text-stone-400">
                  {snapshotHeaders.map((h) => (
                    <th key={h} className="py-2 px-2.5 text-start font-mono font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {snapshotRows.map((row, idx) => (
                  <tr key={idx} className="border-b border-white/5 text-stone-300">
                    {snapshotHeaders.map((_, colIdx) => (
                      <td key={colIdx} className="py-1.5 px-2.5 font-mono whitespace-nowrap">
                        {row[colIdx] ?? ''}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* GitHub & Governance Links */}
      <section className="rounded-xl border hairline-divider bg-[#121a2a] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <h3 className="font-bold text-stone-100">
            {language === 'ar'
              ? 'روابط GitHub والحوكمة'
              : language === 'en'
                ? 'GitHub & Governance Links'
                : 'קישורי GitHub ובקרת גרסאות'}
          </h3>
          <p className="text-stone-400">
            {language === 'ar'
              ? 'الوصول المباشر إلى المستودع وسجل التغييرات والتوثيق.'
              : language === 'en'
                ? 'Direct links to the source repository, commit history, and specification docs.'
                : 'גישה ישירה למאגר הקוד, להיסטוריית השינויים ולמסמכי האפיון.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://github.com/zoharrb-ci/Or_Amim"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg border hairline-divider bg-[#0b111c] hover:bg-white/10 text-stone-200 font-medium whitespace-nowrap transition-colors"
          >
            {language === 'en' ? 'Repository' : language === 'ar' ? 'المستودع' : 'מאגר GitHub'}
          </a>
          <a
            href="https://github.com/zoharrb-ci/Or_Amim/commits/main"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg border hairline-divider bg-[#0b111c] hover:bg-white/10 text-stone-200 font-medium whitespace-nowrap transition-colors"
          >
            {language === 'en' ? 'Commits' : language === 'ar' ? 'سجل التغييرات' : 'היסטוריית גרסאות'}
          </a>
          <a
            href="https://github.com/zoharrb-ci/Or_Amim/tree/main/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg border hairline-divider bg-[#0b111c] hover:bg-white/10 text-stone-200 font-medium whitespace-nowrap transition-colors"
          >
            {language === 'en' ? 'Docs' : language === 'ar' ? 'التوثيق' : 'מסמכי אפיון'}
          </a>
        </div>
      </section>
    </div>
  );
}
