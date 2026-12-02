import { PhotoGallery } from "@/components/gallery/PhotoGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { galleryPhotos } from "@/data/gallery-photos";
import { mainLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: siteConfig.tagline,
  description:
    "Explore wedding, pre-wedding, engagement, event, family and portrait photography from Chithrika Digital Studio.",
  path: mainLinks.services.href,
});

export default function PhotoGalleryPage() {
  return (
    <div data-surface="dark" className="bg-charcoal text-ivory">
      <section className="pb-14 pt-16 sm:pb-20 sm:pt-24">
        <Container>
          <Eyebrow tone="dark">Photography services</Eyebrow>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(3.2rem,10vw,8rem)] font-light leading-[0.9]">
            {siteConfig.tagline}
          </h1>
          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-beige sm:text-base">
            Browse our photography by service, from weddings and family milestones to portraits and studio work.
          </p>
        </Container>
      </section>

      <Container>
        <PhotoGallery items={galleryPhotos} />
      </Container>
    </div>
  );
}
