import crypto from 'node:crypto';
import nodemailer from 'nodemailer';

export type SupportedOtpLanguage = 'he' | 'ar' | 'en';

export interface VerifiedGoogleIdentity {
  uid: string;
  email: string;
  name: string;
  authTimeSec: number;
}

interface OtpRecord {
  email: string;
  salt: string;
  hash: Buffer;
  expiresAt: number;
  issuedAt: number;
  attempts: number;
}

interface ActiveOtpSession {
  uid: string;
  email: string;
  expiresAt: number;
}

export class SlidingWindowRateLimiter {
  private readonly buckets = new Map<string, number[]>();
  private readonly maxEntries: number;
  private readonly windowMs: number;
  private readonly maxRequests: number;

  constructor(maxRequests: number, windowMs: number, maxEntries = 1000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.maxEntries = maxEntries;
  }

  check(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
    const cutoff = now - this.windowMs;
    const existing = this.buckets.get(key) ?? [];
    const recent = existing.filter((ts) => ts > cutoff);

    if (recent.length >= this.maxRequests) {
      const oldest = recent[0] ?? now;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000));
      this.buckets.set(key, recent);
      return { allowed: false, retryAfterSec };
    }

    recent.push(now);
    if (!this.buckets.has(key) && this.buckets.size >= this.maxEntries) {
      const firstKey = this.buckets.keys().next().value;
      if (firstKey) this.buckets.delete(firstKey);
    }
    this.buckets.set(key, recent);
    return { allowed: true, retryAfterSec: 0 };
  }
}

const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts: Record<string, string> = {};
let cachedCertsExpiresAt = 0;

async function fetchGooglePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && cachedCertsExpiresAt > now && Object.keys(cachedCerts).length > 0) {
    return cachedCerts;
  }

  const response = await fetch(GOOGLE_CERTS_URL, {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error('Unable to fetch Google token verification certificates');
  }

  const certs = (await response.json()) as Record<string, string>;
  const cacheControl = response.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = maxAgeMatch ? Math.max(300, Math.min(86400, Number(maxAgeMatch[1]))) : 3600;

  cachedCerts = certs;
  cachedCertsExpiresAt = now + maxAgeSec * 1000;
  return certs;
}

function decodeBase64UrlJson<T>(segment: string): T | null {
  try {
    const json = Buffer.from(segment, 'base64url').toString('utf8');
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

export async function verifyFirebaseGoogleIdToken(
  idToken: string,
  expectedProjectId: string,
): Promise<VerifiedGoogleIdentity> {
  if (!idToken || typeof idToken !== 'string' || idToken.length > 8192) {
    throw new Error('Invalid authentication token');
  }

  const parts = idToken.split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed authentication token');
  }

  const [headerSeg, payloadSeg, sigSeg] = parts;
  const header = decodeBase64UrlJson<{ alg?: string; kid?: string }>(headerSeg);
  const payload = decodeBase64UrlJson<{
    aud?: string;
    iss?: string;
    sub?: string;
    exp?: number;
    iat?: number;
    auth_time?: number;
    email?: string;
    email_verified?: boolean;
    name?: string;
    firebase?: { sign_in_provider?: string };
  }>(payloadSeg);

  if (!header || !payload || header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid) {
    throw new Error('Unsupported authentication token header');
  }

  let certs = await fetchGooglePublicCerts(false);
  let certPem = certs[header.kid];
  if (!certPem) {
    certs = await fetchGooglePublicCerts(true);
    certPem = certs[header.kid];
  }
  if (!certPem) {
    throw new Error('Signing certificate not recognized');
  }

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerSeg}.${payloadSeg}`);
  verifier.end();
  const signatureValid = verifier.verify(certPem, Buffer.from(sigSeg, 'base64url'));
  if (!signatureValid) {
    throw new Error('Token signature verification failed');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIssuer = `https://securetoken.google.com/${expectedProjectId}`;

  if (payload.aud !== expectedProjectId || payload.iss !== expectedIssuer) {
    throw new Error('Token audience or issuer mismatch');
  }
  if (typeof payload.sub !== 'string' || payload.sub.trim().length === 0 || payload.sub.length > 128) {
    throw new Error('Invalid token subject');
  }
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec) {
    throw new Error('Authentication token expired');
  }
  if (typeof payload.iat !== 'number' || payload.iat > nowSec + 300) {
    throw new Error('Invalid token issue time');
  }
  if (payload.email_verified !== true || typeof payload.email !== 'string' || !payload.email.includes('@')) {
    throw new Error('Verified Google email is required');
  }
  if (payload.firebase?.sign_in_provider !== 'google.com') {
    throw new Error('Google sign-in provider is required for Back Office access');
  }

  return {
    uid: payload.sub,
    email: payload.email.trim().toLowerCase(),
    name: typeof payload.name === 'string' && payload.name.trim() ? payload.name.trim() : payload.email,
    authTimeSec: typeof payload.auth_time === 'number' ? payload.auth_time : nowSec,
  };
}

