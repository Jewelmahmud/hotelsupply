import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

// Integration tests: real PostgreSQL, Redis and S3Mock in Docker via Testcontainers.
export default defineConfig({
  plugins: [swc.vite({ module: { type: 'es6' } })],
  test: {
    include: ['test/integration/**/*.int.test.ts'],
    environment: 'node',
    globalSetup: ['test/integration/global-setup.ts'],
    testTimeout: 30_000,
    hookTimeout: 180_000,
    // Files share one database and one Redis (rate-limit counters are flushed per file), so run them one after another.
    fileParallelism: false,
  },
});
