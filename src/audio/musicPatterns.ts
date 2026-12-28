import type { LanguageCode } from '../types';

export interface NoteEvent {
  midi: number | null; // null = rest
  beats: number;
  velocity?: number;
}

export interface ChordEvent {
  midis: number[];
  beats: number;
}

export type MusicInstrument = 'lyre' | 'oud' | 'harp' | 'pad';

export type MusicTrackId =
  | 'shevet_achim'
  | 'maqam_hijaz_dawn'
  | 'galilee_oud_echo'
  | 'sanctuary_fifth';

export interface MusicTrackDefinition {
  id: MusicTrackId;
  tempoBpm: number;
  instrument: MusicInstrument;
  label: Record<LanguageCode, string>;
  mood: Record<LanguageCode, string>;
  melody: readonly NoteEvent[];
  chords: readonly ChordEvent[];
}

export type ShofarCallKind = 'tekiah' | 'shevarim' | 'teruah' | 'tekiah_gedolah';

export interface ShofarSegment {
  delaySec: number;
  durationSec: number;
  startHz: number;
  endHz: number;
  peakGain: number;
  vibratoHz?: number;
  vibratoDepthHz?: number;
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

export const MUSIC_TRACK_ORDER: readonly MusicTrackId[] = [
  'shevet_achim',
  'maqam_hijaz_dawn',
  'galilee_oud_echo',
  'sanctuary_fifth',
];

/** 4 selectable procedural background melodies sourced from the Or Amim audio pack. */
export const MUSIC_TRACKS: Record<MusicTrackId, MusicTrackDefinition> = {
  shevet_achim: {
    id: 'shevet_achim',
    tempoBpm: 98,
    instrument: 'lyre',
    label: {
      he: 'הנה מה טוב (כינור עממי)',
      ar: 'ما أجمل اللقاء (قيثارة)',
      en: 'Hineh Ma Tov (Folk Lyre)',
    },
    mood: {
      he: 'חם, קהילתי ומחבר',
      ar: 'دافئ وجماعي',
      en: 'Warm & communal',
    },
    melody: SHEVET_ACHIM_MELODY,
    chords: SHEVET_ACHIM_CHORDS,
  },
  maqam_hijaz_dawn: {
    id: 'maqam_hijaz_dawn',
    tempoBpm: 84,
    instrument: 'oud',
    label: {
      he: 'שחר חג׳אז (עוד ומיתרים)',
      ar: 'فجر الحجاز (عود وأوتار)',
      en: 'Hijaz Dawn (Oud & Strings)',
    },
    mood: {
      he: 'מזרחי־לילי, מכבד ומהורהר',
      ar: 'تأملي شرقي',
      en: 'Reflective & Eastern',
    },
    melody: [
      { midi: 62, beats: 1.5, velocity: 0.84 },
      { midi: 63, beats: 0.5, velocity: 0.8 },
      { midi: 66, beats: 1.0, velocity: 0.9 },
      { midi: 67, beats: 0.5, velocity: 0.84 },
      { midi: 66, beats: 0.5, velocity: 0.78 },
      { midi: 63, beats: 1.0, velocity: 0.82 },
      { midi: 62, beats: 2.0, velocity: 0.86 },
      { midi: null, beats: 1.0 },
    ],
    chords: [
      { midis: [50, 57, 62], beats: 4.0 },
      { midis: [51, 57, 63], beats: 4.0 },
    ],
  },
  galilee_oud_echo: {
    id: 'galilee_oud_echo',
    tempoBpm: 92,
    instrument: 'harp',
    label: {
      he: 'הד הגליל (נבל ומהוד)',
      ar: 'صدى الجليل (قيثارة وصدى)',
      en: 'Galilee Echo (Harp & Drone)',
    },
    mood: {
      he: 'פתוח, מרגיע ומרחבי',
      ar: 'واسع ومهدئ',
      en: 'Open & calming',
    },
    melody: [
      { midi: 57, beats: 1.0, velocity: 0.8 },
      { midi: 62, beats: 1.0, velocity: 0.85 },
      { midi: 69, beats: 1.5, velocity: 0.9 },
      { midi: 67, beats: 0.5, velocity: 0.8 },
      { midi: 65, beats: 1.0, velocity: 0.84 },
      { midi: 64, beats: 1.0, velocity: 0.8 },
      { midi: 62, beats: 2.0, velocity: 0.85 },
    ],
    chords: [
      { midis: [45, 57, 64], beats: 4.0 },
      { midis: [50, 57, 62], beats: 4.0 },
    ],
  },
  sanctuary_fifth: {
    id: 'sanctuary_fifth',
    tempoBpm: 72,
    instrument: 'pad',
    label: {
      he: 'קווינטת המקדש (פד עמוק)',
      ar: 'خماسية الهيكل (نغم عميق)',
      en: 'Sanctuary Fifth (Deep Pad)',
    },
    mood: {
      he: 'מדיטטיבי, עוטף ושקט',
      ar: 'تأملي هادئ',
      en: 'Meditative & still',
    },
    melody: [
      { midi: 50, beats: 2.0, velocity: 0.75 },
      { midi: 57, beats: 2.0, velocity: 0.78 },
      { midi: 62, beats: 2.0, velocity: 0.8 },
      { midi: 57, beats: 2.0, velocity: 0.74 },
    ],
    chords: [
      { midis: [38, 50, 57], beats: 4.0 },
      { midis: [45, 57, 64], beats: 4.0 },
    ],
  },
};

export function isMusicTrackId(value: unknown): value is MusicTrackId {
  return typeof value === 'string' && value in MUSIC_TRACKS;
}

/**
 * Generates warm acoustic ram's-horn Shofar envelope segments for
 * Teki'ah, Shevarim, Teru'ah, or Teki'ah Gedolah.
 * Gain levels stay gentle (<= 0.3) so synthesis never clips on laptop/classroom speakers.
 */
export function buildShofarSegments(kind: ShofarCallKind): ShofarSegment[] {
  if (kind === 'tekiah') {
    return [
      {
        delaySec: 0,
        durationSec: 1.65,
        startHz: 266,
        endHz: 304,
        peakGain: 0.28,
        vibratoHz: 4.9,
        vibratoDepthHz: 5.2,
      },
    ];
  }
  if (kind === 'tekiah_gedolah') {
    return [
      {
        delaySec: 0,
        durationSec: 2.9,
        startHz: 262,
        endHz: 318,
        peakGain: 0.29,
        vibratoHz: 5.2,
        vibratoDepthHz: 6.5,
      },
    ];
  }
  if (kind === 'shevarim') {
    return [
      {
        delaySec: 0,
        durationSec: 0.52,
        startHz: 268,
        endHz: 294,
        peakGain: 0.25,
        vibratoHz: 4.2,
        vibratoDepthHz: 3.5,
      },
      {
        delaySec: 0.68,
        durationSec: 0.52,
        startHz: 274,
        endHz: 300,
        peakGain: 0.26,
        vibratoHz: 4.5,
        vibratoDepthHz: 4.0,
      },
      {
        delaySec: 1.36,
        durationSec: 0.58,
        startHz: 278,
        endHz: 308,
        peakGain: 0.27,
        vibratoHz: 4.8,
        vibratoDepthHz: 4.5,
      },
    ];
  }
  // teruah — rapid staccato ram's-horn pulses
  const pulses: ShofarSegment[] = [];
  for (let i = 0; i < 8; i++) {
    const even = i % 2 === 0;
    pulses.push({
      delaySec: Number((i * 0.17).toFixed(3)),
      durationSec: 0.13,
      startHz: even ? 286 : 294,
      endHz: even ? 306 : 312,
      peakGain: 0.24,
      vibratoHz: 6.0,
      vibratoDepthHz: 2.5,
    });
  }
  return pulses;
}
