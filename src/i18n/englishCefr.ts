import type { AgeTier, EnglishCefrLevel, LanguageCode, LocalizedText } from '../types';

export const ENGLISH_CEFR_LEVELS: readonly EnglishCefrLevel[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
] as const;

export interface CefrLevelMeta {
  code: EnglishCefrLevel;
  shortLabel: string;
  title: string;
  description: string;
  badgeClass: string;
}

export const CEFR_LEVEL_META: Record<EnglishCefrLevel, CefrLevelMeta> = {
  A1: {
    code: 'A1',
    shortLabel: 'A1',
    title: 'Beginner',
    description: 'Very short, easy words',
    badgeClass: 'bg-teal-500/20 text-teal-200 border-teal-400/40',
  },
  A2: {
    code: 'A2',
    shortLabel: 'A2',
    title: 'Elementary',
    description: 'Short, simple sentences & everyday words',
    badgeClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
  },
  B1: {
    code: 'B1',
    shortLabel: 'B1',
    title: 'Intermediate',
    description: 'Clear explanations of symbols & stories',
    badgeClass: 'bg-sky-500/20 text-sky-200 border-sky-400/40',
  },
  B2: {
    code: 'B2',
    shortLabel: 'B2',
    title: 'Upper-Intermediate',
    description: 'Historical context, comparison & ethics',
    badgeClass: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
  },
  C1: {
    code: 'C1',
    shortLabel: 'C1',
    title: 'Advanced',
    description: 'Academic interfaith register & nuance',
    badgeClass: 'bg-purple-500/20 text-purple-200 border-purple-400/40',
  },
};

export function isEnglishCefrLevel(value: unknown): value is EnglishCefrLevel {
  return value === 'A1' || value === 'A2' || value === 'B1' || value === 'B2' || value === 'C1';
}

export function defaultCefrFromAgeTier(ageTier?: AgeTier): EnglishCefrLevel {
  return ageTier === 'junior' ? 'A2' : 'B1';
}

export function normalizeCefrLevel(
  input?: string | null,
  fallbackAgeTier?: AgeTier,
): EnglishCefrLevel {
  if (isEnglishCefrLevel(input)) return input;
  return defaultCefrFromAgeTier(fallbackAgeTier);
}

/**
 * Descending CEFR fallback order per requested level:
 * - C1 -> C1 -> B2 -> B1 -> A2 -> A1 -> en
 * - B2 -> B2 -> B1 -> A2 -> A1 -> en
 * - B1 -> B1 -> A2 -> A1 -> en
 * - A2 -> A2 -> A1 -> en
 * - A1 -> A1 -> en
 */
export function getCefrFallbackChain(level: EnglishCefrLevel): EnglishCefrLevel[] {
  switch (level) {
    case 'C1':
      return ['C1', 'B2', 'B1', 'A2', 'A1'];
    case 'B2':
      return ['B2', 'B1', 'A2', 'A1'];
    case 'B1':
      return ['B1', 'A2', 'A1'];
    case 'A2':
      return ['A2', 'A1'];
    case 'A1':
      return ['A1'];
  }
}

export function pickEnLevel(
  levels: Partial<Record<EnglishCefrLevel, string>> | undefined,
  requestedLevel: EnglishCefrLevel,
  fallbackEn = '',
): string {
  if (levels) {
    for (const candidate of getCefrFallbackChain(requestedLevel)) {
      const value = levels[candidate];
      if (typeof value === 'string' && value.trim().length > 0) {
        return value;
      }
    }
  }
  return fallbackEn;
}

export interface ResolveLocalizedOptions {
  cefrLevel?: EnglishCefrLevel;
  ageTier?: AgeTier;
  /** Optional lookup map keyed by the base English string (`entry.en`). */
  enOverlay?: Record<string, Partial<Record<EnglishCefrLevel, string>>>;
}

/**
 * Resolves a LocalizedText entry cleanly for he / ar / en.
 * When `lang === 'en'`, resolves via `entry.enLevels` (with fallback order
 * descending toward A2, then base `entry.en`). If `enLevels` is absent and
 * an `enOverlay` map is provided, looks up the base English string there.
 */
export function resolveLocalizedText(
  entry: LocalizedText,
  lang: LanguageCode,
  options: ResolveLocalizedOptions = {},
): string {
  if (lang !== 'en') return entry[lang];
  const level = normalizeCefrLevel(options.cefrLevel, options.ageTier);
  if (entry.enLevels) {
    return pickEnLevel(entry.enLevels, level, entry.en);
  }
  if (options.enOverlay) {
    const mapped = options.enOverlay[entry.en.trim()];
    if (mapped) {
      return pickEnLevel(mapped, level, entry.en);
    }
  }
  return entry.en;
}
