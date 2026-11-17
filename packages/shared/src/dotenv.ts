import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Local development convenience: load the repository-root `.env` if it exists.
 * Variables already set in the environment win. Hosting platforms inject real
 * environment variables, so nothing is loaded in production.
 */
export function loadRootDotEnv(appDir: string): void {
  if (process.env.NODE_ENV === 'production') return;
  // appDir is e.g. apps/api/src or apps/api/dist — the repo root is three levels up.
  const file = resolve(appDir, '../../../.env');
  if (existsSync(file)) process.loadEnvFile(file);
}
