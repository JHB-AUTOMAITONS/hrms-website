import type { Metadata } from "next";
import type { ReactNode } from "react";
import { A, ArticleLayout, H2, H3, OL, P, UL } from "@/components/templates/ArticleLayout";
import { buildMetadata } from "@/lib/seo/metadata";
import { getArticleBySlug } from "@/lib/data/articles";

const meta = getArticleBySlug("gratuity-calculation")!;

export const metadata: Metadata = buildMetadata({
  path: `/resources/${meta.slug}`,
  primaryKeyword: "gratuity calculation",
  secondaryKeywords: [
    "gratuity calculator",
    "gratuity formula",
    "how to calculate gratuity",
    "gratuity eligibility",
    "gratuity calculation in India",
    "gratuity calculation examples",
    "Payment of Gratuity Act",
  ],
  searchIntent: "informational",
  title: "Gratuity Calculation: Formula, Eligibility & Examples (2026)",
  description: meta.excerpt,
  h1: meta.title,
});

const SOURCES = {
  pibCodes: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2192463",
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
    question: "How is gratuity calculated in India?",
    answer:
      "For employees covered by the Payment of Gratuity Act, 1972, gratuity = last drawn monthly salary (basic + dearness allowance) × 15 ÷ 26 × completed years of service. A part year of more than six months is rounded up to the next full year. For employees not covered by the Act, the divisor is 30 instead of 26.",
  },
  {
    question: "How many years of service are required to get gratuity?",
    answer:
      "Under the Payment of Gratuity Act, an employee becomes eligible after five years of continuous service. The five-year condition does not apply if employment ends because of death or disablement. The Code on Social Security, 2020 also provides gratuity for fixed-term employees after one year of service, so check the rules notified for your establishment.",
  },
  {
    question: "What is the maximum gratuity amount?",
    answer:
      "The Payment of Gratuity Act caps gratuity at ₹20 lakh per employee. The same ₹20 lakh limit applies to the income-tax exemption for private-sector employees covered by the Act. Confirm the current ceiling in the rules notified under the Code on Social Security before you rely on it for a settlement.",
  },
  {
    question: "Is gratuity calculated on basic salary or CTC?",
    answer:
      "Neither exactly. The formula uses last drawn basic pay plus dearness allowance, not the full CTC and not gross salary. Under the labour codes the definition of wages carries a 50% rule, so employers should recheck how their salary structure maps to the gratuity wage base.",
  },
  {
    question: "Is gratuity taxable?",
    answer:
      "Gratuity received on retirement, resignation, death or disablement is exempt from income tax up to the limit set by law, currently ₹20 lakh for private-sector employees covered by the Act. The exempt amount is the lowest of the actual gratuity received, the ₹20 lakh limit and the amount computed under the statutory formula. Any excess is taxable as salary.",
  },
  {
    question: "Does an employer have to pay gratuity within a fixed time?",
    answer:
      "Yes. Under the Payment of Gratuity Act, gratuity becomes payable on termination of employment, and the employer must pay it within 30 days of it becoming payable, failing which simple interest is due. Employers should also put the settlement date on the full-and-final checklist.",
  },
  {
    question: "Does gratuity calculation change if I resign during the notice period?",
    answer:
      "Resigning does not remove the entitlement once five years of continuous service are complete. Service counts up to the last working day, so check whether the notice period crosses a six-month boundary that rounds the final year up.",
  },
];

