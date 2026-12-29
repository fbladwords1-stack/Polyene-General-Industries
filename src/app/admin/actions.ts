"use server";

import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkPassword, endSession, hashPassword, hasUsers, requireUser, setupKeyOk, signIn, startSession, type Role } from "@/lib/admin/auth";
import { allItems, changeItems, fingerprint, itemTitle, loadItems, newest, undoTo, type Item } from "@/lib/admin/content";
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
  (await draftMode()).disable();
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
    // Changes saved for later go along: into the draft, or onto the website.
    const next = { ...newest(items[index]) };
    setHidden(next, def.key, hide);
    return items.map((x, i) => (i === index ? next : x));
  });
  revalidatePath("/admin", "layout");
  return error ? { error } : {};
}

/** live: on the website now. draft: not on the website. later: the website keeps the old version until the changes are published. */
export type SaveAs = "live" | "draft" | "later";

/** index -1 adds a new item. */
export async function saveItem(key: string, index: number, print: string, data: unknown, as: SaveAs = "live"): Promise<Result> {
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
  const error = await changeItems(def.key, `${isNew ? "Added" : as === "later" ? "Saved for later:" : "Edited"} ${itemTitle(def.key === "settings" ? { name: "contact details" } : draft)}`, me.name, (items) => {
    const now = items[index];
    if (!isNew && (!now || fingerprint(now) !== print)) return CHANGED;
    const old = isNew ? (def.blank ?? {}) : newest(now);
    // A draft is not on the website anyway, so it is simply saved.
    const later = as === "later" && !isNew && now.hidden !== true && now.status !== "hidden";
    saved = clean(fieldsFor(def, old), data, old, errors);
    if (def.editable) setHidden(saved, def.key, as === "draft" || (as === "later" && !later));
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
    if (later) saved = { ...now, pending: saved };
    if (!isNew) return items.map((x, i) => (i === index ? saved : x));
    return def.key === "news" ? [saved, ...items] : [...items, saved];
  });
  if (error) return { error, errors };
  if (isNew) redirect(`${listHref(def.key)}?saved=${as === "live" ? 1 : "draft"}`);
  revalidatePath("/admin", "layout");
  const state = saved.pending ? " The website still shows the old version." : saved.status === "hidden" || saved.hidden ? " It is not shown on the website." : " The website is updated.";
  return { ok: `${def.key === "settings" ? "Contact details are" : `${title()} is`} saved.${state}`, print: fingerprint(saved), ...(def.key === "products" ? { code: String(newest(saved).code) } : {}) };
}

/** Publishes the changes saved for later, or throws them away. */
export async function settlePending(_p: Result, d: FormData): Promise<Result> {
  const me = await requireUser();
  const def = collectionDef(get(d, "key")), index = Number(get(d, "index")), drop = get(d, "drop") === "1";
  if (!def) return { error: "This item was not found." };
  const error = await changeItems(def.key, `${drop ? "Discarded changes to" : "Published changes to"} ${get(d, "title", 100)}`, me.name, (items) => {
    const now = items[index];
    if (!now?.pending || fingerprint(now) !== get(d, "print")) return CHANGED;
    const { pending: _pending, ...live } = now;
    return items.map((x, i) => (i === index ? (drop ? live : newest(now)) : x));
  });
  revalidatePath("/admin", "layout");
  return error ? { error } : { ok: drop ? "Changes removed." : "Published." };
}

export type Bulk = "publish" | "draft" | "delete";
/** Publishes, hides or deletes several items of one list as a single step in the history. */
export async function bulkChange(key: string, picks: { index: number; print: string }[], what: Bulk): Promise<Result> {
  const me = await requireUser();
  const def = collectionDef(String(key));
  if (!def?.editable || !Array.isArray(picks) || !picks.length || picks.length > 300 || !["publish", "draft", "delete"].includes(what)) return { error: "Please choose the items first." };
  const at = new Map(picks.map((p) => [Number(p.index), String(p.print)]));
  const items = await loadItems(def.key);
  if (what === "delete") {
    const used = await stillUsed(def.key, [...at.keys()].map((i) => items[i]?.slug as string));
    if (used) return { error: used };
  }
  const n = `${at.size} ${at.size === 1 ? def.one : def.label.toLowerCase()}`;
  const error = await changeItems(def.key, `${what === "delete" ? "Deleted" : what === "draft" ? "Moved to draft:" : "Published"} ${n}`, me.name, (now) => {
    for (const [i, print] of at) if (!now[i] || fingerprint(now[i]) !== print) return CHANGED;
    if (what === "delete") return now.filter((_, i) => !at.has(i));
    return now.map((x, i) => {
      if (!at.has(i)) return x;
      const next = { ...newest(x) };
      setHidden(next, def.key, what === "draft");
      return next;
    });
  });
  revalidatePath("/admin", "layout");
  return error ? { error } : { ok: what === "delete" ? `${n} deleted. You can bring them back from History.` : what === "draft" ? `${n} moved to draft.` : `${n} on the website.` };
}

/** Categories and industries cannot go while products point to them. */
async function stillUsed(key: string, slugs: string[]): Promise<string | null> {
  if (key !== "lines" && key !== "industries") return null;
  const used = (await loadItems("products")).filter((p) => (key === "lines" ? slugs.includes(p.line as string) : ((p.industries as string[]) ?? []).some((x) => slugs.includes(x)))).length;
  return used ? `${used} ${used === 1 ? "product still uses" : "products still use"} this. Change those products first.` : null;
}

export interface LibraryPhoto { src: string; alt: string; name?: string; width?: number; height?: number }
/** Photos already on the website or uploaded before, newest upload first. */
export async function photoLibrary(): Promise<LibraryPhoto[]> {
  await requireUser();
  const [content, uploads] = await Promise.all([allItems(), query<{ id: string; name: string; width: number; height: number }>("SELECT id, name, width, height FROM polyene.media WHERE type LIKE 'image/%' ORDER BY at DESC LIMIT 200")]);
  const found = new Map<string, LibraryPhoto>();
  const collect = (v: unknown) => {
    if (Array.isArray(v)) v.forEach(collect);
    else if (v && typeof v === "object") {
      const o = v as Item;
      if (typeof o.src === "string" && /^(\/|https:\/\/images\.unsplash\.com\/)/.test(o.src) && !found.has(o.src)) found.set(o.src, { src: o.src, alt: String(o.alt ?? ""), width: o.width as number, height: o.height as number });
      Object.values(o).forEach(collect);
    }
  };
  collect(content.map((x) => x.item));
  const mine = uploads.map((u) => { const src = `/media/${u.id}.webp`; return ({ src, alt: "", width: u.width, height: u.height, ...found.get(src), name: u.name }); });
  const own = new Set(mine.map((x) => x.src));
  return [...mine, ...[...found.values()].filter((x) => !own.has(x.src))];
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
  const used = await stillUsed(def.key, [(await loadItems(def.key))[index]?.slug as string]);
  if (used) return { error: used };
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
  return error ? { error } : { ok: "Undone." };
}

/* ---------- search ---------- */
/** The first results for the search in the top bar. */
export async function quickSearch(q: string): Promise<Hit[]> {
  const me = await requireUser();
  const { people, content } = await searchAdmin(String(q).trim().slice(0, 100), me.role);
  return [...people.slice(0, 3), ...content].slice(0, 7);
}
