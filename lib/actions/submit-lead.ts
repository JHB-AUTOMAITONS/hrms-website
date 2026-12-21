"use server";

import { headers } from "next/headers";
import { SALEM_EMPLOYEE_RANGES, SALEM_FEATURES, SALEM_INDUSTRIES } from "@/lib/data/salem-lead-options";

export interface LeadFormState {
  status: "idle" | "success" | "error";
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Google Apps Script Web App bound to the "HRMS Leads" Google Sheet.
// Hardcoded so lead capture works without extra config; override via env
// to point a different environment (e.g. staging) at a different sheet.
const GOOGLE_APPS_SCRIPT_URL =
  process.env.GOOGLE_APPS_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbwn7dtDpm_ECJccWo9XazmikUelMvkDnJEZXiZ0rz0p6VEavobqgrdBViEdCYy_vtAN3w/exec";

// GoHighLevel (connect.automationclub.in) "Inbound Webhook" workflow trigger.
// Each submission is POSTed here so the workflow can create/update the contact
// and run the follow-up automation. Set GHL_WEBHOOK_URL to enable it.
const GHL_WEBHOOK_URL = process.env.GHL_WEBHOOK_URL;

type Lead = {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  source: string;
  /** Extra structured fields (landing-page forms). Forwarded to GoHighLevel as-is. */
  extras?: Record<string, string>;
};

/** Appends the lead as a row in the "HRMS Leads" Google Sheet via Apps Script. */
async function submitToGoogleSheet(lead: Lead): Promise<void> {
  const body = new URLSearchParams({
    fullName: lead.name,
    workEmail: lead.email,
    company: lead.company,
    phoneNumber: lead.phone,
    requirement: lead.message,
  });

  const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!response.ok) throw new Error(`Google Apps Script responded with ${response.status}`);

  // Apps Script Web Apps redirect through script.googleusercontent.com and
  // reply 200 for that hop even when the script itself reports a failure
  // (e.g. a missing sheet), so the real result has to come from the body.
  const text = await response.text();
  let result: { success?: boolean; message?: string } | null = null;
  try {
    result = JSON.parse(text);
  } catch {
    // Non-JSON response — fall through and treat the 2xx status as success.
  }
  if (result?.success === false) {
    throw new Error(result.message || "Google Apps Script reported a failure.");
  }
}

/** Posts the lead to a GoHighLevel "Inbound Webhook" workflow trigger. */
/** Resolves true if sent, false if no webhook is configured. */
async function submitToGoHighLevel(lead: Lead): Promise<boolean> {
  if (!GHL_WEBHOOK_URL) return false;

  const [firstName, ...rest] = lead.name.split(/\s+/);

  const response = await fetch(GHL_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      first_name: firstName,
      last_name: rest.join(" "),
      full_name: lead.name,
      email: lead.email,
      phone: lead.phone,
      company_name: lead.company,
      message: lead.message,
      source: lead.source,
      ...lead.extras,
    }),
  });
  if (!response.ok) throw new Error(`GoHighLevel webhook responded with ${response.status}`);
  return true;
}

/**
 * Handles both the /contact and /book-demo forms. Validates input, then
 * sends it to the "HRMS Leads" Google Sheet and to the GoHighLevel webhook
 * (which triggers the follow-up automation).
 */
export async function submitLead(_prevState: LeadFormState, formData: FormData): Promise<LeadFormState> {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const company = formData.get("company")?.toString().trim();
  const phone = formData.get("phone")?.toString().trim() ?? "";
  const message = formData.get("message")?.toString().trim() ?? "";
  const source = formData.get("source")?.toString().trim() || "website";

  if (!name || !email || !company) {
    return { status: "error", message: "Please fill in your name, work email and company." };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  return dispatchLead({ name, email, company, phone, message, source });
}

/**
 * Sends a lead to both destinations independently: the Google Sheet is the
 * record, GoHighLevel triggers the follow-up automation. The visitor only
 * sees an error if neither one accepted the lead.
 */
async function dispatchLead(lead: Lead): Promise<LeadFormState> {
  const [sheet, ghl] = await Promise.allSettled([submitToGoogleSheet(lead), submitToGoHighLevel(lead)]);
  if (sheet.status === "rejected") console.error("Lead -> Google Sheet failed:", sheet.reason);
  if (ghl.status === "rejected") console.error("Lead -> GoHighLevel failed:", ghl.reason);

  const ghlSent = ghl.status === "fulfilled" && ghl.value;
  if (sheet.status === "rejected" && !ghlSent) {
    return {
      status: "error",
      message: "Something went wrong submitting your request. Please try again or email us directly.",
    };
  }

  return { status: "success" };
}

// ---------------------------------------------------------------------------
// Location landing pages (e.g. /hrms-software-salem)
// ---------------------------------------------------------------------------

export interface LandingLeadState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "company" | "phone" | "email" | "industry" | "employees", string>>;
  /** Echoed back on error so the form keeps what the visitor typed. */
  values?: Record<string, string | string[]>;
}

