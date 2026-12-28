import { STATIONS } from '../data/content';
import type { CommunityId } from '../types';
import {
  buildShofarSegments,
  midiToHz,
  MUSIC_TRACKS,
  type MusicInstrument,
  type MusicTrackId,
  type ShofarCallKind,
} from './musicPatterns';
import { triggerRealisticShofar } from './shofarSynth';

interface SpatialSource {
  id: string;
  panner: PannerNode;
  gain: GainNode;
  cleanup: () => void;
}

const SHOFAR_CYCLE: readonly ShofarCallKind[] = ['tekiah', 'shevarim', 'teruah'];

/**
 * Dynamic 3D spatial Web Audio engine featuring:
 * - Warm folk arrangement of "Hineh Ma Tov — Shevet Achim Gam Yachad" (lyre melody, velvet pad, soft frame drum)
 * - Periodic echoing ram's-horn Shofar blasts (Teki'ah / Shevarim / Teru'ah)
 * - Automatic ducking during Shofar calls and Prophet voice narration
 * - Subtle spatial environmental textures at each of the 4 gates
 */
export class SpatialAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private shofarBus: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private sources: SpatialSource[] = [];
  private timers: number[] = [];
  private musicSchedulerId: number | null = null;
  private shofarTimerId: number | null = null;
  private shofarIdx = 0;

  private unlocked = false;
  private muted = false;
  private shofarEnabled = true;
  private volume = 0.65;
  private integrationBoost = false;
  private duckForVoice = false;
  private duckForShofar = false;
  private selectedTrackId: MusicTrackId = 'shevet_achim';

  // Sequencer state
  private nextMelodyTime = 0;
  private melodyNoteIdx = 0;
  private nextChordTime = 0;
  private chordIdx = 0;
  private nextDrumTime = 0;
  private drumBeatCount = 0;

  public unlock(): void {
    if (this.unlocked && this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }

    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;

    try {
      this.ctx = new AC();

      // Master compressor keeps melodies, chimes, and Shofar clear with zero clipping
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 3.5;
      compressor.attack.value = 0.01;
      compressor.release.value = 0.22;
      compressor.connect(this.ctx.destination);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(compressor);

      // Gentle clarity EQ on musicBus: trim low-end mud, lift plucked string definition
      const musicHp = this.ctx.createBiquadFilter();
      musicHp.type = 'highpass';
      musicHp.frequency.value = 95;
      const musicPresence = this.ctx.createBiquadFilter();
      musicPresence.type = 'peaking';
      musicPresence.frequency.value = 2400;
      musicPresence.Q.value = 1.1;
      musicPresence.gain.value = 2.2;

      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = this.computeMusicGain();
      this.musicBus.connect(musicHp);
      musicHp.connect(musicPresence);
      musicPresence.connect(this.masterGain);

      this.shofarBus = this.ctx.createGain();
      this.shofarBus.gain.value = 0.8;
      this.shofarBus.connect(this.masterGain);

      // Single crisp courtyard echo for the Shofar (prevents double-delay muddiness)
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.28;
      const delayFb = this.ctx.createGain();
      delayFb.gain.value = 0.18;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1350;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.22;

      this.shofarBus.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(delayFb);
      delayFb.connect(delay);
      delayFilter.connect(delayWet);
      delayWet.connect(this.masterGain);

      this.noiseBuf = this.createNoiseBuffer(4);
      this.buildSubtleGateTextures();
      this.startShevetAchimLoop();
      if (this.shofarEnabled) {
        this.schedulePeriodicShofar(3600);
      }

      this.unlocked = true;
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
    } catch {
      // Fail gracefully if audio is restricted
    }
  }

  private computeMusicGain(): number {
    if (this.duckForVoice) return 0.16;
    if (this.duckForShofar) return 0.24;
    return this.integrationBoost ? 0.88 : 0.72;
  }

  private updateMusicDuck(): void {
    if (!this.musicBus || !this.ctx) return;
    this.musicBus.gain.setTargetAtTime(this.computeMusicGain(), this.ctx.currentTime, 0.22);
  }

  public setDuckForVoice(ducked: boolean): void {
    this.duckForVoice = ducked;
    this.updateMusicDuck();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public isShofarEnabled(): boolean {
    return this.shofarEnabled;
  }

  public setShofarEnabled(enabled: boolean): void {
    this.shofarEnabled = enabled;
    if (!enabled) {
      if (this.shofarTimerId !== null) {
        window.clearTimeout(this.shofarTimerId);
        this.shofarTimerId = null;
      }
      this.duckForShofar = false;
      this.updateMusicDuck();
      if (this.shofarBus && this.ctx) {
        this.shofarBus.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.04);
      }
    } else {
      if (this.shofarBus && this.ctx) {
        this.shofarBus.gain.setTargetAtTime(0.8, this.ctx.currentTime, 0.05);
      }
      if (this.unlocked && this.shofarTimerId === null) {
        this.schedulePeriodicShofar(18000);
      }
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public setIntegrationBoost(active: boolean): void {
    this.integrationBoost = active;
    this.updateMusicDuck();
    if (active && this.ctx) {
      this.playIntegrationChord();
      if (this.shofarEnabled) {
        const id = window.setTimeout(() => this.playShofarBlast('tekiah_gedolah'), 600);
        this.timers.push(id);
      }
    }
  }

  public getTrack(): MusicTrackId {
    return this.selectedTrackId;
  }

  public setTrack(trackId: MusicTrackId): void {
    if (!(trackId in MUSIC_TRACKS)) return;
    if (this.selectedTrackId === trackId) return;
    this.selectedTrackId = trackId;
    this.melodyNoteIdx = 0;
    this.chordIdx = 0;
    this.drumBeatCount = 0;
    if (this.ctx && this.musicBus) {
      const now = this.ctx.currentTime;
      // Smooth short dip avoids clashing notes when changing tracks
      this.musicBus.gain.setTargetAtTime(0.02, now, 0.04);
      const targetGain = this.computeMusicGain();
      this.musicBus.gain.setTargetAtTime(targetGain, now + 0.16, 0.12);
      const restartAt = now + 0.18;
      this.nextMelodyTime = restartAt;
      this.nextChordTime = restartAt;
      this.nextDrumTime = restartAt;
    }
  }

  public updateListener(x: number, y: number, z: number, yaw: number): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const listener = this.ctx.listener;
    const fx = Math.sin(yaw);
    const fz = Math.cos(yaw);
    const t = this.ctx.currentTime;

    if (listener.positionX) {
      listener.positionX.setTargetAtTime(x, t, 0.06);
      listener.positionY.setTargetAtTime(y + 1.8, t, 0.06);
      listener.positionZ.setTargetAtTime(z, t, 0.06);
      listener.forwardX.setTargetAtTime(fx, t, 0.06);
      listener.forwardY.setTargetAtTime(0, t, 0.06);
      listener.forwardZ.setTargetAtTime(fz, t, 0.06);
      listener.upX.setTargetAtTime(0, t, 0.06);
      listener.upY.setTargetAtTime(1, t, 0.06);
      listener.upZ.setTargetAtTime(0, t, 0.06);
    } else if (typeof listener.setPosition === 'function') {
      listener.setPosition(x, y + 1.8, z);
      listener.setOrientation(fx, 0, fz, 0, 1, 0);
    }
  }

  private createPanner(x: number, y: number, z: number, refDist = 7, maxDist = 55): PannerNode {
    const panner = this.ctx!.createPanner();
    panner.panningModel = 'HRTF';
    panner.distanceModel = 'inverse';
    panner.refDistance = refDist;
    panner.maxDistance = maxDist;
    panner.rolloffFactor = 1.2;
    if (panner.positionX) {
      panner.positionX.value = x;
      panner.positionY.value = y;
      panner.positionZ.value = z;
    } else if (typeof panner.setPosition === 'function') {
      panner.setPosition(x, y, z);
    }
    return panner;
  }

  private createNoiseBuffer(seconds = 3): AudioBuffer {
    const length = Math.floor(this.ctx!.sampleRate * seconds);
    const buffer = this.ctx!.createBuffer(1, length, this.ctx!.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
      data[i] *= 2.4;
    }
    return buffer;
  }

  /** Very soft spatial natural textures (water, breeze, fire warmth) so the song shines cleanly. */
  private buildSubtleGateTextures(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuf) return;

    // Gate 1: gentle living water splash texture
    {
      const s = STATIONS[0];
      const panner = this.createPanner(s.pos.x, 2, s.pos.z, 5, 36);
      const gain = this.ctx.createGain();
      gain.gain.value = 0.018;
      panner.connect(gain);
      gain.connect(this.masterGain);

      const water = this.ctx.createBufferSource();
      water.buffer = this.noiseBuf;
      water.loop = true;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 720;
      bp.Q.value = 1.4;
      water.connect(bp);
      bp.connect(panner);
      water.start();

      this.sources.push({ id: 'station_0', panner, gain, cleanup: () => water.stop() });
    }

    // Gate 3: gentle mountain breeze
    {
      const s = STATIONS[2];
      const panner = this.createPanner(s.pos.x, 3, s.pos.z, 5, 36);
      const gain = this.ctx.createGain();
      gain.gain.value = 0.015;
      panner.connect(gain);
      gain.connect(this.masterGain);

      const wind = this.ctx.createBufferSource();
      wind.buffer = this.noiseBuf;
      wind.loop = true;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 300;
      wind.connect(lp);
      lp.connect(panner);
      wind.start();

      this.sources.push({ id: 'station_2', panner, gain, cleanup: () => wind.stop() });
    }

    // Gate 4: soft Menorah flame warmth
    {
      const s = STATIONS[3];
      const panner = this.createPanner(s.pos.x, 3, s.pos.z, 5, 36);
      const gain = this.ctx.createGain();
      gain.gain.value = 0.01;
      panner.connect(gain);
      gain.connect(this.masterGain);

      const fire = this.ctx.createBufferSource();
      fire.buffer = this.noiseBuf;
      fire.loop = true;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1100;
      bp.Q.value = 1.5;
      fire.connect(bp);
      bp.connect(panner);
      fire.start();

      this.sources.push({ id: 'station_3', panner, gain, cleanup: () => fire.stop() });
    }
  }

  /** Starts the lookahead scheduler for the active background melody track. */
  private startShevetAchimLoop(): void {
    if (!this.ctx) return;
    const startTime = this.ctx.currentTime + 0.15;
    this.nextMelodyTime = startTime;
    this.nextChordTime = startTime;
    this.nextDrumTime = startTime;
    this.melodyNoteIdx = 0;
    this.chordIdx = 0;
    this.drumBeatCount = 0;

    this.musicSchedulerId = window.setInterval(() => {
      if (!this.ctx || !this.musicBus || this.ctx.state !== 'running') return;
      const track = MUSIC_TRACKS[this.selectedTrackId];
      const secPerBeat = 60 / track.tempoBpm;
      const lookahead = this.ctx.currentTime + 0.45;

      while (this.nextMelodyTime < lookahead) {
        const idx = this.melodyNoteIdx % track.melody.length;
        const note = track.melody[idx];
        const durSec = note.beats * secPerBeat;
        if (note.midi !== null) {
          this.scheduleInstrumentNote(
            track.instrument,
            midiToHz(note.midi),
            this.nextMelodyTime,
            durSec,
            note.velocity ?? 0.88,
          );
        }
        this.nextMelodyTime += durSec;
        this.melodyNoteIdx = (idx + 1) % track.melody.length;
      }

      while (this.nextChordTime < lookahead) {
        const cIdx = this.chordIdx % track.chords.length;
        const chord = track.chords[cIdx];
        const durSec = chord.beats * secPerBeat;
        this.scheduleWarmPadChord(chord.midis, this.nextChordTime, durSec);
        this.nextChordTime += durSec;
        this.chordIdx = (cIdx + 1) % track.chords.length;
      }

      while (this.nextDrumTime < lookahead) {
        const beatInBar = this.drumBeatCount % 4;
        if (track.instrument !== 'pad') {
          if (beatInBar === 0) {
            this.scheduleFrameDrum(
              this.nextDrumTime,
              track.instrument === 'oud' ? 96 : 108,
              track.instrument === 'harp' ? 0.05 : 0.08,
            );
          } else if (beatInBar === 2 && track.instrument !== 'harp') {
            this.scheduleFrameDrum(this.nextDrumTime, 152, 0.05);
          }
        }
        this.nextDrumTime += secPerBeat;
        this.drumBeatCount += 1;
      }
    }, 110);
  }

  private scheduleInstrumentNote(
    instrument: MusicInstrument,
    freq: number,
    startTime: number,
    durationSec: number,
    velocity: number,
  ): void {
    if (instrument === 'oud') {
      this.scheduleOudNote(freq, startTime, durationSec, velocity);
    } else if (instrument === 'harp') {
      this.scheduleHarpNote(freq, startTime, durationSec, velocity);
    } else if (instrument === 'pad') {
      this.schedulePadLeadNote(freq, startTime, durationSec, velocity);
    } else {
      this.scheduleLyreNote(freq, startTime, durationSec, velocity);
    }
  }

  private scheduleOudNote(freq: number, startTime: number, durationSec: number, velocity: number): void {
    if (!this.ctx || !this.musicBus) return;
    const out = this.ctx.createGain();
    const peak = 0.13 * velocity;
    out.gain.setValueAtTime(0.0001, startTime);
    out.gain.linearRampToValueAtTime(peak, startTime + 0.012);
    out.gain.exponentialRampToValueAtTime(peak * 0.34, startTime + Math.min(0.14, durationSec * 0.38));
    out.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec * 1.18);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 1.6;
    lp.frequency.setValueAtTime(Math.min(2200, freq * 4.2), startTime);
    lp.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.6), startTime + durationSec);

    const mainOsc = this.ctx.createOscillator();
    mainOsc.type = 'sawtooth';
    mainOsc.frequency.setValueAtTime(freq, startTime);

    const twinOsc = this.ctx.createOscillator();
    twinOsc.type = 'triangle';
    twinOsc.frequency.setValueAtTime(freq * 1.0025, startTime);
    const twinGain = this.ctx.createGain();
    twinGain.gain.value = 0.4;

    mainOsc.connect(lp);
    twinOsc.connect(twinGain);
    twinGain.connect(lp);
    lp.connect(out);
    out.connect(this.musicBus);

    const stopTime = startTime + durationSec * 1.24 + 0.05;
    mainOsc.start(startTime);
    twinOsc.start(startTime);
    mainOsc.stop(stopTime);
    twinOsc.stop(stopTime);
  }

  private scheduleHarpNote(freq: number, startTime: number, durationSec: number, velocity: number): void {
    if (!this.ctx || !this.musicBus) return;
    const out = this.ctx.createGain();
    const peak = 0.125 * velocity;
    out.gain.setValueAtTime(0.0001, startTime);
    out.gain.linearRampToValueAtTime(peak, startTime + 0.015);
    out.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec * 1.55);

    const mainOsc = this.ctx.createOscillator();
    mainOsc.type = 'sine';
    mainOsc.frequency.setValueAtTime(freq, startTime);

    const shimmer = this.ctx.createOscillator();
    shimmer.type = 'triangle';
    shimmer.frequency.setValueAtTime(freq * 2, startTime);
    const shGain = this.ctx.createGain();
    shGain.gain.value = 0.16;

    mainOsc.connect(out);
    shimmer.connect(shGain);
    shGain.connect(out);
    out.connect(this.musicBus);

    const stopTime = startTime + durationSec * 1.62 + 0.05;
    mainOsc.start(startTime);
    shimmer.start(startTime);
    mainOsc.stop(stopTime);
    shimmer.stop(stopTime);
  }

  private schedulePadLeadNote(freq: number, startTime: number, durationSec: number, velocity: number): void {
    if (!this.ctx || !this.musicBus) return;
    const out = this.ctx.createGain();
    const peak = 0.075 * velocity;
    out.gain.setValueAtTime(0.0001, startTime);
    out.gain.linearRampToValueAtTime(peak, startTime + Math.min(0.45, durationSec * 0.35));
    out.gain.setValueAtTime(peak * 0.85, Math.max(startTime + 0.46, startTime + durationSec - 0.35));
    out.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.45);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.max(480, freq * 2.4), startTime);

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    const fifth = this.ctx.createOscillator();
    fifth.type = 'sine';
    fifth.frequency.setValueAtTime(freq * 1.5, startTime);
    const fGain = this.ctx.createGain();
    fGain.gain.value = 0.18;

    osc.connect(lp);
    fifth.connect(fGain);
    fGain.connect(lp);
    lp.connect(out);
    out.connect(this.musicBus);

    const stopTime = startTime + durationSec + 0.55;
    osc.start(startTime);
    fifth.start(startTime);
    osc.stop(stopTime);
    fifth.stop(stopTime);
  }

  private scheduleLyreNote(freq: number, startTime: number, durationSec: number, velocity: number): void {
    if (!this.ctx || !this.musicBus) return;

    const out = this.ctx.createGain();
    const peak = 0.14 * velocity;
    out.gain.setValueAtTime(0.0001, startTime);
    out.gain.linearRampToValueAtTime(peak, startTime + 0.02);
    out.gain.exponentialRampToValueAtTime(peak * 0.42, startTime + Math.min(0.18, durationSec * 0.4));
    out.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec * 1.15);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(2600, freq * 5.2), startTime);
    lp.frequency.exponentialRampToValueAtTime(Math.max(520, freq * 2.1), startTime + durationSec);

    const mainOsc = this.ctx.createOscillator();
    mainOsc.type = 'triangle';
    mainOsc.frequency.setValueAtTime(freq, startTime);

    const harmonicOsc = this.ctx.createOscillator();
    harmonicOsc.type = 'sine';
    harmonicOsc.frequency.setValueAtTime(freq * 2, startTime);
    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.22;

    mainOsc.connect(lp);
    harmonicOsc.connect(harmGain);
    harmGain.connect(lp);
    lp.connect(out);
    out.connect(this.musicBus);

    mainOsc.start(startTime);
    harmonicOsc.start(startTime);
    const stopTime = startTime + durationSec * 1.2 + 0.05;
    mainOsc.stop(stopTime);
    harmonicOsc.stop(stopTime);
  }

  private scheduleWarmPadChord(midis: number[], startTime: number, durationSec: number): void {
    if (!this.ctx || !this.musicBus) return;

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.linearRampToValueAtTime(0.048, startTime + 0.16);
    padGain.gain.setValueAtTime(0.044, Math.max(startTime + 0.18, startTime + durationSec - 0.2));
    padGain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.12);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 560;
    lp.connect(padGain);
    padGain.connect(this.musicBus);

    midis.forEach((m) => {
      const osc = this.ctx!.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToHz(m), startTime);
      osc.connect(lp);
      osc.start(startTime);
      osc.stop(startTime + durationSec + 0.18);
    });
  }

  private scheduleFrameDrum(startTime: number, startHz: number, gainPeak: number): void {
    if (!this.ctx || !this.musicBus) return;

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startHz, startTime);
    osc.frequency.exponentialRampToValueAtTime(52, startTime + 0.16);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainPeak, startTime + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.22);

    osc.connect(env);
    env.connect(this.musicBus);
    osc.start(startTime);
    osc.stop(startTime + 0.24);
  }

  private schedulePeriodicShofar(delayMs: number): void {
    if (this.shofarTimerId !== null) window.clearTimeout(this.shofarTimerId);
    if (!this.shofarEnabled) return;
    this.shofarTimerId = window.setTimeout(() => {
      this.shofarTimerId = null;
      if (
        this.shofarEnabled &&
        this.ctx &&
        this.ctx.state === 'running' &&
        !this.muted &&
        !this.duckForVoice
      ) {
        const call = SHOFAR_CYCLE[this.shofarIdx % SHOFAR_CYCLE.length];
        this.shofarIdx += 1;
        this.playShofarBlast(call);
      }
      if (this.shofarEnabled) {
        // Next gentle call in 28 to 40 seconds
        const nextMs = 28000 + Math.floor(Math.random() * 12000);
        this.schedulePeriodicShofar(nextMs);
      }
    }, delayMs);
  }

  /** Synthesizes a clear, echoing ram's-horn Shofar blast (respects shofarEnabled). */
  public playShofarBlast(kind: ShofarCallKind = 'tekiah'): void {
    if (!this.shofarEnabled) return;
    this.unlock();
    if (!this.ctx || !this.shofarBus || this.muted) return;
    if (this.ctx.state === 'suspended') void this.ctx.resume();

    try {
      const segments = buildShofarSegments(kind);
      this.duckForShofar = true;
      this.updateMusicDuck();

      const maxEndSec = triggerRealisticShofar(
        this.ctx,
        this.shofarBus,
        segments,
        this.noiseBuf,
        0.78,
      );

      const restoreId = window.setTimeout(() => {
        this.duckForShofar = false;
        this.updateMusicDuck();
      }, Math.ceil(maxEndSec * 1000));
      this.timers.push(restoreId);
    } catch {
      // ignore synthesis errors gracefully
    }
  }

  public playChime(freq = 523.25, duration = 0.42, gainLevel = 0.14): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);
      const ovGain = this.ctx.createGain();
      ovGain.gain.value = 0.16;

      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(gainLevel, now + 0.02);
      env.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(env);
      overtone.connect(ovGain);
      ovGain.connect(env);
      env.connect(this.masterGain);
      osc.start(now);
      overtone.start(now);
      osc.stop(now + duration + 0.05);
      overtone.stop(now + duration + 0.05);
    } catch {
      // ignore
    }
  }

  public playSuccess(): void {
    this.playChime(587.33, 0.35, 0.14);
    window.setTimeout(() => this.playChime(739.99, 0.45, 0.13), 110);
    window.setTimeout(() => this.playChime(880.0, 0.65, 0.15), 220);
  }

  public playError(): void {
    this.playChime(210, 0.28, 0.12);
    window.setTimeout(() => this.playChime(175, 0.34, 0.11), 90);
  }

  public playSplash(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    try {
      const bufSize = Math.floor(this.ctx.sampleRate * 0.38);
      const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufSize, 1.4);
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 720;
      const g = this.ctx.createGain();
      g.gain.value = 0.22;
      src.connect(filter);
      filter.connect(g);
      g.connect(this.masterGain);
      src.start();
    } catch {
      // ignore
    }
  }

  public playIntegrationChord(): void {
    const notes = [293.66, 369.99, 440.0, 587.33, 739.99, 880.0];
    notes.forEach((f, i) => {
      window.setTimeout(() => this.playChime(f, 1.8, 0.11), i * 110);
    });
  }

  /**
   * Plays a gentle, culturally inspired procedural musical motif for a community or station.
   */
  public playCommunityCue(communityId: CommunityId): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.muted) return;
    if (this.ctx.state === 'suspended') void this.ctx.resume();

    const defaultPattern: { notes: number[]; stepMs: number; dur: number; splash?: boolean } = {
      notes: [293.66, 349.23, 440.0, 587.33],
      stepMs: 220,
      dur: 0.72,
    };
    const patterns: Partial<
      Record<CommunityId, { notes: number[]; stepMs: number; dur: number; splash?: boolean }>
    > = {
      // Quiet piyyut / warm lyre fifth + muted horn interval
      judaism: defaultPattern,
      // Soft oud & ney Hijaz-like modal cadence
      islam: { notes: [293.66, 311.13, 369.99, 440.0, 369.99], stepMs: 190, dur: 0.65 },
      // Distant bronze bell & acoustic choral warmth
      christianity: { notes: [329.63, 493.88, 659.25, 493.88], stepMs: 260, dur: 1.05 },
      // Galilean rababa phrase + subtle spring water splash
      druze: { notes: [329.63, 369.99, 440.0, 493.88, 440.0], stepMs: 200, dur: 0.7, splash: true },
      // Desert rababa fifth & gentle open cadence
      bedouin: { notes: [261.63, 311.13, 392.0, 349.23, 261.63], stepMs: 210, dur: 0.68 },
      // Rhythmic Caucasian dance triad
      circassian: { notes: [392.0, 440.0, 493.88, 587.33, 493.88], stepMs: 140, dur: 0.45 },
      // Serene harmonic garden chime
      bahai: { notes: [523.25, 659.25, 783.99, 1046.5], stepMs: 240, dur: 1.1 },
    };

    const cue = patterns[communityId] ?? defaultPattern;
    if (cue.splash) {
      this.playSplash();
    }
    cue.notes.forEach((freq, idx) => {
      const id = window.setTimeout(() => {
        this.playChime(freq, cue.dur, 0.12);
      }, idx * cue.stepMs);
      this.timers.push(id);
    });
  }

  public dispose(): void {
    if (this.musicSchedulerId !== null) {
      window.clearInterval(this.musicSchedulerId);
      this.musicSchedulerId = null;
    }
    if (this.shofarTimerId !== null) {
      window.clearTimeout(this.shofarTimerId);
      this.shofarTimerId = null;
    }
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers = [];
    this.sources.forEach((s) => {
      try {
        s.cleanup();
      } catch {
        // ignore
      }
    });
    this.sources = [];
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.musicBus = null;
    this.shofarBus = null;
    this.unlocked = false;
  }
}
