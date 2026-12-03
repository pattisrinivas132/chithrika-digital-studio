import { getStudio } from "@/lib/studio/store";
import { Reveal } from "@/components/motion/RevealWrapper";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import JournalSpreadCarousel, { type JournalSpread } from "@/components/ui/journal-spread-carousel";
import TumbleDeckShowcase, { type TumbleCard } from "@/components/ui/tumble-deck-showcase";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { weddingShowcasePhotos } from "@/data/wedding-page-images";

export async function StudioServices() {
  const studio = await getStudio();
  const albumSpreads: JournalSpread[] = weddingShowcasePhotos.album.flatMap(photo => {
    const media = studio.find(photo.src);
    if (!media) return [];
    return [{
      id: photo.id,
      label: media.changed || media.replaced ? media.title : photo.label,
      image: media.src,
      alt: media.changed || media.replaced ? media.description : photo.alt,
      imagePosition: photo.objectPosition,
    }];
  });
  const tumbleCards: TumbleCard[] = weddingShowcasePhotos.deck.flatMap(photo => {
    const media = studio.find(photo.src);
    if (!media) return [];
    return [{
      src: media.src,
      alt: media.changed || media.replaced ? media.description : photo.alt,
      objectPosition: photo.objectPosition,
    }];
  });
  if (!albumSpreads.length && !tumbleCards.length) return null;
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-charcoal py-10 text-ivory sm:py-12 lg:py-14" data-surface="dark">
      <AmbientBackground variant="atelier" />
      <Container className="relative z-10 w-full">
        <Reveal delay={0.16} className="w-full border-t border-ivory/20 pt-5">
          <div className="mb-5">
            <div>
              <Eyebrow tone="dark">Made to be opened again</Eyebrow>
              <h3 className="mt-2 max-w-3xl font-display text-3xl font-light sm:text-4xl">Two ways to revisit <span className="text-gold">the day.</span></h3>
            </div>
          </div>

          <div className={`grid gap-4 sm:gap-6 lg:gap-8 ${albumSpreads.length && tumbleCards.length ? "lg:grid-cols-2" : ""}`}>
            {albumSpreads.length > 0 && <article className="min-w-0">
              <JournalSpreadCarousel
                spreads={albumSpreads}
                title="Wedding album"
                showHeader={false}
                showCounter={false}
                className="!bg-none !bg-transparent"
                height="clamp(30rem, 68svh, 44rem)"
                autoPlay={3000}
              />
            </article>}

            {tumbleCards.length > 0 && <article className="min-w-0">
              <TumbleDeckShowcase
                cards={tumbleCards}
                height="clamp(30rem, 68svh, 44rem)"
                aspect={1.45}
                depth={3}
                autoPlay={3000}
                background="transparent"
                ariaLabel="Indian wedding photo deck"
              />
            </article>}
          </div>

        </Reveal>

      </Container>
    </section>
  );
}
