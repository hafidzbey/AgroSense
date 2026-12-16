import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword, signUserToken, verifyUserToken, generateIngestApiKey } from '../src/server/auth.ts';
import { validateTelemetryInput, deriveHarvestStatus } from '../src/server/telemetryService.ts';

const validTelemetry = {
  harvestScore: 82, waterFlowL: 120.5, powerTotalKwh: 9.4, indoorTempC: 24.2,
  airMoisturePct: 71, lightLevelHours: 12.5, ecLevelMs: 2.1, growthRate: 3.4, airCo2Ppm: 920,
};

describe('auth core (AgroSense)', () => {
  it('hashes and verifies passwords', () => {
    const h = hashPassword('farmer-pass-123');
    expect(verifyPassword('farmer-pass-123', h)).toBe(true);
    expect(verifyPassword('nope', h)).toBe(false);
  });

  it('round-trips a user JWT and rejects garbage tokens', () => {
    // signUserToken maps user.id into the `sub` claim
    const token = signUserToken({ id: 42, email: 'a@b.co', name: 'A', role: 'owner' });
    expect(verifyUserToken(token)?.sub).toBe(42);
    expect(verifyUserToken('not-a-token')).toBeNull();
  });

  it('generates distinct ingest API keys', () => {
    expect(generateIngestApiKey().rawKey).not.toBe(generateIngestApiKey().rawKey);
  });
});

describe('telemetry validation (AgroSense)', () => {
  it('accepts a complete, in-range payload', () => {
    const r = validateTelemetryInput(validTelemetry);
    expect(r.valid).toBe(true);
    expect(r.data?.harvestScore).toBe(82);
  });

  it('rejects missing, out-of-range, and malformed fields', () => {
    const { harvestScore, ...incomplete } = validTelemetry;
    expect(validateTelemetryInput(incomplete).valid).toBe(false);
    const over = { ...validTelemetry, harvestScore: 101 };
    expect(validateTelemetryInput(over).error).toContain('harvestScore');
    expect(validateTelemetryInput('not-an-object').valid).toBe(false);
    expect(validateTelemetryInput([1, 2, 3]).valid).toBe(false);
  });

  it('rejects a malformed recordedAt date', () => {
    expect(validateTelemetryInput({ ...validTelemetry, recordedAt: 'yesterday' }).valid).toBe(false);
  });

  it('maps harvest score to growth status at boundaries', () => {
    expect(deriveHarvestStatus(90)).toBe('Optimal Growth');
    expect(deriveHarvestStatus(85)).toBe('Optimal Growth');
    expect(deriveHarvestStatus(84)).toBe('Good Growth');
    expect(deriveHarvestStatus(70)).toBe('Good Growth');
    expect(deriveHarvestStatus(50)).toBe('Moderate Growth');
    expect(deriveHarvestStatus(49)).toBe('Needs Attention');
  });
});
