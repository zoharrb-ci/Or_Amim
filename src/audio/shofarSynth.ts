import type { ShofarSegment } from './musicPatterns';

interface HarmonicLayer {
  mult: number;
  weight: number;
  type: OscillatorType;
}

const HORN_HARMONICS: readonly HarmonicLayer[] = [
  { mult: 1.0, weight: 0.6, type: 'sawtooth' },
  { mult: 2.0, weight: 0.24, type: 'triangle' },
  { mult: 3.0, weight: 0.08, type: 'sine' },
];

/**
 * Clean, focused Web Audio ram's-horn Shofar synthesizer.
 * Deliberately sends dry signal only into `destination` so the caller's bus
 * applies ONE single courtyard echo (avoiding double-delay muddiness).
 * Returns total duration in seconds (including tail) for music ducking.
 */
export function triggerRealisticShofar(
  ctx: AudioContext,
  destination: AudioNode,
  segments: readonly ShofarSegment[],
  sharedNoiseBuffer?: AudioBuffer | null,
  masterGainLevel = 0.72,
): number {
  const now = ctx.currentTime + 0.03;
  const outputBus = ctx.createGain();
  outputBus.gain.setValueAtTime(masterGainLevel, now);

  // Subtle highpass removes sub-bass rumble so the horn stays clear and centered
  const clarityHp = ctx.createBiquadFilter();
  clarityHp.type = 'highpass';
  clarityHp.frequency.setValueAtTime(160, now);

  outputBus.connect(clarityHp);
  clarityHp.connect(destination);

  let noiseBuf = sharedNoiseBuffer ?? null;
  if (!noiseBuf) {
    const noiseLength = Math.floor(ctx.sampleRate * 1.5);
    noiseBuf = ctx.createBuffer(1, noiseLength, ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLength; i++) {
      ch[i] = (Math.random() * 2 - 1) * 0.5;
    }
  }

  let maxEndSec = 0;
  for (const seg of segments) {
    const start = now + seg.delaySec;
    const end = start + seg.durationSec;
    maxEndSec = Math.max(maxEndSec, seg.delaySec + seg.durationSec + 0.55);

    const peak = Math.min(0.36, Math.max(0.05, seg.peakGain * 1.05));
    const segGain = ctx.createGain();
    segGain.gain.setValueAtTime(0.0001, start);
    segGain.gain.linearRampToValueAtTime(peak, start + Math.min(0.09, seg.durationSec * 0.25));
    segGain.gain.setValueAtTime(
      peak * 0.88,
      Math.max(start + 0.1, end - Math.min(0.12, seg.durationSec * 0.25)),
    );
    segGain.gain.exponentialRampToValueAtTime(0.0001, end + 0.14);

    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.Q.setValueAtTime(2.6, start);
    formant.frequency.setValueAtTime(seg.startHz * 2.35, start);
    formant.frequency.linearRampToValueAtTime(seg.endHz * 2.65, end);

    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.setValueAtTime(2050, start);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(seg.vibratoHz ?? 4.8, start);
    lfoGain.gain.setValueAtTime(seg.vibratoDepthHz ?? 3.6, start);
    lfo.connect(lfoGain);

    for (const h of HORN_HARMONICS) {
      const osc = ctx.createOscillator();
      const hGain = ctx.createGain();
      osc.type = h.type;
      osc.frequency.setValueAtTime(seg.startHz * h.mult * 0.97, start);
      osc.frequency.exponentialRampToValueAtTime(
        seg.endHz * h.mult,
        start + Math.min(0.2, seg.durationSec * 0.42),
      );
      osc.frequency.linearRampToValueAtTime(seg.endHz * h.mult * 1.01, end);
      lfoGain.connect(osc.frequency);
      hGain.gain.setValueAtTime(h.weight, start);
      osc.connect(hGain);
      hGain.connect(formant);
      osc.start(start);
      osc.stop(end + 0.16);
    }

    // Brief, crisp breath onset only at the attack (prevents continuous hiss)
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(1050, start);
    noiseFilter.Q.setValueAtTime(1.8, start);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, start);
    noiseGain.gain.linearRampToValueAtTime(0.045 * peak, start + 0.03);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, start + Math.min(0.22, seg.durationSec));
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(formant);
    noise.start(start);
    noise.stop(start + Math.min(0.25, seg.durationSec + 0.04));

    formant.connect(warmth);
    warmth.connect(segGain);
    segGain.connect(outputBus);
    lfo.start(start);
    lfo.stop(end + 0.16);
  }

  return maxEndSec;
}
