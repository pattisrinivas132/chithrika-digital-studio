import { getPageCopy, getStudio } from "@/lib/studio/store";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryBand } from "@/components/services/EnquiryBand";
import { ServicePhotoGallery } from "@/components/services/ServicePhotoGallery";
import { ServiceRows } from "@/components/services/ServiceRows";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { servicePhotoSets } from "@/data/service-page-photos";
import { studioServices } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const copy = await getPageCopy("studio-services");
  return createMetadata({
  title: copy.searchTitle,
  description:
    copy.searchDescription,
  path: "/studio-services",
});
}

const featuredProducts = [
  {
    title: "Prints & Enlargements",
    description: "Bring favorite photographs into print, with sizes and finishes confirmed by the studio.",
    image: "/images/editorial/print-album.webp",
    imageAlt: "Printed photographs arranged with a photo album",
    href: "/contact?service=printing-framing",
    action: "Ask about prints",
  },
  {
    title: "Photo Frames",
    description: "Choose a frame for the photographs you would like to keep close and display.",
    image: "/images/editorial/frame-wall.webp",
    imageAlt: "Framed photographs arranged on a wall",
    href: "/contact?service=printing-framing",
    action: "Ask about frames",
  },
  {
    title: "Albums",
    description: "Printed photo stories for weddings, celebrations and milestones.",
    image: "/images/india/album-canvera.webp",
    imageAlt: "An open wedding album with printed photographs",
    href: "/contact?service=albums",
    action: "Ask about albums",
  },
];

export default async function StudioServicesPage() {
  const studio = await getStudio();
  function withPhoto<T extends { image: string; imageAlt: string }>(item: T) {
    const photo = studio.find(item.image);
    return {
      ...item,
      image: photo?.src,
      imageAlt: photo?.changed || photo?.replaced ? photo.description : item.imageAlt,
    };
  }
  const copy = await getPageCopy("studio-services");
  return (
    <>
      <section data-surface="dark" className="border-b border-ivory/20 bg-charcoal pt-16 text-ivory sm:pt-24">
        <Container className="pb-20">
          <Reveal aboveFold className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Eyebrow tone="dark">Studio services · The print atelier</Eyebrow>
              <h1 className="mt-6 font-display text-[clamp(3.2rem,9vw,8rem)] font-light leading-[0.92]">{copy.heading} <span className="text-gold">{copy.accent}</span></h1>
            </div>
            <p className="max-w-md text-base leading-relaxed text-beige md:col-span-4 md:col-start-9">{copy.intro}</p>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <ServiceRows
            items={studioServices.map(withPhoto)}
          />
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink-soft">
            Service availability, sizes, finishes, pricing and turnaround are confirmed by the studio when you enquire.
          </p>
        </Container>
      </section>

      <section className="border-y border-charcoal/15 bg-ivory/50 py-16 sm:py-20">
        <Container>
          <Reveal className="grid gap-8 border-t border-charcoal/20 pt-5 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Eyebrow>Made to keep</Eyebrow>
              <h2 className="mt-5 max-w-3xl font-display text-4xl font-light sm:text-5xl">
                Photo products for <span className="text-bronze">your home.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-soft md:col-span-4 md:col-start-9">
              Explore printed photographs, frames and albums. Ask the studio about available options and finishes.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map(withPhoto).map((product) => (
              <li key={product.title} className="min-w-0">
                <article className="group">
                  {product.image && <div className="relative aspect-[4/3] overflow-hidden bg-beige">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none"
                    />
                  </div>}
                  <div className="border-t border-charcoal/20 pt-4">
                    <h3 className="font-display text-2xl font-light sm:text-3xl">{product.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{product.description}</p>
                    <Link
                      href={product.href}
                      className="mt-4 inline-flex min-h-10 items-center text-xs font-semibold uppercase tracking-[0.14em] underline underline-offset-4 transition-colors hover:text-bronze"
                    >
                      {product.action}
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ServicePhotoGallery
        category="Studio Services"
        photos={servicePhotoSets.studio}
        eyebrow="Studio services · Portrait samples"
        title={copy.galleryTitle}
        intro={copy.galleryIntro}
      />

      <EnquiryBand
        tone="dark"
        service="printing-framing"
        heading={copy.enquiryTitle}
        body={copy.enquiryBody}
        secondary={{ href: "/about", label: "About the Studio" }}
      />

    </>
  );
}
