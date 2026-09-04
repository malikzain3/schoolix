import dashboard from "@/assets/dashboard-preview.jpg";

export function DashboardPreview() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-10 -top-6 h-24 rounded-full bg-primary/25 blur-3xl" />
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-2xl shadow-primary/10">
          <img
            src={dashboard}
            alt="Schoolix admin dashboard showing attendance, fees and student analytics"
            className="w-full rounded-xl"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