export default function GratuityCalculationArticle() {
  return (
    <ArticleLayout
      meta={meta}
      faqs={faqs}
      faqTitle="Gratuity calculation: frequently asked questions"
      relatedLinks={[
        { title: "Payroll Software", description: "Salary structures, deductions and full-and-final settlements in one system.", href: "/payroll-software" },
        { title: "New Wage Code 2026", description: "How the labour codes change the wage definition that gratuity depends on.", href: "/resources/new-wage-code-2026-india" },
        { title: "Employee Exit Checklist", description: "Every step HR should complete when an employee leaves, including settlements.", href: "/resources/employee-exit-management-checklist" },
      ]}
    >
      <P>
        <strong>Gratuity calculation in India uses one formula: last drawn salary (basic + dearness allowance) × 15 ÷
        26 × completed years of service.</strong> An employee who has served at least five years with an eligible
        employer qualifies, and a part year of more than six months counts as a full year. For example, ₹40,000 of
        basic and DA over 8 years gives a gratuity of ₹1,84,615.
      </P>
      <P>
        This guide explains the gratuity formula step by step, who is eligible, how the ₹20 lakh ceiling and tax
        exemption work, and what changes under the new labour codes. It is written for HR and payroll teams who must
        get the final settlement right.
      </P>

      <div className="glass mt-6 rounded-2xl p-5 sm:p-6">
        <p className="font-display text-lg font-bold text-ink-900">Gratuity at a glance</p>
        <UL>
          <li><strong>Formula:</strong> (Last drawn basic + DA) × 15 ÷ 26 × years of service</li>
          <li><strong>Eligibility:</strong> five years of continuous service (exceptions for death or disablement)</li>
          <li><strong>Maximum:</strong> ₹20 lakh under the Payment of Gratuity Act</li>
          <li><strong>Rounding:</strong> more than six months in the last year rounds up to a full year</li>
          <li><strong>Payment deadline:</strong> within 30 days of becoming payable</li>
          <li><strong>Who pays:</strong> the employer, not the employee</li>
        </UL>
      </div>

      <H2>What is gratuity?</H2>
      <P>
        Gratuity is a lump-sum payment an employer makes to an employee as a reward for long, continuous service. It
        is paid when the employee leaves, whether through retirement, resignation, death or disablement. Unlike
        provident fund, gratuity is funded entirely by the employer, and the employee does not contribute to it.
      </P>
      <P>
        In India, gratuity is governed by the Payment of Gratuity Act, 1972. The Code on Social Security, 2020, which
        became effective on 21 November 2025,{" "}
        <Source href={SOURCES.pibCodes}>according to the Press Information Bureau</Source>, brings gratuity into a
        single code with other social security benefits. See the{" "}
        <Source href={SOURCES.ssCode}>PRS summary of the Code on Social Security</Source> for the gratuity
        provisions. Rules and notifications continue to roll out by state and category, so always check what applies
        to your establishment.
      </P>

      <H2>Who is eligible for gratuity?</H2>
      <P>Gratuity eligibility depends on the establishment and on the employee&apos;s service.</P>
      <H3>Establishments covered</H3>
      <P>
        The Payment of Gratuity Act applies to factories, mines, oilfields, plantations, ports, railways, shops and
        establishments, and other notified establishments that employ ten or more people, or did so on any day in the
        preceding twelve months. Once covered, the Act continues to apply even if headcount later falls below ten.
      </P>
      <H3>Service conditions</H3>
      <UL>
        <li>
          <strong>Five years of continuous service</strong> is the standard condition for retirement, resignation or
          superannuation.
        </li>
        <li>
          <strong>No minimum service</strong> applies if employment ends because of death or disablement from
          accident or disease. In that case gratuity goes to the employee or the nominee.
        </li>
        <li>
          <strong>Fixed-term employees</strong> are entitled to gratuity on a pro-rata basis after one year of
          service under the Code on Social Security, 2020.
        </li>
      </UL>
      <P>
        &ldquo;Continuous service&rdquo; allows for certain breaks such as authorised leave, sickness, accident and
        lay-off. A month-by-month leave and attendance record is the best evidence, so keep it clean.
      </P>

      <H2>The gratuity formula</H2>
      <P>The gratuity formula for employees covered by the Act is:</P>
      <P>
        <strong>Gratuity = (last drawn basic + DA) × 15 ÷ 26 × completed years of service</strong>
      </P>
      <UL>
        <li>
          <strong>Last drawn salary</strong> means basic pay plus dearness allowance in the month the employee
          leaves, not an average of earlier months.
        </li>
        <li>
          <strong>15</strong> is the number of days of wages payable for each completed year of service.
        </li>
        <li>
          <strong>26</strong> is the number of working days used for a month, because the formula treats Sundays as
          non-working days.
        </li>
        <li>
          <strong>Years of service</strong> are rounded: if the last year has more than six months, it counts as a
          full year. Six months or less is ignored.
        </li>
      </UL>
      <H3>Formula for employees not covered by the Act</H3>
      <P>
        If an establishment is outside the Act, for example because it has fewer than ten employees, any gratuity is
        a matter of contract or policy. The common method uses half a month&apos;s salary per year with a 30-day
        month: <strong>(last drawn basic + DA) × 15 ÷ 30 × years of service</strong>. The result is lower than the
        statutory method for the same salary.
      </P>

      <H2>How to do gratuity calculation, step by step</H2>
      <OL>
        <li>Confirm the employee&apos;s date of joining and last working day.</li>
        <li>Check eligibility: five years of continuous service, or an exception such as death or disablement.</li>
        <li>Work out completed years, rounding up when the final year exceeds six months.</li>
        <li>Take the last drawn basic salary and DA for the month of exit.</li>
        <li>Multiply by 15, divide by 26, then multiply by the rounded years of service.</li>
        <li>Apply the ₹20 lakh ceiling where the result exceeds it.</li>
        <li>Pay the amount within 30 days and record it in the full-and-final settlement.</li>
      </OL>

      <H2>Gratuity calculation examples</H2>
      <P>
        These gratuity calculation examples use illustrative figures. Replace them with your own salary data to
        reproduce the result.
      </P>
      <H3>Example 1: rounding down a part year</H3>
      <P>
        Last drawn basic + DA is ₹40,000. The employee served 8 years and 3 months. Three months is under six, so the
        service counts as 8 years. Gratuity = ₹40,000 × 15 ÷ 26 × 8 = <strong>₹1,84,615</strong>.
      </P>
      <H3>Example 2: rounding up a part year</H3>
      <P>
        Last drawn basic + DA is ₹60,000. The employee served 7 years and 8 months. Eight months is more than six, so
        the service counts as 8 years. Gratuity = ₹60,000 × 15 ÷ 26 × 8 = <strong>₹2,76,923</strong>.
      </P>
      <H3>Example 3: an employer outside the Act</H3>
      <P>
        Last drawn basic + DA is ₹30,000, served 6 years, under a policy that uses a 30-day month. Gratuity = ₹30,000
        × 15 ÷ 30 × 6 = <strong>₹90,000</strong>. With the statutory 26-day method the same case would give ₹1,03,846.
      </P>
      <H3>Quick reference: gratuity by salary and service</H3>
      <DataTable
        headers={["Last drawn basic + DA", "5 years", "10 years", "15 years"]}
        rows={[
          ["₹20,000", "₹57,692", "₹1,15,385", "₹1,73,077"],
          ["₹30,000", "₹86,538", "₹1,73,077", "₹2,59,615"],
          ["₹50,000", "₹1,44,231", "₹2,88,462", "₹4,32,692"],
        ]}
      />
      <P>Figures are rounded to the nearest rupee and assume the statutory 15 ÷ 26 method.</P>

      <H2>Gratuity ceiling and tax treatment</H2>
      <P>
        The Payment of Gratuity Act caps the amount payable at <strong>₹20 lakh</strong> per employee. Employers can
        agree to pay more by contract or policy, but the extra is not guaranteed by the Act.
      </P>
      <P>
        For tax, gratuity received by a private-sector employee covered by the Act is exempt up to the lowest of three
        amounts: the gratuity actually received, ₹20 lakh, and the amount calculated under the statutory formula. Any
        excess is taxable as salary. Government employees are generally fully exempt. Since the Income Tax Act, 2025
        replaced the 1961 Act from 1 April 2026, section references have changed, so check current provisions with
        your tax advisor.
      </P>

      <H2>What changes for gratuity under the new labour codes?</H2>
      <UL>
        <li>
          <strong>Fixed-term employees</strong> become eligible after one year of service rather than five.
        </li>
        <li>
          <strong>Wage definition:</strong> the codes define wages with a 50% rule, which can raise the gratuity base
          if allowances are a large share of pay. Read our guide to the{" "}
          <A href="/resources/new-wage-code-2026-india">new wage code and CTC restructuring</A> before you redesign
          salary structures.
        </li>
        <li>
          <strong>Provisioning:</strong> a larger wage base means a larger gratuity liability, so finance teams
          should revisit provisions.
        </li>
      </UL>

      <H2>Common gratuity calculation mistakes</H2>
      <UL>
        <li>
          <strong>Using CTC or gross salary</strong> instead of basic + DA, which overstates the amount.
        </li>
        <li>
          <strong>Dividing by 30 for covered employees.</strong> The statutory method uses 26.
        </li>
        <li>
          <strong>Rounding years wrongly.</strong> Only a final stretch of more than six months rounds up.
        </li>
        <li>
          <strong>Ignoring the ₹20 lakh ceiling</strong> when a senior employee&apos;s figure exceeds it.
        </li>
        <li>
          <strong>Using an old salary.</strong> The formula takes the last drawn salary, not the average.
        </li>
        <li>
          <strong>Missing the 30-day payment window</strong> and the interest that follows.
        </li>
        <li>
          <strong>Losing continuity records,</strong> so a service break cannot be explained when an employee
          disputes eligibility.
        </li>
      </UL>

      <H2>How HRMS software handles gratuity calculation</H2>
      <P>
        Gratuity depends on dates of joining and exit, leave and attendance history, and the last drawn salary
        structure. When those live in separate spreadsheets, errors creep in at exit. In Manitham HRMS, the{" "}
        <A href="/employee-management">employee record</A> keeps joining date and service history, while{" "}
        <A href="/payroll-software">payroll software</A> holds the salary structure, so HR can see the inputs that
        feed a settlement in one place. Your gratuity policy, wage base and ceiling should still be confirmed with
        your legal or payroll advisor during setup. To close out exits cleanly, pair this with the{" "}
        <A href="/resources/employee-exit-management-checklist">employee exit management checklist</A> and our{" "}
        <A href="/resources/payroll-processing-guide-india">payroll processing guide for India</A>.
      </P>

      <H2>Gratuity calculation checklist for HR</H2>
      <OL>
        <li>Confirm whether the establishment is covered by the Payment of Gratuity Act.</li>
        <li>Verify the joining date, last working day and any breaks in service.</li>
        <li>Check eligibility, including the death and disablement exceptions.</li>
        <li>Pull last drawn basic and DA from the final payroll.</li>
        <li>Apply (basic + DA) × 15 ÷ 26 × rounded years of service.</li>
        <li>Compare against the ₹20 lakh ceiling and your policy.</li>
        <li>Record the calculation and pay within 30 days.</li>
        <li>Review the wage base and provisioning when labour code rules change.</li>
      </OL>

      <H2>Conclusion: getting gratuity calculation right</H2>
      <P>
        Gratuity calculation is simple once the inputs are right: last drawn basic and DA, completed years rounded
        by the six-month rule, and the 15 ÷ 26 factor. The costly errors come from the surrounding details, such as
        the wrong wage base, the wrong divisor and a missed payment deadline. Keep service records accurate, document
        your method, and revisit it as the labour codes settle. If you want gratuity inputs and payroll in one
        system, <A href="/book-demo">book a demo of Manitham HRMS</A>.
      </P>
      <p className="mt-6 text-sm text-pretty leading-6 text-slate-500">
        This article is general information, not legal or tax advice. Rules differ by establishment and state, and
        the labour codes are being notified in stages, so confirm the current position with your legal or tax
        advisor. Last reviewed December 2026.
      </p>
    </ArticleLayout>
  );
}
