export interface NoteEvent {
  midi: number | null; // null = rest
  beats: number;
  velocity?: number;
}

export interface ChordEvent {
  midis: number[];
  beats: number;
}

export type ShofarCallKind = 'tekiah' | 'shevarim' | 'teruah';

export interface ShofarSegment {
  delaySec: number;
  durationSec: number;
  startHz: number;
  endHz: number;
  peakGain: number;
}

/** Convert MIDI note number to frequency in Hz (A4 = 440 Hz). */
export function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/** Tempo in BPM for the gentle folk arrangement of "Hineh Ma Tov — Shevet Achim Gam Yachad". */
export const FOLK_TEMPO_BPM = 102;
export const SECONDS_PER_BEAT = 60 / FOLK_TEMPO_BPM;

/**
 * Traditional Hebrew folk melody (Psalm 133:1 — "Hineh ma tov u-ma na'im, shevet achim gam yachad")
 * arranged in warm D minor (D4 = 62, E4 = 64, F4 = 65, G4 = 67, A4 = 69, Bb4 = 70, C#4 = 61, A3 = 57).
 */
export const SHEVET_ACHIM_MELODY: readonly NoteEvent[] = [
  // Part A1: Hineh ma tov u-ma na'im
  { midi: 62, beats: 1.0, velocity: 0.9 },  // D4
  { midi: 65, beats: 1.0, velocity: 0.92 }, // F4
  { midi: 64, beats: 0.5, velocity: 0.85 }, // E4
  { midi: 62, beats: 0.5, velocity: 0.85 }, // D4
  { midi: 57, beats: 1.0, velocity: 0.88 }, // A3

  { midi: 62, beats: 1.0, velocity: 0.92 }, // D4
  { midi: 62, beats: 0.5, velocity: 0.84 }, // D4
  { midi: 64, beats: 0.5, velocity: 0.88 }, // E4
  { midi: 65, beats: 1.0, velocity: 0.95 }, // F4
  { midi: 64, beats: 1.0, velocity: 0.86 }, // E4

  // Part A2: Shevet achim gam yachad
  { midi: 65, beats: 0.5, velocity: 0.9 },  // F4
  { midi: 67, beats: 0.5, velocity: 0.94 }, // G4
  { midi: 69, beats: 1.0, velocity: 1.0 },  // A4
  { midi: 67, beats: 0.5, velocity: 0.9 },  // G4
  { midi: 65, beats: 0.5, velocity: 0.86 }, // F4
  { midi: 64, beats: 1.0, velocity: 0.88 }, // E4

  { midi: 65, beats: 0.5, velocity: 0.88 }, // F4
  { midi: 64, beats: 0.5, velocity: 0.84 }, // E4
  { midi: 62, beats: 1.0, velocity: 0.92 }, // D4
  { midi: 61, beats: 0.5, velocity: 0.8 },  // C#4
  { midi: 64, beats: 0.5, velocity: 0.84 }, // E4
  { midi: 62, beats: 1.0, velocity: 0.94 }, // D4

  // Part B1: Joyful chorus ("Hineh ma tov u-ma na'im!")
  { midi: 69, beats: 1.0, velocity: 1.0 },  // A4
  { midi: 69, beats: 0.5, velocity: 0.9 },  // A4
  { midi: 67, beats: 0.5, velocity: 0.9 },  // G4
  { midi: 69, beats: 1.0, velocity: 1.0 },  // A4
  { midi: 69, beats: 1.0, velocity: 0.92 }, // A4

  { midi: 70, beats: 0.5, velocity: 0.98 }, // Bb4
  { midi: 69, beats: 0.5, velocity: 0.94 }, // A4
  { midi: 67, beats: 1.0, velocity: 0.92 }, // G4
  { midi: 67, beats: 0.5, velocity: 0.88 }, // G4
  { midi: 65, beats: 0.5, velocity: 0.88 }, // F4
  { midi: 67, beats: 1.0, velocity: 0.94 }, // G4

  // Part B2: Shevet achim gam yachad
  { midi: 69, beats: 0.5, velocity: 0.96 }, // A4
  { midi: 67, beats: 0.5, velocity: 0.9 },  // G4
  { midi: 65, beats: 0.5, velocity: 0.9 },  // F4
  { midi: 64, beats: 0.5, velocity: 0.86 }, // E4
  { midi: 62, beats: 1.0, velocity: 0.94 }, // D4
  { midi: 65, beats: 1.0, velocity: 0.92 }, // F4

  { midi: 64, beats: 0.5, velocity: 0.86 }, // E4
  { midi: 62, beats: 0.5, velocity: 0.84 }, // D4
  { midi: 61, beats: 0.5, velocity: 0.82 }, // C#4
  { midi: 64, beats: 0.5, velocity: 0.86 }, // E4
  { midi: 62, beats: 1.5, velocity: 0.96 }, // D4
  { midi: null, beats: 0.5 },               // gentle breath before loop
];

/** Warm harp/pad chord progression aligned beat-for-beat with SHEVET_ACHIM_MELODY (32 beats total). */
export const SHEVET_ACHIM_CHORDS: readonly ChordEvent[] = [
  // Part A (16 beats)
  { midis: [50, 57, 62], beats: 4 }, // Dm
  { midis: [50, 57, 62], beats: 4 }, // Dm
  { midis: [43, 55, 58], beats: 2 }, // Gm
  { midis: [45, 52, 57], beats: 2 }, // A7 / A
  { midis: [50, 57, 62], beats: 2 }, // Dm
  { midis: [45, 52, 55], beats: 1 }, // A7
  { midis: [50, 57, 62], beats: 1 }, // Dm

  // Part B (16 beats)
  { midis: [50, 57, 62], beats: 4 }, // Dm
  { midis: [43, 55, 58], beats: 4 }, // Gm
  { midis: [50, 57, 62], beats: 2 }, // Dm
  { midis: [53, 57, 60], beats: 2 }, // F
  { midis: [45, 52, 55], beats: 2 }, // A7
  { midis: [50, 57, 62], beats: 2 }, // Dm
];

/** Generates warm acoustic ram's-horn Shofar envelope segments for Teki'ah, Shevarim, or Teru'ah. */
export function buildShofarSegments(kind: ShofarCallKind): ShofarSegment[] {
  if (kind === 'tekiah') {
    return [
      { delaySec: 0, durationSec: 2.35, startHz: 242, endHz: 330, peakGain: 0.22 },
    ];
  }
  if (kind === 'shevarim') {
    return [
      { delaySec: 0, durationSec: 0.56, startHz: 235, endHz: 315, peakGain: 0.19 },
      { delaySec: 0.72, durationSec: 0.56, startHz: 240, endHz: 326, peakGain: 0.2 },
      { delaySec: 1.44, durationSec: 0.72, startHz: 245, endHz: 338, peakGain: 0.21 },
    ];
  }
  // teruah — gentle celebratory pulses concluding with a warm sustained call
  const pulses: ShofarSegment[] = [];
  for (let i = 0; i < 6; i++) {
    pulses.push({
      delaySec: i * 0.22,
      durationSec: 0.16,
      startHz: 262 + (i % 2) * 14,
      endHz: 318 + (i % 2) * 12,
      peakGain: 0.16,
    });
  }
  pulses.push({
    delaySec: 6 * 0.22 + 0.08,
    durationSec: 0.95,
    startHz: 256,
    endHz: 342,
    peakGain: 0.2,
  });
  return pulses;
}
