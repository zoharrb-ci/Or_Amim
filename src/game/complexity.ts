import type { AgeTier, AnyAgeTier, ComplexityBand, LanguageCode } from '../types';

export const COMPLEXITY_BANDS: readonly ComplexityBand[] = [
  'under_9',
  '9_14',
  '14_plus',
] as const;

export const COMPLEXITY_BAND_SHORT_LABELS: Record<
  ComplexityBand,
  Record<LanguageCode, string>
> = {
  under_9: { he: 'עד גיל 9', ar: 'دون 9', en: 'Under 9' },
  '9_14': { he: '9–14', ar: '9–14', en: '9–14' },
  '14_plus': { he: '14+', ar: '14+', en: '14+' },
};

export const COMPLEXITY_BAND_FULL_LABELS: Record<
  ComplexityBand,
  Record<LanguageCode, string>
> = {
  under_9: {
    he: 'מתחת לגיל 9 (קצר ומנוקד)',
    ar: 'دون سن 9 (مبسّط ومشكّل)',
    en: 'Under 9 (Visual & Short)',
  },
  '9_14': {
    he: 'גילאי 9–14 (הקשר ובחירה)',
    ar: '9–14 سنة (سياق واختيار)',
    en: 'Ages 9–14 (Context & Choice)',
  },
  '14_plus': {
    he: 'גילאי 14+ (עומק ואתיקה)',
    ar: '14+ سنة (تحليل وأخلاقيات)',
    en: 'Ages 14+ (Ethics & Synthesis)',
  },
};

/**
 * Normalizes either a legacy AgeTier ('junior' | 'explorer') or a 3-tier
 * ComplexityBand ('under_9' | '9_14' | '14_plus') into a ComplexityBand.
 */
export function normalizeComplexityBand(input?: AnyAgeTier | string | null): ComplexityBand {
  if (input === 'under_9' || input === '9_14' || input === '14_plus') {
    return input;
  }
  if (input === 'junior') return 'under_9';
  if (input === 'explorer') return '14_plus';
  return '9_14';
}

/**
 * Maps a 3-tier ComplexityBand back to the legacy binary AgeTier so existing
 * content matrices, telemetry, and Firestore schemas remain 100% compatible.
 */
export function complexityBandToLegacyTier(band: ComplexityBand): AgeTier {
  return band === 'under_9' ? 'junior' : 'explorer';
}

/**
 * Enables Hebrew niqqud by default for the 'under_9' band.
 */
export function shouldDefaultNiqqud(
  band: ComplexityBand,
  language: LanguageCode,
): boolean {
  return language === 'he' && band === 'under_9';
}

export type TieredContentMap<T> = Partial<Record<ComplexityBand | AgeTier, T>>;

/**
 * Selects content matched to 'under_9' | '9_14' | '14_plus' with smooth
 * fallback across both 3-tier records and legacy 2-tier ({ junior, explorer }) maps.
 */
export function resolveTieredContent<T>(
  entry: TieredContentMap<T>,
  bandOrLegacy: AnyAgeTier | string | null | undefined,
): T {
  const band = normalizeComplexityBand(bandOrLegacy);
  const order: Array<ComplexityBand | AgeTier> =
    band === 'under_9'
      ? ['under_9', 'junior', '9_14', 'explorer', '14_plus']
      : band === '9_14'
        ? ['9_14', '14_plus', 'explorer', 'under_9', 'junior']
        : ['14_plus', 'explorer', '9_14', 'junior', 'under_9'];

  for (const key of order) {
    const val = entry[key];
    if (val !== undefined) {
      return val;
    }
  }

  throw new Error(`resolveTieredContent: no value available for band "${band}"`);
}
