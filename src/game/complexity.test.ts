import { describe, expect, it } from 'vitest';
import {
  complexityBandToLegacyTier,
  migrateSessionState,
  normalizeComplexityBand,
  resolveTieredContent,
  shouldDefaultNiqqud,
} from './progression';

describe('3-tier complexity band helpers', () => {
  it('maps legacy binary age tiers and preserves 3-tier bands', () => {
    expect(normalizeComplexityBand('junior')).toBe('under_9');
    expect(normalizeComplexityBand('explorer')).toBe('14_plus');
    expect(normalizeComplexityBand('under_9')).toBe('under_9');
    expect(normalizeComplexityBand('9_14')).toBe('9_14');
    expect(normalizeComplexityBand('14_plus')).toBe('14_plus');
    expect(normalizeComplexityBand(undefined)).toBe('9_14');
    expect(normalizeComplexityBand('unknown')).toBe('9_14');
  });

  it('maps 3-tier bands back to legacy binary AgeTier safely', () => {
    expect(complexityBandToLegacyTier('under_9')).toBe('junior');
    expect(complexityBandToLegacyTier('9_14')).toBe('explorer');
    expect(complexityBandToLegacyTier('14_plus')).toBe('explorer');
  });

  it('enables Hebrew niqqud by default only for under_9 in Hebrew', () => {
    expect(shouldDefaultNiqqud('under_9', 'he')).toBe(true);
    expect(shouldDefaultNiqqud('9_14', 'he')).toBe(false);
    expect(shouldDefaultNiqqud('14_plus', 'he')).toBe(false);
    expect(shouldDefaultNiqqud('under_9', 'ar')).toBe(false);
    expect(shouldDefaultNiqqud('under_9', 'en')).toBe(false);
  });

  it('resolves tiered content smoothly across 3-tier and legacy 2-tier maps', () => {
    const threeTier = {
      under_9: 'Simple symbol prompt',
      '9_14': 'Historical context prompt',
      '14_plus': 'Ethical synthesis prompt',
    };
    expect(resolveTieredContent(threeTier, 'under_9')).toBe('Simple symbol prompt');
    expect(resolveTieredContent(threeTier, '9_14')).toBe('Historical context prompt');
    expect(resolveTieredContent(threeTier, '14_plus')).toBe('Ethical synthesis prompt');
    expect(resolveTieredContent(threeTier, 'junior')).toBe('Simple symbol prompt');
    expect(resolveTieredContent(threeTier, 'explorer')).toBe('Ethical synthesis prompt');

    const legacyTwoTier = {
      junior: 'Legacy junior text',
      explorer: 'Legacy explorer text',
    };
    expect(resolveTieredContent(legacyTwoTier, 'under_9')).toBe('Legacy junior text');
    expect(resolveTieredContent(legacyTwoTier, '9_14')).toBe('Legacy explorer text');
    expect(resolveTieredContent(legacyTwoTier, '14_plus')).toBe('Legacy explorer text');
  });

  it('migrates legacy saved sessions with backward-compatible complexityBand and lastTreePosition', () => {
    const migratedJunior = migrateSessionState({
      language: 'he',
      ageTier: 'junior',
    });
    expect(migratedJunior.ageTier).toBe('junior');
    expect(migratedJunior.complexityBand).toBe('under_9');
    expect(migratedJunior.niqqudEnabled).toBe(true);
    expect(migratedJunior.lastTreePosition).toBeNull();

    const migratedMid = migrateSessionState({
      language: 'en',
      ageTier: 'explorer',
      complexityBand: '9_14',
      lastTreePosition: {
        spaceLabel: 'Temple Mount',
        branchLabel: 'Timeline & Context',
        stepIndex: 2,
        totalSteps: 3,
        updatedAt: 1700000000000,
      },
    });
    expect(migratedMid.complexityBand).toBe('9_14');
    expect(migratedMid.ageTier).toBe('explorer');
    expect(migratedMid.lastTreePosition?.stepIndex).toBe(2);
    expect(migratedMid.lastTreePosition?.spaceLabel).toBe('Temple Mount');
  });
});
