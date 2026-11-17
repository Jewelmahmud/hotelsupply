import { SYSTEM_JOBS } from '@hotel-os/shared';
import type { Job } from 'bullmq';
import type { Logger } from 'pino';

export type HeartbeatResult = { job: string; processedAt: string };

/**
 * Processor for the `system` queue. The heartbeat proves end to end that the scheduler,
 * Redis and the worker are alive. Real queues (channex, night-audit, notifications,
 * translation) follow the same pattern in later sprints.
 */
export function createSystemProcessor(logger: Logger, now: () => Date = () => new Date()) {
  return async (job: Job): Promise<HeartbeatResult> => {
    switch (job.name) {
      case SYSTEM_JOBS.heartbeat: {
        const result = { job: job.name, processedAt: now().toISOString() };
        logger.debug(result, 'heartbeat processed');
        return result;
      }
      default:
        throw new Error(`Unknown job "${job.name}" on system queue`);
    }
  };
}
