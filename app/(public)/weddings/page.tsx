import { getPageCopy } from "@/lib/studio/store";
import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { Reveal } from "@/components/motion/RevealWrapper";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { createMetadata } from "@/lib/seo";
import { weddingShowcasePhotos } from "@/data/wedding-page-images";

export async function generateMetadata() {
  const copy = await getPageCopy("weddings");
  return createMetadata({
  title: copy.searchTitle,
  description:
    copy.searchDescription,
  path: "/weddings",
});
}

export default async function WeddingsPage() {
  const copy = await getPageCopy("weddings");
  return (
    <div data-surface="dark" className="bg-charcoal text-ivory">
      <section className="pb-20 pt-16 sm:pt-24">
        <Container>
          <Reveal aboveFold>
            <Eyebrow tone="dark">The wedding journal · Photography &amp; cinematography</Eyebrow>
            <h1 className="mt-8 max-w-5xl font-display text-[clamp(3.2rem,10vw,9rem)] font-light leading-[0.9]">{copy.heading} <span className="text-gold">{copy.accent}</span></h1>
          </Reveal>
          <Reveal delay={0.15} className="mt-16">
            <ImageReveal className="w-full">
              <ImageSlot
                alt="A South Indian bride and groom sharing a quiet moment in wedding attire"
                label="Wedding hero · cinematic wide"
                tone="dark"
                priority
                sizes="100vw"
                className="aspect-[4/3] w-full sm:aspect-[21/9]"
              />
            </ImageReveal>
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        category="Weddings"
        photos={weddingShowcasePhotos}
        eyebrow="The wedding journal"
        title={copy.galleryTitle}
        intro={copy.galleryIntro}
      />

      <EnquiryBand
        tone="ivory"
        service="wedding"
        heading={copy.enquiryTitle}
        body={copy.enquiryBody}
        secondary={{ href: "/pre-wedding", label: "See Pre-Wedding" }}
      />
    </div>
  );
}
