import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ServicePhotoSet } from "@/data/service-page-photos";
import { InteractiveServicePhotoGallery } from "@/components/services/InteractiveServicePhotoGallery";

type ServicePhotoGalleryProps = {
  photos: ServicePhotoSet;
  eyebrow: string;
  title: string;
  intro: string;
  className?: string;
};

export function ServicePhotoGallery({ photos, eyebrow, title, intro, className }: ServicePhotoGalleryProps) {
  const orderedPhotos = [...photos.album, ...photos.deck];

  return (
    <section className={`bg-ivory py-16 text-charcoal sm:py-20 lg:py-24 ${className ?? ""}`} data-surface="light">
      <Container>
        <header className="mb-9 grid gap-4 border-t border-charcoal/20 pt-5 sm:mb-12 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-7">
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
            <h2 className="mt-3 max-w-3xl font-display text-4xl font-light leading-[1.02] sm:text-5xl lg:text-6xl">{title}</h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-soft sm:col-span-5 sm:justify-self-end sm:text-base">{intro}</p>
        </header>

        <InteractiveServicePhotoGallery photos={orderedPhotos} />
      </Container>
    </section>
  );
}
