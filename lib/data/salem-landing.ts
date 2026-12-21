import {
  Users, Fingerprint, MapPin, Wallet, CalendarDays, CalendarClock, UserCog, Target, UserPlus, Bot,
  Shirt, Factory, Gem, Wheat, Stethoscope, Hotel,
  type LucideIcon,
} from "lucide-react";
import type { FaqItem } from "@/lib/seo/schema";

/**
 * Copy for /hrms-software-salem. Every product claim here is drawn from capabilities already
 * described on the existing product pages (attendance, payroll, ESS, AI WhatsApp assistant, app
 * privacy policy). Do not add ratings, customer names, addresses or statistics.
 */

export const salemHighlights: { icon: LucideIcon; label: string }[] = [
  { icon: Users, label: "Employee Management" },
  { icon: Fingerprint, label: "Attendance & Biometric" },
  { icon: MapPin, label: "GPS Tracking" },
  { icon: Wallet, label: "Payroll Management" },
  { icon: CalendarDays, label: "Leave Management" },
  { icon: Bot, label: "AI-Powered WhatsApp Assistant" },
];

export const salemChallenges = [
  { problem: "Manual attendance management", solution: "Biometric, GPS and web punch-in record straight into one attendance record, so there is no paper register to re-type." },
  { problem: "Complex shift scheduling", solution: "Assign and rotate shifts across teams; attendance rules are matched to each shift automatically." },
  { problem: "Time-consuming monthly payroll", solution: "Payroll pulls attendance and approved leave directly, with PF, ESI, professional tax and TDS calculated from each salary structure." },
  { problem: "Employee leave tracking", solution: "Leave requests, approvals and balances live in one place, and approved leave is not treated as an absence." },
  { problem: "Multiple branch workforce management", solution: "Manage employees across departments, teams and locations from a single cloud account." },
  { problem: "Attendance and overtime calculation", solution: "Check-in and check-out are compared with the shift to work out late marks and overtime without manual sums." },
];

export const salemFeatures: { icon: LucideIcon; title: string; description: string; href: string }[] = [
  { icon: Users, title: "Employee Management", description: "Employee records, documents and org structure in one searchable place.", href: "/employee-management" },
  { icon: Fingerprint, title: "Attendance Management", description: "Biometric, mobile and web punch-in with late marks, overtime and reports.", href: "/attendance-management" },
  { icon: MapPin, title: "GPS Attendance", description: "Field and site staff check in from their phone, with location captured at check-in.", href: "/attendance-management" },
  { icon: Wallet, title: "Payroll Management", description: "Salary structures, earnings and deductions, PF, ESI, PT, TDS and payslips.", href: "/payroll-software" },
  { icon: CalendarDays, title: "Leave Management", description: "Leave policies, requests, balances and manager approvals.", href: "/leave-management" },
  { icon: CalendarClock, title: "Shift Management", description: "Assign and rotate shifts, with attendance rules matched to each shift.", href: "/attendance-management" },
  { icon: UserCog, title: "Employee Self-Service", description: "Employees check attendance, apply for leave and download payslips themselves.", href: "/employee-self-service" },
  { icon: Target, title: "Performance Management", description: "Goals, reviews and appraisals in the same system as the employee record.", href: "/performance-management" },
  { icon: UserPlus, title: "Recruitment Management", description: "Job posts, candidate pipeline and hiring in one workflow.", href: "/recruitment" },
  { icon: Bot, title: "AI WhatsApp Assistant", description: "Employees ask HR questions on WhatsApp and get answers from live HRMS data.", href: "/ai-whatsapp-assistant" },
];

export const salemIndustries: { icon: LucideIcon; title: string; context: string; points: string[]; href?: string }[] = [
  { icon: Shirt, title: "Textile & Garment Industries", context: "Large, shift-based teams where attendance and overtime drive payroll.", points: ["Employee attendance", "Shift management", "Overtime tracking", "Payroll"] },
  { icon: Factory, title: "Manufacturing & Steel Industries", context: "Plants and fabrication units running fixed or rotating shifts.", points: ["Biometric attendance", "Workforce tracking", "Shift scheduling", "Payroll processing"], href: "/industries/manufacturing" },
  { icon: Gem, title: "Silver Jewellery Manufacturing", context: "Workshops and showrooms with skilled staff and detailed records.", points: ["Employee records", "Staff attendance", "Salary management", "Leave tracking"] },
  { icon: Wheat, title: "Sago & Food Processing", context: "Seasonal and shift-based workers across processing units.", points: ["Worker attendance", "Shift management", "Employee records", "Payroll"] },
  { icon: Stethoscope, title: "Hospitals & Clinics", context: "Round-the-clock staff rosters with frequent leave requests.", points: ["Staff scheduling", "Attendance", "Leave management", "Payroll"] },
  { icon: Hotel, title: "Hotels & Restaurants", context: "Front-of-house and kitchen teams working varied shifts.", points: ["Staff management", "Shift scheduling", "Attendance", "Salary processing"] },
];

export const salemAttendancePoints = [
  "Biometric attendance integration — connect biometric devices at your office, shop floor or factory gate",
  "Mobile check-in / check-out from the employee's phone",
  "GPS-enabled attendance — location is captured at check-in for employees whose employer has switched on location-based attendance",
  "Shift tracking — attendance compared against each employee's assigned shift",
  "Attendance reports — daily, weekly and monthly, by team, location or individual",
  "Late arrival and overtime tracking calculated from shift timings",
  "Attendance regularization — employees raise corrections that route to their manager for approval",
];

export const salemPayrollPoints = [
  "Salary structure management",
  "Earnings and deductions",
  "PF and ESI calculation",
  "Professional Tax based on work location",
  "TDS on salary",
  "Payslip generation for every pay run",
  "Payroll reports for finance and audit",
];

