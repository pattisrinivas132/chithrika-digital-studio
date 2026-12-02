import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { Reveal } from "@/components/motion/RevealWrapper";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { createMetadata } from "@/lib/seo";
import { weddingShowcasePhotos } from "@/data/wedding-page-images";

export const metadata = createMetadata({
  title: "Wedding Photography & Cinematography in Wanaparthy",
  description:
    "Wedding photography and cinematography for Telangana weddings: traditional ceremonies, candid family moments and cinematic storytelling, from Chithrika Digital Studio in Wanaparthy.",
  path: "/weddings",
});

export default function WeddingsPage() {
  return (
    <div data-surface="dark" className="bg-charcoal text-ivory">
      <section className="pb-20 pt-16 sm:pt-24">
        <Container>
          <Reveal aboveFold>
            <Eyebrow tone="dark">The wedding journal · Photography &amp; cinematography</Eyebrow>
            <h1 className="mt-8 max-w-5xl font-display text-[clamp(3.2rem,10vw,9rem)] font-light leading-[0.9]">
              The wedding, <span className="text-gold">as it was felt.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="mt-16">
            <ImageReveal className="w-full">
              <ImageSlot
                alt="A South Indian bride and groom sharing a quiet moment in wedding attire"
                label="Wedding hero · cinematic wide"
                tone="dark"
                priority
                sizes="100vw"
                className="aspect-[4/3] w-full sm:aspect-[21/9]"
              />
            </ImageReveal>
          </Reveal>
        </Container>
      </section>

      <ServicePhotoGallery
        photos={weddingShowcasePhotos}
        eyebrow="The wedding journal"
        title="A wedding, in fragments."
        intro="Twenty photographs, set in ceremony order: the gathering, the vows, the family and the moments that linger after."
      />

      <EnquiryBand
        tone="ivory"
        service="wedding"
        heading="Tell us about your wedding."
        body="Share your dates, traditions and what matters most. We will take it from there."
        secondary={{ href: "/pre-wedding", label: "See Pre-Wedding" }}
      />
    </div>
  );
}
