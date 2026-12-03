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
  const copy = await getPageCopy("events");
  return createMetadata({
  title: copy.searchTitle,
  description:
    copy.searchDescription,
  path: "/events",
});
}

export default async function EventsPage() {
  const copy = await getPageCopy("events");
  return (
    <>
      <section data-surface="dark" className="border-b border-ivory/20 bg-charcoal pt-16 text-ivory sm:pt-24">
        <Container>
          <Reveal aboveFold className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <Eyebrow tone="dark">South Indian ceremonies · Portraits</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(3.2rem,9.5vw,8.5rem)] font-light leading-[0.9]">{copy.heading} <span className="text-gold">{copy.accent}</span></h1>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-beige md:col-span-4">{copy.intro}</p>
          </Reveal>
          <Reveal aboveFold delay={0.15} className="mt-14">
            <ImageSlot
              alt="A wide documentary frame of a family celebration in progress"
              label="Events hero · celebration portrait"
              tone="dark"
              priority
              sizes="100vw"
              className="aspect-[4/3] w-full sm:aspect-[21/9]"
            />
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        category="Events & Celebrations"
        photos={servicePhotoSets.events}
        eyebrow="Half-saree · family celebrations"
        title={copy.galleryTitle}
        intro={copy.galleryIntro}
      />

      <EnquiryBand
        tone="dark"
        service="events"
        heading={copy.enquiryTitle}
        body={copy.enquiryBody}
        secondary={{ href: "/weddings", label: "See Weddings" }}
      />
    </>
  );
}
