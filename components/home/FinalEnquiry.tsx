import { Reveal } from "@/components/motion/RevealWrapper";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function FinalEnquiry() {
  return (
    <section data-surface="dark" className="bg-charcoal py-16 text-ivory md:py-24 lg:py-32">
      <Container>
        <Reveal className="grid gap-10 border-t border-ivory/25 pt-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow tone="dark">Begin with a conversation</Eyebrow>
            <h2 className="mt-6 max-w-5xl text-balance font-display text-[clamp(3rem,7.5vw,7rem)] font-light leading-[0.94] sm:leading-[0.9]">
              Tell us about <span className="text-gold">your day.</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-base leading-relaxed text-beige">
              A date, a place, a celebration or a portrait you have in mind. Start with the details you know and we can take it from there.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row md:flex-col">
              <ButtonLink href="/contact" variant="solid-light">Enquire about a session</ButtonLink>
              <ButtonLink href="/studio-services" variant="outline-light">Explore studio services</ButtonLink>
            </div>
          </div>
        </Reveal>
        <div className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-ivory/20 pt-4 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-beige sm:mt-16 sm:flex-nowrap sm:gap-4 sm:tracking-[0.22em]">
          <span>Chithrika Digital Studio</span><span aria-hidden className="h-px flex-1 bg-ivory/20" /><span>Wanaparthy · Telangana</span>
        </div>
      </Container>
    </section>
  );
}