export class BackofficeOtpManager {
  private readonly otpStore = new Map<string, OtpRecord>();
  private readonly lockoutUntil = new Map<string, number>();
  private readonly requestHistory = new Map<string, number[]>();
  private readonly activeSessions = new Map<string, ActiveOtpSession>();
  private readonly sessionSecret: Buffer;

  static readonly OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
  static readonly RESEND_COOLDOWN_MS = 45 * 1000; // 45 seconds
  static readonly MAX_REQUESTS_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
  static readonly MAX_REQUESTS_PER_WINDOW = 5;
  static readonly MAX_VERIFY_ATTEMPTS = 5;
  static readonly LOCKOUT_MS = 5 * 60 * 1000; // 5 minutes after 5 wrong tries
  static readonly SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
  private static readonly MAX_MAP_SIZE = 500;

  constructor(secretMaterial?: string) {
    this.sessionSecret = secretMaterial
      ? crypto.createHash('sha256').update(secretMaterial).digest()
      : crypto.randomBytes(32);
  }

  private pruneExpired(now: number): void {
    for (const [uid, rec] of this.otpStore.entries()) {
      if (rec.expiresAt <= now) this.otpStore.delete(uid);
    }
    for (const [uid, until] of this.lockoutUntil.entries()) {
      if (until <= now) this.lockoutUntil.delete(uid);
    }
    for (const [jti, session] of this.activeSessions.entries()) {
      if (session.expiresAt <= now) this.activeSessions.delete(jti);
    }
  }

