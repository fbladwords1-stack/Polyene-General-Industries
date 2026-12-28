"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkPassword, endSession, hashPassword, hasUsers, requireUser, setupKeyOk, signIn, startSession, type Role } from "@/lib/admin/auth";
import { changeItems, fingerprint, itemTitle, undoTo, type Item } from "@/lib/admin/content";
import { codeOf, nextCode } from "@/lib/admin/codes";
import { clean, collectionDef, fieldsFor, type Errors } from "@/lib/admin/schema";
import { searchAdmin, type Hit } from "@/lib/admin/search";
import { isStatus } from "@/lib/admin/status";
import { dbEnabled, query, tx } from "@/lib/db";

export interface Result { ok?: string; error?: string; errors?: Errors; /** Fingerprint of the item just saved, for the next save. */ print?: string; /** Short code given to a product. */ code?: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN = 8;
const get = (d: FormData, k: string, max = 200) => String(d.get(k) ?? "").trim().slice(0, max);
/** Passwords are used exactly as typed. */
const secret = (d: FormData, k: string) => String(d.get(k) ?? "").slice(0, 200);

/* ---------- sign in ---------- */

export async function login(_p: Result, d: FormData): Promise<Result> {
  if (!dbEnabled) return { error: "The database is not connected yet." };
  const { user, error } = await signIn(get(d, "email").toLowerCase(), secret(d, "password"));
  if (!user) return { error };
  await startSession(user.id);
  redirect("/admin/");
}

export async function logout() {
  await endSession();
  redirect("/admin/login/");
}

/** Creates the very first admin account. Closed as soon as one account exists. */
export async function setup(_p: Result, d: FormData): Promise<Result> {
  if (!dbEnabled) return { error: "The database is not connected yet." };
  if (await hasUsers()) redirect("/admin/login/");
  if (!setupKeyOk(secret(d, "key"))) return { error: "The setup code is not correct." };
  const name = get(d, "name", 80), email = get(d, "email").toLowerCase(), password = secret(d, "password");
  const bad = checkAccount(name, email, password);
  if (bad) return { error: bad };
  const hash = await hashPassword(password);
  const id = await tx(async (c) => {
    await c.query("SELECT pg_advisory_xact_lock(195802)");
    if ((await c.query("SELECT 1 FROM polyene.users LIMIT 1")).rowCount) return null;
    return (await c.query("INSERT INTO polyene.users (name, email, role, password_hash) VALUES ($1,$2,'admin',$3) RETURNING id", [name, email, hash])).rows[0].id as number;
  });
  if (id) await startSession(id);
  redirect("/admin/");
}

function checkAccount(name: string, email: string, password: string): string | null {
  if (!name) return "Please enter a name.";
  if (!EMAIL.test(email)) return "Please enter a valid email address.";
  return password.length < MIN ? `The password needs at least ${MIN} characters.` : null;
}

/* ---------- accounts ---------- */

export async function addUser(_p: Result, d: FormData): Promise<Result> {
  await requireUser("admin");
  const name = get(d, "name", 80), email = get(d, "email").toLowerCase(), password = secret(d, "password");
  const role: Role = get(d, "role") === "admin" ? "admin" : "editor";
  const bad = checkAccount(name, email, password);
  if (bad) return { error: bad };
  const added = await query("INSERT INTO polyene.users (name, email, role, password_hash) VALUES ($1,$2,$3,$4) ON CONFLICT (email) DO NOTHING RETURNING id", [name, email, role, await hashPassword(password)]);
  if (!added.length) return { error: "This email already has an account." };
  revalidatePath("/admin/users/");
  return { ok: `${name} can now sign in.` };
}

export async function removeUser(_p: Result, d: FormData): Promise<Result> {
  const me = await requireUser("admin");
  const id = Number(get(d, "id"));
  if (id === me.id) return { error: "You cannot remove your own account." };
  if (Number.isInteger(id)) await query("DELETE FROM polyene.users WHERE id = $1", [id]);
  revalidatePath("/admin/users/");
  return { ok: "Account removed." };
}

export async function resetPassword(_p: Result, d: FormData): Promise<Result> {
  await requireUser("admin");
  const id = Number(get(d, "id")), password = secret(d, "password");
  if (!Number.isInteger(id)) return { error: "Account not found." };
  if (password.length < MIN) return { error: `The password needs at least ${MIN} characters.` };
  await query("UPDATE polyene.users SET password_hash = $1 WHERE id = $2", [await hashPassword(password), id]);
  await query("DELETE FROM polyene.sessions WHERE user_id = $1", [id]);
  return { ok: "New password saved. They need to sign in again." };
}

export async function changePassword(_p: Result, d: FormData): Promise<Result> {
  const me = await requireUser();
  const password = secret(d, "password");
  const [row] = await query<{ password_hash: string }>("SELECT password_hash FROM polyene.users WHERE id = $1", [me.id]);
  if (!(await checkPassword(secret(d, "current"), row.password_hash))) return { error: "Your current password is not correct." };
  if (password.length < MIN) return { error: `The new password needs at least ${MIN} characters.` };
  await query("UPDATE polyene.users SET password_hash = $1 WHERE id = $2", [await hashPassword(password), me.id]);
  await query("DELETE FROM polyene.sessions WHERE user_id = $1", [me.id]);
  await startSession(me.id);
  return { ok: "Password changed. Other devices were signed out." };
}

/* ---------- enquiries ---------- */

export async function setStatus(_p: Result, d: FormData): Promise<Result> {
  await requireUser("admin");
  const id = Number(get(d, "id")), status = get(d, "status");
  if (!Number.isInteger(id) || !isStatus(status)) return { error: "Please choose a status." };
  await query("UPDATE polyene.enquiries SET status = $1 WHERE id = $2", [status, id]);
  revalidatePath("/admin", "layout");
  return { ok: "Status saved." };
}

export async function addNote(_p: Result, d: FormData): Promise<Result> {
  const me = await requireUser("admin");
  const id = Number(get(d, "id")), body = get(d, "note", 3000);
  if (!body) return { error: "Please write a note first." };
  if (!Number.isInteger(id)) return { error: "Enquiry not found." };
  await query("INSERT INTO polyene.enquiry_notes (enquiry_id, author, body) SELECT id, $2, $3 FROM polyene.enquiries WHERE id = $1", [id, me.name, body]);
  revalidatePath("/admin", "layout");
  return { ok: "Note added." };
}

export async function deleteEnquiry(_p: Result, d: FormData): Promise<Result> {
  await requireUser("admin");
  const id = Number(get(d, "id"));
  if (Number.isInteger(id)) await query("DELETE FROM polyene.enquiries WHERE id = $1", [id]);
  redirect("/admin/enquiries/");
}

/* ---------- content ---------- */

/** Categories are managed on the products screen. */
const listHref = (key: string) => `/admin/content/${key === "lines" ? "products" : key}/`;
const CHANGED = "Someone changed this list since you opened it. Please reload the page and try again.";

/** Drafts stay in the admin and do not show on the website. */
function setHidden(item: Item, key: string, hide: boolean) {
  if (key === "products") item.status = hide ? "hidden" : "active";
  else if (hide) item.hidden = true;
  else delete item.hidden;
}

/** Switches an item between draft and shown. */
export async function toggleDraft(_p: Result, d: FormData): Promise<Result> {
  const me = await requireUser();
  const def = collectionDef(get(d, "key")), index = Number(get(d, "index")), hide = get(d, "hide") === "1";
  if (!def?.editable) return { error: "This cannot be a draft." };
  const error = await changeItems(def.key, `${hide ? "Moved to draft:" : "Published"} ${get(d, "title", 100)}`, me.name, (items) => {
    if (!items[index] || fingerprint(items[index]) !== get(d, "print")) return CHANGED;
    const next = { ...items[index] };
    setHidden(next, def.key, hide);
    return items.map((x, i) => (i === index ? next : x));
  });
  revalidatePath("/admin", "layout");
  return error ? { error } : {};
}

/** index -1 adds a new item, hide saves it as a draft. */
export async function saveItem(key: string, index: number, print: string, data: unknown, hide = false): Promise<Result> {
  const me = await requireUser();
  const def = collectionDef(String(key));
  if (!def || !Number.isInteger(index)) return { error: "This item was not found." };
  const isNew = index === -1;
  if (isNew && !def.editable) return { error: "New items cannot be added here." };
  const errors: Errors = {};
  let saved: Item = {};
  const title = () => itemTitle(saved);
  // Checked once outside, so the history line can use the title.
  const page = def.groupsBySlug && data && typeof data === "object" ? { slug: String((data as Item).slug ?? ""), name: String((data as Item).name ?? "").slice(0, 100) } : {};
  const draft = { ...clean(fieldsFor(def, page), data, {}, {}), ...page };
  const error = await changeItems(def.key, `${isNew ? "Added" : "Edited"} ${itemTitle(def.key === "settings" ? { name: "contact details" } : draft)}`, me.name, (items) => {
    const old = isNew ? (def.blank ?? {}) : items[index];
    if (!old || (!isNew && fingerprint(old) !== print)) return CHANGED;
    saved = clean(fieldsFor(def, old), data, old, errors);
    if (def.editable) setHidden(saved, def.key, hide);
    if (!isNew && "slug" in old) saved.slug = old.slug;
    if (isNew && "slug" in saved && items.some((x) => x.slug === saved.slug && x.line === saved.line)) errors.slug = "Another item already uses this address.";
    if (def.key === "products") {
      const others = items.filter((_, i) => i !== index);
      saved.code = String(saved.code ?? "").toUpperCase().replace(/\s+/g, "") || codeOf({ ...saved, code: "" });
      if (!saved.code || others.some((x) => codeOf(x) === saved.code && !(data as Item).code)) saved.code = nextCode(saved.line, others);
      if (!/^[A-Z0-9-]{2,8}$/.test(String(saved.code))) errors.code = "Use up to 8 letters, numbers and hyphens.";
      else if (others.some((x) => codeOf(x) === saved.code)) errors.code = "Another product already has this code.";
    }
    if (Object.keys(errors).length) return "Please check the marked fields.";
    if (!isNew) return items.map((x, i) => (i === index ? saved : x));
    return def.key === "news" ? [saved, ...items] : [...items, saved];
  });
  if (error) return { error, errors };
  if (isNew) redirect(`${listHref(def.key)}?saved=${hide ? "draft" : 1}`);
  revalidatePath("/admin", "layout");
  return { ok: `${title()} is saved.${saved.status === "hidden" || saved.hidden ? " It is not shown on the website." : " The website is updated."}`, print: fingerprint(saved), ...(def.key === "products" ? { code: String(saved.code) } : {}) };
}

/** Moves an item to the place of another one. The items between them shift by one. */
export async function moveItem(_p: Result, d: FormData): Promise<Result> {
  const me = await requireUser();
  const def = collectionDef(get(d, "key")), index = Number(get(d, "index")), to = Number(get(d, "to"));
  if (!def?.sortable) return { error: "This list cannot be reordered." };
  const error = await changeItems(def.key, `Reordered ${def.label.toLowerCase()}`, me.name, (items) => {
    if (!items[index] || !items[to] || fingerprint(items[index]) !== get(d, "print") || fingerprint(items[to]) !== get(d, "toPrint")) return CHANGED;
    const next = [...items];
    next.splice(to, 0, ...next.splice(index, 1));
    return next;
  });
  revalidatePath("/admin", "layout");
  return error ? { error } : {};
}

export async function deleteItem(_p: Result, d: FormData): Promise<Result> {
  const me = await requireUser();
  const def = collectionDef(get(d, "key")), index = Number(get(d, "index"));
  if (!def?.editable) return { error: "This cannot be deleted." };
  if (def.key === "lines" || def.key === "industries") {
    const { loadItems } = await import("@/lib/admin/content");
    const [items, products] = [await loadItems(def.key), await loadItems("products")];
    const slug = items[index]?.slug as string;
    const used = products.filter((p) => (def.key === "lines" ? p.line === slug : (p.industries as string[]).includes(slug))).length;
    if (used) return { error: `${used} ${used === 1 ? "product still uses" : "products still use"} this. Change those products first.` };
  }
  const error = await changeItems(def.key, `Deleted ${get(d, "title", 100)}`, me.name, (items) => {
    if (!items[index] || fingerprint(items[index]) !== get(d, "print")) return CHANGED;
    return items.filter((_, i) => i !== index);
  });
  if (error) return { error };
  revalidatePath("/admin", "layout");
  redirect(`${listHref(def.key)}?deleted=1`);
}

export async function restore(_p: Result, d: FormData): Promise<Result> {
  const me = await requireUser();
  const id = Number(get(d, "id"));
  if (!Number.isInteger(id)) return { error: "Version not found." };
  const error = await undoTo(id, me.name);
  revalidatePath("/admin", "layout");
  return error ? { error } : { ok: "Done. The website shows the earlier version again." };
}

/* ---------- search ---------- */
/** The first results for the search in the top bar. */
export async function quickSearch(q: string): Promise<Hit[]> {
  const me = await requireUser();
  const { people, content } = await searchAdmin(String(q).trim().slice(0, 100), me.role);
  return [...people.slice(0, 3), ...content].slice(0, 7);
}
