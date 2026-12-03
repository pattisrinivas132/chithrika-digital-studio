import { PhotoGallery } from "@/components/gallery/PhotoGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { mainLinks } from "@/data/navigation";
import { getPageCopy, getStudio } from "@/lib/studio/store";
import { createMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const copy = await getPageCopy("services");
  return createMetadata({
    title: copy.searchTitle,
    description: copy.searchDescription,
    path: mainLinks.services.href,
  });
}

export default async function PhotoGalleryPage() {
  const [copy, studio] = await Promise.all([getPageCopy("services"), getStudio()]);
  const photos = studio.media.filter(photo => photo.portfolio && photo.kind === "image").map(photo => ({ ...photo, id: photo.key }));
  return (
    <div data-surface="dark" className="bg-charcoal text-ivory">
      <section className="pb-14 pt-16 sm:pb-20 sm:pt-24">
        <Container>
          <Eyebrow tone="dark">Photography services</Eyebrow>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(3.2rem,10vw,8rem)] font-light leading-[0.9]">
            {copy.heading}
          </h1>
          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-beige sm:text-base">
            {copy.intro}
          </p>
        </Container>
      </section>

      <Container>
        <PhotoGallery items={photos} />
      </Container>
    </div>
  );
}
