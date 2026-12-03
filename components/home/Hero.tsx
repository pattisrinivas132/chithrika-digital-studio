import { heroPosterPath, heroVideoPath } from "@/data/studio-media";
import { getPageCopy, getStudio } from "@/lib/studio/store";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { HeroVideo } from "@/components/home/HeroVideo";

export async function Hero() {
  const [copy, studio] = await Promise.all([getPageCopy("home"), getStudio()]);
  const film = studio.find(heroVideoPath);
  const poster = studio.find(heroPosterPath);
  return (
    <section
      data-surface="dark"
      className="overflow-hidden bg-charcoal text-ivory"
    >
      <Container className="grid min-h-[100svh] grid-cols-1 items-center gap-8 pb-12 pt-28 sm:gap-10 sm:pb-14 sm:pt-32 md:gap-10 md:pb-12 md:pt-28 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-14 lg:pb-16 lg:pt-32">
        <div className="mx-auto w-full max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold sm:text-xs">
            Photography &amp; films <span aria-hidden="true">·</span> Wanaparthy, Telangana
          </p>
          <h1 className="mx-auto mt-5 max-w-[12ch] text-balance font-display text-[clamp(3rem,6.5vw,7.25rem)] font-normal leading-[0.92] tracking-[-0.025em] lg:mx-0">{copy.heading} <br /> <span className="text-gold">{copy.accent}</span></h1>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-beige sm:mt-6 sm:text-base lg:mx-0">{copy.intro}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-8 lg:justify-start">
            <ButtonLink href="/services" variant="solid-light">
              Explore services
            </ButtonLink>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:text-gold"
            >
              Book a session
            </Link>
          </div>
        </div>
        {(film || poster) && <HeroVideo videoPath={film?.src} posterPath={poster?.src} />}
      </Container>
    </section>
  );
}
