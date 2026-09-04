import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT } from "@/lib/constants";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Schoolix — Talk to Our School Solutions Team" },
      {
        name: "description",
        content:
          "Get in touch with the Schoolix team for demos, onboarding and pricing questions. Email, phone and campus address included.",
      },
      { property: "og:title", content: "Contact Schoolix — Talk to Our School Solutions Team" },
      {
        property: "og:description",
        content: "Reach the Schoolix team for a demo or onboarding help.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  const cards = [
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    {
      icon: Phone,
      label: "Call",
      value: CONTACT.phone,
      href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    },
    { icon: MapPin, label: "Address", value: CONTACT.address },
  ];

  return (
    <Layout>
      <section className="mx-auto max-w-4xl px-5 pt-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Let's talk about your school</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Tell us what you need and we'll get back within one working day.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required placeholder="Your full name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required placeholder="you@school.edu" />
            </div>
          </div>
          <div className="mt-5 space-y-2">
            <Label htmlFor="school">School name</Label>
            <Input id="school" name="school" required placeholder="Green Valley Academy" />
          </div>
          <div className="mt-5 space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" rows={5} required placeholder="How can we help?" />
          </div>
          <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
            Send message
          </Button>
          {sent && (
            <p className="mt-4 text-sm text-primary">
              Thanks — your message has been noted. We'll reply shortly.
            </p>
          )}
        </form>

        <div className="space-y-4">
          {cards.map((c) => (
            <div key={c.label} className="rounded-xl border border-border bg-card p-6">
              <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                <c.icon className="size-5" />
              </div>
              <p className="mt-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {c.label}
              </p>
              {c.href ? (
                <a href={c.href} className="mt-1 block text-sm font-medium hover:text-primary">
                  {c.value}
                </a>
              ) : (
                <p className="mt-1 text-sm font-medium">{c.value}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
