import { describe, expect, it } from 'vitest';
import {
  computeTrafficSummary,
  detectHostKind,
  formatDurationCompact,
  parseCsvRows,
  sanitizeCsvCell,
  trafficSessionsToCsv,
  type TrafficSessionRecord,
} from './trafficTypes';

function makeSession(overrides: Partial<TrafficSessionRecord> = {}): TrafficSessionRecord {
  return {
    sessionId: 's_1234567890abcdef',
    visitorId: 'v_1234567890abcdef',
    dateKey: '2026-12-20',
    hostKind: 'github_pages',
    language: 'he',
    ageTier: 'junior',
    activeSeconds: 120,
    lastSection: 'world_3d',
    sectionsVisited: ['welcome', 'world_3d'],
    sectionSeconds: { welcome: 20, world_3d: 100 },
    isAutomated: false,
    createdAtMs: Date.parse('2026-12-20T10:00:00Z'),
    updatedAtMs: Date.parse('2026-12-20T10:02:00Z'),
    ...overrides,
  };
}

describe('trafficTypes', () => {
  it('buckets hostnames without storing raw URLs', () => {
    expect(detectHostKind('zoharrb-ci.github.io')).toBe('github_pages');
    expect(detectHostKind('localhost')).toBe('dev');
    expect(detectHostKind('ais-dev-abc123.europe-west1.run.app')).toBe('dev');
    expect(detectHostKind('ais-pre-abc123.europe-west1.run.app')).toBe('preview');
    expect(detectHostKind('school.example.edu')).toBe('other');
  });

  it('deduplicates unique daily visitors and excludes automated checks by default', () => {
    const sessions: TrafficSessionRecord[] = [
      makeSession({
        sessionId: 's_111111111111',
        visitorId: 'v_aaaaaaaaaaaa',
        dateKey: '2026-12-20',
        activeSeconds: 100,
        sectionsVisited: ['welcome', 'world_3d', 'station_temple_mount'],
        sectionSeconds: { welcome: 10, world_3d: 40, station_temple_mount: 50 },
      }),
      makeSession({
        sessionId: 's_222222222222',
        visitorId: 'v_aaaaaaaaaaaa',
        dateKey: '2026-12-20',
        activeSeconds: 200,
        language: 'ar',
        ageTier: 'explorer',
        sectionsVisited: ['world_3d', 'hall'],
        sectionSeconds: { world_3d: 80, hall: 120 },
      }),
      makeSession({
        sessionId: 's_333333333333',
        visitorId: 'v_bbbbbbbbbbbb',
        dateKey: '2026-12-21',
        hostKind: 'preview',
        activeSeconds: 300,
        sectionsVisited: ['guide_companion'],
        sectionSeconds: { guide_companion: 300 },
      }),
      makeSession({
        sessionId: 's_bot111111111',
        visitorId: 'v_bot111111111',
        dateKey: '2026-12-21',
        isAutomated: true,
        activeSeconds: 15,
      }),
    ];

    const summary = computeTrafficSummary(sessions, {
      dateRange: '7d',
      hostKind: 'all',
      excludeAutomated: true,
      nowMs: Date.parse('2026-12-22T12:00:00Z'),
    });

    expect(summary.totalSessions).toBe(3);
    expect(summary.filteredBotSessions).toBe(1);
    expect(summary.uniqueDailyVisitors).toBe(2);
    expect(summary.totalActiveSeconds).toBe(600);
    expect(summary.avgActiveSeconds).toBe(200);
    expect(summary.medianActiveSeconds).toBe(200);
    expect(summary.languageCounts).toEqual({ he: 2, ar: 1, en: 0 });
    expect(summary.ageTierCounts).toEqual({ junior: 2, explorer: 1 });
    expect(summary.sectionStats[0].section).toBe('guide_companion');
    expect(summary.sectionStats[0].totalSeconds).toBe(300);
    expect(summary.dailySeries).toHaveLength(2);
    expect(summary.dailySeries[0]).toEqual({
      dateKey: '2026-12-20',
      uniqueVisitors: 1,
      sessions: 2,
      totalSeconds: 300,
    });
  });

  it('filters by hostKind and dateRange accurately', () => {
    const sessions = [
      makeSession({ dateKey: '2026-12-21', hostKind: 'github_pages', activeSeconds: 60 }),
      makeSession({ dateKey: '2026-12-21', hostKind: 'dev', activeSeconds: 90 }),
      makeSession({ dateKey: '2026-11-01', hostKind: 'github_pages', activeSeconds: 400 }),
    ];

    const summary = computeTrafficSummary(sessions, {
      dateRange: '14d',
      hostKind: 'github_pages',
      excludeAutomated: true,
      nowMs: Date.parse('2026-12-22T12:00:00Z'),
    });

    expect(summary.totalSessions).toBe(1);
    expect(summary.totalActiveSeconds).toBe(60);
  });

  it('neutralizes CSV formula injection and round-trips quoted CSV rows', () => {
    expect(sanitizeCsvCell('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)");
    expect(sanitizeCsvCell('+cmd|calc')).toBe("'+cmd|calc");
    expect(sanitizeCsvCell('hello, "world"')).toBe('"hello, ""world"""');

    const csv = trafficSessionsToCsv([makeSession()]);
    const parsed = parseCsvRows(csv);
    expect(parsed.headers).toContain('daily_anon_visitor_id');
    expect(parsed.rows).toHaveLength(1);
    expect(parsed.rows[0][0]).toBe('2026-12-20');
  });

  it('formats durations cleanly', () => {
    expect(formatDurationCompact(45)).toBe('45s');
    expect(formatDurationCompact(125)).toBe('2m 05s');
    expect(formatDurationCompact(3665)).toBe('1h 01m');
  });
});
