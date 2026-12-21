import { stripNiqqud } from '../game/progression';
import { isStaticNoBackendHost } from '../game/prophetTips';
import type { LanguageCode, SpeechSpeed } from '../types';
import { getStaticNarrationUrl } from './narrationManifest';

export const SPEECH_SPEED_RATES: Record<
  SpeechSpeed,
  { audioRate: number; synthRateHe: number; synthRateOther: number }
> = {
  slow: { audioRate: 0.78, synthRateHe: 0.74, synthRateOther: 0.72 },
  normal: { audioRate: 1.0, synthRateHe: 0.96, synthRateOther: 0.92 },
  fast: { audioRate: 1.28, synthRateHe: 1.24, synthRateOther: 1.18 },
};

export interface VoiceState {
  activeId: string | null;
  loadingId: string | null;
}

export interface SpeakOptions {
  language?: LanguageCode;
  voiceProfile?: string;
  speed?: SpeechSpeed;
  onSilentFallback?: () => void;
}

type VoiceListener = (state: VoiceState) => void;

/**
 * Manages the Prophet's deep, soft Hebrew narration across all instruction and story cards.
 * Uses server-side Gemini TTS (/api/tts) with in-memory WAV caching, and falls back to
 * the browser's built-in Hebrew SpeechSynthesis (tuned deep & slow) if offline/unavailable.
 */
class ProphetVoiceController {
  private audioEl: HTMLAudioElement | null = null;
  private cache = new Map<string, string>(); // text -> data/object URL
  private listeners = new Set<VoiceListener>();
  private abortCtrl: AbortController | null = null;
  private muted = false;
  private volume = 0.85;
  private speechSpeed: SpeechSpeed = 'normal';
  private serverRateLimitedUntil = 0;
  private state: VoiceState = { activeId: null, loadingId: null };

  public getState(): VoiceState {
    return this.state;
  }

  public subscribe(listener: VoiceListener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(next: VoiceState): void {
    this.state = next;
    this.listeners.forEach((fn) => fn(next));
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stop();
    }
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
  }

  public getSpeechSpeed(): SpeechSpeed {
    return this.speechSpeed;
  }

  public setSpeechSpeed(speed: SpeechSpeed): void {
    this.speechSpeed = speed;
    if (this.audioEl) {
      this.audioEl.playbackRate = SPEECH_SPEED_RATES[speed].audioRate;
      if ('preservesPitch' in this.audioEl) {
        this.audioEl.preservesPitch = true;
      }
    }
  }

