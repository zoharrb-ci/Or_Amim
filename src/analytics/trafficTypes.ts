import type { AgeTier, LanguageCode } from '../types';

export const TRAFFIC_SECTIONS = [
  'welcome',
  'world_3d',
  'station_temple_mount',
  'station_dome_of_the_rock',
  'station_church_of_the_holy_sepulchre',
  'station_nabi_shuayb_covenant',
  'virtue_pause',
  'virtue_diversity',
  'virtue_balance',
  'virtue_peace',
  'hall',
  'explorer',
  'journal',
  'guide',
  'guide_companion',
  'gate',
] as const;

export type TrafficSectionId = (typeof TRAFFIC_SECTIONS)[number];

export const HOST_KINDS = ['github_pages', 'preview', 'dev', 'other'] as const;
export type HostKind = (typeof HOST_KINDS)[number];

export type TrafficDateRange = '7d' | '14d' | '30d' | 'all';

export interface TrafficSessionRecord {
  sessionId: string;
  visitorId: string;
  dateKey: string;
  hostKind: HostKind;
  language: LanguageCode;
  ageTier: AgeTier;
  activeSeconds: number;
  lastSection: TrafficSectionId;
  sectionsVisited: TrafficSectionId[];
  sectionSeconds: Partial<Record<TrafficSectionId, number>>;
  isAutomated: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface TrafficFilterState {
  dateRange: TrafficDateRange;
  hostKind: HostKind | 'all';
  excludeAutomated: boolean;
  nowMs?: number;
}

export interface SectionStat {
  section: TrafficSectionId;
  visits: number;
  totalSeconds: number;
  avgSeconds: number;
}

export interface DailyTrafficPoint {
  dateKey: string;
  uniqueVisitors: number;
  sessions: number;
  totalSeconds: number;
}

export interface TrafficSummary {
  totalSessions: number;
  filteredBotSessions: number;
  uniqueDailyVisitors: number;
  totalActiveSeconds: number;
  avgActiveSeconds: number;
  medianActiveSeconds: number;
  sectionStats: SectionStat[];
  languageCounts: Record<LanguageCode, number>;
  ageTierCounts: Record<AgeTier, number>;
  hostCounts: Record<HostKind, number>;
  dailySeries: DailyTrafficPoint[];
  filteredSessions: TrafficSessionRecord[];
}

export const TRAFFIC_SECTION_LABELS: Record<
  TrafficSectionId,
  Record<LanguageCode, string>
> = {
  welcome: { he: 'מסך פתיחה', ar: 'شاشة الترحيب', en: 'Welcome Screen' },
  world_3d: { he: 'העולם התלת־ממדי', ar: 'العالم ثلاثي الأبعاد', en: '3D World' },
  station_temple_mount: {
    he: 'תחנה: הר הבית',
    ar: 'محطة: جبل الهيكل / الحرم',
    en: 'Station: Temple Mount',
  },
  station_dome_of_the_rock: {
    he: 'תחנה: כיפת הסלע',
    ar: 'محطة: قبة الصخرة',
    en: 'Station: Dome of the Rock',
  },
  station_church_of_the_holy_sepulchre: {
    he: 'תחנה: כנסיית הקבר',
    ar: 'محطة: كنيسة القيامة',
    en: 'Station: Holy Sepulchre',
  },
  station_nabi_shuayb_covenant: {
    he: 'תחנה: נבי שועייב',
    ar: 'محطة: النبي شعيب',
    en: 'Station: Nabi Shuayb',
  },
  virtue_pause: { he: 'מידה: עצירה', ar: 'فضيلة: التوقف', en: 'Virtue: Pause' },
  virtue_diversity: { he: 'מידה: גיוון', ar: 'فضيلة: التنوع', en: 'Virtue: Diversity' },
  virtue_balance: { he: 'מידה: איזון', ar: 'فضيلة: التوازن', en: 'Virtue: Balance' },
  virtue_peace: { he: 'מידה: שלום', ar: 'فضيلة: السلام', en: 'Virtue: Peace' },
  hall: { he: 'היכל הקהילות', ar: 'قاعة المجتمعات', en: 'Hall of Communities' },
  explorer: { he: 'סייר התכנים', ar: 'مستكشف المحتوى', en: 'Content Explorer' },
  journal: { he: 'יומן המסע', ar: 'دفتر الرحلة', en: 'Journey Journal' },
  guide: { he: 'מדריך למשתמש', ar: 'دليل الاستخدام', en: 'User Guide' },
  guide_companion: { he: 'סיור מודרך', ar: 'جولة موجهة', en: 'Guided Tour' },
  gate: { he: 'שער האחדות', ar: 'بوابة الوحدة', en: 'Unity Gate' },
};

export const HOST_KIND_LABELS: Record<HostKind, Record<LanguageCode, string>> = {
  github_pages: { he: 'GitHub Pages', ar: 'GitHub Pages', en: 'GitHub Pages' },
  preview: { he: 'תצוגה מקדימה / שיתוף', ar: 'معاينة / مشاركة', en: 'Preview / Shared' },
  dev: { he: 'פיתוח מקומי', ar: 'تطوير محلي', en: 'Development' },
  other: { he: 'אחר', ar: 'أخرى', en: 'Other' },
};

export const MAX_SESSION_SECONDS = 14400; // 4 hours hard cap
export const MAX_STEP_SECONDS = 600; // matches Firestore rule delta bound

const SECTION_SET = new Set<string>(TRAFFIC_SECTIONS);

export function isValidTrafficSection(value: string): value is TrafficSectionId {
  return SECTION_SET.has(value);
}

export function getUtcDateKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function detectHostKind(hostname: string): HostKind {
  const lower = hostname.trim().toLowerCase();
  if (lower.endsWith('.github.io')) return 'github_pages';
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower.startsWith('192.168.') ||
    lower.includes('ais-dev-')
  ) {
    return 'dev';
  }
  if (lower.includes('ais-pre-') || lower.endsWith('.run.app') || lower.endsWith('.web.app')) {
    return 'preview';
  }
  return 'other';
}

