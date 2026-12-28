import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildShofarSegments,
  isMusicTrackId,
  midiToHz,
  MUSIC_TRACK_ORDER,
  MUSIC_TRACKS,
  SHEVET_ACHIM_CHORDS,
  SHEVET_ACHIM_MELODY,
} from './musicPatterns';

test('midiToHz converts A4 and D4 accurately', () => {
  assert.ok(Math.abs(midiToHz(69) - 440) < 0.01);
  assert.ok(Math.abs(midiToHz(62) - 293.66) < 0.05);
});

test('SHEVET_ACHIM_MELODY and SHEVET_ACHIM_CHORDS have matching total beats (32 beats)', () => {
  const melodyBeats = SHEVET_ACHIM_MELODY.reduce((sum, n) => sum + n.beats, 0);
  const chordBeats = SHEVET_ACHIM_CHORDS.reduce((sum, c) => sum + c.beats, 0);
  assert.equal(melodyBeats, 32);
  assert.equal(chordBeats, 32);
});

test('buildShofarSegments returns valid non-overlapping rising horn calls for all types', () => {
  const tekiah = buildShofarSegments('tekiah');
  assert.equal(tekiah.length, 1);
  assert.ok(tekiah[0].endHz > tekiah[0].startHz);
  assert.ok(tekiah[0].durationSec >= 1.5);

  const gedolah = buildShofarSegments('tekiah_gedolah');
  assert.equal(gedolah.length, 1);
  assert.ok(gedolah[0].durationSec > tekiah[0].durationSec);
  assert.ok(gedolah[0].peakGain > 0 && gedolah[0].peakGain <= 0.3);

  const shevarim = buildShofarSegments('shevarim');
  assert.equal(shevarim.length, 3);
  for (let i = 1; i < shevarim.length; i++) {
    assert.ok(shevarim[i].delaySec > shevarim[i - 1].delaySec + shevarim[i - 1].durationSec);
  }

  const teruah = buildShofarSegments('teruah');
  assert.ok(teruah.length >= 6);
  for (const seg of teruah) {
    assert.ok(seg.peakGain > 0 && seg.peakGain <= 0.3);
    assert.ok(seg.startHz >= 180 && seg.endHz <= 420);
  }
});

test('MUSIC_TRACKS exposes all 4 selectable localized tracks with matching beat spans', () => {
  assert.equal(MUSIC_TRACK_ORDER.length, 4);
  for (const id of MUSIC_TRACK_ORDER) {
    assert.equal(isMusicTrackId(id), true);
    const track = MUSIC_TRACKS[id];
    assert.ok(track.tempoBpm >= 60 && track.tempoBpm <= 140);
    assert.ok(track.label.he && track.label.ar && track.label.en);
    const melodyBeats = track.melody.reduce((s, n) => s + n.beats, 0);
    const chordBeats = track.chords.reduce((s, c) => s + c.beats, 0);
    assert.equal(melodyBeats, chordBeats);
  }
  assert.equal(isMusicTrackId('unknown_track'), false);
});
