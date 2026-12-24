import type { Metadata } from "next";
import type { ReactNode } from "react";
import { A, ArticleLayout, H2, H3, OL, P, UL } from "@/components/templates/ArticleLayout";
import { buildMetadata } from "@/lib/seo/metadata";
import { getArticleBySlug } from "@/lib/data/articles";

const meta = getArticleBySlug("pf-calculation")!;

export const metadata: Metadata = buildMetadata({
  path: `/resources/${meta.slug}`,
  primaryKeyword: "PF calculation",
  secondaryKeywords: [
    "PF calculator",
    "PF contribution calculation",
    "how to calculate PF",
    "employer PF contribution",
    "EPF calculation",
    "PF wage ceiling 25000",
    "EPS and EPF split",
  ],
  searchIntent: "informational",
  title: "PF Calculation: Formula, Rates & Examples (2026)",
  description: meta.excerpt,
  h1: meta.title,
});

const SOURCES = {
  ceiling: "https://www.bdo.in/en-gb/insights/alerts-updates/alert-new-epf-ceiling-hiked",
  ssCode: "https://prsindia.org/billtrack/the-code-on-social-security-2020",
};

/** Outbound link to an official or reference source. */
function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-600 hover:underline">
      {children}
    </a>
  );
}

function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="glass mt-4 overflow-x-auto rounded-2xl">
      <table className="w-full border-collapse text-left text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-ink-900/8">
            {headers.map((header) => (
              <th key={header} scope="col" className="p-3 sm:p-4 font-semibold text-ink-900">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest], rowIndex) => (
            <tr key={rowIndex} className="border-b border-ink-900/6 align-top last:border-0">
              <th scope="row" className="p-3 sm:p-4 font-semibold text-ink-900">
                {first}
              </th>
              {rest.map((cell, index) => (
                <td key={index} className="p-3 sm:p-4 text-slate-600">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const faqs = [
  {
    question: "How is PF calculated on salary?",
    answer:
      "PF is calculated as 12% of PF wages, which means basic pay plus dearness allowance (and retaining allowance where paid). The employee pays 12% and the employer pays 12%. Of the employer's share, 8.33% goes to the Employees' Pension Scheme (EPS) on wages up to the statutory ceiling, and the remaining 3.67% goes to the EPF account.",
  },
  {
    question: "What is the PF wage ceiling in 2026?",
    answer:
      "The Central Government raised the EPFO wage ceiling from ₹15,000 to ₹25,000 a month, effective 17 September 2026 (notification S.O. 5109(E), as reported by law firms). The ceiling sets who must be covered and the maximum wage on which the EPS share and EDLI are calculated. Verify the notification on the EPFO website before you apply it to payroll.",
  },
  {
    question: "Is PF calculated on basic salary or gross salary?",
    answer:
      "PF is calculated on PF wages, which are basic pay plus DA and retaining allowance, not on gross salary. Under the labour codes the definition of wages carries a 50% rule, so a salary structure with very low basic pay may need a review to confirm the correct PF wage base.",
  },
  {
    question: "How much does the employer contribute to PF?",
    answer:
      "The employer contributes 12% of PF wages, split into 8.33% to EPS (capped at the wage ceiling) and 3.67% to EPF. On top of that, the employer pays an EPF administration charge of 0.5% of PF wages and an EDLI contribution of 0.5% of wages up to the ceiling. Confirm current rates on the EPFO website.",
  },
  {
    question: "Is PF mandatory for salaries above the wage ceiling?",
    answer:
      "Coverage is mandatory for eligible employees whose PF wages are within the ceiling. Employees who earn above it can still be covered if the employer and employee agree, in which case contributions are usually calculated on actual wages. Document the choice and apply it consistently.",
  },
  {
    question: "When must PF contributions be deposited?",
    answer:
      "Employers file the monthly return and deposit contributions by the 15th of the following month. Late payment attracts interest and damages, so build the due date into your payroll calendar.",
  },
  {
    question: "What is the difference between EPF, EPS and VPF?",
    answer:
      "EPF is the provident fund account that builds your retirement corpus. EPS is the pension scheme funded from 8.33% of the employer's share, and it pays a pension rather than a lump sum. VPF is voluntary PF, where an employee chooses to contribute more than 12% to their own EPF account.",
  },
];

export default function PfCalculationArticle() {
  return (
    <ArticleLayout
      meta={meta}
      faqs={faqs}
      faqTitle="PF calculation: frequently asked questions"
      relatedLinks={[
        { title: "Payroll Software", description: "PF, ESI, PT and TDS calculated inside every pay run.", href: "/payroll-software" },
        { title: "EPF Scheme 2026 Guide", description: "The EPF changes HR teams should track, including the wage ceiling.", href: "/resources/epf-scheme-2026-hr-guide" },
        { title: "Gratuity Calculation", description: "The formula, eligibility and examples for final settlements.", href: "/resources/gratuity-calculation" },
      ]}
    >
      <P>
        <strong>PF calculation is 12% of PF wages for the employee and 12% for the employer, where PF wages are basic
        pay plus dearness allowance.</strong> The employer&apos;s 12% splits into 8.33% for the pension scheme (EPS) and
        3.67% for the provident fund (EPF). For example, on ₹20,000 of PF wages the employee pays ₹2,400 and the
        employer pays another ₹2,400.
      </P>
      <P>
        This guide shows how to do a PF calculation step by step, how the ₹25,000 wage ceiling changes the numbers,
        and which extra employer charges payroll teams often miss. It is written for HR and payroll teams in India.
      </P>

      <div className="glass mt-6 rounded-2xl p-5 sm:p-6">
        <p className="font-display text-lg font-bold text-ink-900">PF contribution at a glance</p>
        <UL>
          <li><strong>PF wages:</strong> basic + dearness allowance (+ retaining allowance)</li>
          <li><strong>Employee share:</strong> 12% of PF wages, all to EPF</li>
          <li><strong>Employer share:</strong> 12% of PF wages = 8.33% EPS + 3.67% EPF</li>
          <li><strong>EPS wage cap:</strong> the statutory wage ceiling, now ₹25,000 a month</li>
          <li><strong>Other employer charges:</strong> 0.5% EPF admin charge and 0.5% EDLI</li>
          <li><strong>Due date:</strong> by the 15th of the following month</li>
        </UL>
      </div>

      <H2>What is PF and who must contribute?</H2>
      <P>
        The Provident Fund is a retirement savings scheme run by the Employees&apos; Provident Fund Organisation
        (EPFO). Employer and employee both contribute a fixed share of wages every month, and the balance earns
        interest declared each year. Establishments with 20 or more employees must register, and eligible employees
        are enrolled from their first day.
      </P>
      <P>
        The Code on Social Security, 2020 now underpins PF law, and you can read the{" "}
        <Source href={SOURCES.ssCode}>PRS summary of the Code</Source> for the structure. For the compliance changes
        that matter to HR this year, see our <A href="/resources/epf-scheme-2026-hr-guide">EPF scheme 2026 guide</A>.
      </P>

      <H2>The PF wage ceiling in 2026</H2>
      <P>
        The wage ceiling decides who is covered by mandatory PF and the maximum wage on which the pension share and
        EDLI are calculated. The Central Government raised it from ₹15,000 to <strong>₹25,000 a month, effective 17
        September 2026</strong>, according to <Source href={SOURCES.ceiling}>BDO&apos;s alert on the new EPF
        ceiling</Source>. Employees earning between ₹15,001 and ₹25,000 who were outside mandatory coverage may now
        come inside it, so check this group first. Confirm the notification and effective date on the EPFO website
        before you change payroll.
      </P>

      <H2>PF calculation formula</H2>
      <P>
        <strong>Employee PF = 12% × PF wages</strong>
      </P>
      <P>
        <strong>Employer PF = 12% × PF wages</strong>, divided as:
      </P>
      <UL>
        <li>
          <strong>EPS (pension) = 8.33% × PF wages, capped at the wage ceiling.</strong> At a ceiling of ₹25,000 the
          maximum EPS contribution is ₹2,083 a month.
        </li>
        <li>
          <strong>EPF = employer 12% − EPS</strong>, so the rest, normally 3.67%, goes to the employee&apos;s PF
          account.
        </li>
      </UL>
      <H3>Extra employer charges</H3>
      <UL>
        <li>
          <strong>EPF administration charge:</strong> 0.5% of PF wages, subject to a minimum per establishment.
        </li>
        <li>
          <strong>EDLI (insurance) contribution:</strong> 0.5% of wages up to the ceiling, so ₹125 a month at ₹25,000.
        </li>
      </UL>
      <P>
        These charges are paid by the employer on top of the 12%, and they do not reduce the employee&apos;s
        take-home. Check the latest rates on the EPFO website, because they are revised from time to time.
      </P>

      <H2>How to do a PF calculation, step by step</H2>
      <OL>
        <li>Work out PF wages: basic pay + DA + retaining allowance for the month.</li>
        <li>Check whether the employee is covered and whether wages are within the ceiling.</li>
        <li>Employee PF = 12% × PF wages.</li>
        <li>Employer EPS = 8.33% × PF wages, capped at the ceiling (₹25,000).</li>
        <li>Employer EPF = 12% × PF wages − EPS.</li>
        <li>Add the 0.5% admin charge and 0.5% EDLI.</li>
        <li>Deduct the employee share in payroll, file the return and deposit by the 15th.</li>
      </OL>

      <H2>PF calculation examples</H2>
      <P>
        These PF calculation examples use illustrative figures and the ₹25,000 ceiling. Amounts are rounded to the
        nearest rupee, as EPFO requires.
      </P>
      <H3>Example 1: wages below the ceiling</H3>
      <P>
        Basic + DA is ₹20,000. Employee PF = 12% × 20,000 = <strong>₹2,400</strong>. Employer EPS = 8.33% × 20,000 =
        ₹1,666. Employer EPF = ₹2,400 − ₹1,666 = ₹734. Admin charge = ₹100 and EDLI = ₹100, so the employer pays ₹2,600
        in total for this employee.
      </P>
      <H3>Example 2: wages at the ceiling</H3>
      <P>
        Basic + DA is ₹25,000. Employee PF = <strong>₹3,000</strong>. Employer EPS = 8.33% × 25,000 = ₹2,083 and EPF =
        ₹917. Admin charge and EDLI are ₹125 each, so the employer pays ₹3,250 in total.
      </P>
      <H3>Example 3: wages above the ceiling</H3>
      <P>
        Basic + DA is ₹40,000. The PF treatment depends on what your policy and the employee agreed.
      </P>
      <DataTable
        headers={["Method", "Employee PF", "Employer EPS", "Employer EPF", "Total employer cost"]}
        rows={[
          ["Restricted to ₹25,000", "₹3,000", "₹2,083", "₹917", "₹3,250"],
          ["On actual wages (₹40,000)", "₹4,800", "₹2,083", "₹2,717", "₹5,125"],
        ]}
      />
      <P>
        The EPS share stays capped at the ceiling in both cases. Total employer cost includes the 0.5% admin charge
        on the wages used and EDLI on the capped wage. Choose one approach, record the employee&apos;s consent and
        apply it consistently.
      </P>
      <H3>Quick reference: monthly PF by PF wages</H3>
      <DataTable
        headers={["PF wages", "Employee 12%", "Employer EPS", "Employer EPF"]}
        rows={[
          ["₹15,000", "₹1,800", "₹1,250", "₹550"],
          ["₹20,000", "₹2,400", "₹1,666", "₹734"],
          ["₹25,000", "₹3,000", "₹2,083", "₹917"],
        ]}
      />

      <H2>What changes under the new labour codes?</H2>
      <UL>
        <li>
          <strong>Wage definition:</strong> the codes cap excluded allowances at 50% of total remuneration, which can
          raise the PF wage base for salary structures built on a low basic. Read our guide to the{" "}
          <A href="/resources/new-wage-code-2026-india">new wage code and CTC structuring</A>.
        </li>
        <li>
          <strong>Higher ceiling:</strong> more employees fall into mandatory coverage, and the capped EPS and EDLI
          amounts are larger than before.
        </li>
        <li>
          <strong>Take-home impact:</strong> a larger PF deduction reduces in-hand pay, so tell employees before the
          first affected payroll.
        </li>
      </UL>

      <H2>Common PF calculation mistakes</H2>
      <UL>
        <li>
          <strong>Calculating on gross pay</strong> instead of PF wages, which overstates the contribution.
        </li>
        <li>
          <strong>Not capping EPS</strong> at the wage ceiling, so the pension share is too high.
        </li>
        <li>
          <strong>Using the old ₹15,000 ceiling</strong> after 17 September 2026.
        </li>
        <li>
          <strong>Forgetting the admin charge and EDLI</strong> in the employer cost.
        </li>
        <li>
          <strong>Mixing methods</strong> for employees above the ceiling, so similar employees are treated
          differently.
        </li>
        <li>
          <strong>Missing the 15th deadline</strong> and paying interest and damages.
        </li>
        <li>
          <strong>Ignoring loss-of-pay days,</strong> so PF is calculated on full wages when the employee was paid
          less.
        </li>
      </UL>

      <H2>How HRMS software handles PF calculation</H2>
      <P>
        A PF calculation touches attendance, salary structure, ceiling rules and the monthly return. In Manitham
        HRMS, <A href="/payroll-software">payroll software</A> keeps salary components and statutory deductions in
        one structure, while <A href="/attendance-management">attendance management</A> feeds loss-of-pay days into
        the pay run, so PF follows the wages actually paid. Your wage base, ceiling treatment and contribution
        method should still be confirmed during setup. For the full process, read our{" "}
        <A href="/resources/payroll-processing-guide-india">payroll processing guide for India</A>, and see how{" "}
        <A href="/resources/gratuity-calculation">gratuity calculation</A> uses the same salary data at exit.
      </P>

      <H2>PF calculation checklist for HR</H2>
      <OL>
        <li>Confirm which salary components form PF wages.</li>
        <li>Apply the current wage ceiling from the EPFO notification.</li>
        <li>Review employees earning between ₹15,001 and ₹25,000 for new coverage.</li>
        <li>Decide and document the method for wages above the ceiling.</li>
        <li>Calculate 12% employee, 8.33% EPS, 3.67% EPF, plus admin and EDLI.</li>
        <li>Adjust for loss-of-pay days before computing wages.</li>
        <li>File the return and deposit by the 15th.</li>
        <li>Reconcile payroll against the EPFO challan every month.</li>
      </OL>

      <H2>Conclusion: getting PF calculation right</H2>
      <P>
        PF calculation comes down to three inputs: the right PF wages, the current wage ceiling and the correct
        split between EPS and EPF. Most errors come from using gross pay, forgetting the cap on EPS, or running on the
        old ₹15,000 ceiling. Document your method, review it when EPFO notifies changes, and automate the monthly
        run. To see PF calculated inside a live pay run, <A href="/book-demo">book a demo of Manitham HRMS</A>.
      </P>
      <p className="mt-6 text-sm text-pretty leading-6 text-slate-500">
        This article is general information, not legal or tax advice. Rates, ceilings and rules are revised by EPFO
        and the Central Government, so confirm the current position on the EPFO website or with your compliance
        advisor. Last reviewed December 2026.
      </p>
    </ArticleLayout>
  );
}
