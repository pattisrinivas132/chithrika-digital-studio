import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { createMetadata } from "@/lib/seo";
import { servicePhotoSets } from "@/data/service-page-photos";

export const metadata = createMetadata({
  title: "Maternity & Family Photography in Wanaparthy",
  description:
    "Natural-light maternity and family portraits by Chithrika Digital Studio in Wanaparthy, Telangana. Honest light, gentle direction and honest tones.",
  path: "/maternity-family",
});

export default function MaternityFamilyPage() {
  return (
    <>
      <section data-surface="light" className="bg-ivory pt-14 text-charcoal sm:pt-20">
        <Container className="grid gap-8 pb-14 md:grid-cols-12 md:items-end md:pb-20">
          <Reveal aboveFold className="md:col-span-7">
            <Eyebrow tone="light">Maternity · Family · Portraits</Eyebrow>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(3.2rem,8vw,7rem)] font-light leading-[0.94]">
              A season of <span className="text-bronze">becoming.</span>
            </h1>
          </Reveal>
          <Reveal aboveFold delay={0.1} className="md:col-span-4 md:col-start-9">
            <p className="max-w-md text-base leading-relaxed text-ink-soft">
              Maternity and family portraits with gentle direction, natural light and room to be together.
            </p>
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        photos={servicePhotoSets.maternity}
        eyebrow="Maternity · family"
        title="A little life, already loved."
        intro="Four portraits from a quiet chapter before the family grows."
      />

      <EnquiryBand
        tone="ivory"
        service="maternity-family"
        heading="Let's make your portraits."
        body="Tell us who will be in the frame and what the occasion is."
        secondary={{ href: "/baby-newborn", label: "See Baby & Newborn" }}
      />
    </>
  );
}
