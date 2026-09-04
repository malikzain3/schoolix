import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/Reveal";

export type FaqItem = { q: string; a: string };

const defaultFaqs: FaqItem[] = [
  {
    q: "How long does onboarding take?",
    a: "Most schools are live within a week. You submit a request, our team verifies it, and credentials are auto-generated and emailed to your admin.",
  },
  {
    q: "Can we use both class teachers and period teachers?",
    a: "Yes. Schoolix supports a dual class structure so class-based and full-day period teachers work in the same timetable.",
  },
  {
    q: "Do parents receive fee receipts automatically?",
    a: "Every recorded payment triggers an automated email receipt carrying your school logo, stamp and digital signature.",
  },
  {
    q: "Is our data secure?",
    a: "Data is encrypted in transit and at rest, with role-based access control and full audit logging on sensitive actions.",
  },
];

export function FAQ({
  items = defaultFaqs,
  title = "Frequently asked questions",
}: {
  items?: FaqItem[];
  title?: string;
}) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20">
      <Reveal>
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      </Reveal>
      <Reveal delay={120}>
        <Accordion type="single" collapsible className="mt-10">
          {items.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-base font-medium">{f.q}</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
