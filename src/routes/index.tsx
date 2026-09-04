import { createFileRoute } from "@tanstack/react-router";
import { CTABanner } from "@/components/CTABanner";
import { DarkBanner } from "@/components/DarkBanner";
import { DashboardPreview } from "@/components/DashboardPreview";
import { FAQ } from "@/components/FAQ";
import { FeatureSplit } from "@/components/FeatureSplit";
import { GridFeatures } from "@/components/GridFeatures";
import { Hero } from "@/components/Hero";
import { Layout } from "@/components/Layout";
import { Reviews } from "@/components/Reviews";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Schoolix — AI-Powered School Management System" },
      {
        name: "description",
        content:
          "Schoolix unifies attendance, fees, exams, teacher portals and automations in one modern school management platform. Start free today.",
      },
      { property: "og:title", content: "Schoolix — AI-Powered School Management System" },
      {
        property: "og:description",
        content:
          "Attendance, fee automation, exams and role-based portals for modern schools. Trusted by 50+ schools.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Layout>
      <Hero />
      <DashboardPreview />
      <FeatureSplit />
      <DarkBanner />
      <GridFeatures />
      <Reviews />
      <FAQ />
      <CTABanner />
    </Layout>
  );
}
