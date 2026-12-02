import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { createMetadata } from "@/lib/seo";
import { servicePhotoSets } from "@/data/service-page-photos";

export const metadata = createMetadata({
  title: "Solo & Individual Portrait Photography in Wanaparthy",
  description: "Individual portrait sessions in Wanaparthy, from South Indian half-saree celebrations and milestones to personal portraits.",
  path: "/solo-portraits",
});

export default function SoloPortraitsPage() {
  return (
    <>
      <section data-surface="light" className="bg-ivory py-14 text-charcoal sm:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <Reveal aboveFold className="md:col-span-6 md:col-start-2">
            <Eyebrow tone="light">Solo portraiture · Wanaparthy</Eyebrow>
            <h1 className="mt-7 font-display text-[clamp(3.6rem,8vw,7.4rem)] font-light leading-[0.9]">A frame that <span className="text-bronze">feels like you.</span></h1>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">For a half-saree celebration, birthday, graduation, new chapter or simply for yourself. We build the session around your personality, your clothes and the kind of portrait you want to keep.</p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-charcoal/20 pt-5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-bronze">
              <li>Half-saree &amp; milestones</li><li>Personal portraits</li><li>Traditional styling</li>
            </ul>
          </Reveal>
          <Reveal aboveFold delay={0.12} className="md:col-span-4 md:col-start-9">
          <ImageSlot alt="A confident portrait in purple silk and traditional jewelry" label="Solo hero · portrait with presence" priority sizes="(min-width: 768px) 34vw, 100vw" className="aspect-[4/5] w-full" />
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        photos={servicePhotoSets.solo}
        eyebrow="Solo portraiture"
        title="A portrait with presence."
        intro="Traditional styling, a favorite outfit or a personal milestone—photographed with room to feel like yourself."
      />

      <EnquiryBand tone="ivory" service="solo-portraits" heading="Let's make a portrait of you." body="Share the occasion, your preferred style and any date or location you have in mind." secondary={{ href: "/maternity-family", label: "See Maternity & Family" }} />
    </>
  );
}
