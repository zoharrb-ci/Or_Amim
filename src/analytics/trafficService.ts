import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, isFirebaseReady } from '../firebase';
import { OperationType, type AgeTier, type LanguageCode } from '../types';
import {
  HOST_KINDS,
  isValidTrafficSection,
  type HostKind,
  type TrafficSectionId,
  type TrafficSessionRecord,
} from './trafficTypes';

const HOST_SET = new Set<string>(HOST_KINDS);

function toMillis(val: unknown): number {
  if (
    val &&
    typeof val === 'object' &&
    'toMillis' in val &&
    typeof (val as Timestamp).toMillis === 'function'
  ) {
    return (val as Timestamp).toMillis();
  }
  if (typeof val === 'number') return val;
  return Date.now();
}

export async function fetchTrafficSessionsForAdmin(
  limitCount = 500,
): Promise<TrafficSessionRecord[]> {
  if (!isFirebaseReady) return [];
  const safeLimit = Math.max(10, Math.min(1000, Math.trunc(limitCount)));
  const path = 'trafficSessions';
  try {
    const q = query(
      collection(db, path),
      orderBy('updatedAt', 'desc'),
      limit(safeLimit),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const rawHost = String(data.hostKind ?? 'other');
      const hostKind: HostKind = HOST_SET.has(rawHost) ? (rawHost as HostKind) : 'other';
      const rawLang = String(data.language ?? 'he');
      const language: LanguageCode =
        rawLang === 'ar' || rawLang === 'en' ? rawLang : 'he';
      const ageTier: AgeTier = data.ageTier === 'explorer' ? 'explorer' : 'junior';
      const rawLast = String(data.lastSection ?? 'welcome');
      const lastSection: TrafficSectionId = isValidTrafficSection(rawLast)
        ? rawLast
        : 'welcome';

      const sectionsVisited: TrafficSectionId[] = Array.isArray(data.sectionsVisited)
        ? data.sectionsVisited.filter(
            (s): s is TrafficSectionId => typeof s === 'string' && isValidTrafficSection(s),
          )
        : [lastSection];

      const sectionSeconds: Partial<Record<TrafficSectionId, number>> = {};
      if (data.sectionSeconds && typeof data.sectionSeconds === 'object') {
        for (const [k, v] of Object.entries(data.sectionSeconds as Record<string, unknown>)) {
          if (isValidTrafficSection(k)) {
            sectionSeconds[k] = Math.max(0, Math.round(Number(v) || 0));
          }
        }
      }

      return {
        sessionId: String(data.sessionId ?? d.id),
        visitorId: String(data.visitorId ?? 'unknown'),
        dateKey: String(data.dateKey ?? ''),
        hostKind,
        language,
        ageTier,
        activeSeconds: Math.max(0, Math.round(Number(data.activeSeconds) || 0)),
        lastSection,
        sectionsVisited: sectionsVisited.length > 0 ? sectionsVisited : [lastSection],
        sectionSeconds,
        isAutomated: Boolean(data.isAutomated),
        createdAtMs: toMillis(data.createdAt),
        updatedAtMs: toMillis(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteTrafficSessionForAdmin(sessionId: string): Promise<void> {
  if (!isFirebaseReady) return;
  const safeId = sessionId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  if (!safeId) return;
  const path = `trafficSessions/${safeId}`;
  try {
    await deleteDoc(doc(db, 'trafficSessions', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
