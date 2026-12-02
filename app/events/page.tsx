import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { createMetadata } from "@/lib/seo";
import { servicePhotoSets } from "@/data/service-page-photos";

export const metadata = createMetadata({
  title: "South Indian Ceremony & Event Photography in Wanaparthy",
  description:
    "South Indian half-saree ceremonies and family functions photographed with care by Chithrika Digital Studio in Wanaparthy, Telangana.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <>
      <section data-surface="dark" className="border-b border-ivory/20 bg-charcoal pt-16 text-ivory sm:pt-24">
        <Container>
          <Reveal aboveFold className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <Eyebrow tone="dark">South Indian ceremonies · Portraits</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(3.2rem,9.5vw,8.5rem)] font-light leading-[0.9]">
                A day in silk, <span className="text-gold">remembered.</span>
              </h1>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-beige md:col-span-4">
              Half-saree ceremonies, milestones and family celebrations photographed with attention to the person and traditions at their heart.
            </p>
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
        photos={servicePhotoSets.events}
        eyebrow="Half-saree · family celebrations"
        title="A milestone, held in color."
        intro="Portraits that keep the celebration, the person at its heart and the family around them in view."
      />

      <EnquiryBand
        tone="dark"
        service="events"
        heading="Planning a celebration?"
        body="Tell us the occasion, the date and the place. We'll confirm availability and what the day needs."
        secondary={{ href: "/weddings", label: "See Weddings" }}
      />
    </>
  );
}
