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
  const copy = await getPageCopy("engagement");
  return createMetadata({
  title: copy.searchTitle,
  description: copy.searchDescription,
  path: "/engagement",
});
}

export default async function EngagementPage() {
  const copy = await getPageCopy("engagement");
  return (
    <>
      <section data-surface="dark" className="overflow-hidden bg-charcoal py-16 text-ivory sm:py-24">
        <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <Reveal aboveFold className="md:col-span-6 md:col-start-2">
            <Eyebrow tone="dark">Engagement portraits · Wanaparthy</Eyebrow>
            <h1 className="mt-7 font-display text-[clamp(3.6rem,8vw,7.5rem)] font-light leading-[0.9]">{copy.heading} <span className="text-gold">{copy.accent}</span></h1>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-beige sm:text-lg">{copy.intro}</p>
            <a className="mt-8 inline-flex border-b border-ivory/50 pb-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:border-gold hover:text-gold" href="#session">
              Plan an engagement session <span aria-hidden className="ml-8 text-base">↘</span>
            </a>
          </Reveal>
          <Reveal aboveFold delay={0.12} className="md:col-span-4 md:col-start-9">
            <ImageSlot alt="An engaged couple smiling together beneath a colorful floral canopy" label="Engagement hero · couple portrait" tone="dark" priority sizes="(min-width: 768px) 34vw, 100vw" className="aspect-[4/5] w-full" />
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        category="Engagement"
        photos={servicePhotoSets.engagement}
        eyebrow="Engagement photographs"
        title={copy.galleryTitle}
        intro={copy.galleryIntro}
      />

      <div id="session">
        <EnquiryBand tone="beige" service="engagement" heading={copy.enquiryTitle} body={copy.enquiryBody} secondary={{ href: "/pre-wedding", label: "Explore pre-wedding" }} />
      </div>
    </>
  );
}
