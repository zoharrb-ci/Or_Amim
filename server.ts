import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Dedicated v1beta client for Gemini 3.8 TTS
const audioAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Simple bounded in-memory cache of synthesized WAV clips
const ttsCache = new Map<string, string>();
const MAX_CACHE_ENTRIES = 120;
let ttsCooldownUntil = 0;
let lastCooldownLogAt = 0;

function parseRateLimitError(err: unknown): {
  isRateLimit: boolean;
  retryAfterSec: number;
  message: string;
} {
  const message = err instanceof Error ? err.message : String(err ?? 'TTS generation failed');
  const status =
    typeof err === 'object' && err !== null && 'status' in err
      ? Number((err as { status?: unknown }).status)
      : NaN;
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  const isRateLimit =
    status === 429 ||
    code === 'too_many_requests' ||
    /rate limit|429|too_many_requests|quota/i.test(message);

  // Parse retry hints like "Please retry in 10h38m31s" or "retry in 45s", capped to 5 min
  // so upgrading the API tier recovers promptly without a long lockout.
  let retryAfterSec = 300;
  const match = message.match(/retry in\s+(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/i);
  if (match && (match[1] || match[2] || match[3])) {
    const parsed =
      Number(match[1] || 0) * 3600 + Number(match[2] || 0) * 60 + Number(match[3] || 0);
    if (parsed > 0) {
      retryAfterSec = Math.min(parsed, 300);
    }
  }
  return { isRateLimit, retryAfterSec, message };
}

const app = express();
app.use(express.json({ limit: '16kb' }));

app.post('/api/tts', async (req, res) => {
  try {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'Missing text to narrate' });
      return;
    }
    const text = rawText.slice(0, 900);

    const cacheKey = crypto.createHash('sha256').update(`v2-brisk:${text}`).digest('hex');
    const cached = ttsCache.get(cacheKey);
    if (cached) {
      res.json({ audioBase64: cached, mimeType: 'audio/wav', cached: true });
      return;
    }

    if (!audioAi) {
      res.status(503).json({ error: 'TTS service not configured', fallback: true });
      return;
    }

    const now = Date.now();
    if (now < ttsCooldownUntil) {
      const retryAfterSec = Math.max(1, Math.ceil((ttsCooldownUntil - now) / 1000));
      res.status(429).json({
        error: 'TTS daily quota reached; using browser narration fallback',
        code: 'rate_limit',
        retryAfterSec,
        fallback: true,
      });
      return;
    }

    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text,
          annotations: [
            {
              type: 'speech_metadata',
              style:
                'Warm, deep, soft, gentle elderly prophet voice speaking kindly in Hebrew at a natural, slightly brisk and lively storytelling pace (not slow or dragging) to elementary school children (ages 8-12). Clear, comforting, engaging tone.',
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: 'he-IL',
            voice: 'Charon',
          },
        ],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      res.status(502).json({ error: 'Empty audio response from TTS model', fallback: true });
      return;
    }

    if (ttsCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = ttsCache.keys().next().value;
      if (oldestKey) ttsCache.delete(oldestKey);
    }
    ttsCache.set(cacheKey, audio.data);

    res.json({
      audioBase64: audio.data,
      mimeType: audio.mime_type || 'audio/wav',
      cached: false,
    });
  } catch (err) {
    const parsed = parseRateLimitError(err);
    if (parsed.isRateLimit) {
      ttsCooldownUntil = Date.now() + parsed.retryAfterSec * 1000;
      if (Date.now() - lastCooldownLogAt > 60_000) {
        lastCooldownLogAt = Date.now();
        console.warn(
          `TTS rate limit reached; switching to client fallback for ${parsed.retryAfterSec}s.`,
        );
      }
      res.status(429).json({
        error: 'TTS daily quota reached; using browser narration fallback',
        code: 'rate_limit',
        retryAfterSec: parsed.retryAfterSec,
        fallback: true,
      });
      return;
    }

    console.warn('TTS unavailable:', parsed.message);
    res.status(502).json({
      error: parsed.message,
      fallback: true,
    });
  }
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('/{*splat}', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

void startServer();
