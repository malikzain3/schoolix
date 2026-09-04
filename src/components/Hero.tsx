import { ArrowRight, Sparkles } from "lucide-react";
import { ImageFrame } from "@/components/ImageFrame";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { DEMO_LOGIN_URL } from "@/lib/constants";
import { siteImages } from "@/lib/site-images";

export function Hero({ image = siteImages.hero }: { image?: { src: string; alt: string } }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="relative mx-auto max-w-4xl px-5 pt-20 pb-10 text-center sm:pt-28">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-secondary px-4 py-1.5 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5" />
            Trusted by 50+ Schools
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            Simplify Your School Operations with{" "}
            <span className="text-primary">AI-Powered Intelligence</span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Schoolix brings attendance, fees, examinations, teacher portals and automated workflows
            into one clean, reliable platform built for modern schools.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <a href={DEMO_LOGIN_URL}>
                Start Free Trial <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/contact">Contact Sales</a>
            </Button>
          </div>
        </Reveal>
      </div>

      {image && (
        <Reveal delay={320} className="mx-auto max-w-6xl px-5 pb-4">
          <ImageFrame src={image.src} alt={image.alt} priority />
        </Reveal>
      )}
    </section>
  );
}
