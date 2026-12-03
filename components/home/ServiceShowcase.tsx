import { getStudio } from "@/lib/studio/store";
import { imageForLabel } from "@/data/editorial-images";
import Link from "next/link";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { PointerPhoto } from "@/components/motion/PointerPhoto";
import { Reveal } from "@/components/motion/RevealWrapper";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { stories } from "@/data/services";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

const showcaseImages: Record<string, string> = {
  "pre-wedding": "Home · pre-wedding",
  engagement: "Home · engagement",
  events: "Home · events",
  "baby-newborn": "Home · baby-newborn",
  "maternity-family": "Home · maternity-family",
  "solo-portraits": "Home · solo portraits",
};

const chapterOrder = ["pre-wedding", "engagement", "events", "maternity-family", "baby-newborn", "solo-portraits"];

export async function ServiceShowcase() {
  const studio = await getStudio();
  const chapters = chapterOrder
    .map((slug) => stories.find((story) => story.slug === slug))
    .filter((story) => story !== undefined);

  return (
    <section id="photography-services" className="scroll-mt-24 relative isolate overflow-hidden py-16 md:py-24 lg:py-32">
      <AmbientBackground variant="stories" />
      <Container className="relative z-10">
        <Reveal className="grid items-end gap-8 border-t border-charcoal/20 pt-5 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <Eyebrow>A wider story</Eyebrow>
            <h2 className="mt-6 max-w-4xl text-balance font-display text-[clamp(3rem,7vw,6.8rem)] font-light leading-[0.94] sm:leading-[0.88]">
              Beyond <span className="text-bronze">the big day.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-ink-soft md:col-span-4 md:col-start-9 md:pb-2">
            Family gatherings, a new baby, the season before everything changes. The other days become part of the story, too.
          </p>
        </Reveal>

        <ul className="mt-10 grid items-start gap-x-6 gap-y-10 sm:mt-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 xl:grid-cols-3 xl:gap-y-16">
          {chapters.map((story, index) => (
            <li key={story.slug} className="min-w-0">
              <Link href={story.href} className="group block focus-visible:outline-offset-4">
                {studio.find(imageForLabel(showcaseImages[story.slug])?.src ?? "") && <PointerPhoto className="home-photo-card group relative isolate aspect-[4/5]">
                  <ImageReveal className="absolute inset-0 overflow-hidden bg-beige" quick delay={(index % 3) * 0.035}>
                    <ImageSlot
                      alt={story.imageAlt}
                      label={showcaseImages[story.slug]}
                      tone="beige"
                      sizes="(min-width: 1408px) 411px, (min-width: 1280px) calc((100vw - 160px) / 3), (min-width: 1024px) calc((100vw - 128px) / 2), (min-width: 640px) calc((100vw - 96px) / 2), calc(100vw - 40px)"
                      className="h-full w-full"
                    />
                  </ImageReveal>
                </PointerPhoto>}
                <div className="home-category-copy mt-4 border-t pt-4 sm:mt-5">
                  <div className="flex items-center justify-between gap-4">
                    <Eyebrow>{story.eyebrow}</Eyebrow>
                    <span aria-hidden className="text-lg text-bronze transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-[0.03em] transition-colors group-hover:text-bronze sm:text-4xl">{story.title}</h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">{story.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
