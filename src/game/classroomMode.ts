import type { ComplexityBand, LanguageCode } from '../types';

export const CLASSROOM_MODE_STORAGE_KEY = 'or_amim_classroom_mode_v1';

export interface ClassroomModeState {
  enabled: boolean;
  pinHash: string;
  lockedLanguage: LanguageCode;
  lockedBand: ComplexityBand;
  lockedReadingFocus: boolean;
  lockedCefr?: string;
  boardScale: boolean;
  activatedAtIso: string;
}

export const DEFAULT_CLASSROOM_MODE: ClassroomModeState = {
  enabled: false,
  pinHash: '',
  lockedLanguage: 'he',
  lockedBand: '9_14',
  lockedReadingFocus: false,
  boardScale: true,
  activatedAtIso: '',
};

/**
 * Deterministic lightweight hash for the local classroom deterrent PIN.
 * Note: this prevents accidental student exits on a shared classroom screen;
 * it is NOT a substitute for server-side Firebase authentication.
 */
export function hashClassroomPin(pin: string): string {
  const clean = pin.trim();
  const salt = 'or_amim_classroom_v1:';
  let h1 = 0xdeadbeef ^ clean.length;
  let h2 = 0x41c6ce57 ^ clean.length;
  const input = `${salt}${clean}`;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

export function isValidClassroomPin(pin: string): boolean {
  return /^\d{4}$/.test(pin.trim());
}

export function verifyClassroomPin(pin: string, storedHash: string): boolean {
  if (!storedHash) return true;
  if (!isValidClassroomPin(pin)) return false;
  return hashClassroomPin(pin) === storedHash;
}

export function loadClassroomMode(): ClassroomModeState {
  if (typeof window === 'undefined') return DEFAULT_CLASSROOM_MODE;
  try {
    const raw = window.localStorage.getItem(CLASSROOM_MODE_STORAGE_KEY);
    if (!raw) return DEFAULT_CLASSROOM_MODE;
    const parsed = JSON.parse(raw) as Partial<ClassroomModeState>;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_CLASSROOM_MODE;
    return {
      enabled: Boolean(parsed.enabled),
      pinHash: typeof parsed.pinHash === 'string' ? parsed.pinHash : '',
      lockedLanguage:
        parsed.lockedLanguage === 'he' ||
        parsed.lockedLanguage === 'ar' ||
        parsed.lockedLanguage === 'en'
          ? parsed.lockedLanguage
          : 'he',
      lockedBand:
        parsed.lockedBand === 'under_9' ||
        parsed.lockedBand === '9_14' ||
        parsed.lockedBand === '14_plus'
          ? parsed.lockedBand
          : '9_14',
      lockedReadingFocus: Boolean(parsed.lockedReadingFocus),
      lockedCefr: typeof parsed.lockedCefr === 'string' ? parsed.lockedCefr : undefined,
      boardScale: parsed.boardScale !== false,
      activatedAtIso: typeof parsed.activatedAtIso === 'string' ? parsed.activatedAtIso : '',
    };
  } catch {
    return DEFAULT_CLASSROOM_MODE;
  }
}

export function saveClassroomMode(state: ClassroomModeState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CLASSROOM_MODE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors in restricted browsing contexts
  }
}
