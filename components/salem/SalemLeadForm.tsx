"use client";

import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { submitSalemLead, type LandingLeadState } from "@/lib/actions/submit-lead";
import { SALEM_EMPLOYEE_RANGES, SALEM_FEATURES, SALEM_INDUSTRIES } from "@/lib/data/salem-lead-options";
import { trackEvent } from "@/lib/analytics/track";
import { siteConfig } from "@/lib/site-config";

const initialState: LandingLeadState = { status: "idle" };

const inputClasses =
  "w-full rounded-lg border border-ink-900/15 bg-white/80 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus-visible:border-brand-500 focus-visible:bg-white aria-[invalid=true]:border-red-500";

const whatsappHref = `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(
  "Hi! I run a business in Salem and would like to know more about Manitham HRMS.",
)}`;

function str(value: string | string[] | undefined): string {
  return Array.isArray(value) ? "" : (value ?? "");
}

export function SalemLeadForm() {
  const [state, formAction, isPending] = useActionState(submitSalemLead, initialState);
  const renderedAt = useRef(0);
  const started = useRef(false);
  const reported = useRef<LandingLeadState | null>(null);

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  // Report each server outcome exactly once — success only fires after the backend accepted the lead.
  useEffect(() => {
    if (state === initialState || reported.current === state) return;
    reported.current = state;
    if (state.status === "success") {
      trackEvent("salem_form_success", { page: "hrms-software-salem" });
      trackEvent("generate_lead", { lead_source: "Salem Landing Page" });
    } else if (state.status === "error") {
      trackEvent("salem_form_error", { page: "hrms-software-salem" });
    }
  }, [state]);

  function handleSubmit(formData: FormData) {
    // Attribution is read at submit time so it always reflects the URL the visitor actually landed on.
    const params = new URLSearchParams(window.location.search);
    formData.set("landing_page_url", `${window.location.origin}${window.location.pathname}`);
    formData.set("utm_source", params.get("utm_source") ?? "");
    formData.set("utm_medium", params.get("utm_medium") ?? "");
    formData.set("utm_campaign", params.get("utm_campaign") ?? "");
    formData.set("elapsed_ms", String(renderedAt.current ? Date.now() - renderedAt.current : 0));
    trackEvent("salem_form_submit", { page: "hrms-software-salem" });
    return formAction(formData);
  }

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-3 rounded-2xl border border-accent-500/20 bg-accent-500/10 p-8 text-center">
        <CheckCircle2 className="size-10 text-accent-600" aria-hidden="true" />
        <h3 className="font-display text-lg font-bold text-ink-900">Thanks — we&apos;ve received your enquiry</h3>
        <p className="text-sm text-slate-600">
          Our team will contact you to arrange your free HRMS demo. You can also reach us directly on WhatsApp.
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("salem_whatsapp_click", { page: "hrms-software-salem", location: "form_success" })}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  // Selects and checkboxes are keyed by their echoed value: React's post-action form reset restores
  // the *previous* defaultValue for them, so they must remount to show what the visitor chose.
  const errors = state.fieldErrors ?? {};
  const values = state.values ?? {};
  const selectedFeatures = Array.isArray(values.features) ? values.features : [];

  return (
    <form
      action={handleSubmit}
      className="space-y-4"
      onFocusCapture={() => {
        if (started.current) return;
        started.current = true;
        trackEvent("salem_form_start", { page: "hrms-software-salem" });
      }}
    >
      <input type="hidden" name="lead_source" value="Salem Landing Page" />
      {/* Honeypot: invisible to people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="salem-company-website">Company website (leave blank)</label>
        <input id="salem-company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="salem-name" error={errors.name}>
          <input id="salem-name" name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" defaultValue={str(values.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "salem-name-err" : undefined} className={inputClasses} placeholder="Your name" />
        </Field>
        <Field label="Company name" htmlFor="salem-company" error={errors.company}>
          <input id="salem-company" name="company" type="text" required minLength={2} maxLength={120} autoComplete="organization" defaultValue={str(values.company)} aria-invalid={!!errors.company} aria-describedby={errors.company ? "salem-company-err" : undefined} className={inputClasses} placeholder="Company name" />
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Mobile number" htmlFor="salem-phone" error={errors.phone}>
          <input id="salem-phone" name="phone" type="tel" inputMode="tel" required pattern="(\+?91[\s\-]?)?[6-9][0-9]{9}" title="10-digit Indian mobile number" autoComplete="tel" defaultValue={str(values.phone)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "salem-phone-err" : undefined} className={inputClasses} placeholder="98765 43210" />
        </Field>
        <Field label="Email" htmlFor="salem-email" error={errors.email}>
          <input id="salem-email" name="email" type="email" required maxLength={120} autoComplete="email" defaultValue={str(values.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "salem-email-err" : undefined} className={inputClasses} placeholder="you@company.com" />
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Industry" htmlFor="salem-industry" error={errors.industry}>
          <select key={`industry-${str(values.industry)}`} id="salem-industry" name="industry" required defaultValue={str(values.industry)} aria-invalid={!!errors.industry} aria-describedby={errors.industry ? "salem-industry-err" : undefined} className={inputClasses}>
            <option value="" disabled>Select industry</option>
            {SALEM_INDUSTRIES.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Number of employees" htmlFor="salem-employees" error={errors.employees}>
          <select key={`employees-${str(values.employees)}`} id="salem-employees" name="employees" required defaultValue={str(values.employees)} aria-invalid={!!errors.employees} aria-describedby={errors.employees ? "salem-employees-err" : undefined} className={inputClasses}>
            <option value="" disabled>Select team size</option>
            {SALEM_EMPLOYEE_RANGES.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2 block text-sm font-medium text-ink-900">Interested features <span className="font-normal text-slate-500">(optional)</span></legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SALEM_FEATURES.map((feature) => (
            <label key={feature} className="flex cursor-pointer items-center gap-2 rounded-lg border border-ink-900/10 bg-white/60 px-3 py-2 text-sm text-slate-700 has-[:checked]:border-brand-400 has-[:checked]:bg-brand-50">
              <input key={`${feature}-${selectedFeatures.includes(feature)}`} type="checkbox" name="features" value={feature} defaultChecked={selectedFeatures.includes(feature)} className="size-4 accent-brand-600" />
              {feature}
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite">
        {state.status === "error" && state.message ? (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.message}</p>
        ) : null}
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
        {isPending ? "Submitting…" : "Book My Free Demo"}
      </Button>
      <p className="text-center text-xs text-slate-500">By submitting, you agree to be contacted about Manitham HRMS.</p>
    </form>
  );
}

function Field({ label, htmlFor, error, children }: { label: string; htmlFor: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink-900">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-err`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
