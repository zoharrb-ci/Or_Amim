import assert from 'node:assert/strict';
import test from 'node:test';
import { BIBLICAL_CHARACTERS, getBiblicalCharacterById } from './biblicalCharacters';

const NIQQUD_RE = /[\u0591-\u05C7]/;

test('all 10 biblical figures (5 First Temple + 5 Second Temple) are defined with vocalized intros', () => {
  assert.equal(BIBLICAL_CHARACTERS.length, 10);
  const firstTemple = BIBLICAL_CHARACTERS.filter((c) => c.era === 'first_temple');
  const secondTemple = BIBLICAL_CHARACTERS.filter((c) => c.era === 'second_temple');
  assert.equal(firstTemple.length, 5);
  assert.equal(secondTemple.length, 5);

  const ids = new Set<string>();
  for (const ch of BIBLICAL_CHARACTERS) {
    assert.ok(!ids.has(ch.id), `Duplicate character id: ${ch.id}`);
    ids.add(ch.id);
    assert.match(ch.name, NIQQUD_RE, `${ch.id} name must be vocalized`);
    assert.match(ch.selfIntro, NIQQUD_RE, `${ch.id} selfIntro must be vocalized`);
    assert.match(ch.templeConnection, NIQQUD_RE, `${ch.id} templeConnection must be vocalized`);
    assert.match(ch.appearanceNote, NIQQUD_RE, `${ch.id} appearanceNote must be vocalized`);
    assert.ok(ch.narrationText.trim().length > 20);
  }
});

test('key documented visual traits are configured faithfully', () => {
  assert.equal(getBiblicalCharacterById('jeremiah')?.visual.prop, 'yoke');
  assert.equal(getBiblicalCharacterById('herod')?.visual.headgear, 'crown_gold');
  assert.equal(getBiblicalCharacterById('yehoshua_kohen')?.visual.headgear, 'high_priest');
  assert.equal(getBiblicalCharacterById('hezekiah')?.visual.prop, 'letter');
});
