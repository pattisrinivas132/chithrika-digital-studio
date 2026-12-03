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
  const copy = await getPageCopy("baby-newborn");
  return createMetadata({
  title: copy.searchTitle,
  description:
    copy.searchDescription,
  path: "/baby-newborn",
});
}

export default async function BabyNewbornPage() {
  const copy = await getPageCopy("baby-newborn");
  return (
    <>
      <section data-surface="dark" className="bg-charcoal py-20 text-ivory sm:py-28">
        <Container className="text-center">
          <Reveal aboveFold>
            <Eyebrow tone="dark">Baby · Birthday · Milestones</Eyebrow>
            <h1 className="mx-auto mt-6 max-w-3xl font-display text-[clamp(3.2rem,9vw,7.5rem)] font-light leading-[0.94]">{copy.heading} <span className="text-gold">{copy.accent}</span></h1>
            <p className="mx-auto mt-8 max-w-md text-base leading-relaxed text-beige">{copy.intro}</p>
          </Reveal>
          <Reveal aboveFold delay={0.15} className="mx-auto mt-14 max-w-xl">
            <ImageSlot
              alt="A family enjoying an outdoor portrait session with their young child"
              label="Baby hero · family portrait"
              tone="dark"
              priority
              sizes="(min-width: 640px) 36rem, 100vw"
              className="aspect-[4/5] w-full"
            />
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        category="Baby & Milestones"
        photos={servicePhotoSets.baby}
        eyebrow="Little days, remembered"
        title={copy.galleryTitle}
        intro={copy.galleryIntro}
      />

      <EnquiryBand
        tone="beige"
        service="baby-newborn"
        heading={copy.enquiryTitle}
        body={copy.enquiryBody}
        secondary={{ href: "/maternity-family", label: "See Maternity & Family" }}
      />
    </>
  );
}
