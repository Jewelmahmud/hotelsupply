import './load-env';
import { createServer } from 'node:http';
import { QUEUES, SYSTEM_JOBS } from '@hotel-os/shared';
import * as Sentry from '@sentry/node';
import { Queue, Worker } from 'bullmq';
import Redis from 'ioredis';
import pino from 'pino';
import { loadWorkerEnv } from './env';
import { createSystemProcessor } from './processors/system.processor';

async function main(): Promise<void> {
  const env = loadWorkerEnv();

  if (env.SENTRY_DSN) {
    Sentry.init({ dsn: env.SENTRY_DSN, environment: env.NODE_ENV });
  }

  const logger = pino({
    level: env.LOG_LEVEL,
    base: { service: 'worker' },
    transport:
      env.NODE_ENV === 'development' ? { target: 'pino-pretty', options: { singleLine: true } } : undefined,
  });

  // BullMQ requires maxRetriesPerRequest: null on worker connections.
  const connection = new Redis(env.REDIS_URL, { maxRetriesPerRequest: null });

  const systemQueue = new Queue(QUEUES.system, { connection });
  await systemQueue.upsertJobScheduler(
    'system-heartbeat',
    { every: 60_000 },
    { name: SYSTEM_JOBS.heartbeat, opts: { removeOnComplete: 100, removeOnFail: 500 } },
  );

  const systemWorker = new Worker(QUEUES.system, createSystemProcessor(logger), {
    connection,
    concurrency: env.WORKER_CONCURRENCY,
  });
  systemWorker.on('failed', (job, error) => {
    logger.error({ job: job?.name, jobId: job?.id, err: error }, 'job failed');
    Sentry.captureException(error);
  });

  // Liveness/readiness probe for the hosting platform.
  const health = createServer(async (req, res) => {
    if (req.url !== '/health') {
      res.writeHead(404).end();
      return;
    }
    const redisUp = await connection
      .ping()
      .then(() => true)
      .catch(() => false);
    const ok = redisUp && systemWorker.isRunning();
    res.writeHead(ok ? 200 : 503, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ status: ok ? 'ok' : 'degraded', redis: redisUp ? 'up' : 'down' }));
  });
  health.listen(env.WORKER_HEALTH_PORT);

  logger.info(
    { queues: Object.values(QUEUES), healthPort: env.WORKER_HEALTH_PORT },
    'Hotel OS worker started',
  );

  let shuttingDown = false;
  const shutdown = async (signal: string) => {
    if (shuttingDown) return;
    shuttingDown = true;
    logger.info({ signal }, 'shutting down: finishing active jobs');
    health.close();
    await systemWorker.close();
    await systemQueue.close();
    await connection.quit();
    await Sentry.flush(2_000);
    process.exit(0);
  };
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
