import { STATIONS } from '../data/content';
import type { CommunityId } from '../types';
import {
  buildShofarSegments,
  midiToHz,
  SECONDS_PER_BEAT,
  SHEVET_ACHIM_CHORDS,
  SHEVET_ACHIM_MELODY,
  type ShofarCallKind,
} from './musicPatterns';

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
  private volume = 0.65;
  private integrationBoost = false;
  private duckForVoice = false;
  private duckForShofar = false;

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
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);

      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = this.computeMusicGain();
      this.musicBus.connect(this.masterGain);

      this.shofarBus = this.ctx.createGain();
      this.shofarBus.gain.value = 0.85;
      this.shofarBus.connect(this.masterGain);

      // Gentle courtyard echo for the Shofar and harp resonance
      const delay = this.ctx.createDelay(1.2);
      delay.delayTime.value = 0.34;
      const delayFb = this.ctx.createGain();
      delayFb.gain.value = 0.32;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1450;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.36;

      this.shofarBus.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(delayFb);
      delayFb.connect(delay);
      delayFilter.connect(delayWet);
      delayWet.connect(this.masterGain);

      this.noiseBuf = this.createNoiseBuffer(4);
      this.buildSubtleGateTextures();
      this.startShevetAchimLoop();
      this.schedulePeriodicShofar(2600);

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
      const id = window.setTimeout(() => this.playShofarBlast('teruah'), 600);
      this.timers.push(id);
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
      gain.gain.value = 0.045;
      panner.connect(gain);
      gain.connect(this.masterGain);

      const water = this.ctx.createBufferSource();
      water.buffer = this.noiseBuf;
      water.loop = true;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 640;
      bp.Q.value = 1.0;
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
      gain.gain.value = 0.045;
      panner.connect(gain);
      gain.connect(this.masterGain);

      const wind = this.ctx.createBufferSource();
      wind.buffer = this.noiseBuf;
      wind.loop = true;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 320;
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
      gain.gain.value = 0.025;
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

  /** Starts the lookahead scheduler for the traditional "Hineh Ma Tov — Shevet Achim Gam Yachad" song. */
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
      const lookahead = this.ctx.currentTime + 0.45;

      while (this.nextMelodyTime < lookahead) {
        const note = SHEVET_ACHIM_MELODY[this.melodyNoteIdx];
        const durSec = note.beats * SECONDS_PER_BEAT;
        if (note.midi !== null) {
          this.scheduleLyreNote(midiToHz(note.midi), this.nextMelodyTime, durSec, note.velocity ?? 0.9);
        }
        this.nextMelodyTime += durSec;
        this.melodyNoteIdx = (this.melodyNoteIdx + 1) % SHEVET_ACHIM_MELODY.length;
      }

      while (this.nextChordTime < lookahead) {
        const chord = SHEVET_ACHIM_CHORDS[this.chordIdx];
        const durSec = chord.beats * SECONDS_PER_BEAT;
        this.scheduleWarmPadChord(chord.midis, this.nextChordTime, durSec);
        this.nextChordTime += durSec;
        this.chordIdx = (this.chordIdx + 1) % SHEVET_ACHIM_CHORDS.length;
      }

      while (this.nextDrumTime < lookahead) {
        const beatInBar = this.drumBeatCount % 4;
        if (beatInBar === 0) {
          this.scheduleFrameDrum(this.nextDrumTime, 108, 0.085); // warm "dum"
        } else if (beatInBar === 2) {
          this.scheduleFrameDrum(this.nextDrumTime, 152, 0.055); // soft "tek"
        }
        this.nextDrumTime += SECONDS_PER_BEAT;
        this.drumBeatCount += 1;
      }
    }, 110);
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
    this.shofarTimerId = window.setTimeout(() => {
      this.shofarTimerId = null;
      if (this.ctx && this.ctx.state === 'running' && !this.muted && !this.duckForVoice) {
        const call = SHOFAR_CYCLE[this.shofarIdx % SHOFAR_CYCLE.length];
        this.shofarIdx += 1;
        this.playShofarBlast(call);
      }
      // Next gentle call in 24 to 34 seconds
      const nextMs = 24000 + Math.floor(Math.random() * 10000);
      this.schedulePeriodicShofar(nextMs);
    }, delayMs);
  }

  /** Synthesizes a soulful, echoing ram's-horn Shofar blast (never harsh or screechy). */
  public playShofarBlast(kind: ShofarCallKind = 'tekiah'): void {
    if (!this.ctx || !this.shofarBus || this.muted) return;
    if (this.ctx.state === 'suspended') void this.ctx.resume();

    try {
      const segments = buildShofarSegments(kind);
      const baseTime = this.ctx.currentTime + 0.04;
      const totalDur = segments.reduce(
        (maxEnd, seg) => Math.max(maxEnd, seg.delaySec + seg.durationSec),
        0,
      );

      // Smoothly duck the folk song while the Shofar calls
      this.duckForShofar = true;
      this.updateMusicDuck();
      const restoreId = window.setTimeout(() => {
        this.duckForShofar = false;
        this.updateMusicDuck();
      }, Math.ceil((totalDur + 0.7) * 1000));
      this.timers.push(restoreId);

      for (const seg of segments) {
        const t0 = baseTime + seg.delaySec;
        const tEnd = t0 + seg.durationSec;

        const env = this.ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(seg.peakGain, t0 + Math.min(0.11, seg.durationSec * 0.25));
        env.gain.setValueAtTime(
          seg.peakGain * 0.9,
          Math.max(t0 + 0.12, tEnd - Math.min(0.16, seg.durationSec * 0.3)),
        );
        env.gain.exponentialRampToValueAtTime(0.0001, tEnd);

        // Formant bandpass + warm lowpass shapes the sawtooth into an ancient ram's horn
        const formant = this.ctx.createBiquadFilter();
        formant.type = 'bandpass';
        formant.frequency.setValueAtTime(seg.startHz * 2.5, t0);
        formant.frequency.linearRampToValueAtTime(seg.endHz * 2.75, tEnd);
        formant.Q.value = 2.1;

        const bodyLP = this.ctx.createBiquadFilter();
        bodyLP.type = 'lowpass';
        bodyLP.frequency.value = 1750;

        // Primary horn oscillator with gentle lip vibrato
        const horn = this.ctx.createOscillator();
        horn.type = 'sawtooth';
        horn.frequency.setValueAtTime(seg.startHz, t0);
        horn.frequency.linearRampToValueAtTime(seg.endHz, t0 + seg.durationSec * 0.38);
        horn.frequency.setValueAtTime(seg.endHz, Math.max(t0 + seg.durationSec * 0.38, tEnd - 0.08));

        const vibrato = this.ctx.createOscillator();
        vibrato.type = 'sine';
        vibrato.frequency.value = 5.4;
        const vibGain = this.ctx.createGain();
        vibGain.gain.value = 3.2;
        vibrato.connect(vibGain);
        vibGain.connect(horn.frequency);

        // Hollow fifth-like horn body shimmer
        const overtone = this.ctx.createOscillator();
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(seg.startHz * 1.5, t0);
        overtone.frequency.linearRampToValueAtTime(seg.endHz * 1.5, t0 + seg.durationSec * 0.38);
        const ovGain = this.ctx.createGain();
        ovGain.gain.value = 0.24;

        horn.connect(formant);
        overtone.connect(ovGain);
        ovGain.connect(formant);
        formant.connect(bodyLP);
        bodyLP.connect(env);

        // Soft breath air onset
        if (this.noiseBuf) {
          const breath = this.ctx.createBufferSource();
          breath.buffer = this.noiseBuf;
          const bFilter = this.ctx.createBiquadFilter();
          bFilter.type = 'bandpass';
          bFilter.frequency.value = 920;
          bFilter.Q.value = 1.4;
          const bGain = this.ctx.createGain();
          bGain.gain.setValueAtTime(0.0001, t0);
          bGain.gain.linearRampToValueAtTime(0.06, t0 + 0.05);
          bGain.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.min(0.28, seg.durationSec));
          breath.connect(bFilter);
          bFilter.connect(bGain);
          bGain.connect(this.shofarBus);
          breath.start(t0);
          breath.stop(t0 + Math.min(0.32, seg.durationSec + 0.04));
        }

        env.connect(this.shofarBus);
        horn.start(t0);
        overtone.start(t0);
        vibrato.start(t0);
        horn.stop(tEnd + 0.04);
        overtone.stop(tEnd + 0.04);
        vibrato.stop(tEnd + 0.04);
      }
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
