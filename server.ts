import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request } from 'express';
import { GoogleGenAI } from '@google/genai';
import {
  BackofficeOtpManager,
  SlidingWindowRateLimiter,
  sendBackofficeOtpEmail,
  verifyFirebaseGoogleIdToken,
  type SupportedOtpLanguage,
  type VerifiedGoogleIdentity,
} from './server/backofficeSecurity.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

function loadFirebaseProjectId(): string {
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    const raw = fs.readFileSync(configPath, 'utf8');
    const parsed = JSON.parse(raw) as { projectId?: string };
    return typeof parsed.projectId === 'string' ? parsed.projectId.trim() : '';
  } catch {
    return '';
  }
}

const FIREBASE_PROJECT_ID = loadFirebaseProjectId();
const otpManager = new BackofficeOtpManager(process.env.BACKOFFICE_SESSION_SECRET);
const ttsIpLimiter = new SlidingWindowRateLimiter(30, 60_000, 1000);
const otpIpLimiter = new SlidingWindowRateLimiter(20, 60_000, 1000);

function getClientIp(req: Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function maskEmailAddress(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return '***';
  if (local.length <= 2) return `${local[0] ?? '*'}*@${domain}`;
  return `${local[0]}${'*'.repeat(Math.min(5, local.length - 2))}${local[local.length - 1]}@${domain}`;
}

function normalizeOtpLanguage(raw: unknown): SupportedOtpLanguage {
  if (raw === 'ar' || raw === 'en' || raw === 'he') return raw;
  return 'he';
}

async function authenticateGoogleBearer(req: Request): Promise<VerifiedGoogleIdentity> {
  if (!FIREBASE_PROJECT_ID) {
    throw new Error('Firebase project configuration unavailable');
  }
  const authHeader = req.header('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    throw new Error('Missing authentication token');
  }
  const token = authHeader.slice(7).trim();
  return verifyFirebaseGoogleIdToken(token, FIREBASE_PROJECT_ID);
}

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
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));

// Baseline security headers (intentionally omitting X-Frame-Options for embedded preview compatibility)
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (req.path.startsWith('/api/')) {
    res.setHeader('Cache-Control', 'no-store');
  }
  next();
});

// ------------------------------------------------------------------
// Back Office 2FA — Email Verification Code (OTP) Endpoints
// ------------------------------------------------------------------
app.post('/api/backoffice/otp/request', async (req, res) => {
  const ipLimit = otpIpLimiter.check(`req:${getClientIp(req)}`);
  if (!ipLimit.allowed) {
    res.status(429).json({
      error: 'Too many requests. Please try again shortly.',
      code: 'rate_limited',
      retryAfterSec: ipLimit.retryAfterSec,
    });
    return;
  }

  let identity: VerifiedGoogleIdentity;
  try {
    identity = await authenticateGoogleBearer(req);
  } catch {
    res.status(401).json({
      error: 'Valid Google sign-in is required before requesting a verification code.',
      code: 'unauthorized',
    });
    return;
  }

  const language = normalizeOtpLanguage(req.body?.language);
  const issued = otpManager.issueCode(identity.uid, identity.email);
  if (!issued.ok) {
    res.status(issued.status).json({
      error:
        issued.code === 'locked_out'
          ? 'Too many incorrect attempts. Verification is temporarily paused.'
          : issued.code === 'cooldown'
            ? 'Please wait before requesting another verification code.'
            : 'Too many verification code requests. Please try again later.',
      code: issued.code,
      retryAfterSec: issued.retryAfterSec,
    });
    return;
  }

  try {
    const delivery = await sendBackofficeOtpEmail({
      toEmail: identity.email,
      code: issued.code,
      language,
      isProd: IS_PROD,
    });

    res.json({
      ok: true,
      maskedEmail: maskEmailAddress(identity.email),
      deliveryMode: delivery.deliveryMode,
      expiresInSec: issued.expiresInSec,
      resendCooldownSec: issued.resendCooldownSec,
      ...(delivery.previewCode && !IS_PROD ? { previewCode: delivery.previewCode } : {}),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg === 'EMAIL_DELIVERY_NOT_CONFIGURED') {
      res.status(503).json({
        error: 'Email delivery is not configured on the server. Set RESEND_API_KEY or SMTP credentials.',
        code: 'email_not_configured',
      });
      return;
    }
    console.warn('Back Office OTP email delivery failed:', msg);
    res.status(502).json({
      error: 'Unable to deliver verification email right now. Please try again shortly.',
      code: 'delivery_failed',
    });
  }
});

app.post('/api/backoffice/otp/verify', async (req, res) => {
  const ipLimit = otpIpLimiter.check(`ver:${getClientIp(req)}`);
  if (!ipLimit.allowed) {
    res.status(429).json({
      error: 'Too many verification attempts. Please try again shortly.',
      code: 'rate_limited',
      retryAfterSec: ipLimit.retryAfterSec,
    });
    return;
  }

  let identity: VerifiedGoogleIdentity;
  try {
    identity = await authenticateGoogleBearer(req);
  } catch {
    res.status(401).json({
      error: 'Valid Google sign-in is required to verify your code.',
      code: 'unauthorized',
    });
    return;
  }

  const rawCode = typeof req.body?.code === 'string' ? req.body.code : '';
  const result = otpManager.verifyCode(identity.uid, identity.email, rawCode);
  if (!result.ok) {
    const errorMessage =
      result.code === 'invalid_format'
        ? 'Enter a valid 6-digit numeric code.'
        : result.code === 'locked_out'
          ? 'Too many incorrect attempts. Please wait before requesting a new code.'
          : result.code === 'expired_or_missing'
            ? 'Verification code expired or not found. Please request a new code.'
            : 'Incorrect verification code.';
    res.status(result.status).json({
      error: errorMessage,
      code: result.code,
      attemptsRemaining: result.attemptsRemaining,
      retryAfterSec: result.retryAfterSec,
    });
    return;
  }

  res.json({
    ok: true,
    sessionToken: result.sessionToken,
    expiresAtMs: result.expiresAtMs,
  });
});

app.get('/api/backoffice/otp/status', async (req, res) => {
  let identity: VerifiedGoogleIdentity;
  try {
    identity = await authenticateGoogleBearer(req);
  } catch {
    res.status(401).json({ verified: false });
    return;
  }

  const sessionToken = req.header('x-backoffice-otp-token') || '';
  const validation = otpManager.validateSessionToken(sessionToken, identity.uid, identity.email);
  res.json(validation.valid ? { verified: true, expiresAtMs: validation.expiresAtMs } : { verified: false });
});

app.post('/api/backoffice/otp/logout', async (req, res) => {
  const sessionToken = req.header('x-backoffice-otp-token') || '';
  let uid: string | undefined;
  try {
    const identity = await authenticateGoogleBearer(req);
    uid = identity.uid;
  } catch {
    // Allow best-effort revocation if token already expired on client sign-out
  }
  if (sessionToken) {
    otpManager.revokeSessionToken(sessionToken, uid);
  }
  res.json({ ok: true });
});

// ------------------------------------------------------------------
// Hebrew Narration TTS Proxy
// ------------------------------------------------------------------
app.post('/api/tts', async (req, res) => {
  const ipLimit = ttsIpLimiter.check(getClientIp(req));
  if (!ipLimit.allowed) {
    res.status(429).json({
      error: 'TTS request limit reached; using browser narration fallback',
      code: 'rate_limit',
      retryAfterSec: ipLimit.retryAfterSec,
      fallback: true,
    });
    return;
  }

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
      error: 'TTS temporarily unavailable',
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
