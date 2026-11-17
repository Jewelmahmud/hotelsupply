import type { Job } from 'bullmq';
import pino from 'pino';
import { describe, expect, it } from 'vitest';
import { createSystemProcessor } from './system.processor';

const logger = pino({ level: 'silent' });
const fixedNow = () => new Date('2026-11-17T10:00:00.000Z');

describe('system processor', () => {
  it('processes heartbeat jobs', async () => {
    const process = createSystemProcessor(logger, fixedNow);
    await expect(process({ name: 'heartbeat' } as Job)).resolves.toEqual({
      job: 'heartbeat',
      processedAt: '2026-11-17T10:00:00.000Z',
    });
  });

  it('rejects unknown jobs so they are visible as failed', async () => {
    const process = createSystemProcessor(logger, fixedNow);
    await expect(process({ name: 'nope' } as Job)).rejects.toThrow(/Unknown job "nope"/);
  });
});
