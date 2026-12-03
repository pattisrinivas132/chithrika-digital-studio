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
  const copy = await getPageCopy("solo-portraits");
  return createMetadata({
  title: copy.searchTitle,
  description: copy.searchDescription,
  path: "/solo-portraits",
});
}

export default async function SoloPortraitsPage() {
  const copy = await getPageCopy("solo-portraits");
  return (
    <>
      <section data-surface="dark" className="bg-charcoal py-14 text-ivory sm:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <Reveal aboveFold className="md:col-span-6 md:col-start-2">
            <Eyebrow tone="dark">Solo portraiture · Wanaparthy</Eyebrow>
            <h1 className="mt-7 font-display text-[clamp(3.6rem,8vw,7.4rem)] font-light leading-[0.9]">{copy.heading} <span className="text-gold">{copy.accent}</span></h1>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-beige sm:text-lg">{copy.intro}</p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-ivory/20 pt-5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold">
              <li>Half-saree &amp; milestones</li><li>Personal portraits</li><li>Traditional styling</li>
            </ul>
          </Reveal>
          <Reveal aboveFold delay={0.12} className="md:col-span-4 md:col-start-9">
          <ImageSlot alt="A confident portrait in purple silk and traditional jewelry" label="Solo hero · portrait with presence" tone="dark" priority sizes="(min-width: 768px) 34vw, 100vw" className="aspect-[4/5] w-full" />
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        category="Solo Portraits"
        photos={servicePhotoSets.solo}
        eyebrow="Solo portraiture"
        title={copy.galleryTitle}
        intro={copy.galleryIntro}
      />

      <EnquiryBand tone="dark" service="solo-portraits" heading={copy.enquiryTitle} body={copy.enquiryBody} secondary={{ href: "/maternity-family", label: "See Maternity & Family" }} />
    </>
  );
}
