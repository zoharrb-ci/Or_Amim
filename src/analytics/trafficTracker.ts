import { doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { db, isFirebaseReady } from '../firebase';
import type { AgeTier, LanguageCode } from '../types';
import {
  MAX_SESSION_SECONDS,
  MAX_STEP_SECONDS,
  createOpaqueRandomId,
  detectAutomatedClient,
  detectHostKind,
  getUtcDateKey,
  type HostKind,
  type TrafficSectionId,
} from './trafficTypes';

const DAILY_VISITOR_KEY = 'or_amim_anon_day_v1';
const OPT_OUT_KEY = 'or_amim_analytics_optout';

const MIN_INITIAL_ACTIVE_SECONDS = 5;
const HEARTBEAT_INTERVAL_MS = 60_000;
const TICK_INTERVAL_MS = 5_000;
const MAX_TICK_DELTA_SECONDS = 15;

export function isTrafficOptedOut(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    if (localStorage.getItem(OPT_OUT_KEY) === '1') return true;
  } catch {
    // ignore storage access issues
  }
  const nav = navigator as Navigator & { msDoNotTrack?: string };
  if (nav.doNotTrack === '1' || nav.msDoNotTrack === '1') return true;
  return false;
}

export function setTrafficOptOut(optOut: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (optOut) {
      localStorage.setItem(OPT_OUT_KEY, '1');
    } else {
      localStorage.removeItem(OPT_OUT_KEY);
    }
  } catch {
    // ignore storage access issues
  }
}

function getOrRotateDailyVisitorId(dateKey: string): string {
  try {
    const raw = localStorage.getItem(DAILY_VISITOR_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { dateKey?: string; id?: string };
      if (
        parsed.dateKey === dateKey &&
        typeof parsed.id === 'string' &&
        /^[a-zA-Z0-9_-]{12,64}$/.test(parsed.id)
      ) {
        return parsed.id;
      }
    }
    const fresh = createOpaqueRandomId('v');
    localStorage.setItem(DAILY_VISITOR_KEY, JSON.stringify({ dateKey, id: fresh }));
    return fresh;
  } catch {
    return createOpaqueRandomId('v');
  }
}

export class PrivacySafeTrafficTracker {
  private readonly dateKey: string;
  private readonly visitorId: string;
  private readonly sessionId: string;
  private readonly hostKind: HostKind;
  private readonly isAutomated: boolean;

  private language: LanguageCode;
  private ageTier: AgeTier;
  private currentSection: TrafficSectionId;
  private paused = false;

  private readonly sectionsVisited = new Set<TrafficSectionId>();
  private readonly sectionSeconds = new Map<TrafficSectionId, number>();

  private activeSeconds = 0;
  private lastSyncedSeconds = 0;
  private lastTickMs = Date.now();
  private docCreated = false;
  private syncInFlight = false;
  private disabled = false;

  private tickTimer: number | null = null;
  private flushTimer: number | null = null;
  private cleanupListeners: (() => void) | null = null;

  constructor(initial: {
    language: LanguageCode;
    ageTier: AgeTier;
    section: TrafficSectionId;
  }) {
    this.dateKey = getUtcDateKey();
    this.visitorId = getOrRotateDailyVisitorId(this.dateKey);
    // Fresh ephemeral ID per page load avoids Firestore reload collisions with immutable createdAt.
    this.sessionId = createOpaqueRandomId('s');
    this.docCreated = false;
    this.hostKind =
      typeof window !== 'undefined' ? detectHostKind(window.location.hostname) : 'other';
    this.isAutomated = detectAutomatedClient();
    this.language = initial.language;
    this.ageTier = initial.ageTier;
    this.currentSection = initial.section;
    this.sectionsVisited.add(initial.section);
    this.sectionSeconds.set(initial.section, 0);
    this.disabled = !isFirebaseReady || isTrafficOptedOut();
  }