  public stop(): void {
    if (this.abortCtrl) {
      this.abortCtrl.abort();
      this.abortCtrl = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    if (this.state.activeId !== null || this.state.loadingId !== null) {
      this.emit({ activeId: null, loadingId: null });
    }
  }

  public async toggle(id: string, text: string, options?: SpeakOptions): Promise<void> {
    if (this.state.activeId === id || this.state.loadingId === id) {
      this.stop();
      return;
    }
    await this.speak(id, text, options);
  }

  public async speak(id: string, text: string, options?: SpeakOptions): Promise<void> {
    if (this.muted) return;
    const cleanedText = text.trim();
    if (!cleanedText) return;

    const language: LanguageCode = options?.language ?? 'he';
    this.stop();

    // For Arabic / English narration without pre-recorded audio assets, use browser SpeechSynthesis or graceful silent fallback
    if (language !== 'he') {
      this.playBrowserFallback(id, cleanedText, options);
      return;
    }

    // Instant replay from client cache
    const cachedUrl = this.cache.get(cleanedText);
    if (cachedUrl) {
      this.playAudioUrl(id, cachedUrl, undefined, options?.speed);
      return;
    }

    // Instant playback from pre-rendered studio audio library (works identically on GitHub Pages)
    const staticUrl = getStaticNarrationUrl(cleanedText);
    if (staticUrl) {
      this.playAudioUrl(
        id,
        staticUrl,
        () => {
          if (typeof window !== 'undefined' && isStaticNoBackendHost(window.location.hostname)) {
            this.playBrowserFallback(id, cleanedText, options);
          } else {
            void this.fetchDynamicTts(id, cleanedText, options);
          }
        },
        options?.speed,
      );
      return;
    }

    if (typeof window !== 'undefined' && isStaticNoBackendHost(window.location.hostname)) {
      this.playBrowserFallback(id, cleanedText, options);
      return;
    }

    await this.fetchDynamicTts(id, cleanedText, options);
  }

  private async fetchDynamicTts(
    id: string,
    cleanedText: string,
    options?: SpeakOptions,
  ): Promise<void> {
    if (Date.now() < this.serverRateLimitedUntil) {
      this.playBrowserFallback(id, cleanedText, options);
      return;
    }

    this.emit({ activeId: null, loadingId: id });
    const controller = new AbortController();
    this.abortCtrl = controller;

    try {
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanedText,
          language: options?.language ?? 'he',
          voiceProfile: options?.voiceProfile,
        }),
        signal: controller.signal,
      });
      if (resp.status === 429) {
        let retryAfterSec = 300;
        try {
          const errBody = (await resp.json()) as { retryAfterSec?: number };
          if (typeof errBody.retryAfterSec === 'number' && errBody.retryAfterSec > 0) {
            retryAfterSec = Math.min(errBody.retryAfterSec, 300);
          }
        } catch {
          // ignore non-JSON body
        }
        this.serverRateLimitedUntil = Date.now() + retryAfterSec * 1000;
        if (controller.signal.aborted) return;
        this.abortCtrl = null;
        this.playBrowserFallback(id, cleanedText, options);
        return;
      }
      if (!resp.ok) {
        throw new Error(`TTS HTTP ${resp.status}`);
      }
      const data = (await resp.json()) as { audioBase64?: string; mimeType?: string };
      if (controller.signal.aborted) return;
      if (!data.audioBase64) {
        throw new Error('No audio returned');
      }
      const mime = data.mimeType || 'audio/wav';
      const url = `data:${mime};base64,${data.audioBase64}`;
      this.cache.set(cleanedText, url);
      this.abortCtrl = null;
      this.playAudioUrl(id, url, undefined, options?.speed);
    } catch {
      if (controller.signal.aborted) return;
      this.abortCtrl = null;
      // Graceful browser SpeechSynthesis fallback (e.g., static GitHub Pages host or offline)
      this.playBrowserFallback(id, cleanedText, options);
    }
  }

  private playAudioUrl(
    id: string,
    url: string,
    onLoadError?: () => void,
    speedOverride?: SpeechSpeed,
  ): void {
    const audio = new Audio(url);
    const activeSpeed = speedOverride ?? this.speechSpeed;
    audio.volume = this.volume;
    audio.playbackRate = SPEECH_SPEED_RATES[activeSpeed].audioRate;
    if ('preservesPitch' in audio) {
      audio.preservesPitch = true;
    }
    this.audioEl = audio;
    this.emit({ activeId: id, loadingId: null });

    audio.onended = () => {
      if (this.audioEl === audio) {
        this.audioEl = null;
        this.emit({ activeId: null, loadingId: null });
      }
    };
    audio.onerror = () => {
      if (this.audioEl === audio) {
        this.audioEl = null;
        if (onLoadError) {
          onLoadError();
        } else {
          this.emit({ activeId: null, loadingId: null });
        }
      }
    };

    void audio.play().catch(() => {
      if (this.audioEl === audio) {
        this.audioEl = null;
        this.emit({ activeId: null, loadingId: null });
      }
    });
  }

  private playBrowserFallback(id: string, text: string, options?: SpeakOptions): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      options?.onSilentFallback?.();
      this.emit({ activeId: null, loadingId: null });
      return;
    }

    const language: LanguageCode = options?.language ?? 'he';
    const langTag = language === 'ar' ? 'ar-SA' : language === 'en' ? 'en-US' : 'he-IL';
    const langPrefix = language === 'ar' ? 'ar' : language === 'en' ? 'en' : 'he';

    try {
      window.speechSynthesis.cancel();
      const plain = language === 'he' ? stripNiqqud(text) : text;
      const voices = window.speechSynthesis.getVoices();
      const matchingVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix) && /male|asaf|avri|daniel|maged/i.test(v.name)) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));

      // If no voice is available for ar/en, fall back silently instead of speaking in the wrong accent
      if (language !== 'he' && voices.length > 0 && !matchingVoice) {
        options?.onSilentFallback?.();
        this.emit({ activeId: null, loadingId: null });
        return;
      }

      const activeSpeed = options?.speed ?? this.speechSpeed;
      const utter = new SpeechSynthesisUtterance(plain);
      utter.lang = langTag;
      utter.rate =
        language === 'he'
          ? SPEECH_SPEED_RATES[activeSpeed].synthRateHe
          : SPEECH_SPEED_RATES[activeSpeed].synthRateOther;
      utter.pitch = language === 'he' ? 0.78 : 0.92;
      utter.volume = this.volume;
      if (matchingVoice) utter.voice = matchingVoice;

      utter.onstart = () => this.emit({ activeId: id, loadingId: null });
      utter.onend = () => this.emit({ activeId: null, loadingId: null });
      utter.onerror = () => {
        options?.onSilentFallback?.();
        this.emit({ activeId: null, loadingId: null });
      };

      this.emit({ activeId: id, loadingId: null });
      window.speechSynthesis.speak(utter);
    } catch {
      options?.onSilentFallback?.();
      this.emit({ activeId: null, loadingId: null });
    }
  }
}

export const prophetVoice = new ProphetVoiceController();
