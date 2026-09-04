import { ImageFrame } from "@/components/ImageFrame";
import { Reveal } from "@/components/Reveal";
import { siteImages } from "@/lib/site-images";

export function DashboardPreview({
  image = siteImages.dashboard,
}: {
  image?: { src: string; alt: string };
}) {
  return (
    <Reveal as="section" className="mx-auto max-w-6xl px-5 pt-10 pb-20">
      <ImageFrame src={image.src} alt={image.alt} />
    </Reveal>
  );
}
