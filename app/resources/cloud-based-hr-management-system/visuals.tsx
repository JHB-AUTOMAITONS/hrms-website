import type { ReactNode } from "react";

/* HTML diagrams rather than image files: text stays readable on phones, is crawlable and causes no layout shift. */

function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="mt-6 rounded-2xl border border-brand-600/15 bg-brand-50 p-4 sm:p-6">
      {children}
      <figcaption className="mt-4 text-center text-sm text-slate-500">{caption}</figcaption>
    </figure>
  );
}

const box = "rounded-xl border border-brand-200 bg-white px-3 py-3 text-center text-sm text-slate-600";
const strong = "rounded-xl bg-brand-600 px-3 py-3 text-center text-sm font-semibold text-white";

function Arrow() {
  return <div aria-hidden="true" className="py-1 text-center text-brand-500">↕</div>;
}

export function ArchitectureDiagram() {
  return (
    <Figure caption="Cloud HRMS architecture: users reach one hosted application and one central employee record.">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {["HR team", "Managers", "Employees"].map((u) => <div key={u} className={box}>{u}<br />browser or mobile</div>)}
      </div>
      <Arrow />
      <div className={box}>Secure login and role-based permissions</div>
      <Arrow />
      <div className={strong}>Hosted HRMS application: attendance, leave, payroll, shifts, self-service, reports</div>
      <Arrow />
      <div className={box}>Central employee database, with backups managed under the vendor&apos;s policy</div>
    </Figure>
  );
}

function Steps({ caption, steps }: { caption: string; steps: [string, string][] }) {
  return (
    <Figure caption={caption}>
      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-5">
        {steps.map(([title, text], i) => (
          <li key={title} className={box}>
            <span className="mx-auto mb-2 flex size-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">{i + 1}</span>
            <span className="block font-semibold text-ink-900">{title}</span>
            {text}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export function WorkflowDiagram() {
  return (
    <Steps
      caption="Cloud HRMS workflow: one month from employee record to report."
      steps={[["Record", "HR sets up the employee"], ["Capture", "Attendance and leave are logged"], ["Approve", "Managers review requests"], ["Pay", "Approved data feeds payroll"], ["Report", "HR reviews trends"]]}
    />
  );
}

export function ImplementationGraphic() {
  return (
    <Steps
      caption="HRMS implementation process, grouping the ten steps below into five phases."
      steps={[["Plan", "Problems and requirements"], ["Select", "Shortlist and demo"], ["Prepare", "Clean data, configure, set roles"], ["Validate", "Train and test"], ["Launch", "Phased rollout and review"]]}
    />
  );
}

export function ComparisonGraphic() {
  const sides = [
    ["Traditional HR software", ["Your servers or PCs", "Your team installs and updates", "Remote access needs extra set-up"]],
    ["Cloud HRMS", ["Vendor-hosted platform", "Vendor rolls out updates", "Browser access with permissions"]],
  ] as const;
  return (
    <Figure caption="Traditional HR software compared with cloud HRMS at a glance.">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {sides.map(([title, points], i) => (
          <div key={title} className="space-y-2">
            <p className={i ? strong : "rounded-xl bg-slate-600 px-3 py-3 text-center text-sm font-semibold text-white"}>{title}</p>
            {points.map((p) => <p key={p} className={box}>{p}</p>)}
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function FeatureOverview() {
  return (
    <Figure caption="Cloud HRMS feature overview: modules that share one employee record.">
      <div className={strong}>One employee record</div>
      <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {["Employee management", "Attendance", "Leave", "Payroll", "Shifts", "Self-service", "Performance", "Reports"].map((m) => <li key={m} className={box}>{m}</li>)}
      </ul>
    </Figure>
  );
}
