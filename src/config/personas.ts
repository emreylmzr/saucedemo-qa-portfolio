import { getSauceConfig } from './env.js';

export type SaucePersonaKey = 'standard' | 'locked' | 'problem' | 'performance' | 'error' | 'visual';

export interface SaucePersona {
  key: SaucePersonaKey;
  username: string;
  expectedBehavior: string;
}

export function getPersona(key: SaucePersonaKey): SaucePersona {
  const { usernames } = getSauceConfig();
  const descriptions: Record<SaucePersonaKey, string> = {
    standard: 'Baseline happy-path user with no seeded UI defects',
    locked: 'Blocked account expected to receive a clear lock-out error',
    problem: 'Catalog images, sorting, and add/remove flows exhibit seeded defects',
    performance: 'Auth and navigation carry intentional latency spikes for SLA checks',
    error: 'Checkout actions fail on specific mutations to verify error handling',
    visual: 'Layout alignment and icon positioning intentionally shift on desktop/mobile',
  };

  return {
    key,
    username: usernames[key],
    expectedBehavior: descriptions[key],
  };
}
