import {
  BadgeCheck,
  CalendarCheck,
  ClipboardList,
  LayoutGrid,
  Settings2,
  Wallet,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const features = [
  {
    icon: LayoutGrid,
    title: "Dual class structure",
    body: "Support both class-based and period-based teaching models in a single timetable.",
  },
  {
    icon: CalendarCheck,
    title: "Real-time attendance",
    body: "Instant marking with full history tracking, filters and exportable records.",
  },
  {
    icon: Wallet,
    title: "Financial insights",
    body: "Fee dashboards, collection trends and automated email receipts for every payment.",
  },
  {
    icon: ClipboardList,
    title: "Examinations & performance",
    body: "Record results, monitor student performance logs and share progress reports.",
  },
  {
    icon: Settings2,
    title: "Portal settings & branding",
    body: "Add your logo, stamp and digital signatures to every generated document.",
  },
  {
    icon: BadgeCheck,
    title: "Role-based portals",
    body: "Separate admin and teacher experiences with precise permission boundaries.",
  },
];

export function GridFeatures() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Everything your school needs, in one place
        </h2>
        <p className="mt-4 text-muted-foreground">
          A complete operations layer for administrators, teachers and finance teams.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Reveal
            key={f.title}
            delay={i * 100}
            className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-primary/5"
          >
            <div className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
              <f.icon className="size-5" />
            </div>
            <h3 className="mt-5 font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
