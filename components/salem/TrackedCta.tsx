"use client";

import { useEffect, type ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics/track";

type TrackedCtaProps = ComponentProps<typeof ButtonLink> & {
  /** GA4 / Clarity event name fired on click, e.g. "salem_whatsapp_click". */
  event: string;
  /** Where on the page the CTA sits — sent as the `location` event parameter. */
  location: string;
};

/** ButtonLink that reports clicks through the site's existing trackEvent helper (GA4 + Clarity). */
export function TrackedCta({ event, location, onClick, ...props }: TrackedCtaProps) {
  return (
    <ButtonLink
      {...props}
      onClick={(e) => {
        trackEvent(event, { page: "hrms-software-salem", location });
        onClick?.(e);
      }}
    />
  );
}

/**
 * Fires one `salem_landing_page_view` event per mount, on top of GA4's automatic page_view.
 * GA and Clarity load `afterInteractive`, i.e. after this component hydrates, so wait (briefly)
 * for them instead of calling trackEvent while it would still be a silent no-op.
 */
export function SalemPageView() {
  useEffect(() => {
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (window.gtag || window.clarity || tries > 40) {
        clearInterval(timer);
        trackEvent("salem_landing_page_view", { page: "hrms-software-salem" });
      }
    }, 250);
    return () => clearInterval(timer);
  }, []);
  return null;
}
