import "server-only";
import { Pool, type PoolClient } from "pg";

/**
 * PostgreSQL access. Works with any Postgres: Supabase now, your own server later.
 * Only DATABASE_URL changes when the site moves.
 */
const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
export const dbEnabled = Boolean(url);

const globalForDb = globalThis as unknown as { polyenePool?: Pool; polyeneUrl?: string; polyeneSchema?: Promise<void> };

/**
 * Encrypted for every remote database. Supabase signs its certificate itself, so checking it needs
 * their CA file in DATABASE_CA_CERT; without that the link is encrypted but the server is not verified.
 */
function connection(raw: string) {
  const u = new URL(raw);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname);
  const off = local || u.searchParams.get("sslmode") === "disable";
  u.search = "";
  const ca = process.env.DATABASE_CA_CERT?.replace(/\\n/g, "\n");
  return { connectionString: u.toString(), ssl: off ? (false as const) : ca ? { ca } : { rejectUnauthorized: false } };
}

function pool(): Pool {
  if (!url) throw new Error("DATABASE_URL is not set");
  // A changed link in .env.local reconnects without a restart.
  if (!globalForDb.polyenePool || globalForDb.polyeneUrl !== url) {
    globalForDb.polyenePool?.end().catch(() => {});
    globalForDb.polyeneSchema = undefined;
    globalForDb.polyeneUrl = url;
    const p = new Pool({ ...connection(url), max: 5, idleTimeoutMillis: 300_000, connectionTimeoutMillis: 10_000, keepAlive: true });
    p.on("error", (e) => console.error("[db] idle connection failed", e.message));
    globalForDb.polyenePool = p;
  }
  return globalForDb.polyenePool;
}

/**
 * Tables live in their own schema, not in "public": Supabase publishes "public" through its web API,
 * and enquiries and logins must never be reachable that way. Row level security is on as a second lock.
 */
const SCHEMA = `
CREATE SCHEMA IF NOT EXISTS polyene;
CREATE TABLE IF NOT EXISTS polyene.users (
  id serial PRIMARY KEY, email text UNIQUE NOT NULL, name text NOT NULL,
  role text NOT NULL CHECK (role IN ('admin','editor')), password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(), last_login timestamptz);
CREATE TABLE IF NOT EXISTS polyene.sessions (
  token_hash text PRIMARY KEY, user_id int NOT NULL REFERENCES polyene.users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS polyene.login_attempts (key text NOT NULL, at timestamptz NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS login_attempts_key ON polyene.login_attempts (key, at);
CREATE TABLE IF NOT EXISTS polyene.enquiries (
  id serial PRIMARY KEY, type text NOT NULL CHECK (type IN ('quote','contact')),
  status text NOT NULL DEFAULT 'new', created_at timestamptz NOT NULL DEFAULT now(),
  product text, quantity text, city text, name text NOT NULL, company text,
  phone text NOT NULL, email text NOT NULL, message text);
CREATE INDEX IF NOT EXISTS enquiries_created ON polyene.enquiries (created_at DESC);
CREATE TABLE IF NOT EXISTS polyene.enquiry_notes (
  id serial PRIMARY KEY, enquiry_id int NOT NULL REFERENCES polyene.enquiries(id) ON DELETE CASCADE,
  author text NOT NULL, body text NOT NULL, at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS polyene.content (
  key text PRIMARY KEY, data json NOT NULL, updated_at timestamptz NOT NULL DEFAULT now(), updated_by text NOT NULL);
CREATE TABLE IF NOT EXISTS polyene.revisions (
  id serial PRIMARY KEY, key text NOT NULL, summary text NOT NULL, before json,
  author text NOT NULL, at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS polyene.media (
  id uuid PRIMARY KEY, name text NOT NULL, type text NOT NULL, bytes bytea NOT NULL,
  width int, height int, author text NOT NULL, at timestamptz NOT NULL DEFAULT now());
ALTER TABLE polyene.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE polyene.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE polyene.login_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE polyene.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE polyene.enquiry_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE polyene.content ENABLE ROW LEVEL SECURITY;
ALTER TABLE polyene.revisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE polyene.media ENABLE ROW LEVEL SECURITY;
`;

/** Creates the tables once per server process. Safe to run at the same time from several processes. */
export function ensureSchema(): Promise<void> {
  globalForDb.polyeneSchema ??= (async () => {
    // Already set up: skip, so a new server process starts fast. "media" is the last table created.
    if ((await query<{ t: string | null }>("SELECT to_regclass('polyene.media') AS t"))[0].t) return;
    await tx(async (c) => {
      await c.query("SELECT pg_advisory_xact_lock(195801)");
      await c.query(SCHEMA);
    });
  })().catch((e) => {
    globalForDb.polyeneSchema = undefined;
    throw e;
  });
  return globalForDb.polyeneSchema;
}

type Param = string | number | boolean | Date | Buffer | null;

/** The link was cut while nobody used it, for example after the server slept. */
const cut = (e: unknown) => /terminated|ECONNRESET|EPIPE|not queryable/i.test(String((e as Error)?.message));

export async function query<T>(sql: string, params: Param[] = []): Promise<T[]> {
  const run = async () => (await pool().query(sql, params)).rows as T[];
  // Reading again is safe. A change is never sent twice.
  return run().catch((e) => { if (cut(e) && /^\s*SELECT\b/i.test(sql)) return run(); throw e; });
}

export async function tx<T>(fn: (c: PoolClient) => Promise<T>): Promise<T> {
  const c = await pool().connect();
  try {
    await c.query("BEGIN");
    const out = await fn(c);
    await c.query("COMMIT");
    return out;
  } catch (e) {
    await c.query("ROLLBACK").catch(() => {});
    throw e;
  } finally {
    c.release();
  }
}
