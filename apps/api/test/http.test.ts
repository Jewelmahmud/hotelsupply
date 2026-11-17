import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, describe, expect, it } from 'vitest';
import { HealthModule } from '../src/health/health.module';
import { PG_POOL } from '../src/infrastructure/database/database.module';
import { REDIS } from '../src/infrastructure/redis/redis.module';
import { SystemModule } from '../src/modules/system';
import { Global, Module } from '@nestjs/common';

function fakeInfra(opts: { dbUp: boolean; redisUp: boolean }) {
  @Global()
  @Module({
    providers: [
      {
        provide: PG_POOL,
        useValue: {
          query: async () => {
            if (!opts.dbUp) throw new Error('connection refused');
            return { rows: [{ '?column?': 1 }] };
          },
        },
      },
      {
        provide: REDIS,
        useValue: {
          ping: async () => {
            if (!opts.redisUp) throw new Error('connection refused');
            return 'PONG';
          },
        },
      },
    ],
    exports: [PG_POOL, REDIS],
  })
  class FakeInfraModule {}
  return FakeInfraModule;
}

async function createApp(opts = { dbUp: true, redisUp: true }): Promise<INestApplication> {
  const moduleRef = await Test.createTestingModule({
    imports: [fakeInfra(opts), HealthModule, SystemModule],
  }).compile();
  const app = moduleRef.createNestApplication();
  app.setGlobalPrefix('api/v1', { exclude: ['health', 'ready'] });
  await app.init();
  return app;
}

describe('HTTP surface', () => {
  let app: INestApplication | undefined;
  afterEach(async () => {
    await app?.close();
    app = undefined;
  });

  it('GET /health is always ok', async () => {
    app = await createApp({ dbUp: false, redisUp: false });
    await request(app.getHttpServer()).get('/health').expect(200, { status: 'ok' });
  });

  it('GET /ready is 200 when database and redis are up', async () => {
    app = await createApp();
    const res = await request(app.getHttpServer()).get('/ready').expect(200);
    expect(res.body.status).toBe('ready');
    expect(res.body.checks.database.status).toBe('up');
    expect(res.body.checks.redis.status).toBe('up');
  });

  it('GET /ready is 503 when the database is down', async () => {
    app = await createApp({ dbUp: false, redisUp: true });
    const res = await request(app.getHttpServer()).get('/ready').expect(503);
    expect(res.body.status).toBe('not_ready');
    expect(res.body.checks.database).toMatchObject({ status: 'down', error: 'connection refused' });
  });

  it('GET /api/v1/system/info lists the six UI languages', async () => {
    app = await createApp();
    const res = await request(app.getHttpServer()).get('/api/v1/system/info').expect(200);
    expect(res.body.locales).toEqual(['en', 'de', 'it', 'es', 'bn', 'tr']);
    expect(res.body.defaultLocale).toBe('de');
    expect(res.body.version).toMatch(/^\d+\.\d+\.\d+/);
  });
});
