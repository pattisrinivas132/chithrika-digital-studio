import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { createMetadata } from "@/lib/seo";
import { servicePhotoSets } from "@/data/service-page-photos";

export const metadata = createMetadata({
  title: "Pre-Wedding Photography in Wanaparthy",
  description:
    "Romantic pre-wedding photography in natural light and heritage locations by Chithrika Digital Studio in Wanaparthy, Telangana.",
  path: "/pre-wedding",
});

export default function PreWeddingPage() {
  return (
    <>
      <section data-surface="dark" className="overflow-hidden bg-charcoal pb-24 pt-14 text-ivory sm:pt-20">
        <Container className="relative grid gap-10 md:grid-cols-12">
          <Reveal aboveFold className="relative z-10 md:col-span-7 md:pt-20">
            <Eyebrow tone="dark">Pre-wedding photography</Eyebrow>
            <h1 className="mt-6 font-display text-[clamp(3.4rem,9vw,8rem)] font-light leading-[0.92]">
              Before the day, <span className="text-gold">there is this.</span>
            </h1>
            <p className="mt-8 max-w-md text-base leading-relaxed text-beige">
              A quiet chapter just for the two of you. Unhurried, natural and made in the light you love.
            </p>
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
        photos={servicePhotoSets.preWedding}
        eyebrow="Pre-wedding story"
        title="Before the day, together."
        intro="A changing set of portraits from the places, clothes and small moments that feel like you."
      />

      <EnquiryBand
        tone="beige"
        service="pre-wedding"
        heading="Let's plan your session."
        body="Tell us a little about the two of you and the kind of light you love."
        secondary={{ href: "/engagement", label: "Engagement photography" }}
      />
    </>
  );
}
