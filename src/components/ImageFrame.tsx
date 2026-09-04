import { cn } from "@/lib/utils";

/**
 * Full-width image container with rounded borders and an indigo glow.
 * Swap any section image by changing the `src` passed in (see src/lib/site-images.ts).
 */
export function ImageFrame({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative w-full", className)}>
      <div className="pointer-events-none absolute inset-x-8 -top-6 h-24 rounded-full bg-primary/25 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-2xl shadow-primary/20 ring-1 ring-primary/10">
        <img
          src={src}
          alt={alt}
          className={cn("w-full rounded-xl object-cover", imgClassName)}
          loading={priority ? "eager" : "lazy"}
        />
      </div>
    </div>
  );
}
