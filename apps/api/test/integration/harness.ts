import type { INestApplication } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import { sql } from 'drizzle-orm';
import type Redis from 'ioredis';
import request from 'supertest';
import { AppModule } from '../../src/app.module';
import { API_CONFIG } from '../../src/config/config.module';
import type { ApiEnv } from '../../src/config/env';
import { configureApp } from '../../src/configure-app';
import { DatabaseService, schema } from '../../src/infrastructure/database/database.module';
import { REDIS } from '../../src/infrastructure/redis/redis.module';
import { OrganizationsService } from '../../src/modules/platform';
import { hashPassword } from '../../src/modules/platform/auth/crypto';

export const PASSWORD = 'Integration-Pass-2026';

export type TestApp = {
  app: INestApplication;
  db: DatabaseService;
  http: () => ReturnType<typeof request>;
  close: () => Promise<void>;
};

export async function createTestApp(): Promise<TestApp> {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
  const app = moduleRef.createNestApplication<NestExpressApplication>({ logger: false });
  configureApp(app, app.get<ApiEnv>(API_CONFIG));
  await app.init();
  // Each test file starts with clean rate-limit counters.
  await app.get<Redis>(REDIS).flushdb();
  return {
    app,
    db: app.get(DatabaseService),
    http: () => request(app.getHttpServer()),
    close: () => app.close(),
  };
}

let counter = 0;
const unique = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${(counter++).toString(36)}`;

export type Fixture = {
  orgId: string;
  slug: string;
  ownerEmail: string;
  roleIds: Record<string, string>;
  propertyIds: Record<string, string>;
};

/** Creates an organization with an owner and the given property codes (unique per call). */
export async function createOrg(t: TestApp, propertyCodes: string[] = ['AAA']): Promise<Fixture> {
  const slug = unique('org');
  const ownerEmail = `${slug}-owner@example.test`;
  const result = await t.app.get(OrganizationsService).create({
    name: `Org ${slug}`,
    slug,
    defaultLocale: 'de',
    owner: { email: ownerEmail, name: 'Owner', password: PASSWORD, locale: 'de' },
    properties: propertyCodes.map((code) => ({
      code,
      name: `Hotel ${code}`,
      countryCode: 'AT',
      timezone: 'Europe/Vienna',
      currency: 'EUR',
      defaultLocale: 'de' as const,
      checkInTime: '15:00',
      checkOutTime: '11:00',
    })),
  });
  return {
    orgId: result.organization.id,
    slug,
    ownerEmail,
    roleIds: result.roleIds,
    propertyIds: Object.fromEntries(result.properties.map((p) => [p.code, p.id])),
  };
}

/** Adds a user with one role grant (property-scoped or organization-wide). */
export async function addMember(t: TestApp, fx: Fixture, role: string, propertyCode: string | null): Promise<string> {
  const email = `${unique(role)}@example.test`;
  const passwordHash = await hashPassword(PASSWORD);
  await t.db.system(async (tx) => {
    const [user] = await tx.insert(schema.users).values({ email, name: role, passwordHash }).returning();
    await tx.insert(schema.memberships).values({
      orgId: fx.orgId,
      userId: user.id,
      roleId: fx.roleIds[role],
      propertyId: propertyCode ? fx.propertyIds[propertyCode] : null,
    });
  });
  return email;
}

export async function login(t: TestApp, email: string, password = PASSWORD) {
  const res = await t.http().post('/api/v1/auth/login').send({ email, password });
  if (res.status !== 200) throw new Error(`login failed for ${email}: ${res.status} ${JSON.stringify(res.body)}`);
  return {
    accessToken: res.body.accessToken as string,
    cookie: (res.headers['set-cookie'] as unknown as string[])[0].split(';')[0],
    body: res.body,
  };
}

export async function latestOutboxPayload(t: TestApp, to: string) {
  const rows = await t.db.system((tx) =>
    tx
      .select()
      .from(schema.outbox)
      .where(sql`${schema.outbox.payload}->>'to' = ${to}`)
      .orderBy(sql`${schema.outbox.createdAt} desc`)
      .limit(1),
  );
  return rows[0]?.payload as { to: string; template: string; locale: string; data: Record<string, string> } | undefined;
}
