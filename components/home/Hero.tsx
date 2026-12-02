import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="photo-hero" aria-labelledby="home-heading">
      <Container className="photo-hero-grid">
        <div className="photo-hero-copy">
          <p className="photo-kicker">Photography &amp; films · Wanaparthy</p>
          <h1 id="home-heading">Your story,<br /><em>beautifully remembered.</em></h1>
          <p className="photo-intro">Weddings, families and milestones, captured with care.</p>
          <div className="photo-actions">
            <ButtonLink href="/portfolio">Explore portfolio</ButtonLink>
            <ButtonLink href="/contact" variant="outline">Book a session</ButtonLink>
          </div>
        </div>
        <figure className="photo-hero-frame">
          <Image
            src="/images/home-refresh/home-wedding-ritual.webp"
            alt="A couple taking part in a traditional South Indian wedding ceremony"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1400px) 53vw, 735px"
            quality={65}
          />
        </figure>
      </Container>
    </section>
  );
}
