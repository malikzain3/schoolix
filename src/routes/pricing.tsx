import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { FAQ } from "@/components/FAQ";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { DEMO_LOGIN_URL } from "@/lib/constants";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Schoolix School Management Plans" },
      {
        name: "description",
        content:
          "Simple Schoolix pricing: a free plan for up to 100 students, Pro for unlimited students and Enterprise for custom setups and automations.",
      },
      { property: "og:title", content: "Pricing — Schoolix School Management Plans" },
      {
        property: "og:description",
        content: "Free, Pro and Enterprise plans for schools of every size.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pricing,
});

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    blurb: "For small schools getting started.",
    features: [
      "Up to 100 students",
      "Basic attendance tracking",
      "Single admin portal",
      "Email support",
    ],
    cta: "Get Started For Free",
    popular: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    blurb: "For growing schools that need automation.",
    features: [
      "Unlimited students",
      "Class-based & period-based options",
      "Automated email receipts",
      "Advanced attendance filters",
      "Teacher portals & branding",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    blurb: "For school networks with custom needs.",
    features: [
      "Custom setups & migrations",
      "Mobile app integration",
      "n8n workflow automations",
      "Dedicated success manager",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const pricingFaqs = [
  {
    q: "Is the free plan really free?",
    a: "Yes. Schools with up to 100 students can use the core attendance and student records features at no cost, with no card required.",
  },
  {
    q: "Can we change plans later?",
    a: "You can upgrade or downgrade at any time from your admin portal. Billing is prorated automatically.",
  },
  {
    q: "Do you offer discounts for school networks?",
    a: "Enterprise pricing covers multi-campus networks with volume-based discounts and centralized reporting.",
  },
  {
    q: "What happens after the trial ends?",
    a: "Your data stays intact. You either pick a paid plan or continue on the free plan within its limits.",
  },
];

function Pricing() {
  return (
    <Layout>
      <section className="mx-auto max-w-6xl px-5 pt-20 pb-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Choose Your Perfect Plan</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Transparent pricing that scales with your school. No hidden setup fees.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-12 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={
              p.popular
                ? "relative rounded-2xl border-2 border-primary bg-card p-8 shadow-xl shadow-primary/10"
                : "relative rounded-2xl border border-border bg-card p-8"
            }
          >
            {p.popular && (
              <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                Most Popular
              </span>
            )}
            <h2 className="text-lg font-semibold">{p.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
            <p className="mt-6">
              <span className="text-4xl font-bold">{p.price}</span>
              <span className="text-sm text-muted-foreground">{p.period}</span>
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button
              asChild
              variant={p.popular ? "default" : "outline"}
              className="mt-8 w-full"
              size="lg"
            >
              {p.name === "Enterprise" ? (
                <Link to="/contact">{p.cta}</Link>
              ) : (
                <a href={DEMO_LOGIN_URL}>{p.cta}</a>
              )}
            </Button>
          </div>
        ))}
      </section>

      <FAQ items={pricingFaqs} title="Pricing questions" />
      <CTABanner />
    </Layout>
  );
}