export function detectAutomatedClient(): boolean {
  if (typeof navigator === 'undefined') return false;
  // Rely solely on the standard WebDriver boolean — zero userAgent / device fingerprinting.
  return navigator.webdriver === true;
}

export function createOpaqueRandomId(prefix: string): string {
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 12) || 'id';
  let randomPart = '';
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    randomPart = crypto.randomUUID().replace(/-/g, '');
  } else if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(12);
    crypto.getRandomValues(bytes);
    randomPart = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  } else {
    randomPart =
      Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 10);
  }
  return `${cleanPrefix}_${randomPart}`.slice(0, 64);
}

export function formatDurationCompact(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, '0')}m`;
  if (mins > 0) return `${mins}m ${String(secs).padStart(2, '0')}s`;
  return `${secs}s`;
}

export function computeTrafficSummary(
  sessions: TrafficSessionRecord[],
  filter: TrafficFilterState,
): TrafficSummary {
  const nowMs = filter.nowMs ?? Date.now();
  const rangeDays =
    filter.dateRange === '7d'
      ? 7
      : filter.dateRange === '14d'
        ? 14
        : filter.dateRange === '30d'
          ? 30
          : null;
  const cutoffDateKey =
    rangeDays !== null
      ? getUtcDateKey(new Date(nowMs - (rangeDays - 1) * 86_400_000))
      : null;

  let filteredBotSessions = 0;
  const filteredSessions: TrafficSessionRecord[] = [];

  for (const s of sessions) {
    if (cutoffDateKey !== null && s.dateKey < cutoffDateKey) continue;
    if (filter.hostKind !== 'all' && s.hostKind !== filter.hostKind) continue;
    if (s.isAutomated) {
      filteredBotSessions += 1;
      if (filter.excludeAutomated) continue;
    }
    filteredSessions.push(s);
  }

  const dailyVisitorKeys = new Set<string>();
  const languageCounts: Record<LanguageCode, number> = { he: 0, ar: 0, en: 0 };
  const ageTierCounts: Record<AgeTier, number> = { junior: 0, explorer: 0 };
  const hostCounts: Record<HostKind, number> = {
    github_pages: 0,
    preview: 0,
    dev: 0,
    other: 0,
  };
  const sectionAccum = new Map<TrafficSectionId, { visits: number; totalSeconds: number }>();
  const dailyAccum = new Map<
    string,
    { visitors: Set<string>; sessions: number; totalSeconds: number }
  >();
  const durations: number[] = [];

  let totalActiveSeconds = 0;

  for (const s of filteredSessions) {
    const safeDuration = Math.max(0, Math.min(MAX_SESSION_SECONDS, Math.round(s.activeSeconds)));
    totalActiveSeconds += safeDuration;
    durations.push(safeDuration);

    // Count unique daily visitors (no cross-day persistent tracking).
    dailyVisitorKeys.add(`${s.dateKey}:${s.visitorId}`);

    if (s.language === 'he' || s.language === 'ar' || s.language === 'en') {
      languageCounts[s.language] += 1;
    }
    if (s.ageTier === 'junior' || s.ageTier === 'explorer') {
      ageTierCounts[s.ageTier] += 1;
    }
    if (s.hostKind in hostCounts) {
      hostCounts[s.hostKind] += 1;
    }

    const visitedSet = new Set<TrafficSectionId>();
    for (const sec of s.sectionsVisited) {
      if (isValidTrafficSection(sec)) visitedSet.add(sec);
    }
    for (const sec of visitedSet) {
      const prev = sectionAccum.get(sec) ?? { visits: 0, totalSeconds: 0 };
      prev.visits += 1;
      sectionAccum.set(sec, prev);
    }
    for (const [sec, secVal] of Object.entries(s.sectionSeconds)) {
      if (!isValidTrafficSection(sec)) continue;
      const secs = Math.max(0, Math.round(Number(secVal) || 0));
      const prev = sectionAccum.get(sec) ?? { visits: 0, totalSeconds: 0 };
      prev.totalSeconds += secs;
      sectionAccum.set(sec, prev);
    }

    let dayBucket = dailyAccum.get(s.dateKey);
    if (!dayBucket) {
      dayBucket = { visitors: new Set<string>(), sessions: 0, totalSeconds: 0 };
      dailyAccum.set(s.dateKey, dayBucket);
    }
    dayBucket.visitors.add(s.visitorId);
    dayBucket.sessions += 1;
    dayBucket.totalSeconds += safeDuration;
  }

  durations.sort((a, b) => a - b);
  const totalSessions = filteredSessions.length;
  const avgActiveSeconds = totalSessions > 0 ? Math.round(totalActiveSeconds / totalSessions) : 0;
  const medianActiveSeconds =
    totalSessions === 0
      ? 0
      : totalSessions % 2 === 1
        ? durations[Math.floor(totalSessions / 2)]
        : Math.round((durations[totalSessions / 2 - 1] + durations[totalSessions / 2]) / 2);

  const sectionStats: SectionStat[] = Array.from(sectionAccum.entries())
    .map(([section, stat]) => ({
      section,
      visits: stat.visits,
      totalSeconds: stat.totalSeconds,
      avgSeconds: stat.visits > 0 ? Math.round(stat.totalSeconds / stat.visits) : 0,
    }))
    .sort((a, b) => b.totalSeconds - a.totalSeconds || b.visits - a.visits);

  const dailySeries: DailyTrafficPoint[] = Array.from(dailyAccum.entries())
    .map(([dateKey, bucket]) => ({
      dateKey,
      uniqueVisitors: bucket.visitors.size,
      sessions: bucket.sessions,
      totalSeconds: bucket.totalSeconds,
    }))
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));

  return {
    totalSessions,
    filteredBotSessions,
    uniqueDailyVisitors: dailyVisitorKeys.size,
    totalActiveSeconds,
    avgActiveSeconds,
    medianActiveSeconds,
    sectionStats,
    languageCounts,
    ageTierCounts,
    hostCounts,
    dailySeries,
    filteredSessions,
  };
}

export function sanitizeCsvCell(value: unknown): string {
  let str = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function trafficSessionsToCsv(sessions: TrafficSessionRecord[]): string {
  const header = [
    'date_utc',
    'session_id',
    'daily_anon_visitor_id',
    'host_kind',
    'language',
    'age_tier',
    'active_seconds',
    'last_section',
    'sections_visited',
    'section_seconds_json',
    'is_automated',
    'created_at_iso',
    'updated_at_iso',
  ];

  const rows = sessions.map((s) =>
    [
      s.dateKey,
      s.sessionId,
      s.visitorId,
      s.hostKind,
      s.language,
      s.ageTier,
      Math.max(0, Math.round(s.activeSeconds)),
      s.lastSection,
      s.sectionsVisited.join('|'),
      JSON.stringify(s.sectionSeconds),
      s.isAutomated ? 'true' : 'false',
      new Date(s.createdAtMs).toISOString(),
      new Date(s.updatedAtMs).toISOString(),
    ]
      .map(sanitizeCsvCell)
      .join(','),
  );

  return [header.join(','), ...rows].join('\n');
}

export function parseCsvRows(csvText: string): { headers: string[]; rows: string[][] } {
  const clean = csvText.replace(/^\uFEFF/, '');
  const parsed: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && clean[i + 1] === '\n') i += 1;
      row.push(cell);
      cell = '';
      if (row.some((v) => v.length > 0)) parsed.push(row);
      row = [];
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    if (row.some((v) => v.length > 0)) parsed.push(row);
  }

  if (parsed.length === 0) return { headers: [], rows: [] };
  return { headers: parsed[0], rows: parsed.slice(1) };
}
