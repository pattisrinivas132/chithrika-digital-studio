import { ownerPortraitPath } from "@/data/studio-media";
import { getPageCopy, getStudio } from "@/lib/studio/store";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { createMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const copy = await getPageCopy("about");
  return createMetadata({
  title: copy.searchTitle,
  description:
    copy.searchDescription,
  path: "/about",
});
}

const principles = [
  { title: "Look for the unplanned", text: "The most truthful photograph is often the one nobody arranged." },
  { title: "Let light lead", text: "We read the light first and build the frame around it." },
  { title: "Edit with restraint", text: "Colour and tone that support the moment. Skin stays skin." },
  { title: "Finish what you start", text: "Photographs deserve a form you can hold: prints, frames, albums." },
];

const steps = [
  { title: "Start with the occasion", text: "Share the date, place and people who matter. We can shape the session around your plans." },
  { title: "Stay present", text: "On the day, we make photographs around the real moments, with gentle direction when it helps." },
  { title: "Keep the photographs close", text: "Choose the images you love, then ask the studio about prints, frames and albums." },
];

export default async function AboutPage() {
  const portrait = (await getStudio()).find(ownerPortraitPath);
  const copy = await getPageCopy("about");
  return (
    <>
      <section data-surface="dark" className="bg-charcoal pb-24 pt-16 text-ivory sm:pt-24">
        <Container className="grid items-center gap-12 xl:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)]">
          <Reveal aboveFold className="max-w-5xl">
              <Eyebrow tone="dark">About the studio</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(3.2rem,9.5vw,8.5rem)] font-light leading-[0.92]">{copy.heading} <span className="text-gold">{copy.accent}</span></h1>
          </Reveal>
          <Reveal aboveFold delay={0.12} className="hidden justify-end xl:flex">
            <Image
              src="/brand/logo-primary-light.svg"
              alt="Chithrika Digital Studio — Life in Frames."
              width={430}
              height={100}
              className="h-auto w-full max-w-[27rem]"
            />
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-charcoal/20 py-24 sm:py-32">
        <Container className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-3"><Eyebrow>Philosophy</Eyebrow></Reveal>
          <Reveal className="md:col-span-8">
            <p className="font-display text-3xl font-light leading-[1.15] sm:text-5xl">{copy.intro}</p>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-soft">
              Chithrika Digital Studio is a full-service photography studio serving Wanaparthy, Telangana and surrounding areas. We photograph
              weddings and celebrations, new babies and growing families, and we look after the practical side too: identity photographs, prints,
              frames and albums.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-charcoal py-24 text-ivory sm:py-32" data-surface="dark">
        <Container>
          <Reveal>
            <Eyebrow tone="dark">Photography approach &amp; visual storytelling</Eyebrow>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-light leading-[1] sm:text-6xl">
              Four principles <span className="text-gold">behind every frame.</span>
            </h2>
          </Reveal>
          <ol className="mt-14 grid border-y border-ivory/20 md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-ivory/20">
            {principles.map((p, i) => (
              <li key={p.title} className="border-b border-ivory/20 py-10 last:border-b-0 lg:border-b-0 lg:px-8 lg:first:pl-0">
                <span aria-hidden className="font-display text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-3xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-beige">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-charcoal py-20 text-ivory sm:py-28" data-surface="dark">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {portrait && <Reveal className="lg:col-span-4">
            <div className="relative mx-auto max-w-md">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-ivory/20 bg-charcoal">
                <Image
                  src={portrait.src}
                  alt={portrait.description}
                  fill
                  sizes="(min-width: 1024px) 34vw, (min-width: 640px) 70vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>}

          <Reveal delay={0.1} className={portrait ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-9"}>
            <Eyebrow tone="dark">Meet the studio owner</Eyebrow>
            <p className="mt-4 text-sm font-medium tracking-[0.16em] text-gold">@vamsi.frames</p>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-light leading-[1.03] sm:text-6xl">
              Capturing the moments <span className="text-gold">that captivate your heart.</span>
            </h2>
            <h3 className="mt-7 text-lg font-semibold">{copy.owner} <span className="font-normal text-beige">· Founder &amp; Photographer</span></h3>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-beige">{copy.biography}</p>
            <Link
              href="/contact"
              className="mt-8 inline-flex min-h-11 items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-ivory underline decoration-gold underline-offset-8 transition-colors hover:text-gold"
            >
              About the studio <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </Container>
      </section>

      <section className="bg-beige py-24 sm:py-32">
        <Container>
          <Reveal className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow>From the first conversation to the final print</Eyebrow>
              <h2 className="mt-5 font-display text-4xl font-light leading-[1.05] sm:text-6xl">
                Made to be <span className="text-bronze">remembered.</span>
              </h2>
            </div>
            <ol className="border-t border-charcoal/25 md:col-span-6 md:col-start-7">
              {steps.map((step, i) => (
                <li key={step.title} className="grid gap-3 border-b border-charcoal/25 py-6 sm:grid-cols-[3rem_1fr] sm:gap-5">
                  <span aria-hidden className="font-display text-2xl text-bronze">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl">{step.title}</h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <EnquiryBand
        tone="dark"
        heading={copy.enquiryTitle}
        body={copy.enquiryBody}
        secondary={{ href: "/studio-services", label: "Explore Services" }}
      />
    </>
  );
}
