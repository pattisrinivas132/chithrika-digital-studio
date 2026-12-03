import { getPageCopy } from "@/lib/studio/store";
import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { createMetadata } from "@/lib/seo";
import { servicePhotoSets } from "@/data/service-page-photos";

export async function generateMetadata() {
  const copy = await getPageCopy("maternity-family");
  return createMetadata({
  title: copy.searchTitle,
  description:
    copy.searchDescription,
  path: "/maternity-family",
});
}

export default async function MaternityFamilyPage() {
  const copy = await getPageCopy("maternity-family");
  return (
    <>
      <section data-surface="dark" className="bg-charcoal pt-14 text-ivory sm:pt-20">
        <Container className="grid gap-8 pb-14 md:grid-cols-12 md:items-end md:pb-20">
          <Reveal aboveFold className="md:col-span-7">
            <Eyebrow tone="dark">Maternity · Family · Portraits</Eyebrow>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(3.2rem,8vw,7rem)] font-light leading-[0.94]">{copy.heading} <span className="text-gold">{copy.accent}</span></h1>
          </Reveal>
          <Reveal aboveFold delay={0.1} className="md:col-span-4 md:col-start-9">
            <p className="max-w-md text-base leading-relaxed text-beige">{copy.intro}</p>
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        category="Maternity & Family"
        photos={servicePhotoSets.maternity}
        eyebrow="Maternity · family"
        title={copy.galleryTitle}
        intro={copy.galleryIntro}
      />

      <EnquiryBand
        tone="ivory"
        service="maternity-family"
        heading={copy.enquiryTitle}
        body={copy.enquiryBody}
        secondary={{ href: "/baby-newborn", label: "See Baby & Newborn" }}
      />
    </>
  );
}
