import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { getStaticNarrationUrl, STATIC_NARRATION_FILES } from './narrationManifest';

test('all static narration manifest clips exist in public/audio with non-zero bytes', () => {
  const entries = Object.entries(STATIC_NARRATION_FILES);
  for (const [text, fileName] of entries) {
    assert.ok(text.trim().length > 0);
    assert.match(fileName, /^p_[a-f0-9]{12}\.mp3$/);
    const fullPath = path.join(process.cwd(), 'public', 'audio', fileName);
    assert.equal(fs.existsSync(fullPath), true, `Missing audio file: ${fileName}`);
    assert.ok(fs.statSync(fullPath).size > 1000, `Audio file too small: ${fileName}`);
  }
});

test('getStaticNarrationUrl resolves relative URL for known clips and null for unknown text', () => {
  const knownText = Object.keys(STATIC_NARRATION_FILES)[0];
  if (knownText) {
    const url = getStaticNarrationUrl(knownText);
    assert.ok(url && url.endsWith(`audio/${STATIC_NARRATION_FILES[knownText]}`));
  }
  assert.equal(getStaticNarrationUrl('טקסט שלא קיים במניפסט'), null);
});
