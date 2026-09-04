import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { DEMO_LOGIN_URL } from "@/lib/constants";

export function CTABanner() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <Reveal className="rounded-2xl bg-brand-dark px-8 py-14 text-center text-brand-dark-foreground">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Ready to run your school on autopilot?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-brand-dark-muted">
          Start with the free plan today. No card required, and your demo workspace is ready
          instantly.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" asChild>
            <a href={DEMO_LOGIN_URL}>
              Get Started For Free <ArrowRight className="size-4" />
            </a>
          </Button>
          <Button size="lg" variant="onDark" asChild>
            <Link to="/contact">Talk to Sales</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
