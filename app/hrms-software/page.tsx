import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Users, Fingerprint, Wallet, LineChart, Workflow, Smartphone } from "lucide-react";
import { FeaturePageTemplate, type FeaturePageContent } from "@/components/templates/FeaturePageTemplate";
import { buildMetadata } from "@/lib/seo/metadata";
import { keywordMap } from "@/lib/seo/keyword-map";

export const metadata: Metadata = buildMetadata(keywordMap.hrmsSoftware);

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-brand-600 hover:underline">
      {children}
    </Link>
  );
}

const content: FeaturePageContent = {
  path: keywordMap.hrmsSoftware.path,
  breadcrumbLabel: "HRMS Software",
  heroEyebrow: "HRMS Software",
  h1: keywordMap.hrmsSoftware.h1,
  heroSubtitle:
    "Manitham HRMS is complete HRMS software that replaces spreadsheets and disconnected tools with one system for employee records, attendance, leave, payroll, performance and recruitment — connected end to end.",
  highlights: ["Cloud-based", "One employee record", "Mobile access", "Built for Indian payroll"],
  mockupKind: "overview",
  overviewTitle: "What HRMS software actually does",
  overviewParagraphs: [
    "HRMS stands for Human Resource Management System. Instead of tracking employee data in spreadsheets, attendance in a separate register, and payroll in yet another tool, an HRMS brings all of it into one connected system.",
    "That matters because HR data doesn't live in isolation — a new hire's join date affects their leave balance, their attendance affects payroll, and their department determines who approves their requests. Manitham HRMS is built around one employee record that every module reads from, so you enter information once and it's accurate everywhere.",
  ],
  overviewBullets: [
    "Employee database with documents, departments and org structure",
    "Attendance tracking with biometric, GPS and mobile check-in",
    "Leave management with configurable policies and approvals",
    "Payroll with Indian statutory compliance built in",
    "Performance management and recruitment in the same platform",
  ],
  capabilitiesTitle: "One platform, every core HR function",
  capabilitiesSubtitle: "Each module works on its own, or together as a complete system.",
  capabilities: [
    { icon: Users, title: "Employee Management", description: "Centralized records, documents and organization structure.", href: "/employee-management" },
    { icon: Fingerprint, title: "Attendance", description: "Biometric, GPS and mobile attendance with shift tracking.", href: "/attendance-management" },
    { icon: Wallet, title: "Payroll", description: "Automated salary processing with PF, ESI, PT and TDS.", href: "/payroll-software" },
    { icon: LineChart, title: "Performance", description: "Goals, appraisals and manager feedback in one cycle.", href: "/performance-management" },
    { icon: Smartphone, title: "Self-Service", description: "Employees handle routine requests without emailing HR.", href: "/employee-self-service" },
    { icon: Workflow, title: "Automation", description: "Approval workflows and reminders that run on their own.", href: "/hr-compliance" },
  ],
  contentSections: [
    {
      id: "what-is-an-hr-management-system",
      title: "What is a human resource management system, and who uses it?",
      paragraphs: [
        <>
          A human resource management system (HRMS) is software that manages the employee lifecycle — from hiring and onboarding through attendance, leave, payroll, performance and exit — in one place. You will also see it called HR management software or human resource management software; the terms are used interchangeably. For a fuller walkthrough, read{" "}
          <A href="/resources/what-is-hrms-software">what is HRMS software</A>.
        </>,
        "An HR management system is not only for HR. The same data serves several roles, each with a different view of it.",
      ],
      bulletsTitle: "Who uses an HR management system",
      bullets: [
        "HR teams — maintain records, run policies, process payroll and stay compliant",
        "Managers — approve leave and attendance requests and see their team's availability",
        "Employees — check payslips, apply for leave and update details through self-service",
        "Finance and owners — rely on accurate payroll inputs and headcount reporting",
      ],
    },
    {
      id: "how-an-hr-management-system-works",
      title: "How does an HR management system work?",
      paragraphs: [
        "An HR management system works by keeping one employee record and letting every module read from it. When someone joins, their department, manager, shift and pay structure are set up once. From then on, the system applies those details automatically.",
        "In practice the flow is simple: employees mark attendance and request leave; the request routes to the right manager for approval; approved attendance and leave feed payroll; and HR reviews the results in reports. Because each step reads the same record, nothing is re-keyed between tools.",
      ],
      bulletsTitle: "The flow in four steps",
      bullets: [
        "Set up the employee record, departments and approval chains",
        "Capture attendance and leave through biometric, GPS or mobile check-in",
        "Route requests to managers and apply policies automatically",
        "Feed approved data into payroll and review it in HR reports",
      ],
    },
    {
      id: "hr-management-system-features",
      title: "Key HR management system features to look for",
      paragraphs: [
        <>
          Beyond the core modules above, a few capabilities decide how well an HR management system works day to day. <A href="/employee-self-service">Employee self-service</A> removes routine requests from HR&apos;s inbox. HR automation — approval routing, reminders and policy rules, as covered in our guide to{" "}
          <A href="/resources/automate-hr-processes">automating HR processes</A> — removes repeat manual work.
        </>,
        <>
          Reporting and <A href="/resources/hr-analytics-software">HR analytics</A> turn records into headcount, attendance and leave insight. Workforce management covers shifts, rosters and attendance rules for teams that don&apos;t work fixed hours, and <A href="/hr-compliance">HR compliance</A> support keeps records and statutory filings organized.
        </>,
      ],
      bulletsTitle: "Feature checklist",
      bullets: [
        "Employee self-service on mobile for employees and managers",
        "Configurable approval workflows and automated reminders",
        "Reports and dashboards on headcount, attendance and leave",
        "Shift and workforce management with attendance rules",
        "Role-based access so people see only what they should",
        "Exportable, audit-ready history across attendance, leave and payroll",
      ],
    },
    {
      id: "hrms-vs-hris-vs-hcm",
      title: "HRMS vs HRIS vs HCM: what's the difference?",
      paragraphs: [
        "The three terms overlap, and vendors use them loosely. As a rule of thumb, an HRIS focuses on storing employee data and core records. An HRMS adds the day-to-day processes on top — attendance, leave, payroll and often performance. HCM is the widest label, usually adding talent, workforce planning and strategic modules aimed at larger enterprises.",
        <>
          The label matters less than what the system actually does, so compare feature lists rather than names. Our guide to{" "}
          <A href="/resources/hris-vs-hrms-vs-hcm">HRIS vs HRMS vs HCM</A> goes deeper.
        </>,
      ],
    },
    {
      id: "implementing-an-hr-management-system",
      title: "How to implement an HR management system",
      paragraphs: [
        "A smooth rollout is mostly preparation. Agree which HR processes you are moving first, clean up employee data before importing it, and configure policies — leave types, shifts, salary structures — before anyone logs in. Most teams start with employee records, attendance and leave, then switch payroll on once the data is trusted.",
        <>
          Run one payroll in parallel with your old process if you can, and train managers and employees on self-service before go-live. For a step-by-step plan, see our{" "}
          <A href="/resources/hrms-implementation-guide">HRMS implementation guide</A>.
        </>,
      ],
      bulletsTitle: "Implementation steps",
      bullets: [
        "Define scope, owners and the modules to launch first",
        "Clean and import employee data",
        "Configure policies, shifts, approvals and salary structures",
        "Test with a parallel run, then train managers and employees",
        "Go live in phases and review adoption",
      ],
    },
    {
      id: "choosing-an-hr-management-system",
      title: "How to choose the right HR management system",
      paragraphs: [
        <>
          Start from your own process gaps, not a feature count. List what HR does manually today, then check that a system covers it without workarounds — especially <A href="/payroll-software">payroll</A> and statutory compliance for the countries you operate in, such as{" "}
          <A href="/hrms-software-india">India</A> or{" "}
          <A href="/hrms-software-usa">other markets</A>.
        </>,
        <>
          Smaller teams should look for modular setup and straightforward pricing, so they can begin with <A href="/attendance-management">attendance</A> and <A href="/leave-management">leave</A> and add <A href="/performance-management">performance</A>, <A href="/recruitment">recruitment</A> or payroll later. Our{" "}
          <A href="/best-hrms-software-india">buyer&apos;s guide to HRMS software in India</A> and the guide to{" "}
          <A href="/resources/best-hrms-software-for-small-business">HRMS for small businesses</A> cover this in more detail.
        </>,
      ],
      bulletsTitle: "Questions to ask any vendor",
      bullets: [
        "Does it cover payroll and compliance for your location?",
        "Can you start with a few modules and expand?",
        "Do managers and employees get a usable mobile experience?",
        "How is data imported, secured and exported?",
        "What support and training come with rollout?",
      ],
    },
  ],
  benefitsTitle: "Why teams move to Manitham HRMS",
  benefits: [
    { title: "Less duplicate data entry", description: "Employee details entered once flow through attendance, leave, payroll and performance automatically." },
    { title: "Fewer manual approvals", description: "Leave, attendance regularization and reimbursement requests route to the right manager automatically." },
    { title: "Audit-ready records", description: "Attendance, leave and payroll history stay organized and exportable when you need them." },
    { title: "Works from anywhere", description: "Cloud-based access means HR, managers and employees aren't tied to one office system." },
    { title: "Faster, more accurate payroll", description: "Approved attendance and leave flow straight into payroll, so there are fewer manual corrections at month end." },
    { title: "Clearer HR reporting", description: "Headcount, attendance and leave sit in one system, so reports don't depend on stitching spreadsheets together." },
  ],
  faqs: [
    { question: "What is the difference between HRMS and HR software?", answer: "\"HR software\" is a broad term that can mean anything from a single tool (like payroll-only software) to a full suite. \"HRMS\" specifically refers to an integrated system covering the core employee lifecycle — records, attendance, leave and payroll — in one platform." },
    { question: "Does Manitham HRMS include payroll?", answer: "Yes. Payroll is a core module, with PF, ESI, professional tax and TDS calculated automatically based on attendance and leave data already in the system." },
    { question: "Is Manitham HRMS suitable for small businesses?", answer: "Yes. You can start with the modules you need — attendance and leave, for example — and add payroll, performance or recruitment as your team grows." },
    { question: "Can I access Manitham HRMS on mobile?", answer: "Yes. Both the admin/HR side and the employee self-service portal work on mobile browsers, so attendance and leave can be managed on the go." },
    { question: "How long does it take to get started?", answer: "Timelines depend on your headcount and how many modules you're rolling out. Book a demo and our team will walk you through a realistic setup timeline for your organization." },
    { question: "What is a human resource management system?", answer: "A human resource management system (HRMS) is software that manages the employee lifecycle in one place — employee records, attendance, leave, payroll, performance and recruitment. It replaces spreadsheets and disconnected tools with a single system." },
    { question: "What are the benefits of an HR management system?", answer: "Less duplicate data entry, automated approvals, faster and more accurate payroll, audit-ready records, clearer HR reporting, and access from anywhere through the cloud and mobile self-service." },
    { question: "How does an HR management system work?", answer: "It keeps one employee record that every module reads from. Employees mark attendance and request leave, requests route to managers for approval, approved data feeds payroll, and HR reviews the results in reports." },
    { question: "What features should an HR management system have?", answer: "Employee records, attendance, leave, payroll with local compliance, and performance management, plus employee self-service, workflow automation, reporting, role-based access and mobile access." },
    { question: "Who uses an HR management system?", answer: "HR teams use it to manage records, policies and payroll; managers approve requests and view team availability; employees use self-service for payslips and leave; finance teams and owners rely on the payroll and headcount data." },
    { question: "What is the difference between HRMS and HRIS?", answer: "An HRIS mainly stores employee data and core records. An HRMS adds day-to-day processes such as attendance, leave, payroll and performance. Vendors often use the terms interchangeably, so compare actual features." },
  ],
  relatedLinks: [
    { title: "HRMS Software in India", description: "How Manitham HRMS handles Indian payroll and compliance specifically.", href: "/hrms-software-india" },
    { title: "HRMS Software Worldwide", description: "How the platform handles payroll compliance in the US, UK, Singapore, Malaysia and Australia.", href: "/hrms-software-usa" },
    { title: "Payroll Software", description: "See exactly how salary processing and statutory deductions work.", href: "/payroll-software" },
    { title: "Employee Self Service", description: "What employees can do for themselves in the portal.", href: "/employee-self-service" },
    { title: "Best HRMS Software in India", description: "What to evaluate before choosing an HRMS — a buyer's guide.", href: "/best-hrms-software-india" },
    { title: "HRIS vs HRMS vs HCM", description: "What the terms mean, and why the feature list matters more than the label.", href: "/resources/hris-vs-hrms-vs-hcm" },
    { title: "HR Software South Africa", description: "A buyer's guide to BCEA, POPIA and payroll requirements for South African businesses.", href: "/resources/hr-software-south-africa" },
  ],
  ctaTitle: "See the full platform in action",
  ctaSubtitle: "Book a demo and we'll walk through the modules that matter most to your team.",
};

export default function HrmsSoftwarePage() {
  return <FeaturePageTemplate content={content} />;
}
