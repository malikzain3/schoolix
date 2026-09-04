import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Handshake, Lightbulb, ShieldCheck, TrendingUp } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Schoolix — Our Platform, Values & Architecture" },
      {
        name: "description",
        content:
          "Learn how Schoolix is built on React, Firebase, Tailwind and n8n, and the values behind our school management platform.",
      },
      { property: "og:title", content: "About Schoolix — Our Platform, Values & Architecture" },
      {
        property: "og:description",
        content: "Platform stats, core values and the Schoolix onboarding architecture.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const stats = [
  { value: "50+", label: "Active schools" },
  { value: "98%", label: "System efficiency" },
  { value: "6", label: "Supported countries" },
];

const values = [
  {
    icon: Lightbulb,
    title: "Innovation first",
    body: "We ship AI-assisted workflows that remove repetitive admin work, not gimmicks.",
  },
  {
    icon: Handshake,
    title: "Customer success",
    body: "Every school gets guided onboarding and a real person to talk to.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    body: "Clear pricing, clear data ownership and auditable records across the platform.",
  },
  {
    icon: TrendingUp,
    title: "Continuous improvement",
    body: "We release improvements every sprint based directly on school feedback.",
  },
];

const flow = [
  { step: "01", title: "Request submission", body: "A school submits an onboarding request." },
  { step: "02", title: "Admin verification", body: "Our team verifies details and configuration." },
  {
    step: "03",
    title: "Credentials emailed",
    body: "Auto-generated credentials are delivered by email.",
  },
];

function About() {
  return (
    <Layout>
      <section className="mx-auto max-w-4xl px-5 pt-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Software built beside school administrators
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
          Schoolix started inside real classrooms and staff rooms. Everything we build is shaped by
          the daily reality of running a school.
        </p>
      </section>

      <section className="mx-auto mt-14 grid max-w-4xl gap-6 px-5 sm:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-border bg-card p-8 text-center"
          >
            <p className="text-4xl font-bold text-primary">{s.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold tracking-tight">Core values</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-border bg-card p-6">
              <div className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                <v.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-dark py-20 text-brand-dark-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold tracking-tight">Architecture & workflow</h2>
          <p className="mt-4 max-w-2xl text-brand-dark-muted">
            Schoolix runs on a React front end with Tailwind CSS, a Firebase data and auth layer, and
            n8n for background automation — a stack chosen for speed, reliability and low operating
            cost for schools.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {["React", "Firebase", "Tailwind CSS", "n8n"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm"
              >
                {t}
              </span>
            ))}
          </div>

          <h3 className="mt-14 text-xl font-semibold">School onboarding flow</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {flow.map((f, i) => (
              <div key={f.step} className="rounded-xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-primary">{f.step}</span>
                  {i < flow.length - 1 && (
                    <ArrowRight className="size-4 text-brand-dark-muted" aria-hidden />
                  )}
                </div>
                <h4 className="mt-3 font-semibold">{f.title}</h4>
                <p className="mt-2 text-sm text-brand-dark-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20">
        <CTABanner />
      </div>
    </Layout>
  );
}
