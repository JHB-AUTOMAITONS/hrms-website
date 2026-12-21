import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CloudCheck, MessageCircle, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CheckList } from "@/components/ui/CheckList";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { FAQSection } from "@/components/sections/FAQSection";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { Testimonials } from "@/components/sections/Testimonials";
import { SalemLeadForm } from "@/components/salem/SalemLeadForm";
import { SalemPageView, TrackedCta } from "@/components/salem/TrackedCta";
import { buildMetadata, absoluteUrl } from "@/lib/seo/metadata";
import { keywordMap } from "@/lib/seo/keyword-map";
import { softwareApplicationSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";
import {
  salemAttendancePoints, salemChallenges, salemFaqs, salemFeatures, salemHighlights, salemIndustries,
  salemMobilePoints, salemPayrollPoints, salemRelatedLinks, salemServiceAreas, salemSteps, salemWhatsappPoints,
  salemWhy,
} from "@/lib/data/salem-landing";

const seo = keywordMap.hrmsSoftwareSalem;

export const metadata: Metadata = buildMetadata(seo);

const whatsappHref = `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(
  "Hi! I run a business in Salem and would like to know more about Manitham HRMS.",
)}`;

const structuredData = [
  softwareApplicationSchema({
    path: seo.path,
    description: seo.description,
    featureList: salemFeatures.map((f) => f.title),
  }),
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seo.title,
    url: absoluteUrl(seo.path),
    description: seo.description,
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
    about: { "@type": "Place", name: "Salem, Tamil Nadu, India" },
  },
];