export const salemMobilePoints: { title: string; description: string }[] = [
  { title: "Employee self-service", description: "Employees handle routine requests themselves instead of emailing HR." },
  { title: "Attendance details", description: "Mark attendance and review attendance history." },
  { title: "Leave applications", description: "Apply for leave, see balances and track approvals." },
  { title: "Payslip access", description: "Download current and past payslips." },
  { title: "Notifications", description: "Updates on approvals, holidays and announcements in one place." },
  { title: "Profile management", description: "Update contact and personal details, which HR can review." },
];

export const salemWhatsappPoints = [
  "Check leave balance",
  "Check attendance",
  "Request payslips",
  "Apply for leave",
  "Receive approval updates",
];

export const salemSteps = [
  { title: "Set up your company", description: "Create your company profile, locations and departments." },
  { title: "Add employees and configure HR policies", description: "Import employee records, then set shifts, leave policies and salary structures." },
  { title: "Manage attendance, leave and payroll", description: "Attendance and leave feed directly into each pay run." },
  { title: "Monitor operations through reports", description: "Review attendance, leave and payroll reports by team or location." },
];

export const salemWhy = [
  { title: "Centralized HR management", description: "Employee records, attendance, leave and payroll in one system." },
  { title: "Cloud-based access", description: "Use it from a browser or phone, with no server to maintain at your site." },
  { title: "Reduced manual HR work", description: "Late marks, overtime and statutory deductions are calculated for you." },
  { title: "Employee self-service", description: "Routine questions and requests don't need HR on the other end." },
  { title: "Attendance and payroll integration", description: "Hours worked and approved leave flow into payroll without re-entry." },
  { title: "HR automation", description: "Approvals and workflows route to the right manager automatically." },
  { title: "Mobile accessibility", description: "Employees and managers can act from their phones." },
];

export const salemServiceAreas = ["Salem", "Mettur", "Attur", "Edappadi", "Omalur", "Sankagiri", "Veerapandi"];

export const salemFaqs: FaqItem[] = [
  {
    question: "What is the best HRMS software for businesses in Salem?",
    answer:
      "The best HRMS software is the one that fits how your team actually works. For Salem businesses that usually means attendance that handles shifts and biometric devices, payroll that calculates PF, ESI, professional tax and TDS, and simple leave and self-service. Manitham HRMS is a cloud-based HRMS that covers all of these in one platform; book a demo to see whether it fits your setup.",
  },
  {
    question: "Does Manitham HRMS support biometric attendance?",
    answer:
      "Yes. Biometric devices at your office, shop floor or factory locations can be connected so fingerprint check-ins record directly into the attendance system, alongside mobile and web punch-in.",
  },
  {
    question: "Can employees mark attendance using GPS?",
    answer:
      "Yes. Employees can check in from their phone, with their location captured at the time of check-in when location-based attendance is enabled by the employer. Location is used for attendance verification, and employers should tell employees what is collected and why.",
  },
  {
    question: "Does the software support payroll management?",
    answer:
      "Yes. You can configure salary structures with earnings and deductions, calculate PF, ESI, professional tax and TDS, generate payslips for every pay run and view payroll reports. Attendance and approved leave feed into payroll automatically.",
  },
  {
    question: "Can I manage employee leave and shifts?",
    answer:
      "Yes. Employees apply for leave and managers approve it in the system, with balances tracked automatically. Shifts can be assigned and rotated across teams, and attendance rules follow the shift.",
  },
  {
    question: "Is Manitham HRMS suitable for manufacturing companies?",
    answer:
      "Yes. It supports shift-based and biometric attendance, overtime and late-mark calculation, payroll with statutory deductions, and employee records for permanent staff and contract labour. See the manufacturing page for more detail.",
  },
  {
    question: "Does Manitham HRMS provide employee mobile access?",
    answer:
      "Yes. Employees can use the self-service portal from a mobile browser, and there is a Manitham HRMS mobile app for attendance and other self-service tasks. They can also ask HR questions through the AI WhatsApp Assistant.",
  },
  {
    question: "Can multiple branches be managed from one platform?",
    answer:
      "Yes. Employees across departments, teams and locations can be managed from one account, with attendance and reports available by location.",
  },
  {
    question: "How can I request an HRMS demo in Salem?",
    answer:
      "Fill in the demo request form on this page, message us on WhatsApp, or use the Book a Demo page. Our team will contact you to confirm a time and walk through the modules most relevant to your business.",
  },
  {
    question: "Is Manitham HRMS cloud-based?",
    answer:
      "Yes. Manitham HRMS is a cloud-based HR management system, so there is no server to install or maintain. Your team accesses it from a browser or phone.",
  },
];

export const salemRelatedLinks = [
  { title: "HRMS Software in India", description: "How Manitham HRMS handles Indian payroll, statutory deductions and multi-location HR.", href: "/hrms-software-india" },
  { title: "HRMS for Manufacturing", description: "Shift-based, biometric and multi-plant HR for factory teams.", href: "/industries/manufacturing" },
  { title: "HR Software for Small Business", description: "Structured HR and payroll for growing small and medium teams.", href: "/industries/small-business" },
  { title: "Payroll Processing Guide for India", description: "A practical walkthrough of running payroll in India.", href: "/resources/payroll-processing-guide-india" },
  { title: "Manage Attendance Across Multiple Branches", description: "A step-by-step process for consistent attendance across locations.", href: "/resources/manage-employee-attendance-multiple-branches" },
  { title: "Pricing", description: "See how Manitham HRMS pricing works for your team size.", href: "/pricing" },
];
