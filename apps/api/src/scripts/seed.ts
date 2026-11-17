/**
 * Local demo data: two hotel groups, so tenant isolation can be seen and tested by hand.
 *   pnpm --filter @hotel-os/api db:seed
 * Idempotent (skips organizations whose slug exists). Refuses to run in production.
 * All demo users share the password in SEED_PASSWORD (see .env.example).
 */
import '../load-env';
import { baseEnvSchema, parseEnv } from '@hotel-os/shared';
import { eq, sql } from 'drizzle-orm';
import { Pool } from 'pg';
import { z } from 'zod';
import { DatabaseService, schema } from '../infrastructure/database/database.module';
import { AuditService, type CreateOrganizationInput, OrganizationsService } from '../modules/platform';
import { hashPassword } from '../modules/platform/auth/crypto';
import { migrationEnvSchema, runMigrations } from './migrate';

type DemoUser = { email: string; name: string; role: string; propertyCode: string | null; locale?: 'de' | 'en' };
type DemoOrg = { input: Omit<CreateOrganizationInput, 'owner'> & { ownerName: string; ownerEmail: string }; users: DemoUser[] };

const DEMO: DemoOrg[] = [
  {
    input: {
      name: 'Hwest Hotel Group (Demo)',
      slug: 'hwest-demo',
      defaultLocale: 'de',
      ownerName: 'Demo Inhaber',
      ownerEmail: 'owner@hwest-demo.test',
      properties: [
        { code: 'HWH', name: 'Hwest Hotel Hall', countryCode: 'AT', timezone: 'Europe/Vienna', currency: 'EUR', defaultLocale: 'de', checkInTime: '15:00', checkOutTime: '11:00' },
        { code: 'GEH', name: 'Altstadthotel Goldener Engl', countryCode: 'AT', timezone: 'Europe/Vienna', currency: 'EUR', defaultLocale: 'de', checkInTime: '15:00', checkOutTime: '11:00' },
      ],
    },
    users: [
      { email: 'gm.hall@hwest-demo.test', name: 'Demo Direktion Hall', role: 'general_manager', propertyCode: 'HWH' },
      { email: 'reception.hall@hwest-demo.test', name: 'Demo Rezeption Hall', role: 'front_office', propertyCode: 'HWH' },
      { email: 'housekeeping.engl@hwest-demo.test', name: 'Demo Housekeeping Engl', role: 'housekeeping', propertyCode: 'GEH', locale: 'en' },
      { email: 'accounting@hwest-demo.test', name: 'Demo Buchhaltung', role: 'accountant', propertyCode: null },
    ],
  },
  {
    input: {
      name: 'Test Group B (Demo)',
      slug: 'test-group-b',
      defaultLocale: 'en',
      ownerName: 'Demo Owner B',
      ownerEmail: 'owner@test-group-b.test',
      properties: [
        { code: 'TGB', name: 'Test Hotel B', countryCode: 'DE', timezone: 'Europe/Berlin', currency: 'EUR', defaultLocale: 'en', checkInTime: '14:00', checkOutTime: '11:00' },
      ],
    },
    users: [],
  },
];

async function seed(): Promise<void> {
  const env = parseEnv(
    migrationEnvSchema.extend({ NODE_ENV: baseEnvSchema.shape.NODE_ENV, SEED_PASSWORD: z.string().min(10) }),
    process.env,
  );
  if (env.NODE_ENV === 'production') throw new Error('Refusing to seed demo data in production.');

  await runMigrations(env.DATABASE_MIGRATION_URL ?? env.DATABASE_URL);

  const pool = new Pool({ connectionString: env.DATABASE_URL, max: 2 });
  const db = new DatabaseService(pool);
  const organizations = new OrganizationsService(db, new AuditService());
  const passwordHash = await hashPassword(env.SEED_PASSWORD);

  try {
    for (const demo of DEMO) {
      const { ownerName, ownerEmail, ...orgInput } = demo.input;
      const [exists] = await db.system((tx) =>
        tx.select({ id: schema.organizations.id }).from(schema.organizations).where(eq(schema.organizations.slug, orgInput.slug)),
      );
      if (exists) {
        console.log(`• ${orgInput.name}: already seeded`);
        continue;
      }

      const created = await organizations.create({
        ...orgInput,
        owner: { email: ownerEmail, name: ownerName, password: env.SEED_PASSWORD, locale: orgInput.defaultLocale },
      });
      const propertyIds = Object.fromEntries(created.properties.map((p) => [p.code, p.id]));

      await db.system(async (tx) => {
        for (const u of demo.users) {
          let [user] = await tx
            .select()
            .from(schema.users)
            .where(sql`lower(${schema.users.email}) = ${u.email}`);
          if (!user) {
            [user] = await tx
              .insert(schema.users)
              .values({ email: u.email, name: u.name, passwordHash, locale: u.locale ?? 'de' })
              .returning();
          }
          await tx.insert(schema.memberships).values({
            orgId: created.organization.id,
            userId: user.id,
            roleId: created.roleIds[u.role],
            propertyId: u.propertyCode ? propertyIds[u.propertyCode] : null,
          });
        }
      });

      console.log(`✓ ${orgInput.name}: ${created.properties.length} properties, ${demo.users.length + 1} users`);
    }
    console.log('\nDemo users (password = SEED_PASSWORD from .env):');
    for (const demo of DEMO) {
      console.log(`  ${demo.input.ownerEmail}  (owner, ${demo.input.slug})`);
      for (const u of demo.users) console.log(`  ${u.email}  (${u.role}${u.propertyCode ? ` @ ${u.propertyCode}` : ', all properties'})`);
    }
  } finally {
    await pool.end();
  }
}

seed().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
