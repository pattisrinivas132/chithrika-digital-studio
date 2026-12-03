import { getStudio } from "@/lib/studio/store";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { editorialImages } from "@/data/editorial-images";
import { servicePageImages } from "@/data/service-page-photos";
import { weddingPageImages } from "@/data/wedding-page-images";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Visual References",
  description: "Photographer and source information for the preview photographs used across the Chithrika Digital Studio website.",
  path: "/image-credits",
});

export default async function ImageCreditsPage() {
  const studio = await getStudio();
  function stillUsesOriginal({ src }: { src: string }) {
    const media = studio.find(src);
    return !!media && !media.replaced;
  }
  const creditedImages = editorialImages.filter(stillUsesOriginal);
  const serviceSources = Array.from(
    new Map([...servicePageImages, ...weddingPageImages].filter(stillUsesOriginal).map((image) => [image.sourceUrl, image.photographer])).entries(),
  );

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>Visual references</Eyebrow>
          <h1 className="mt-5 font-display text-6xl font-light leading-[0.95] sm:text-8xl">
            The photographs <span className="text-bronze">behind the preview.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-soft">
            {creditedImages.length || serviceSources.length ? "These reference photographs are attributed to the photographers and image libraries listed below. Each link opens the original source or the photographer’s portfolio." : "There are currently no external image references to list."}
          </p>
        </div>

        <ul className="mt-16 grid gap-x-12 border-t border-charcoal/20 sm:grid-cols-2 lg:grid-cols-3">
          {creditedImages.map((image) => (
            <li key={image.id} className="border-b border-charcoal/20 py-6">
              <p className="font-display text-2xl">{image.description}</p>
              <p className="mt-2 text-sm text-ink-soft">Photo by {image.photographer}</p>
              <a
                href={image.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-10 items-center text-xs font-semibold uppercase tracking-[0.16em] underline underline-offset-4 hover:text-bronze"
              >
                View photographer / source <span aria-hidden className="ml-2">↗</span>
              </a>
            </li>
          ))}
        </ul>

        {serviceSources.length > 0 && <div className="mt-20 max-w-3xl border-t border-charcoal/20 pt-8">
          <Eyebrow>Service-page Pinterest sources</Eyebrow>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
            The following photographers are credited for reference photographs in the service galleries.
          </p>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {serviceSources.map(([url, photographer]) => (
              <li key={url} className="border-t border-charcoal/20 py-4">
                <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium underline underline-offset-4 hover:text-bronze">
                  {photographer} <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>}
      </Container>
    </section>
  );
}
