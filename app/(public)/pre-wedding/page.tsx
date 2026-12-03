import { getPageCopy } from "@/lib/studio/store";
import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { createMetadata } from "@/lib/seo";
import { servicePhotoSets } from "@/data/service-page-photos";

export async function generateMetadata() {
  const copy = await getPageCopy("pre-wedding");
  return createMetadata({
  title: copy.searchTitle,
  description:
    copy.searchDescription,
  path: "/pre-wedding",
});
}

export default async function PreWeddingPage() {
  const copy = await getPageCopy("pre-wedding");
  return (
    <>
      <section data-surface="dark" className="overflow-hidden bg-charcoal pb-24 pt-14 text-ivory sm:pt-20">
        <Container className="relative grid gap-10 md:grid-cols-12">
          <Reveal aboveFold className="relative z-10 md:col-span-7 md:pt-20">
            <Eyebrow tone="dark">Pre-wedding photography</Eyebrow>
            <h1 className="mt-6 font-display text-[clamp(3.4rem,9vw,8rem)] font-light leading-[0.92]">{copy.heading} <span className="text-gold">{copy.accent}</span></h1>
            <p className="mt-8 max-w-md text-base leading-relaxed text-beige">{copy.intro}</p>
          </Reveal>
          <Reveal aboveFold delay={0.15} className="md:col-span-5">
            <ImageSlot
              alt="A romantic portrait of a couple in warm natural light, framed against soft foliage"
              label="Pre-wedding hero · selected portrait"
              tone="dark"
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[4/5] w-full"
            />
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        category="Pre-Wedding"
        photos={servicePhotoSets.preWedding}
        eyebrow="Pre-wedding story"
        title={copy.galleryTitle}
        intro={copy.galleryIntro}
      />

      <EnquiryBand
        tone="beige"
        service="pre-wedding"
        heading={copy.enquiryTitle}
        body={copy.enquiryBody}
        secondary={{ href: "/engagement", label: "Engagement photography" }}
      />
    </>
  );
}