  start(): void {
    if (this.disabled || typeof window === 'undefined' || this.tickTimer !== null) return;

    this.lastTickMs = Date.now();
    this.tickTimer = window.setInterval(() => this.accumulateElapsed(), TICK_INTERVAL_MS);
    this.flushTimer = window.setInterval(() => {
      this.accumulateElapsed();
      void this.flush(false);
    }, HEARTBEAT_INTERVAL_MS);

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        this.accumulateElapsed();
        void this.flush(true);
      } else {
        this.lastTickMs = Date.now();
      }
    };

    const onPageHide = () => {
      this.accumulateElapsed();
      void this.flush(true);
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);
    this.cleanupListeners = () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
    };
  }

  stop(): void {
    this.accumulateElapsed();
    void this.flush(true);
    if (this.tickTimer !== null) {
      window.clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
    if (this.flushTimer !== null) {
      window.clearInterval(this.flushTimer);
      this.flushTimer = null;
    }
    if (this.cleanupListeners) {
      this.cleanupListeners();
      this.cleanupListeners = null;
    }
  }

  setContext(next: {
    language: LanguageCode;
    ageTier: AgeTier;
    section: TrafficSectionId | null;
  }): void {
    this.accumulateElapsed();
    this.language = next.language;
    this.ageTier = next.ageTier;

    if (next.section === null) {
      // Manager/Back Office view is open — pause student traffic tracking.
      this.paused = true;
      return;
    }

    this.paused = false;
    if (next.section !== this.currentSection) {
      this.currentSection = next.section;
      this.sectionsVisited.add(next.section);
      if (!this.sectionSeconds.has(next.section)) {
        this.sectionSeconds.set(next.section, 0);
      }
      if (this.activeSeconds >= MIN_INITIAL_ACTIVE_SECONDS) {
        void this.flush(false);
      }
    }
  }

  private accumulateElapsed(): void {
    const now = Date.now();
    const rawDeltaSec = Math.floor((now - this.lastTickMs) / 1000);
    if (rawDeltaSec <= 0) return;
    this.lastTickMs = now;

    if (this.disabled || this.paused) return;
    if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
    if (this.activeSeconds >= MAX_SESSION_SECONDS) return;

    const clamped = Math.min(rawDeltaSec, MAX_TICK_DELTA_SECONDS);
    const remaining = MAX_SESSION_SECONDS - this.activeSeconds;
    const step = Math.min(clamped, remaining);
    if (step <= 0) return;

    this.activeSeconds += step;
    const prevSec = this.sectionSeconds.get(this.currentSection) ?? 0;
    this.sectionSeconds.set(this.currentSection, prevSec + step);
  }

  private buildSectionSecondsObject(): Record<string, number> {
    const out: Record<string, number> = {};
    let count = 0;
    for (const [sec, val] of this.sectionSeconds.entries()) {
      if (count >= 16) break;
      out[sec] = Math.max(0, Math.min(MAX_SESSION_SECONDS, Math.round(val)));
      count += 1;
    }
    if (count === 0) {
      out[this.currentSection] = 0;
    }
    return out;
  }

  private async flush(force: boolean): Promise<void> {
    if (this.disabled || this.syncInFlight || !isFirebaseReady || isTrafficOptedOut()) return;
    if (this.activeSeconds < MIN_INITIAL_ACTIVE_SECONDS) return;

    const delta = this.activeSeconds - this.lastSyncedSeconds;
    if (!force && delta < MIN_INITIAL_ACTIVE_SECONDS) return;
    if (force && delta <= 0 && this.docCreated) return;

    // Respect Firestore monotonic rule cap (<= +600s per write)
    const targetSeconds = Math.min(
      this.activeSeconds,
      this.lastSyncedSeconds + MAX_STEP_SECONDS,
    );

    const sectionsList = Array.from(this.sectionsVisited).slice(0, 16);
    const sectionSecondsObj = this.buildSectionSecondsObject();
    const docRef = doc(db, 'trafficSessions', this.sessionId);

    this.syncInFlight = true;
    try {
      if (!this.docCreated) {
        await setDoc(docRef, {
          sessionId: this.sessionId,
          visitorId: this.visitorId,
          dateKey: this.dateKey,
          hostKind: this.hostKind,
          language: this.language,
          ageTier: this.ageTier,
          activeSeconds: Math.min(targetSeconds, MAX_STEP_SECONDS),
          lastSection: this.currentSection,
          sectionsVisited: sectionsList,
          sectionSeconds: sectionSecondsObj,
          isAutomated: this.isAutomated,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        this.docCreated = true;
        this.lastSyncedSeconds = Math.min(targetSeconds, MAX_STEP_SECONDS);
      } else {
        await updateDoc(docRef, {
          language: this.language,
          ageTier: this.ageTier,
          activeSeconds: targetSeconds,
          lastSection: this.currentSection,
          sectionsVisited: sectionsList,
          sectionSeconds: sectionSecondsObj,
          updatedAt: serverTimestamp(),
        });
        this.lastSyncedSeconds = targetSeconds;
      }
    } catch {
      // Never block learning or surface telemetry failures to students.
      // If a session doc from a prior reload already exists, switch to update mode next time.
      if (!this.docCreated) {
        this.disabled = true;
      }
    } finally {
      this.syncInFlight = false;
    }
  }
}
