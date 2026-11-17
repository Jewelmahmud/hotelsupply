import './load-env';
import { createServer } from 'node:http';
import { QUEUES, type QueueName, SYSTEM_JOBS } from '@hotel-os/shared';
import { assertRlsEnforced } from '@hotel-os/shared/node';
import * as Sentry from '@sentry/node';
import { type Processor, Queue, Worker } from 'bullmq';
import Redis from 'ioredis';
import { Pool } from 'pg';
import pino from 'pino';
import { loadWorkerEnv } from './env';
import { OutboxRelay } from './outbox-relay';
import { createNotificationsProcessor, logTransport } from './processors/notifications.processor';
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
  const pool = new Pool({ connectionString: env.DATABASE_URL, max: 5 });
  await assertRlsEnforced((q) => pool.query(q));

  const queues = Object.fromEntries(
    Object.values(QUEUES).map((name) => [name, new Queue(name, { connection })]),
  ) as Record<QueueName, Queue>;

  await queues.system.upsertJobScheduler(
    'system-heartbeat',
    { every: 60_000 },
    { name: SYSTEM_JOBS.heartbeat, opts: { removeOnComplete: 100, removeOnFail: 500 } },
  );

  const processors: Record<QueueName, Processor> = {
    system: createSystemProcessor(logger),
    notifications: createNotificationsProcessor(logTransport(logger, env.NODE_ENV !== 'production')),
  };
  const workers = Object.entries(processors).map(([name, processor]) => {
    const worker = new Worker(name, processor, { connection, concurrency: env.WORKER_CONCURRENCY });
    worker.on('failed', (job, error) => {
      logger.error({ queue: name, job: job?.name, jobId: job?.id, attempt: job?.attemptsMade, err: error }, 'job failed');
      Sentry.captureException(error);
    });
    return worker;
  });

  const relay = new OutboxRelay(pool, queues, logger);
  relay.start();

  // Liveness/readiness probe for the hosting platform.
  const health = createServer(async (req, res) => {
    if (req.url !== '/health') {
      res.writeHead(404).end();
      return;
    }
    const [redisUp, dbUp] = await Promise.all([
      connection.ping().then(() => true, () => false),
      pool.query('SELECT 1').then(() => true, () => false),
    ]);
    const ok = redisUp && dbUp && workers.every((w) => w.isRunning());
    res.writeHead(ok ? 200 : 503, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ status: ok ? 'ok' : 'degraded', redis: redisUp ? 'up' : 'down', database: dbUp ? 'up' : 'down' }));
  });
  health.listen(env.WORKER_HEALTH_PORT);

  logger.info({ queues: Object.values(QUEUES), healthPort: env.WORKER_HEALTH_PORT }, 'Hotel OS worker started');

  let shuttingDown = false;
  const shutdown = async (signal: string) => {
    if (shuttingDown) return;
    shuttingDown = true;
    logger.info({ signal }, 'shutting down: finishing active jobs');
    health.close();
    await relay.stop();
    await Promise.all(workers.map((w) => w.close()));
    await Promise.all(Object.values(queues).map((q) => q.close()));
    await pool.end();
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
