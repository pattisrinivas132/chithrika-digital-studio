import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { cloudinaryVideoUrl } from "@/lib/cloudinary";

export function WeddingFeature() {
  return (
    <section className="photo-section photo-wedding" aria-labelledby="wedding-heading">
      <Container className="photo-feature">
        <div className="photo-feature-frame">
          <Image src="/images/wedding-bento/indian-reception.webp"
            alt="South Indian newlyweds sharing a quiet moment during their wedding celebration" fill
            sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1400px) 50vw, 670px" quality={65} />
        </div>
        <div className="photo-feature-copy">
          <p className="photo-kicker">Wedding photography &amp; films</p>
          <h2 id="wedding-heading">The day, with<br /><em>all its feeling.</em></h2>
          <p className="photo-intro">The rituals, the people who came for you, and the quiet moments in between.</p>
          <div className="photo-actions">
            <ButtonLink href="/weddings">Explore weddings</ButtonLink>
            <a className="photo-text-link" href={cloudinaryVideoUrl("/images/brand/video.mp4")} target="_blank" rel="noreferrer">Watch studio film</a>
          </div>
        </div>
      </Container>
    </section>
  );
}
