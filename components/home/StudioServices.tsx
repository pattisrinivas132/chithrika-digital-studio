import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";

export function StudioServices() {
  return (
    <section className="photo-section" aria-labelledby="studio-heading">
      <Container className="photo-feature photo-studio">
        <div className="photo-feature-copy">
          <p className="photo-kicker">In the studio</p>
          <h2 id="studio-heading">Prints, frames<br /><em>and albums.</em></h2>
          <p className="photo-intro">Visit us for photo printing, albums, framing, passport photographs and more.</p>
          <ButtonLink href="/studio-services" variant="outline">Explore studio services</ButtonLink>
        </div>
        <ImageSlot src="/images/editorial/print-album.webp" label="Studio printing"
          alt="Printed photographs arranged with an album" className="photo-feature-frame"
          sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1400px) 50vw, 670px" />
      </Container>
    </section>
  );
}