  issueCode(
    uid: string,
    email: string,
    now = Date.now(),
  ):
    | { ok: true; code: string; expiresInSec: number; resendCooldownSec: number }
    | { ok: false; status: number; code: 'locked_out' | 'cooldown' | 'rate_limited'; retryAfterSec: number } {
    this.pruneExpired(now);
    const normalizedEmail = email.trim().toLowerCase();

    const lockedUntil = this.lockoutUntil.get(uid) ?? 0;
    if (lockedUntil > now) {
      return {
        ok: false,
        status: 429,
        code: 'locked_out',
        retryAfterSec: Math.max(1, Math.ceil((lockedUntil - now) / 1000)),
      };
    }

    const existing = this.otpStore.get(uid);
    if (existing && now - existing.issuedAt < BackofficeOtpManager.RESEND_COOLDOWN_MS) {
      const retryAfterSec = Math.max(
        1,
        Math.ceil((existing.issuedAt + BackofficeOtpManager.RESEND_COOLDOWN_MS - now) / 1000),
      );
      return {
        ok: false,
        status: 429,
        code: 'cooldown',
        retryAfterSec,
      };
    }

    const cutoff = now - BackofficeOtpManager.MAX_REQUESTS_WINDOW_MS;
    const history = (this.requestHistory.get(uid) ?? []).filter((ts) => ts > cutoff);
    if (history.length >= BackofficeOtpManager.MAX_REQUESTS_PER_WINDOW) {
      const retryAfterSec = Math.max(
        1,
        Math.ceil((history[0] + BackofficeOtpManager.MAX_REQUESTS_WINDOW_MS - now) / 1000),
      );
      this.requestHistory.set(uid, history);
      return {
        ok: false,
        status: 429,
        code: 'rate_limited',
        retryAfterSec,
      };
    }

    history.push(now);
    this.requestHistory.set(uid, history);

    const code = String(crypto.randomInt(100000, 1000000));
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(code, salt, 32);

    if (this.otpStore.size >= BackofficeOtpManager.MAX_MAP_SIZE) {
      const oldestKey = this.otpStore.keys().next().value;
      if (oldestKey) this.otpStore.delete(oldestKey);
    }

    this.otpStore.set(uid, {
      email: normalizedEmail,
      salt,
      hash,
      expiresAt: now + BackofficeOtpManager.OTP_TTL_MS,
      issuedAt: now,
      attempts: 0,
    });

    return {
      ok: true,
      code,
      expiresInSec: Math.floor(BackofficeOtpManager.OTP_TTL_MS / 1000),
      resendCooldownSec: Math.floor(BackofficeOtpManager.RESEND_COOLDOWN_MS / 1000),
    };
  }

  verifyCode(
    uid: string,
    email: string,
    rawCode: string,
    now = Date.now(),
  ):
    | { ok: true; sessionToken: string; expiresAtMs: number }
    | {
        ok: false;
        status: number;
        code: 'invalid_format' | 'locked_out' | 'expired_or_missing' | 'invalid_code';
        attemptsRemaining?: number;
        retryAfterSec?: number;
      } {
    this.pruneExpired(now);
    const normalizedEmail = email.trim().toLowerCase();

    const lockedUntil = this.lockoutUntil.get(uid) ?? 0;
    if (lockedUntil > now) {
      return {
        ok: false,
        status: 429,
        code: 'locked_out',
        retryAfterSec: Math.max(1, Math.ceil((lockedUntil - now) / 1000)),
      };
    }

    const cleaned = typeof rawCode === 'string' ? rawCode.replace(/\s+/g, '') : '';
    if (!/^\d{6}$/.test(cleaned)) {
      return { ok: false, status: 400, code: 'invalid_format' };
    }

    const record = this.otpStore.get(uid);
    if (!record || record.email !== normalizedEmail || record.expiresAt <= now) {
      this.otpStore.delete(uid);
      return { ok: false, status: 400, code: 'expired_or_missing' };
    }

    record.attempts += 1;
    const candidateHash = crypto.scryptSync(cleaned, record.salt, 32);
    const matched =
      candidateHash.length === record.hash.length &&
      crypto.timingSafeEqual(candidateHash, record.hash);

    if (!matched) {
      const remaining = Math.max(0, BackofficeOtpManager.MAX_VERIFY_ATTEMPTS - record.attempts);
      if (remaining === 0) {
        this.otpStore.delete(uid);
        this.lockoutUntil.set(uid, now + BackofficeOtpManager.LOCKOUT_MS);
        return {
          ok: false,
          status: 429,
          code: 'locked_out',
          attemptsRemaining: 0,
          retryAfterSec: Math.floor(BackofficeOtpManager.LOCKOUT_MS / 1000),
        };
      }
      return {
        ok: false,
        status: 401,
        code: 'invalid_code',
        attemptsRemaining: remaining,
      };
    }

    // Single-use OTP: invalidate immediately on match
    this.otpStore.delete(uid);
    const jti = crypto.randomBytes(18).toString('base64url');
    const expiresAt = now + BackofficeOtpManager.SESSION_TTL_MS;

    if (this.activeSessions.size >= BackofficeOtpManager.MAX_MAP_SIZE) {
      const oldestJti = this.activeSessions.keys().next().value;
      if (oldestJti) this.activeSessions.delete(oldestJti);
    }
    this.activeSessions.set(jti, { uid, email: normalizedEmail, expiresAt });

    const sessionToken = this.signSessionToken({ jti, uid, email: normalizedEmail, exp: expiresAt });
    return { ok: true, sessionToken, expiresAtMs: expiresAt };
  }

