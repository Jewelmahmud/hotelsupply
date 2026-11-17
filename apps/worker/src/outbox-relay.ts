import { NOTIFICATION_JOBS, OUTBOX_TOPICS, QUEUES, type QueueName } from '@hotel-os/shared';
import type { JobsOptions, Queue } from 'bullmq';
import type { Pool } from 'pg';
import type { Logger } from 'pino';

/** Which queue and job name each outbox topic is delivered to. */
const ROUTES: Record<string, { queue: QueueName; job: string }> = {
  [OUTBOX_TOPICS.emailSend]: { queue: QUEUES.notifications, job: NOTIFICATION_JOBS.emailSend },
};

const JOB_OPTIONS: JobsOptions = {
  attempts: 8,
  backoff: { type: 'exponential', delay: 5_000 },
  removeOnComplete: 1_000,
  removeOnFail: 5_000,
};

type OutboxRow = { id: string; topic: string; payload: unknown; attempts: number };

/**
 * Moves committed outbox rows to BullMQ. Rows are claimed with FOR UPDATE SKIP LOCKED, so
 * several worker instances can relay in parallel. The BullMQ job id is the outbox id, which
 * makes a re-delivery after a crash idempotent.
 */
export class OutboxRelay {
  private timer: NodeJS.Timeout | undefined;
  private running = false;
  private stopped = false;

  constructor(
    private readonly pool: Pool,
    private readonly queues: Record<QueueName, Queue>,
    private readonly logger: Logger,
    private readonly intervalMs = 1_000,
    private readonly batchSize = 50,
  ) {}

  start(): void {
    this.stopped = false;
    this.schedule(0);
  }

  async stop(): Promise<void> {
    this.stopped = true;
    clearTimeout(this.timer);
    while (this.running) await new Promise((r) => setTimeout(r, 50));
  }

  /** Relays one batch; returns how many rows were delivered. Exposed for tests. */
  async relayBatch(): Promise<number> {
    const client = await this.pool.connect();
    let delivered = 0;
    try {
      await client.query('BEGIN');
      await client.query("SELECT set_config('app.system', 'on', true)");
      const { rows } = await client.query<OutboxRow>(
        `SELECT id, topic, payload, attempts FROM outbox
          WHERE processed_at IS NULL AND available_at <= now()
          ORDER BY created_at
          LIMIT $1
          FOR UPDATE SKIP LOCKED`,
        [this.batchSize],
      );

      for (const row of rows) {
        const route = ROUTES[row.topic];
        try {
          if (!route) throw new Error(`no route for outbox topic "${row.topic}"`);
          await this.queues[route.queue].add(route.job, row.payload, { ...JOB_OPTIONS, jobId: row.id });
          await client.query('UPDATE outbox SET processed_at = now(), attempts = attempts + 1 WHERE id = $1', [row.id]);
          delivered++;
        } catch (error) {
          const backoffSeconds = Math.min(2 ** row.attempts * 5, 3_600);
          await client.query(
            `UPDATE outbox SET attempts = attempts + 1, last_error = $2,
                    available_at = now() + make_interval(secs => $3) WHERE id = $1`,
            [row.id, (error as Error).message.slice(0, 1_000), backoffSeconds],
          );
          this.logger.error({ outboxId: row.id, topic: row.topic, err: error }, 'outbox relay failed');
        }
      }
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK').catch(() => undefined);
      throw error;
    } finally {
      client.release();
    }
    return delivered;
  }

  private schedule(delay: number): void {
    if (this.stopped) return;
    this.timer = setTimeout(async () => {
      this.running = true;
      let delivered = 0;
      try {
        delivered = await this.relayBatch();
        if (delivered) this.logger.debug({ delivered }, 'outbox relayed');
      } catch (error) {
        this.logger.error({ err: error }, 'outbox relay batch failed');
      } finally {
        this.running = false;
        // A full batch means more may be waiting: continue immediately.
        this.schedule(delivered === this.batchSize ? 0 : this.intervalMs);
      }
    }, delay);
  }
}
