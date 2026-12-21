import assert from 'node:assert/strict';
import test from 'node:test';
import { SPEECH_SPEED_RATES } from '../audio/prophetVoice';
import { stripNiqqud } from '../game/progression';
import { addHebrewNiqqud, applyNiqqudMode } from './hebrewNiqqud';

test('addHebrewNiqqud vocalizes sanctuary and virtue junior Hebrew text accurately', () => {
  const vocalized = addHebrewNiqqud('בית המקדש (הר הבית)');
  assert.equal(vocalized, 'בֵּית הַמִּקְדָּשׁ (הַר הַבַּיִת)');
  assert.equal(stripNiqqud(vocalized), 'בית המקדש (הר הבית)');

  const virtue = addHebrewNiqqud('עצירה — נשימה וקשב');
  assert.ok(/[\u0591-\u05C7]/.test(virtue), 'Virtue title should contain niqqud');
});

test('addHebrewNiqqud preserves already-vocalized text without double-marking', () => {
  const already = 'שָׁלוֹם לָכֶם, שׁוֹמְרֵי הָאוֹר!';
  assert.equal(addHebrewNiqqud(already), already);
});

test('applyNiqqudMode toggles niqqud cleanly on and off', () => {
  const raw = 'איזו אבן מחזקת הכי טוב את המרחב המשותף?';
  const withNiqqud = applyNiqqudMode(raw, true);
  assert.notEqual(withNiqqud, raw);
  assert.ok(/[\u0591-\u05C7]/.test(withNiqqud));
  assert.equal(applyNiqqudMode(raw, false), raw);
  assert.ok(!/[\u0591-\u05C7]/.test(applyNiqqudMode(withNiqqud, false)));
});

test('addHebrewNiqqud falls back to common word dictionary while keeping punctuation', () => {
  const res = addHebrewNiqqud('שלום, אחדות וכבוד!');
  assert.ok(res.startsWith('שָׁלוֹם, אַחְדוּת'));
  assert.ok(res.endsWith('!'));
});

test('SPEECH_SPEED_RATES orders slow (turtle) < normal < fast (rabbit)', () => {
  assert.ok(SPEECH_SPEED_RATES.slow.audioRate < SPEECH_SPEED_RATES.normal.audioRate);
  assert.ok(SPEECH_SPEED_RATES.normal.audioRate < SPEECH_SPEED_RATES.fast.audioRate);
  assert.ok(SPEECH_SPEED_RATES.slow.synthRateHe < SPEECH_SPEED_RATES.normal.synthRateHe);
  assert.ok(SPEECH_SPEED_RATES.normal.synthRateHe < SPEECH_SPEED_RATES.fast.synthRateHe);
});