export default function HrmsSoftwareSalemPage() {
  return (
    <>
      <SalemPageView />
      <Breadcrumbs items={[{ name: "HRMS Software in Salem", path: seo.path }]} />

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white py-14 sm:py-16">
        <div className="bg-dot-grid-light pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>HRMS Software in Salem</Eyebrow>
            <h1 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {seo.h1}
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-lg text-slate-600">
              Simplify employee management, attendance, payroll and HR operations with Manitham HRMS. A cloud-based HR
              solution designed to help Salem businesses manage their workforce efficiently.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <TrackedCta href="#demo-form" size="lg" event="salem_book_demo_click" location="hero">
                Book a Free Demo
              </TrackedCta>
              <TrackedCta href="/contact" variant="secondary" size="lg" event="salem_contact_sales_click" location="hero">
                Talk to Our Team
              </TrackedCta>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">One platform for your workforce</p>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {salemHighlights.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 rounded-xl border border-ink-900/6 bg-white/80 p-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-900/5">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-ink-900">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 2. Business challenges */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Salem business challenges"
            title="Managing Employees Across Salem? Simplify Your HR Operations."
            subtitle="Looking for HRMS software in Salem? Steel, textile, sago, silver and service businesses share the same everyday HR problems. Here is how Manitham HRMS, a cloud based HRMS software, deals with each."
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {salemChallenges.map((item) => (
              <div key={item.problem} className="glass rounded-2xl p-6">
                <h3 className="font-display text-base font-bold text-ink-900">{item.problem}</h3>
                <p className="mt-3 flex gap-2 text-sm text-pretty text-slate-600">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent-600" strokeWidth={3} aria-hidden="true" />
                  <span>{item.solution}</span>
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Features */}
      <FeatureGrid
        id="features"
        eyebrow="Features"
        title="HRMS Features for Employee Management in Salem"
        subtitle="Employee management software for Salem teams — every module works from the same employee record."
        items={salemFeatures}
        columns={3}
        className="glass-subtle border-x-0"
      />

      {/* 4. Industries */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Industries"
            title="HR Management Solutions for Salem Industries"
            subtitle="HRMS solutions for manufacturing, hospitality, healthcare and small businesses — built around shift work, records and payroll."
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {salemIndustries.map((industry) => (
              <article key={industry.title} className="glass flex flex-col rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink-900/[0.06]">
                <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-900/5">
                  <industry.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-4 text-lg font-bold text-ink-900">{industry.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{industry.context}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {industry.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <Check className="size-4 shrink-0 text-accent-600" strokeWidth={3} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                {industry.href ? (
                  <Link href={industry.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline">
                    HRMS for manufacturing <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                ) : null}
              </article>
            ))}
          </div>

          <div className="glass-subtle mx-auto mt-10 max-w-3xl rounded-2xl p-6 text-center">
            <h3 className="font-display text-base font-bold text-ink-900">Supporting businesses across Salem district</h3>
            <p className="mt-2 text-sm text-pretty text-slate-600">
              Manitham HRMS is cloud-based, so it can be used by teams in {salemServiceAreas.join(", ")} and nearby
              areas without installing anything on site. This page is for HRMS software in Salem and the surrounding
              region; it does not indicate a physical branch in any of these towns.
            </p>
          </div>
        </Container>
      </section>

      {/* 5. Attendance & GPS */}
      <section id="attendance" className="glass-subtle scroll-mt-24 border-x-0 py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Eyebrow>Attendance</Eyebrow>
            <h2 className="font-display mt-2 text-pretty text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Smart Employee Attendance Software in Salem
            </h2>
            <p className="mt-4 text-pretty text-slate-600">
              Factory-floor staff, field teams and office employees don&apos;t clock in the same way. Manitham&apos;s
              attendance management software supports biometric attendance, GPS-based mobile check-in and web punch-in,
              all feeding one attendance record.
            </p>
            <p className="mt-4 text-pretty text-slate-600">
              GPS attendance software raises a fair privacy question. In Manitham HRMS, location is captured only when
              your company has enabled location-based attendance, and it is visible to authorised HR and managers
              according to their permissions. Tell employees what is collected and why.{" "}
              <Link href="/app-privacy" className="font-medium text-brand-600 hover:underline">Read the mobile app privacy policy</Link>.
            </p>
            <div className="mt-6">
              <Link href="/attendance-management" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline">
                Explore attendance management <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="glass rounded-2xl p-6">
            <CheckList items={salemAttendancePoints} />
          </div>
        </Container>
      </section>

      {/* 6. Payroll */}
      <section id="payroll" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="glass order-2 rounded-2xl p-6 lg:order-1">
            <CheckList items={salemPayrollPoints} />
          </div>
          <div className="order-1 lg:order-2">
            <Eyebrow>Payroll</Eyebrow>
            <h2 className="font-display mt-2 text-pretty text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Simplify Payroll Processing for Salem Businesses
            </h2>
            <p className="mt-4 text-pretty text-slate-600">
              As payroll software for India, Manitham HRMS runs payroll from the attendance and leave records already in
              the system, so what you pay matches what actually happened that month. Statutory deductions are
              calculated from each employee&apos;s salary structure.
            </p>
            <p className="mt-4 text-sm text-pretty text-slate-500">
              This page covers calculation, payslips and reports. Confirm how you file PF, ESI, professional tax and TDS
              returns with your accountant or in a demo.
            </p>
            <div className="mt-6">
              <Link href="/payroll-software" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline">
                Explore payroll software <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Mobile */}
      <section className="glass-subtle border-x-0 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Employee mobile access"
            title="Manage Your Workforce Anytime, Anywhere"
            subtitle="Employees use the self-service portal from a mobile browser, and the Manitham HRMS mobile app supports attendance and everyday self-service."
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {salemMobilePoints.map((item) => (
              <div key={item.title} className="glass rounded-2xl p-6">
                <h3 className="font-display text-base font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm text-pretty text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm">
            <Link href="/employee-self-service" className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:underline">
              Learn about employee self-service <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </p>
        </Container>
      </section>

      {/* 8. WhatsApp assistant */}
      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Eyebrow>AI WhatsApp assistant</Eyebrow>
            <h2 className="font-display mt-2 text-pretty text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Your HR Assistant, Available Through WhatsApp
            </h2>
            <p className="mt-4 text-pretty text-slate-600">
              Employees message your company&apos;s WhatsApp number in plain language and get answers pulled from live
              HRMS data. There is no app to install and no separate login.
            </p>
            <Link href="/ai-whatsapp-assistant" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline">
              Explore the AI WhatsApp Assistant <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wide text-brand-700 uppercase">
              <MessageCircle className="size-4" aria-hidden="true" /> Employees can
            </p>
            <CheckList items={salemWhatsappPoints} />
          </div>
        </Container>
      </section>

      {/* 9. How it works */}
      <section className="glass-subtle border-x-0 py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="How it works" title="Get started in four steps" align="center" />
          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {salemSteps.map((step, index) => (
              <li key={step.title} className="glass relative rounded-2xl p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white shadow-sm shadow-brand-900/20">
                  {index + 1}
                </span>
                <h3 className="font-display mt-4 text-base font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm text-pretty text-slate-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 10. Why choose */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Why Manitham HRMS" title="Why Choose Manitham HRMS in Salem?" align="center" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {salemWhy.map((item, index) => (
              <div key={item.title} className="glass flex gap-4 rounded-2xl p-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-900/5">
                  {index === 1 ? <CloudCheck className="size-5" aria-hidden="true" /> : <ShieldCheck className="size-5" aria-hidden="true" />}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-ink-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-pretty text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 11. Testimonials — renders nothing until verified quotes exist in lib/data/social-proof.ts */}
      <Testimonials />

      {/* Lead form */}
      <section id="demo-form" className="glass-subtle scroll-mt-24 border-x-0 py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow="Free demo"
              title="Request a free HRMS demo for your Salem business"
              subtitle="Tell us about your team and we'll get in touch to walk you through the modules that matter most to you."
            />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Prefer WhatsApp? Message us
            </a>
          </div>
          <div className="glass rounded-2xl p-6 sm:p-8 lg:col-span-3">
            <SalemLeadForm />
          </div>
        </Container>
      </section>

      {/* 12. FAQ (renders FAQPage JSON-LD from the same visible data) */}
      <FAQSection faqs={salemFaqs} title="HRMS software in Salem — frequently asked questions" />

      <RelatedLinks links={salemRelatedLinks} title="Explore more from Manitham HRMS" />

      {/* 13. Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-ink-950 to-ink-950 py-16 sm:py-20">
        <div className="bg-dot-grid-dark pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_50%_100%,rgba(53,112,191,0.3),transparent_70%)]"
          aria-hidden="true"
        />
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-display max-w-2xl text-balance text-3xl font-bold text-white sm:text-4xl">
            Ready to Simplify HR Management in Your Salem Business?
          </h2>
          <p className="max-w-xl text-pretty text-slate-300">
            Discover how Manitham HRMS can simplify employee attendance, payroll, leave and workforce management.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <TrackedCta href="#demo-form" variant="inverse" size="lg" event="salem_book_demo_click" location="final_cta">
              Book Your Free Demo
            </TrackedCta>
            <TrackedCta href={whatsappHref} variant="outlineLight" size="lg" event="salem_whatsapp_click" location="final_cta">
              <MessageCircle className="size-5" aria-hidden="true" />
              Contact Sales on WhatsApp
            </TrackedCta>
          </div>
        </Container>
      </section>

      <JsonLd data={structuredData} />
    </>
  );
}