  private signSessionToken(payload: { jti: string; uid: string; email: string; exp: number }): string {
    const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
    const sig = crypto
      .createHmac('sha256', this.sessionSecret)
      .update(encoded)
      .digest('base64url');
    return `${encoded}.${sig}`;
  }

  private parseAndVerifyToken(
    token: string,
  ): { jti: string; uid: string; email: string; exp: number } | null {
    if (!token || typeof token !== 'string' || token.length > 2048) return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encoded, sig] = parts;
    const expectedSig = crypto
      .createHmac('sha256', this.sessionSecret)
      .update(encoded)
      .digest('base64url');
    const sigBuf = Buffer.from(sig, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }
    const parsed = decodeBase64UrlJson<{ jti?: string; uid?: string; email?: string; exp?: number }>(
      encoded,
    );
    if (
      !parsed ||
      typeof parsed.jti !== 'string' ||
      typeof parsed.uid !== 'string' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    return { jti: parsed.jti, uid: parsed.uid, email: parsed.email, exp: parsed.exp };
  }

  validateSessionToken(
    token: string,
    expectedUid: string,
    expectedEmail: string,
    now = Date.now(),
  ): { valid: boolean; expiresAtMs?: number } {
    this.pruneExpired(now);
    const parsed = this.parseAndVerifyToken(token);
    if (!parsed) return { valid: false };
    const normalizedEmail = expectedEmail.trim().toLowerCase();
    if (parsed.uid !== expectedUid || parsed.email !== normalizedEmail || parsed.exp <= now) {
      return { valid: false };
    }
    const session = this.activeSessions.get(parsed.jti);
    if (!session || session.uid !== expectedUid || session.email !== normalizedEmail || session.expiresAt <= now) {
      return { valid: false };
    }
    return { valid: true, expiresAtMs: session.expiresAt };
  }

  revokeSessionToken(token: string, expectedUid?: string): void {
    const parsed = this.parseAndVerifyToken(token);
    if (!parsed) return;
    if (expectedUid && parsed.uid !== expectedUid) return;
    this.activeSessions.delete(parsed.jti);
  }
}

export interface OtpEmailDeliveryResult {
  deliveryMode: 'resend' | 'smtp' | 'preview_setup';
  previewCode?: string;
}

