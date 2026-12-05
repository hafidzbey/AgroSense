/**
 * AgroSense — domain identity & feature configuration.
 * Centralizes greenhouse telemetry + AI metadata so the dashboard can be
 * re-skinned without touching component logic. This file is the "fingerprint"
 * that distinguishes AgroSense from sibling AI/ML projects.
 */
export const domainConfig = {
  appName: 'AgroSense',
  tagline: 'Smart greenhouse telemetry & AI harvest intelligence',
  domain: 'greenhouse-ai',
  accent: {
    primary: '#256a44',
    primaryContainer: '#8fd6a8',
    surface: '#f7fbf3',
  },
  sensors: ['EC', 'CO2', 'VPD', 'Temperature', 'Humidity', 'pH'],
  ai: {
    assistant: 'AgroSense Greenhouse Expert (RAG)',
    provider: 'OpenAI-compatible /chat/completions',
  },
  features: [
    'Real-time telemetry',
    'VPD analysis',
    'AI harvest prediction',
    'RAG expert chat',
    'IoT ingestion API',
  ],
} as const;
