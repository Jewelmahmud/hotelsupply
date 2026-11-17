/**
 * Starts throwaway PostgreSQL, Redis and S3Mock containers (Testcontainers), applies the
 * migrations and exposes the connection details as environment variables to the test workers.
 * Requires Docker. Nothing touches the developer's docker-compose data.
 */
import { PostgreSqlContainer, type StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { GenericContainer, type StartedTestContainer, Wait } from 'testcontainers';
import { Client } from 'pg';
import { runMigrations } from '../../src/scripts/migrate';

const S3MOCK_IMAGE = 'adobe/s3mock@sha256:ab01a6946750f451ca215a47e91030695b260e4003b8a5a6201d25029b8fca92';

let containers: (StartedPostgreSqlContainer | StartedTestContainer)[] = [];

export async function setup(): Promise<void> {
  const [pg, redis, s3] = await Promise.all([
    new PostgreSqlContainer('postgres:16-alpine').start(),
    new GenericContainer('redis:7-alpine').withExposedPorts(6379).start(),
    new GenericContainer(S3MOCK_IMAGE)
      .withEnvironment({ COM_ADOBE_TESTING_S3MOCK_STORE_INITIAL_BUCKETS: 'it-documents,it-media' })
      .withExposedPorts(9090)
      .withWaitStrategy(Wait.forLogMessage(/Started S3MockApplication/))
      .start(),
  ]);
  containers = [pg, redis, s3];

  Object.assign(process.env, {
    NODE_ENV: 'test',
    LOG_LEVEL: 'silent',
    DATABASE_URL: pg.getConnectionUri(),
    REDIS_URL: `redis://${redis.getHost()}:${redis.getMappedPort(6379)}`,
    JWT_ACCESS_SECRET: 'integration-test-secret-0123456789abcdef',
    APP_PUBLIC_URL: 'http://app.test',
    PLATFORM_ADMIN_API_KEY: 'integration-platform-admin-key-0123456789',
    S3_ENDPOINT: `http://${s3.getHost()}:${s3.getMappedPort(9090)}`,
    S3_REGION: 'auto',
    S3_ACCESS_KEY_ID: 'test',
    S3_SECRET_ACCESS_KEY: 'test',
    S3_BUCKET_DOCUMENTS: 'it-documents',
    S3_BUCKET_MEDIA: 'it-media',
    S3_FORCE_PATH_STYLE: 'true',
  });

  // Migrations run as the container superuser; the app gets a restricted login so RLS applies.
  const ownerUrl = pg.getConnectionUri();
  await runMigrations(ownerUrl);
  const admin = new Client({ connectionString: ownerUrl });
  await admin.connect();
  await admin.query("CREATE ROLE hotelos_api LOGIN PASSWORD 'hotelos_api' IN ROLE hotelos_app");
  await admin.end();
  const appUrl = new URL(ownerUrl);
  appUrl.username = 'hotelos_api';
  appUrl.password = 'hotelos_api';
  process.env.DATABASE_URL = appUrl.toString();
  process.env.DATABASE_MIGRATION_URL = ownerUrl;
}

export async function teardown(): Promise<void> {
  await Promise.all(containers.map((c) => c.stop()));
}
