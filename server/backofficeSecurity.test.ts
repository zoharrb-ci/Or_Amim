import { describe, expect, it } from 'vitest';
import { BackofficeOtpManager, SlidingWindowRateLimiter } from './backofficeSecurity';

describe('BackofficeOtpManager security invariants', () => {
  it('issues 6-digit codes, validates single-use match, rejects replay, and binds HMAC session tokens to uid+email', () => {
    const manager = new BackofficeOtpManager('unit-test-secret-material');
    const t0 = 1_700_000_000_000;

    const issued = manager.issueCode('uid_editor_1', 'Editor@Example.com', t0);
    expect(issued.ok).toBe(true);
    if (!issued.ok) return;
    expect(issued.code).toMatch(/^\d{6}$/);

    // Resend cooldown enforced immediately
    const tooSoon = manager.issueCode('uid_editor_1', 'editor@example.com', t0 + 5_000);
    expect(tooSoon.ok).toBe(false);
    if (!tooSoon.ok) {
      expect(tooSoon.code).toBe('cooldown');
    }

    // Wrong code fails and decrements remaining attempts
    const wrong = manager.verifyCode('uid_editor_1', 'editor@example.com', '000000', t0 + 10_000);
    if (issued.code !== '000000') {
      expect(wrong.ok).toBe(false);
      if (!wrong.ok) {
        expect(wrong.code).toBe('invalid_code');
        expect(wrong.attemptsRemaining).toBe(4);
      }
    }

    // Correct code succeeds and issues HMAC-signed session token
    const verified = manager.verifyCode('uid_editor_1', 'editor@example.com', issued.code, t0 + 15_000);
    expect(verified.ok).toBe(true);
    if (!verified.ok) return;

    // Single-use: replaying the same code immediately fails
    const replay = manager.verifyCode('uid_editor_1', 'editor@example.com', issued.code, t0 + 16_000);
    expect(replay.ok).toBe(false);
    if (!replay.ok) {
      expect(replay.code).toBe('expired_or_missing');
    }

    // Session token valid for matching uid+email, rejected for tampered token or other user
    expect(
      manager.validateSessionToken(verified.sessionToken, 'uid_editor_1', 'editor@example.com', t0 + 20_000).valid,
    ).toBe(true);
    expect(
      manager.validateSessionToken(verified.sessionToken, 'uid_other', 'editor@example.com', t0 + 20_000).valid,
    ).toBe(false);
    expect(
      manager.validateSessionToken(`${verified.sessionToken}tamper`, 'uid_editor_1', 'editor@example.com', t0 + 20_000)
        .valid,
    ).toBe(false);

    // Server-side logout revokes session immediately
    manager.revokeSessionToken(verified.sessionToken, 'uid_editor_1');
    expect(
      manager.validateSessionToken(verified.sessionToken, 'uid_editor_1', 'editor@example.com', t0 + 21_000).valid,
    ).toBe(false);
  });

  it('locks out an account after 5 wrong OTP guesses and blocks new codes during lockout', () => {
    const manager = new BackofficeOtpManager('unit-test-secret-lockout');
    const t0 = 1_700_000_000_000;
    const issued = manager.issueCode('uid_editor_2', 'tester@example.com', t0);
    expect(issued.ok).toBe(true);
    if (!issued.ok) return;

    const wrongCode = issued.code === '123456' ? '654321' : '123456';
    for (let i = 0; i < 4; i += 1) {
      const attempt = manager.verifyCode('uid_editor_2', 'tester@example.com', wrongCode, t0 + 1000 + i);
      expect(attempt.ok).toBe(false);
      if (!attempt.ok) expect(attempt.code).toBe('invalid_code');
    }

    const fifth = manager.verifyCode('uid_editor_2', 'tester@example.com', wrongCode, t0 + 2000);
    expect(fifth.ok).toBe(false);
    if (!fifth.ok) expect(fifth.code).toBe('locked_out');

    const blockedRequest = manager.issueCode('uid_editor_2', 'tester@example.com', t0 + 3000);
    expect(blockedRequest.ok).toBe(false);
    if (!blockedRequest.ok) expect(blockedRequest.code).toBe('locked_out');
  });

  it('throttles excessive requests via SlidingWindowRateLimiter', () => {
    const limiter = new SlidingWindowRateLimiter(3, 60_000, 10);
    const t0 = 1_700_000_000_000;
    expect(limiter.check('127.0.0.1', t0).allowed).toBe(true);
    expect(limiter.check('127.0.0.1', t0 + 100).allowed).toBe(true);
    expect(limiter.check('127.0.0.1', t0 + 200).allowed).toBe(true);
    const fourth = limiter.check('127.0.0.1', t0 + 300);
    expect(fourth.allowed).toBe(false);
    expect(fourth.retryAfterSec).toBeGreaterThan(0);
    // Recovers after window expires
    expect(limiter.check('127.0.0.1', t0 + 61_000).allowed).toBe(true);
  });
});
