import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Legal — Schoolix Terms, Privacy, Cookies & Security" },
      {
        name: "description",
        content:
          "Read the Schoolix Terms of Service, Privacy Policy, Cookie Policy and system security practices in one place.",
      },
      { property: "og:title", content: "Legal — Schoolix Terms, Privacy, Cookies & Security" },
      {
        property: "og:description",
        content: "Terms, privacy, cookies and security details for the Schoolix platform.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Legal,
});

const sections = [
  {
    id: "terms",
    title: "Terms of Service",
    paragraphs: [
      "By creating a Schoolix workspace you agree to use the platform for legitimate school administration purposes only, and to keep account credentials secure.",
      "Subscriptions renew automatically until cancelled. You may cancel at any time from the admin portal; access continues until the end of the paid period.",
      "We may suspend accounts that abuse the service, attempt to breach security controls, or violate applicable education and data protection laws.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    paragraphs: [
      "Schools own their data. Schoolix processes student, teacher and financial records solely to provide the service you have subscribed to.",
      "We collect account details, usage logs and records you enter into the platform. We never sell personal data or use student records for advertising.",
      "You can request an export or permanent deletion of your workspace data at any time by contacting our support team.",
    ],
  },
  {
    id: "cookies",
    title: "Cookie Policy",
    paragraphs: [
      "We use essential cookies to keep you signed in and to remember interface preferences such as light or dark mode.",
      "Analytics cookies help us understand which features schools rely on. These can be declined without affecting core functionality.",
    ],
  },
  {
    id: "security",
    title: "System Security",
    paragraphs: [
      "All traffic is encrypted with TLS, and stored records are encrypted at rest. Access is enforced through role-based permissions for admins and teachers.",
      "Sensitive actions such as attendance overrides and fee adjustments are written to an immutable audit log.",
      "Backups run daily with point-in-time recovery, and infrastructure access is restricted to a small on-call team with multi-factor authentication.",
    ],
  },
];

function Legal() {
  return (
    <Layout>
      <section className="mx-auto max-w-3xl px-5 pt-20 pb-8">
        <h1 className="text-4xl font-bold tracking-tight">Legal & security</h1>
        <p className="mt-4 text-muted-foreground">Last updated: September 2026</p>
        <nav className="mt-8 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </section>

      <section className="mx-auto max-w-3xl space-y-14 px-5 pb-24">
        {sections.map((s) => (
          <article key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="text-2xl font-bold tracking-tight">{s.title}</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </section>
    </Layout>
  );
}
