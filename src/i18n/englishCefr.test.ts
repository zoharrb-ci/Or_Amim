import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ENGLISH_CEFR_LEVELS,
  getCefrFallbackChain,
  normalizeCefrLevel,
  pickEnLevel,
  resolveLocalizedText,
} from './englishCefr';
import { ENGLISH_CEFR_OVERLAY, resolveLocalizedWithCefr } from './englishLevelContent';
import { VIRTUE_STATIONS } from '../data/newContent';
import { THREE_FAITHS_STATIONS, UI_TRANSLATIONS, WELCOME_CARDS_I18N } from './translations';
import type { LocalizedText } from '../types';

test('CEFR fallback chains descend toward A1', () => {
  assert.deepEqual(getCefrFallbackChain('C1'), ['C1', 'B2', 'B1', 'A2', 'A1']);
  assert.deepEqual(getCefrFallbackChain('B2'), ['B2', 'B1', 'A2', 'A1']);
  assert.deepEqual(getCefrFallbackChain('B1'), ['B1', 'A2', 'A1']);
  assert.deepEqual(getCefrFallbackChain('A2'), ['A2', 'A1']);
  assert.deepEqual(getCefrFallbackChain('A1'), ['A1']);
});

test('normalizeCefrLevel respects valid codes and defaults by ageTier', () => {
  for (const level of ENGLISH_CEFR_LEVELS) {
    assert.equal(normalizeCefrLevel(level, 'junior'), level);
    assert.equal(normalizeCefrLevel(level, 'explorer'), level);
  }
  assert.equal(normalizeCefrLevel(undefined, 'junior'), 'A2');
  assert.equal(normalizeCefrLevel(undefined, 'explorer'), 'B1');
  assert.equal(normalizeCefrLevel('invalid', 'junior'), 'A2');
  assert.equal(normalizeCefrLevel(null, 'explorer'), 'B1');
});

test('pickEnLevel and resolveLocalizedText follow strict descending fallback to en', () => {
  const sample: LocalizedText = {
    he: 'שלום',
    ar: 'مرحبا',
    en: 'Base EN',
    enLevels: {
      A1: 'Basic A1',
      A2: 'Simple A2',
      B2: 'Rich B2',
    },
  };

  assert.equal(resolveLocalizedText(sample, 'he', { cefrLevel: 'C1' }), 'שלום');
  assert.equal(resolveLocalizedText(sample, 'ar', { cefrLevel: 'A1' }), 'مرحبا');
  assert.equal(resolveLocalizedText(sample, 'en', { cefrLevel: 'C1' }), 'Rich B2');
  assert.equal(resolveLocalizedText(sample, 'en', { cefrLevel: 'B2' }), 'Rich B2');
  assert.equal(resolveLocalizedText(sample, 'en', { cefrLevel: 'B1' }), 'Simple A2');
  assert.equal(resolveLocalizedText(sample, 'en', { cefrLevel: 'A2' }), 'Simple A2');
  assert.equal(resolveLocalizedText(sample, 'en', { cefrLevel: 'A1' }), 'Basic A1');

  const onlyA1: LocalizedText = {
    he: 'שלום',
    ar: 'مرحبا',
    en: 'Base EN',
    enLevels: { A1: 'Very easy' },
  };
  assert.equal(resolveLocalizedText(onlyA1, 'en', { cefrLevel: 'C1' }), 'Very easy');
  assert.equal(resolveLocalizedText(onlyA1, 'en', { cefrLevel: 'A2' }), 'Very easy');

  assert.equal(pickEnLevel({}, 'C1', 'Fallback EN'), 'Fallback EN');
  assert.equal(pickEnLevel({ B1: '   ' }, 'B1', 'Fallback EN'), 'Fallback EN');
  assert.equal(pickEnLevel(undefined, 'B2', 'Fallback EN'), 'Fallback EN');
});

test('ENGLISH_CEFR_OVERLAY defines non-empty A1/A2/B1/B2/C1 variants for every entry', () => {
  const keys = Object.keys(ENGLISH_CEFR_OVERLAY);
  assert.ok(keys.length >= 40, `Expected broad CEFR overlay coverage, got ${keys.length}`);

  for (const key of keys) {
    const map = ENGLISH_CEFR_OVERLAY[key];
    for (const level of ENGLISH_CEFR_LEVELS) {
      assert.ok(
        typeof map[level] === 'string' && map[level].trim().length > 0,
        `Missing ${level} variant for key: "${key}"`,
      );
    }
  }
});

