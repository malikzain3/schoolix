import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const reviews = [
  {
    name: "Dr. Farhan Aziz",
    role: "Principal, Crescent Public School",
    quote:
      "Attendance disputes disappeared within a month. Our teachers finally trust the records they see.",
    initials: "FA",
  },
  {
    name: "Sadia Rehman",
    role: "Principal, Green Valley Academy",
    quote:
      "Fee collection used to take three staff members. Schoolix automated the receipts and reminders entirely.",
    initials: "SR",
  },
  {
    name: "Imran Shah",
    role: "Director, Al-Noor School System",
    quote:
      "The dual class structure matched our timetable exactly. Onboarding took less than a week.",
    initials: "IS",
  },
];

export function Reviews() {
  return (
    <section className="bg-muted/40 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Principals who switched, stayed
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 120}>
              <figure className="h-full rounded-xl border border-border bg-card p-6">
                <div className="flex gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed">“{r.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-primary">
                    {r.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