const INDIAN_MOBILE = /^(?:\+?91)?[6-9]\d{9}$/;
const MIN_FILL_MS = 2500;
const MAX_FIELD = 200;

// Best-effort per-instance throttle (serverless instances don't share memory, so this only
// blunts naive bursts; the honeypot and fill-time checks do the main bot filtering).
const recentByIp = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function throttled(ip: string): boolean {
  const now = Date.now();
  const hits = (recentByIp.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recentByIp.set(ip, hits);
  if (recentByIp.size > 5000) recentByIp.clear();
  return hits.length > MAX_PER_WINDOW;
}

function clean(value: FormDataEntryValue | null, max = MAX_FIELD): string {
  return (value?.toString() ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

/**
 * Handles the Salem landing-page enquiry form. Reuses the same Google Sheet and
 * GoHighLevel destinations as /contact, adding industry, headcount, interested
 * features and lead-source / UTM attribution.
 */
export async function submitSalemLead(_prev: LandingLeadState, formData: FormData): Promise<LandingLeadState> {
  const name = clean(formData.get("name"));
  const company = clean(formData.get("company"));
  const phoneRaw = clean(formData.get("phone"), 30);
  const email = clean(formData.get("email"));
  const industry = clean(formData.get("industry"));
  const employees = clean(formData.get("employees"));
  const features = formData
    .getAll("features")
    .map((f) => clean(f))
    .filter((f): f is (typeof SALEM_FEATURES)[number] => (SALEM_FEATURES as readonly string[]).includes(f));

  const values = { name, company, phone: phoneRaw, email, industry, employees, features };

  // Spam protection: honeypot (hidden field humans never fill) and a minimum fill time.
  const honeypot = clean(formData.get("company_website"));
  const elapsed = Number(formData.get("elapsed_ms"));
  if (honeypot || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return { status: "error", message: "We couldn't verify this submission. Please wait a moment and try again.", values };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) {
    return { status: "error", message: "Too many requests. Please try again in a few minutes or message us on WhatsApp.", values };
  }

  const fieldErrors: NonNullable<LandingLeadState["fieldErrors"]> = {};
  if (name.length < 2) fieldErrors.name = "Please enter your full name.";
  if (company.length < 2) fieldErrors.company = "Please enter your company name.";
  const phoneDigits = phoneRaw.replace(/[\s-]/g, "");
  if (!INDIAN_MOBILE.test(phoneDigits)) fieldErrors.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!EMAIL_PATTERN.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (!(SALEM_INDUSTRIES as readonly string[]).includes(industry)) fieldErrors.industry = "Please choose your industry.";
  if (!(SALEM_EMPLOYEE_RANGES as readonly string[]).includes(employees)) fieldErrors.employees = "Please choose your team size.";
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please correct the highlighted fields.", fieldErrors, values };
  }

  const leadSource = clean(formData.get("lead_source")) || "Salem Landing Page";
  const landingPageUrl = clean(formData.get("landing_page_url"), 500);
  const utmSource = clean(formData.get("utm_source"));
  const utmMedium = clean(formData.get("utm_medium"));
  const utmCampaign = clean(formData.get("utm_campaign"));

  // The Google Sheet has fixed columns, so the extra details travel inside the
  // "requirement" text there, and as discrete fields to GoHighLevel.
  const message = [
    `Industry: ${industry}`,
    `Employees: ${employees}`,
    `Interested features: ${features.length ? features.join(", ") : "Not specified"}`,
    `Lead source: ${leadSource}`,
    `Landing page: ${landingPageUrl || "n/a"}`,
    `UTM source: ${utmSource || "-"} | medium: ${utmMedium || "-"} | campaign: ${utmCampaign || "-"}`,
  ].join("\n");

  const result = await dispatchLead({
    name,
    email,
    company,
    phone: phoneDigits,
    message,
    source: leadSource,
    extras: {
      industry,
      number_of_employees: employees,
      interested_features: features.join(", "),
      lead_source: leadSource,
      landing_page_url: landingPageUrl,
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
    },
  });

  return result.status === "success" ? { status: "success" } : { status: "error", message: result.message, values };
}
