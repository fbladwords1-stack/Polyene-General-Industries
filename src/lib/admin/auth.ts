import "server-only";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { dbEnabled, ensureSchema, query } from "@/lib/db";

export type Role = "admin" | "editor";
export interface User { id: number; email: string; name: string; role: Role }

const COOKIE = "polyene_admin";
const DAYS = 7;
const MAX_TRIES = 5;
const N = 2 ** 15;

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((ok, fail) =>
    scrypt(password.normalize("NFKC"), salt, 32, { N, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (e, k) => (e ? fail(e) : ok(k))),
  );

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  return `${salt.toString("base64")}.${(await derive(password, salt)).toString("base64")}`;
}

export async function checkPassword(password: string, stored: string): Promise<boolean> {
  const [salt, hash] = stored.split(".").map((s) => Buffer.from(s, "base64"));
  return timingSafeEqual(await derive(password, salt), hash);
}

const sha = (s: string) => createHash("sha256").update(s).digest("hex");
/** Used when the email is unknown, so both cases take the same time. */
const DUMMY = `${Buffer.alloc(16).toString("base64")}.${Buffer.alloc(32).toString("base64")}`;

export async function startSession(userId: number) {
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + DAYS * 86_400_000);
  await query("DELETE FROM polyene.sessions WHERE expires_at < now()");
  await query("INSERT INTO polyene.sessions (token_hash, user_id, expires_at) VALUES ($1,$2,$3)", [sha(token), userId, expires]);
  await query("UPDATE polyene.users SET last_login = now() WHERE id = $1", [userId]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/admin", expires,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token && dbEnabled) await query("DELETE FROM polyene.sessions WHERE token_hash = $1", [sha(token)]);
  jar.delete({ name: COOKIE, path: "/admin" });
}

/** Checks email and password. After 5 wrong tries in 15 minutes the email or address must wait. */
export async function signIn(email: string, password: string): Promise<{ user?: User; error?: string }> {
  await ensureSchema();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const keys = [`e:${email}`, `i:${ip}`];
  const since = "at > now() - interval '15 minutes'";
  const [tries] = await query<{ e: number; i: number }>(
    `SELECT count(*) FILTER (WHERE key = $1)::int AS e, count(*) FILTER (WHERE key = $2)::int AS i FROM polyene.login_attempts WHERE ${since}`, keys,
  );
  if (tries.e >= MAX_TRIES || tries.i >= MAX_TRIES * 4) return { error: "Too many wrong tries. Please wait 15 minutes and try again." };
  const [row] = await query<User & { password_hash: string }>("SELECT * FROM polyene.users WHERE email = $1", [email]);
  const ok = await checkPassword(password, row?.password_hash ?? DUMMY);
  if (!row || !ok) {
    await query("INSERT INTO polyene.login_attempts (key) VALUES ($1), ($2)", keys);
    await query("DELETE FROM polyene.login_attempts WHERE at < now() - interval '1 day'");
    return { error: "Email or password is not correct." };
  }
  await query("DELETE FROM polyene.login_attempts WHERE key = $1", [keys[0]]);
  return { user: { id: row.id, email: row.email, name: row.name, role: row.role } };
}

export const getUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !dbEnabled) return null;
  await ensureSchema();
  const [row] = await query<User>(
    "SELECT u.id, u.email, u.name, u.role FROM polyene.sessions s JOIN polyene.users u ON u.id = s.user_id WHERE s.token_hash = $1 AND s.expires_at > now()",
    [sha(token)],
  );
  return row ?? null;
});

/** Every admin page and action starts with this. */
export async function requireUser(role?: Role): Promise<User> {
  const user = await getUser();
  if (!user) redirect("/admin/login/");
  if (role === "admin" && user.role !== "admin") redirect("/admin/");
  return user;
}

export async function hasUsers(): Promise<boolean> {
  await ensureSchema();
  return (await query("SELECT 1 FROM polyene.users LIMIT 1")).length > 0;
}

/** On the live site the first account needs ADMIN_SETUP_KEY, so a stranger cannot claim the admin. */
export const setupNeedsKey = process.env.NODE_ENV === "production";
export function setupKeyOk(given: string): boolean {
  if (!setupNeedsKey) return true;
  const key = process.env.ADMIN_SETUP_KEY;
  if (!key || key.length < 12) return false;
  return timingSafeEqual(Buffer.from(sha(given)), Buffer.from(sha(key)));
}
