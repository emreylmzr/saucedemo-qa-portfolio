export interface SauceConfig {
  baseUrl: string;
  password: string;
  usernames: {
    standard: string;
    locked: string;
    problem: string;
    performance: string;
    error: string;
    visual: string;
  };
}

export function getSauceConfig(): SauceConfig {
  const password = process.env.SAUCEDEMO_PASSWORD?.trim();
  if (!password) {
    throw new Error(
      'SAUCEDEMO_PASSWORD is not set. Copy .env.example to .env (gitignored) or configure CI secrets before running live tests.',
    );
  }

  return {
    baseUrl: process.env.SAUCEDEMO_BASE_URL || 'https://www.saucedemo.com',
    password,
    usernames: {
      standard: process.env.SAUCEDEMO_STANDARD_USER || 'standard_user',
      locked: process.env.SAUCEDEMO_LOCKED_USER || 'locked_out_user',
      problem: process.env.SAUCEDEMO_PROBLEM_USER || 'problem_user',
      performance: process.env.SAUCEDEMO_PERF_USER || 'performance_glitch_user',
      error: process.env.SAUCEDEMO_ERROR_USER || 'error_user',
      visual: process.env.SAUCEDEMO_VISUAL_USER || 'visual_user',
    },
  };
}
