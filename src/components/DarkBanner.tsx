import { Receipt, Workflow, GraduationCap } from "lucide-react";

const items = [
  {
    icon: Receipt,
    title: "Automated fee management",
    body: "Generate invoices, track dues and send email receipts the moment a payment is recorded.",
  },
  {
    icon: GraduationCap,
    title: "Teacher portals",
    body: "Dedicated portals for class teachers and subject teachers with role-scoped access.",
  },
  {
    icon: Workflow,
    title: "n8n workflow automations",
    body: "Connect reminders, reports and onboarding steps to automated background workflows.",
  },
];

export function DarkBanner() {
  return (
    <section className="bg-brand-dark py-20 text-brand-dark-foreground">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Automation that removes the paperwork
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {items.map((i) => (
            <div key={i.title} className="rounded-xl border border-white/10 bg-white/5 p-6">
              <div className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <i.icon className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{i.title}</h3>
              <p className="mt-2 text-sm text-brand-dark-muted">{i.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
