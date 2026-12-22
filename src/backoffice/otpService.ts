import type { User } from 'firebase/auth';
import type { LanguageCode } from '../types';

export interface OtpRequestResponse {
  ok: true;
  maskedEmail: string;
  deliveryMode: 'resend' | 'smtp' | 'preview_setup';
  expiresInSec: number;
  resendCooldownSec: number;
  previewCode?: string;
}

export interface OtpVerifyResponse {
  ok: true;
  sessionToken: string;
  expiresAtMs: number;
}

export interface OtpStatusResponse {
  verified: boolean;
  expiresAtMs?: number;
}

export class OtpApiError extends Error {
  status: number;
  code: string;
  retryAfterSec?: number;
  attemptsRemaining?: number;

  constructor(
    message: string,
    opts: { status: number; code?: string; retryAfterSec?: number; attemptsRemaining?: number },
  ) {
    super(message);
    this.name = 'OtpApiError';
    this.status = opts.status;
    this.code = opts.code ?? 'error';
    this.retryAfterSec = opts.retryAfterSec;
    this.attemptsRemaining = opts.attemptsRemaining;
  }
}

async function getBearerHeader(user: User): Promise<string> {
  const token = await user.getIdToken();
  return `Bearer ${token}`;
}

export async function requestBackofficeOtp(
  user: User,
  language: LanguageCode,
): Promise<OtpRequestResponse> {
  const authHeader = await getBearerHeader(user);
  const resp = await fetch('/api/backoffice/otp/request', {
    method: 'POST',
    headers: {
      Authorization: authHeader,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ language }),
  });

  const data = (await resp.json().catch(() => ({}))) as {
    error?: string;
    code?: string;
    retryAfterSec?: number;
    maskedEmail?: string;
    deliveryMode?: 'resend' | 'smtp' | 'preview_setup';
    expiresInSec?: number;
    resendCooldownSec?: number;
    previewCode?: string;
  };

  if (!resp.ok || !data.deliveryMode || !data.maskedEmail) {
    throw new OtpApiError(data.error || 'Failed to send verification code', {
      status: resp.status,
      code: data.code,
      retryAfterSec: data.retryAfterSec,
    });
  }

  return {
    ok: true,
    maskedEmail: data.maskedEmail,
    deliveryMode: data.deliveryMode,
    expiresInSec: data.expiresInSec ?? 300,
    resendCooldownSec: data.resendCooldownSec ?? 45,
    previewCode: data.previewCode,
  };
}

export async function verifyBackofficeOtp(
  user: User,
  code: string,
): Promise<OtpVerifyResponse> {
  const authHeader = await getBearerHeader(user);
  const resp = await fetch('/api/backoffice/otp/verify', {
    method: 'POST',
    headers: {
      Authorization: authHeader,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ code: code.trim() }),
  });

  const data = (await resp.json().catch(() => ({}))) as {
    error?: string;
    code?: string;
    retryAfterSec?: number;
    attemptsRemaining?: number;
    sessionToken?: string;
    expiresAtMs?: number;
  };

  if (!resp.ok || !data.sessionToken) {
    throw new OtpApiError(data.error || 'Verification failed', {
      status: resp.status,
      code: data.code,
      retryAfterSec: data.retryAfterSec,
      attemptsRemaining: data.attemptsRemaining,
    });
  }

  return {
    ok: true,
    sessionToken: data.sessionToken,
    expiresAtMs: data.expiresAtMs ?? Date.now() + 2 * 60 * 60 * 1000,
  };
}

export async function checkBackofficeOtpStatus(
  user: User,
  sessionToken: string,
): Promise<OtpStatusResponse> {
  const authHeader = await getBearerHeader(user);
  const resp = await fetch('/api/backoffice/otp/status', {
    method: 'GET',
    headers: {
      Authorization: authHeader,
      'X-Backoffice-OTP-Token': sessionToken,
    },
  });

  if (!resp.ok) {
    return { verified: false };
  }
  const data = (await resp.json().catch(() => ({}))) as OtpStatusResponse;
  return { verified: Boolean(data.verified), expiresAtMs: data.expiresAtMs };
}

export async function logoutBackofficeOtp(
  user: User | null,
  sessionToken: string | null,
): Promise<void> {
  if (!sessionToken) return;
  try {
    const headers: Record<string, string> = {
      'X-Backoffice-OTP-Token': sessionToken,
    };
    if (user) {
      headers.Authorization = await getBearerHeader(user);
    }
    await fetch('/api/backoffice/otp/logout', {
      method: 'POST',
      headers,
    });
  } catch {
    // Best-effort revocation on sign-out
  }
}
