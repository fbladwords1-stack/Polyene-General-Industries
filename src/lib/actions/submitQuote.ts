"use server";

import { headers } from "next/headers";
import { saveEnquiry, type NewEnquiry } from "@/lib/admin/enquiries";
import { siteSettings } from "@/lib/constants";
import { getSiteSettings } from "@/lib/cms/fetchers";

export interface FormState {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Record<string, string>;
  /** Submitted values, returned on error so the form can refill itself. */
  values?: Record<string, string>;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

function field(data: FormData, name: string, max = 500): string {
  return String(data.get(name) ?? "").trim().slice(0, max);
}

async function verifyTurnstile(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured: rely on the honeypot
  if (!token) return false;
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "";
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const json = (await res.json()) as { success: boolean };
  return json.success;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Keeps the enquiry in the admin and emails it. One of the two is enough for the visitor's request to count as received. */
async function receive(enquiry: NewEnquiry, subject: string, rows: [string, string][]): Promise<boolean> {
  const [stored, sent] = await Promise.all([
    saveEnquiry(enquiry),
    deliver(subject, rows, enquiry.email).catch((e) => {
      console.error("[enquiry] email failed", e);
      return false;
    }),
  ]);
  return stored || sent;
}

async function deliver(subject: string, rows: [string, string][], replyTo: string) {
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#5a6478">${escapeHtml(k)}</td><td>${escapeHtml(v || "-")}</td></tr>`)
    .join("")}</table>`;
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) {
    // Local development without a database or email: show it in the terminal.
    if (process.env.NODE_ENV === "production") return false;
    console.info(`[enquiry] ${subject}`, Object.fromEntries(rows));
    return true;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL ?? "website@polyene.in",
      to: to.split(",").map((s) => s.trim()),
      reply_to: replyTo,
      subject,
      html,
    }),
  });
  if (!res.ok) console.error("[enquiry] email failed", res.status, await res.text());
  return res.ok;
}

function valuesOf(data: FormData, names: string[]) {
  return Object.fromEntries(names.map((n) => [n, field(data, n, 3000)]));
}

function commonChecks(data: FormData) {
  const errors: Record<string, string> = {};
  const name = field(data, "name", 120);
  const email = field(data, "email", 200);
  const phone = field(data, "phone", 30);
  if (!name) errors.name = "Please enter your name.";
  if (!EMAIL.test(email)) errors.email = "Please enter a valid email address.";
  if (!PHONE.test(phone)) errors.phone = "Please enter a valid phone number.";
  return { errors, name, email, phone };
}

/** Request a Quote. No payment, cart or checkout. */
export async function submitQuote(_prev: FormState, data: FormData): Promise<FormState> {
  // Honeypot: real visitors never fill this hidden field.
  if (field(data, "website")) return { status: "success", message: "Thank you. We will reply soon." };

  const { errors, name, email, phone } = commonChecks(data);
  const product = field(data, "product", 200);
  const quantity = field(data, "quantity", 60);
  const city = field(data, "city", 120);
  const company = field(data, "company", 160);
  const message = field(data, "message", 3000);
  if (!product) errors.product = "Please tell us which product you need.";
  if (!quantity) errors.quantity = "Please enter an approximate quantity.";
  if (!city) errors.city = "Please enter your city and country.";
  const values = valuesOf(data, ["product", "quantity", "city", "name", "company", "phone", "email", "message"]);
  if (Object.keys(errors).length) return { status: "error", message: "Please check the highlighted fields.", errors, values };

  if (!(await verifyTurnstile(field(data, "cf-turnstile-response", 2048)))) {
    return { status: "error", message: "We could not verify the form. Please try again.", values };
  }

  const ok = await receive({ type: "quote", product, quantity, city, name, company, phone, email, message }, `Quote request: ${product}`, [
    ["Product", product], ["Quantity", quantity], ["City / country", city], ["Name", name],
    ["Company", company], ["Phone", phone], ["Email", email], ["Message", message],
  ]);

  // The request is safe by now, so a slow settings read must not turn this into an error.
  const { replyTime } = await getSiteSettings().catch(() => siteSettings);
  return ok
    ? { status: "success", message: `Thank you, ${name}. Your request for ${product} has reached our sales team. We will reply within ${replyTime}.` }
    : { status: "error", message: "Something went wrong sending your request. Please call or email us instead.", values };
}

/** General contact form. */
export async function submitContact(_prev: FormState, data: FormData): Promise<FormState> {
  if (field(data, "website")) return { status: "success", message: "Thank you. We will be in touch." };
  const { errors, name, email, phone } = commonChecks(data);
  const message = field(data, "message", 3000);
  if (!message) errors.message = "Please enter a message.";
  const values = valuesOf(data, ["name", "company", "phone", "email", "message"]);
  if (Object.keys(errors).length) return { status: "error", message: "Please check the highlighted fields.", errors, values };
  if (!(await verifyTurnstile(field(data, "cf-turnstile-response", 2048)))) {
    return { status: "error", message: "We could not verify the form. Please try again.", values };
  }
  const ok = await receive({ type: "contact", name, company: field(data, "company", 160), phone, email, message }, `Website enquiry from ${name}`, [
    ["Name", name], ["Company", field(data, "company", 160)], ["Phone", phone], ["Email", email], ["Message", message],
  ]);
  return ok
    ? { status: "success", message: `Thank you, ${name}. We will be in touch soon.` }
    : { status: "error", message: "Something went wrong. Please call or email us instead.", values };
}
