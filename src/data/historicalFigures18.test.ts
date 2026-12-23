import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  HISTORICAL_FIGURES_18,
  HISTORICAL_UNIVERSAL_THEMES,
  getHistoricalFigureById,
} from './historicalFigures18.ts';

describe('HISTORICAL_FIGURES_18 curriculum catalog', () => {
  it('contains exactly 18 unique figures: 6 per era, 6 per religion, and 2 per (religion, era) cell', () => {
    assert.equal(HISTORICAL_FIGURES_18.length, 18);
    const uniqueIds = new Set(HISTORICAL_FIGURES_18.map((f) => f.id));
    assert.equal(uniqueIds.size, 18);

    const eras = ['antiquity', 'middle_ages', 'modern'] as const;
    const religions = ['judaism', 'christianity', 'islam'] as const;

    for (const era of eras) {
      assert.equal(HISTORICAL_FIGURES_18.filter((f) => f.era === era).length, 6);
    }
    for (const rel of religions) {
      assert.equal(HISTORICAL_FIGURES_18.filter((f) => f.religion === rel).length, 6);
    }
    for (const rel of religions) {
      for (const era of eras) {
        assert.equal(
          HISTORICAL_FIGURES_18.filter((f) => f.religion === rel && f.era === era).length,
          2,
          `Expected 2 figures for (${rel}, ${era})`,
        );
      }
    }
  });

  it('has complete non-empty trilingual text fields across all 18 figures', () => {
    for (const fig of HISTORICAL_FIGURES_18) {
      for (const lang of ['he', 'ar', 'en'] as const) {
        assert.ok(fig.name[lang].trim().length > 0, `Missing ${lang} name on ${fig.id}`);
        assert.ok(fig.role[lang].trim().length > 0, `Missing ${lang} role on ${fig.id}`);
        assert.ok(fig.centralIdeas[lang].trim().length > 0, `Missing ${lang} ideas on ${fig.id}`);
        assert.ok(fig.symbols[lang].trim().length > 0, `Missing ${lang} symbols on ${fig.id}`);
        assert.ok(fig.periodAttire[lang].trim().length > 0, `Missing ${lang} attire on ${fig.id}`);
        assert.ok(fig.dialogueQuestion[lang].trim().length > 0, `Missing ${lang} question on ${fig.id}`);
        assert.ok(fig.ethicalNote[lang].trim().length > 0, `Missing ${lang} ethical note on ${fig.id}`);
        assert.ok(fig.visual.visualBadge[lang].trim().length > 0, `Missing ${lang} badge on ${fig.id}`);
      }
      assert.ok(fig.universalIdeaIds.length >= 1, `Missing universalIdeaIds on ${fig.id}`);
    }
  });

  it('strictly represents Prophet Muhammad as symbolic light without a human depiction', () => {
    const muhammad = getHistoricalFigureById('h18_muhammad');
    assert.ok(muhammad, 'Expected h18_muhammad');
    assert.equal(muhammad.visual.representationKind, 'symbolic_light');
  });

  it('gives Eastern & Armenian Clergy the pointed conical Armenian hood', () => {
    const armenian = getHistoricalFigureById('h18_eastern_armenian_clergy');
    assert.ok(armenian, 'Expected h18_eastern_armenian_clergy');
    assert.equal(armenian.visual.headwear, 'armenian_hood');
    assert.ok(armenian.periodAttire.he.includes('אררט'));
  });

  it('provides all 3 trilingual connecting universal themes', () => {
    assert.equal(HISTORICAL_UNIVERSAL_THEMES.length, 3);
    for (const theme of HISTORICAL_UNIVERSAL_THEMES) {
      for (const lang of ['he', 'ar', 'en'] as const) {
        assert.ok(theme.title[lang].trim().length > 0);
        assert.ok(theme.body[lang].trim().length > 0);
      }
    }
  });
});
