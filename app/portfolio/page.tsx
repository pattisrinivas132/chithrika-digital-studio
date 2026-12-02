import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { portfolioItems } from "@/data/portfolio";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Portfolio",
  description:
    "Explore wedding, pre-wedding, engagement, event, family and portrait photography from Chithrika Digital Studio.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <div data-surface="light" className="bg-ivory text-charcoal">
      <section className="pb-14 pt-16 sm:pb-20 sm:pt-24">
        <Container>
          <Eyebrow tone="light">A selection of moments</Eyebrow>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(3.2rem,10vw,8rem)] font-light leading-[0.9]">
            Portfolio
          </h1>
          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
            Browse our photography by service, from weddings and family milestones to portraits and studio work.
          </p>
        </Container>
      </section>

      <Container>
        <PortfolioGallery items={portfolioItems} />
      </Container>
    </div>
  );
}
