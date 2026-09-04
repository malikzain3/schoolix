import { CalendarClock, CheckCircle2, SlidersHorizontal, Users } from "lucide-react";
import { ImageFrame } from "@/components/ImageFrame";
import { Reveal } from "@/components/Reveal";
import { siteImages } from "@/lib/site-images";

const points = [
  {
    icon: Users,
    title: "Dual class structure",
    body: "Run class-based teachers and full-day period teachers side by side without duplicate records.",
  },
  {
    icon: CalendarClock,
    title: "Live attendance",
    body: "Mark, review and audit attendance in real time with a complete searchable history.",
  },
  {
    icon: SlidersHorizontal,
    title: "Admin override controls",
    body: "Admins can correct any entry instantly, with every change tracked for accountability.",
  },
];

export function FeatureSplit({
  image = siteImages.feature,
}: {
  image?: { src: string; alt: string };
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Built for how schools actually operate
            </h2>
            <p className="mt-4 text-muted-foreground">
              Most systems force one rigid teaching model. Schoolix adapts to yours.
            </p>
          </Reveal>
          <div className="mt-8 space-y-6">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={120 + i * 120} className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <p.icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={160}>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-primary/5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Class 9-B · Attendance</p>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary">
                Live
              </span>
            </div>
            <div className="mt-5 space-y-3">
              {[
                ["Ayesha Khan", "Present"],
                ["Bilal Ahmed", "Present"],
                ["Hira Siddiqui", "Late"],
                ["Usman Tariq", "Absent"],
              ].map(([name, status]) => (
                <div
                  key={name}
                  className="flex items-center justify-between rounded-lg border border-border px-4 py-3 text-sm"
                >
                  <span>{name}</span>
                  <span
                    className={
                      status === "Present"
                        ? "flex items-center gap-1.5 font-medium text-primary"
                        : "font-medium text-muted-foreground"
                    }
                  >
                    {status === "Present" && <CheckCircle2 className="size-4" />}
                    {status}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-lg bg-secondary px-4 py-3 text-xs text-primary">
              Admin override enabled · Last synced 12 seconds ago
            </div>
          </div>
        </Reveal>
      </div>

      {image && (
        <Reveal delay={120} className="mt-14">
          <ImageFrame src={image.src} alt={image.alt} />
        </Reveal>
      )}
    </section>
  );
}
