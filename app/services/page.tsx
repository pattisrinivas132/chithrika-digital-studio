import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { photoGalleryLink, serviceLinks } from "@/data/navigation";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Photography & Studio Services",
  description: "Explore wedding photography, portraits, celebrations, prints, albums and more at Chithrika Digital Studio.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <section data-surface="dark" className="bg-charcoal py-14 text-ivory sm:py-20">
      <Container>
        <h1 className="font-display text-6xl leading-none sm:text-8xl">Services</h1>
        <ul className="mt-8 grid gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {serviceLinks.map(link => (
            <li key={link.href} className={link === photoGalleryLink ? "min-[420px]:col-span-2 lg:col-span-4" : ""}>
              <Link
                href={link.href}
                className="block h-full rounded-xl border border-gold/35 bg-ivory/5 p-4 transition-colors hover:border-gold hover:bg-ivory/10 sm:p-5"
              >
                <h2 className="font-display text-3xl leading-tight text-ivory">{link.label}</h2>
                <p className="mt-2 text-sm leading-relaxed text-beige">{link.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
