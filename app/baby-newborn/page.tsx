import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { createMetadata } from "@/lib/seo";
import { servicePhotoSets } from "@/data/service-page-photos";

export const metadata = createMetadata({
  title: "Baby, Birthday & Milestone Photography in Wanaparthy",
  description:
    "Outdoor baby, birthday and family milestone photography in natural light by Chithrika Digital Studio in Wanaparthy, Telangana.",
  path: "/baby-newborn",
});

export default function BabyNewbornPage() {
  return (
    <>
      <section data-surface="dark" className="bg-charcoal py-20 text-ivory sm:py-28">
        <Container className="text-center">
          <Reveal aboveFold>
            <Eyebrow tone="dark">Baby · Birthday · Milestones</Eyebrow>
            <h1 className="mx-auto mt-6 max-w-3xl font-display text-[clamp(3.2rem,9vw,7.5rem)] font-light leading-[0.94]">
              Little days, <span className="text-gold">big memories.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-md text-base leading-relaxed text-beige">
              Outdoor portraits for birthdays and growing-up milestones, with time for movement, play and the people your child loves.
            </p>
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
        photos={servicePhotoSets.baby}
        eyebrow="Little days, remembered"
        title="Every new thing is a story."
        intro="Portraits of the faces, first steps and family play that make this age yours."
      />

      <EnquiryBand
        tone="beige"
        service="baby-newborn"
        heading="Celebrate this age."
        body="Tell us your child&rsquo;s age, the occasion and the kind of outdoor setting you have in mind."
        secondary={{ href: "/maternity-family", label: "See Maternity & Family" }}
      />
    </>
  );
}