function buildOtpEmailContent(code: string, language: SupportedOtpLanguage) {
  if (language === 'ar') {
    return {
      subject: `رمز التحقق للدخول إلى لوحة الإدارة — نور الأمم (${code})`,
      text: `رمز التحقق الخاص بك للوصول إلى لوحة إدارة المحتوى (نور الأمم): ${code}\n\nالرمز صالح لمدة 5 دقائق فقط للاستخدام لمرة واحدة. إذا لم تطلب هذا الرمز، يمكنك تجاهل الرسالة.`,
      html: `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#0d1523;color:#f5efe6;border-radius:14px;">
        <h2 style="margin:0 0 12px;color:#fbbf24;">نور الأمم · رمز التحقق للمحررين</h2>
        <p style="font-size:14px;line-height:1.7;color:#e7e5e4;">لإتمام الدخول الآمن إلى لوحة إدارة المحتوى، أدخل الرمز التالي المكوّن من 6 أرقام:</p>
        <div style="margin:20px 0;padding:16px;text-align:center;font-size:30px;font-weight:700;letter-spacing:8px;background:#162238;color:#fde68a;border-radius:10px;font-family:monospace;">${code}</div>
        <p style="font-size:12px;color:#a8a29e;">الرمز صالح لمدة 5 دقائق فقط وللاستخدام مرة واحدة. إذا لم تطلب هذا الرمز، تجاهل الرسالة.</p>
      </div>`,
    };
  }
  if (language === 'en') {
    return {
      subject: `Or Amim Back Office Verification Code (${code})`,
      text: `Your one-time verification code for the Or Amim International Back Office is: ${code}\n\nThis code expires in 5 minutes. If you did not request this login, you may safely ignore this message.`,
      html: `<div dir="ltr" style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#0d1523;color:#f5efe6;border-radius:14px;">
        <h2 style="margin:0 0 12px;color:#fbbf24;">Or Amim · Editor Verification Code</h2>
        <p style="font-size:14px;line-height:1.7;color:#e7e5e4;">Enter this one-time 6-digit verification code to complete your Back Office sign-in:</p>
        <div style="margin:20px 0;padding:16px;text-align:center;font-size:30px;font-weight:700;letter-spacing:8px;background:#162238;color:#fde68a;border-radius:10px;font-family:monospace;">${code}</div>
        <p style="font-size:12px;color:#a8a29e;">Valid for 5 minutes (single use). If you did not request this code, you can ignore this email.</p>
      </div>`,
    };
  }
  return {
    subject: `קוד אימות לכניסת עורכים — אור עמים (${code})`,
    text: `קוד האימות החד־פעמי שלך לכניסה למערכת ניהול התוכן (אור עמים): ${code}\n\nהקוד תקף ל־5 דקות בלבד. אם לא ביקשת להתחבר, ניתן להתעלם מהודעה זו.`,
    html: `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#0d1523;color:#f5efe6;border-radius:14px;">
      <h2 style="margin:0 0 12px;color:#fbbf24;">אור עמים · קוד אימות לכניסת עורכים</h2>
      <p style="font-size:14px;line-height:1.7;color:#e7e5e4;">להשלמת הכניסה המאובטחת למערכת העריכה, הזינו את הקוד החד־פעמי בן 6 הספרות:</p>
      <div style="margin:20px 0;padding:16px;text-align:center;font-size:30px;font-weight:700;letter-spacing:8px;background:#162238;color:#fde68a;border-radius:10px;font-family:monospace;">${code}</div>
      <p style="font-size:12px;color:#a8a29e;">הקוד תקף ל־5 דקות בלבד ולשימוש חד־פעמי. אם לא ביקשתם להתחבר, ניתן להתעלם מהודעה זו.</p>
    </div>`,
  };
}

export async function sendBackofficeOtpEmail(params: {
  toEmail: string;
  code: string;
  language: SupportedOtpLanguage;
  isProd: boolean;
}): Promise<OtpEmailDeliveryResult> {
  const { toEmail, code, language, isProd } = params;
  const content = buildOtpEmailContent(code, language);
  const fromEmail = process.env.OTP_FROM_EMAIL?.trim() || 'Or Amim Back Office <onboarding@resend.dev>';

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: content.subject,
        text: content.text,
        html: content.html,
      }),
    });
    if (!resp.ok) {
      throw new Error(`Email provider rejected delivery (HTTP ${resp.status})`);
    }
    return { deliveryMode: 'resend' };
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT) || 587;

  if (smtpHost && smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
    await transporter.sendMail({
      from: process.env.OTP_FROM_EMAIL?.trim() || smtpUser,
      to: toEmail,
      subject: content.subject,
      text: content.text,
      html: content.html,
    });
    return { deliveryMode: 'smtp' };
  }

  if (isProd) {
    throw new Error('EMAIL_DELIVERY_NOT_CONFIGURED');
  }

  return {
    deliveryMode: 'preview_setup',
    previewCode: code,
  };
}
