import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { stories } from "@/data/services";

export function ServiceShowcase() {
  return (
    <section className="photo-section" aria-labelledby="services-heading">
      <Container>
        <div className="photo-section-heading">
          <div>
            <p className="photo-kicker">Photography services</p>
            <h2 id="services-heading">Find your session.</h2>
          </div>
          <Link className="photo-text-link" href="/portfolio">View the portfolio</Link>
        </div>
        <ul className="photo-service-grid">
          {stories.map(story => (
            <li key={story.slug}>
              <Link className="photo-service" href={story.href}>
                <ImageSlot label={story.slug === "weddings" ? "Wedding bento · pre-vow couple portrait" : story.imageLabel} alt={story.imageAlt} className="photo-service-frame"
                  sizes="(max-width: 760px) calc((100vw - 52px) / 2), (max-width: 1400px) 24vw, 325px" />
                <h3>{story.title}</h3>
              </Link>
            </li>
          ))}
          <li>
            <Link className="photo-service" href="/studio-services">
              <ImageSlot src="/images/editorial/frame-wall.webp" label="Studio services" alt="Framed photographs"
                sizes="(max-width: 760px) calc((100vw - 52px) / 2), 24vw" className="photo-service-frame" />
              <h3>Studio Services</h3>
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  );
}
