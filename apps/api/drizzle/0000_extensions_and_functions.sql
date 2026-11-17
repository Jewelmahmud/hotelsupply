-- Extensions used across Hotel OS.
CREATE EXTENSION IF NOT EXISTS pgcrypto;   -- gen_random_bytes, digest
CREATE EXTENSION IF NOT EXISTS btree_gist; -- exclusion constraints (no double booking, Sprint 5)
CREATE EXTENSION IF NOT EXISTS pg_trgm;    -- fuzzy guest search (Sprint 4)
--> statement-breakpoint

-- UUID version 7: time-ordered (index friendly) and not guessable across tenants.
-- PostgreSQL 18 ships uuidv7(); this function keeps us compatible with PostgreSQL 16/17.
CREATE OR REPLACE FUNCTION uuid_v7() RETURNS uuid
LANGUAGE plpgsql VOLATILE AS $$
DECLARE
  unix_ts_ms bytea;
  uuid_bytes bytea;
BEGIN
  unix_ts_ms := substring(int8send(floor(extract(epoch FROM clock_timestamp()) * 1000)::bigint) FROM 3);
  uuid_bytes := unix_ts_ms || gen_random_bytes(10);
  -- version 7 in the high nibble of byte 6
  uuid_bytes := set_byte(uuid_bytes, 6, (b'0111' || get_byte(uuid_bytes, 6)::bit(4))::bit(8)::int);
  -- RFC 4122 variant in the two high bits of byte 8
  uuid_bytes := set_byte(uuid_bytes, 8, (b'10' || get_byte(uuid_bytes, 8)::bit(6))::bit(8)::int);
  RETURN encode(uuid_bytes, 'hex')::uuid;
END
$$;
--> statement-breakpoint

-- Request context, set per transaction with set_config(..., true) by the API.
-- Unset context means "no organization": tenant policies then return no rows.
CREATE OR REPLACE FUNCTION app_current_org() RETURNS uuid
LANGUAGE sql STABLE AS $$
  SELECT nullif(current_setting('app.org_id', true), '')::uuid
$$;
--> statement-breakpoint

-- System context (migrations, seed, outbox relay, login lookups) is explicit and opt-in.
CREATE OR REPLACE FUNCTION app_is_system() RETURNS boolean
LANGUAGE sql STABLE AS $$
  SELECT coalesce(current_setting('app.system', true), '') = 'on'
$$;
