import type { DashboardOverview, TelemetryReading, UserProfile } from './types/telemetry';

// Frontend-only demo access. This is not a real credential and grants no
// server access; it only lets visitors explore the UI with sample data.
export const DEMO_EMAIL = 'demo@agrosense.local';
export const DEMO_PASSWORD = 'demo1234';
export const DEMO_TOKEN = 'demo-frontend-only';
export const DEMO_USER: UserProfile = {
  id: 0,
  email: DEMO_EMAIL,
  name: 'Demo Operator',
  role: 'demo',
  avatarUrl: null,
};

export function isDemoToken(token: string | null): boolean {
  return token === DEMO_TOKEN;
}

export function buildDemoOverview(): DashboardOverview {
  const now = Date.now();
  const history: TelemetryReading[] = Array.from({ length: 24 }, (_, i) => {
    const t = i / 23;
    return {
      id: i + 1,
      zoneId: 1,
      sourceDevice: 'demo-sensor (sample data)',
      harvestScore: Math.round(78 + Math.sin(t * Math.PI) * 10),
      harvestStatus: 'Demo — sample data',
      waterFlowL: 0.42 + Math.sin(i * 0.7) * 0.08,
      waterFlowDelta: 0.02,
      powerTotalKwh: 118 + i * 1.6,
      powerLightingKwh: 74 + i,
      powerOtherKwh: 44 + i * 0.6,
      indoorTempC: 23.4 + Math.sin(i * 0.5) * 1.2,
      airMoisturePct: 68 + Math.cos(i * 0.4) * 5,
      lightLevelHours: 14,
      ecLevelMs: 1.8 + Math.sin(i * 0.3) * 0.15,
      growthRate: 1.24 + Math.sin(i * 0.6) * 0.12,
      airCo2Ppm: 920 + Math.round(Math.cos(i * 0.45) * 80),
      recordedAt: new Date(now - (23 - i) * 60 * 60 * 1000).toISOString(),
    };
  });
  const latest = history[history.length - 1];
  return {
    zones: [
      {
        id: 1,
        code: 'DEMO-01',
        name: 'Demo Greenhouse (sample data)',
        cropType: 'Hydroponic Lettuce',
        status: 'demo',
        createdAt: new Date(now).toISOString(),
      },
    ],
    activeZoneId: 1,
    latest,
    history,
    threshold: {
      id: 1,
      zoneId: 1,
      targetTempC: 24,
      targetMoisturePct: 70,
      targetCo2Ppm: 1000,
      targetEcMs: 1.8,
      lightPhotoperiodH: 14,
      autoIrrigation: true,
      updatedAt: new Date(now).toISOString(),
    },
    alerts: [
      {
        id: 1,
        zoneId: 1,
        metric: 'airMoisturePct',
        severity: 'info',
        message: 'Demo alert (sample data): humidity is within the target range.',
        acknowledged: false,
        createdAt: new Date(now).toISOString(),
      },
    ],
    schedules: [
      {
        id: 1,
        zoneId: 1,
        title: 'Demo irrigation cycle (sample data)',
        category: 'irrigation',
        startTime: '06:00',
        durationMin: 15,
        enabled: true,
        createdAt: new Date(now).toISOString(),
      },
      {
        id: 2,
        zoneId: 1,
        title: 'Demo lighting photoperiod (sample data)',
        category: 'lighting',
        startTime: '05:30',
        durationMin: 840,
        enabled: true,
        createdAt: new Date(now).toISOString(),
      },
    ],
  };
}