test('core UI strings, all welcome cards, and all sanctuaries resolve across all four CEFR levels', () => {
  const uiEntries: Array<[string, LocalizedText]> = [
    ['appTitle', UI_TRANSLATIONS.appTitle],
    ['appSubtitle', UI_TRANSLATIONS.appSubtitle],
    ['startJourney', UI_TRANSLATIONS.startJourney],
    ['returnToWorld', UI_TRANSLATIONS.returnToWorld],
    ['lockedGateHint', UI_TRANSLATIONS.lockedGateHint],
  ];

  for (const [name, entry] of uiEntries) {
    assert.ok(
      ENGLISH_CEFR_OVERLAY[entry.en.trim()],
      `UI entry "${name}" missing from ENGLISH_CEFR_OVERLAY: "${entry.en}"`,
    );
    const resolved = new Set(
      ENGLISH_CEFR_LEVELS.map((lvl) => resolveLocalizedWithCefr(entry, 'en', lvl)),
    );
    assert.ok(resolved.size >= 3, `UI entry "${name}" should vary meaningfully across CEFR levels`);
  }

  assert.equal(WELCOME_CARDS_I18N.length, 4, 'Expected 4 welcome cards');
  for (const card of WELCOME_CARDS_I18N) {
    for (const field of ['kicker', 'title', 'body'] as const) {
      const entry = card[field];
      assert.ok(
        ENGLISH_CEFR_OVERLAY[entry.en.trim()],
        `Welcome card "${card.id}.${field}" missing from ENGLISH_CEFR_OVERLAY: "${entry.en}"`,
      );
    }
  }

  assert.equal(THREE_FAITHS_STATIONS.length, 4, 'Expected 4 sanctuary stations');
  for (const station of THREE_FAITHS_STATIONS) {
    for (const field of ['title', 'subtitle', 'narrative', 'unityQuote', 'ethicalBoundary', 'redLineRule'] as const) {
      const entry = station[field];
      assert.ok(
        ENGLISH_CEFR_OVERLAY[entry.en.trim()],
        `Station "${station.id}.${field}" missing from ENGLISH_CEFR_OVERLAY: "${entry.en}"`,
      );
    }
    for (const tier of ['junior', 'explorer'] as const) {
      const prompt = station.challenges[tier].prompt;
      assert.ok(
        ENGLISH_CEFR_OVERLAY[prompt.en.trim()],
        `Station "${station.id}.challenges.${tier}.prompt" missing from ENGLISH_CEFR_OVERLAY: "${prompt.en}"`,
      );
    }
  }

  assert.equal(VIRTUE_STATIONS.length, 4, 'Expected 4 virtue stations');
  for (const virtue of VIRTUE_STATIONS) {
    for (const field of ['title', 'subtitle', 'practicePrompt'] as const) {
      const entry = virtue[field];
      assert.ok(
        ENGLISH_CEFR_OVERLAY[entry.en.trim()],
        `Virtue "${virtue.id}.${field}" missing from ENGLISH_CEFR_OVERLAY: "${entry.en}"`,
      );
    }
    for (const tier of ['junior', 'explorer'] as const) {
      const prompt = virtue.challenges[tier].prompt;
      assert.ok(
        ENGLISH_CEFR_OVERLAY[prompt.en.trim()],
        `Virtue "${virtue.id}.challenges.${tier}.prompt" missing from ENGLISH_CEFR_OVERLAY: "${prompt.en}"`,
      );
    }
  }
});

test('Druze Nabi Shuayb ethical boundary remains strictly public-only at every CEFR level', () => {
  const druzeRedLineKey =
    'Red line: Never display internal religious secrets or riddles attempting to expose closed rituals; focus on public values of hospitality, covenant, and service.';
  const variants = ENGLISH_CEFR_OVERLAY[druzeRedLineKey];
  assert.ok(variants, 'Druze redLineRule must exist in ENGLISH_CEFR_OVERLAY');

  for (const level of ENGLISH_CEFR_LEVELS) {
    const text = variants[level].toLowerCase();
    assert.ok(text.includes('public'), `Druze ${level} boundary must emphasize public values`);
    assert.ok(
      text.includes('secret') || text.includes('closed') || text.includes('esoteric'),
      `Druze ${level} boundary must explicitly prohibit closed/secret doctrine`,
    );
  }
});
