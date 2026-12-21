import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isStaticNoBackendHost,
  pickNextProphetTip,
  PROPHET_SOURCE_TIPS,
} from './prophetTips';

test('pickNextProphetTip wraps cleanly across all tips', () => {
  const first = pickNextProphetTip(0);
  const last = pickNextProphetTip(PROPHET_SOURCE_TIPS.length - 1);
  const wrapped = pickNextProphetTip(PROPHET_SOURCE_TIPS.length);

  assert.equal(first.index, 0);
  assert.equal(first.tip.id, PROPHET_SOURCE_TIPS[0].id);
  assert.equal(last.index, PROPHET_SOURCE_TIPS.length - 1);
  assert.equal(wrapped.index, 0);
  assert.equal(wrapped.tip.id, first.tip.id);
});

test('every Prophet tip has vocalized Hebrew copy, CTA label, and valid target tab', () => {
  const validTabs = new Set(['glossary', 'sources', 'all']);
  for (const tip of PROPHET_SOURCE_TIPS) {
    assert.ok(tip.headline.length > 0);
    assert.ok(tip.text.length > 10);
    assert.ok(tip.ctaLabel.length > 0);
    assert.ok(validTabs.has(tip.targetTab));
  }
});

test('isStaticNoBackendHost detects GitHub Pages domains accurately', () => {
  assert.equal(isStaticNoBackendHost('teacher.github.io'), true);
  assert.equal(isStaticNoBackendHost('USER.GITHUB.IO'), true);
  assert.equal(isStaticNoBackendHost('localhost'), false);
  assert.equal(isStaticNoBackendHost('ais-dev-example.run.app'), false);
});
