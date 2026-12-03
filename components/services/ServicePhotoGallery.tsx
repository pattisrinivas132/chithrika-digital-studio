import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ServicePhotoSet } from "@/data/service-page-photos";
import type { PortfolioCategory } from "@/data/portfolio";
import { getStudio } from "@/lib/studio/store";
import { InteractiveServicePhotoGallery } from "@/components/services/InteractiveServicePhotoGallery";

type ServicePhotoGalleryProps = {
  category: PortfolioCategory;
  photos: ServicePhotoSet;
  eyebrow: string;
  title: string;
  intro: string;
  className?: string;
};

export async function ServicePhotoGallery({ category, photos, eyebrow, title, intro, className }: ServicePhotoGalleryProps) {
  const studio = await getStudio();
  const visibleKeys = new Set<string>();
  const orderedPhotos = [...photos.album, ...photos.deck].flatMap(photo => {
    const media = studio.find(photo.src);
    if (!media || !media.locations.includes(category + " gallery")) return [];
    visibleKeys.add(media.key);
    return [{
      id: photo.id, src: media.src, objectPosition: photo.objectPosition,
      label: media.changed || media.replaced ? media.title : photo.label,
      alt: media.changed || media.replaced ? media.description : photo.alt,
    }];
  });
  for (const media of studio.media) {
    if (media.kind !== "image" || !media.locations.includes(category + " gallery") || visibleKeys.has(media.key)) continue;
    orderedPhotos.push({ id: media.key, src: media.src, label: media.title, alt: media.description, objectPosition: "center" });
  }
  if (!orderedPhotos.length) return null;

  return (
    <section className={`bg-charcoal py-16 text-ivory sm:py-20 lg:py-24 ${className ?? ""}`} data-surface="dark">
      <Container>
        <header className="mb-9 grid gap-4 border-t border-ivory/20 pt-5 sm:mb-12 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-7">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            <h2 className="mt-3 max-w-3xl font-display text-4xl font-light leading-[1.02] sm:text-5xl">{title}</h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-beige sm:col-span-5 sm:justify-self-end sm:text-base">{intro}</p>
        </header>
        <InteractiveServicePhotoGallery photos={orderedPhotos} />
      </Container>
    </section>
  );
}
