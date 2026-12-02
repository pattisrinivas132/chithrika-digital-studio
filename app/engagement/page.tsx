import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { createMetadata } from "@/lib/seo";
import { servicePhotoSets } from "@/data/service-page-photos";

export const metadata = createMetadata({
  title: "Engagement Photography in Wanaparthy",
  description: "Thoughtful engagement portraits for South Indian couples, photographed in Wanaparthy and across Telangana.",
  path: "/engagement",
});

export default function EngagementPage() {
  return (
    <>
      <section data-surface="light" className="overflow-hidden bg-ivory py-16 text-charcoal sm:py-24">
        <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <Reveal aboveFold className="md:col-span-6 md:col-start-2">
            <Eyebrow tone="light">Engagement portraits · Wanaparthy</Eyebrow>
            <h1 className="mt-7 font-display text-[clamp(3.6rem,8vw,7.5rem)] font-light leading-[0.9]">
              Before forever, <span className="text-bronze">just us.</span>
            </h1>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
              A portrait session for this particular season: the excitement, the ease between you and the small details you will want to remember.
              Choose traditional dress, contemporary styling or a little of both.
            </p>
            <a className="mt-8 inline-flex border-b border-charcoal/50 pb-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:border-gold hover:text-bronze" href="#session">
              Plan an engagement session <span aria-hidden className="ml-8 text-base">↘</span>
            </a>
          </Reveal>
          <Reveal aboveFold delay={0.12} className="md:col-span-4 md:col-start-9">
            <ImageSlot alt="An engaged couple smiling together beneath a colorful floral canopy" label="Engagement hero · couple portrait" priority sizes="(min-width: 768px) 34vw, 100vw" className="aspect-[4/5] w-full" />
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        photos={servicePhotoSets.engagement}
        eyebrow="Engagement photographs"
        title="Keep this season close."
        intro="A small collection of portraits shaped around the two of you, with a little direction and plenty of room to be yourselves."
      />

      <div id="session">
        <EnquiryBand tone="beige" service="engagement" heading="Make this season a story." body="Tell us your date, where you would like to be photographed and how you want the session to feel." secondary={{ href: "/pre-wedding", label: "Explore pre-wedding" }} />
      </div>
    </>
  );
}
