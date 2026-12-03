import { getStudio } from "@/lib/studio/store";
import { Reveal } from "@/components/motion/RevealWrapper";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { InteractiveBentoGallery, type BentoGalleryItem } from "@/components/ui/InteractiveBentoGallery";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

const weddingMoments: BentoGalleryItem[] = [
  {
    id: 1,
    title: "A pause in the celebration",
    desc: "A tender moment together amid the warmth of the wedding day.",
    url: "/images/wedding-bento/indian-reception.webp",
    alt: "South Indian newlyweds sharing a quiet moment during their wedding celebration",
    moment: "The ceremony",
    layout: "feature",
    objectPosition: "center 42%",
  },
  {
    id: 2,
    title: "A quiet moment together",
    desc: "A little space together before the celebration gathers around them.",
    url: "/images/wedding-bento/kerala-canopy.webp",
    alt: "South Indian newlyweds sharing a quiet moment beneath a floral canopy",
    moment: "Together",
    layout: "portrait",
    objectPosition: "center 38%",
  },
  {
    id: 3,
    title: "A family ritual",
    desc: "Small gestures and familiar hands carry a tradition forward.",
    url: "/images/wedding-bento/wedding-ritual.webp",
    alt: "Bride and groom taking part in a traditional wedding ritual with family nearby",
    moment: "The traditions",
    layout: "detail",
    objectPosition: "center 20%",
  },
  {
    id: 4,
    title: "A pause after the vows",
    desc: "A quiet moment together, held away from the rush of the day.",
    url: "/images/wedding-bento/newlyweds.webp",
    alt: "Newlyweds sharing a quiet embrace beneath a tree",
    moment: "Together",
    layout: "detail",
    objectPosition: "center 34%",
  },
  {
    id: 5,
    title: "Together, away from the crowd",
    desc: "A quiet portrait of two people finding a moment for themselves.",
    url: "/images/wedding-bento/thrissur-field.webp",
    alt: "South Indian couple sharing a quiet outdoor portrait",
    moment: "Portrait",
    layout: "detail",
    objectPosition: "center 72%",
  },
];

export async function WeddingFeature() {
  const studio = await getStudio();
  const moments = weddingMoments.flatMap((moment) => {
    const media = studio.find(moment.url);
    if (!media) return [];
    return [{
      ...moment,
      url: media.src,
      ...(media.changed || media.replaced ? { title: media.title, desc: media.description, alt: media.description } : {}),
    }];
  });
  return (
    <section data-surface="dark" className="relative isolate overflow-hidden bg-charcoal py-16 text-ivory md:py-24 lg:py-32">
      <AmbientBackground variant="wedding" />
      <Container className="relative z-10">
        <Reveal className="grid items-end gap-8 border-t border-ivory/20 pt-5 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <div className="flex items-center gap-4">
              <span aria-hidden className="font-display text-3xl text-gold">01</span>
              <Eyebrow tone="dark">The wedding journal</Eyebrow>
            </div>
            <h2 className="mt-7 max-w-4xl text-balance font-display text-[clamp(3rem,7vw,6.8rem)] font-light leading-[0.94] sm:leading-[0.9]">
              The day, <span className="text-gold">with all its feeling.</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-base leading-relaxed text-beige">
              The rituals, the people who came for you, the glances between one moment and the next. We photograph the full rhythm of a wedding, shaped around your family and traditions.
            </p>
            <ButtonLink href="/weddings" variant="outline-light" className="mt-6">See how we photograph weddings</ButtonLink>
          </div>
        </Reveal>

        {moments.length > 0 && <Reveal delay={0.12} className="mt-14">
          <InteractiveBentoGallery
            mediaItems={moments}
            title="The wedding journal"
            description="Photographs from the wedding story"
            autoRotate={moments.length > 1}
          />
        </Reveal>}
      </Container>
    </section>
  );
}
