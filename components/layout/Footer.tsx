import Link from "next/link";
import { Wordmark } from "@/components/layout/Wordmark";
import { Container } from "@/components/ui/Container";
import { mainLinks, serviceLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { isSafeWhatsAppUrl } from "@/lib/whatsapp";

const headingClass = "text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-gold sm:tracking-[0.28em]";
const linkClass = "inline-flex min-h-11 items-center text-[0.95rem] text-beige transition-colors hover:text-ivory";
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.region)}`;
const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.region)}&output=embed`;

export function Footer() {
  const { contact, social } = siteConfig;

  return (
    <footer data-surface="dark" className="bg-charcoal text-ivory">
      <Container className="pt-14 pb-[calc(3.5rem+1rem+0.75rem+env(safe-area-inset-bottom))] md:pt-20 md:pb-[calc(3.5rem+1.5rem+0.75rem+env(safe-area-inset-bottom))]">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 xl:grid-cols-12 xl:gap-8">
          <div className="sm:col-span-2 xl:col-span-3">
            <Wordmark tone="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-beige">
              A full-service photography studio serving {siteConfig.region.replace(", India", "")} and surrounding areas.
            </p>
            <ul aria-label="Social media" className="mt-6 flex gap-3">
              <li>
                <span className="flex size-10 items-center justify-center rounded-full bg-ivory text-charcoal">
                  <svg role="img" aria-label="Instagram" viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="1.8">
                    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.8" r="0.8" className="fill-current stroke-none" />
                  </svg>
                </span>
              </li>
              <li>
                <span className="flex size-10 items-center justify-center rounded-full bg-ivory text-charcoal">
                  <svg role="img" aria-label="YouTube" viewBox="0 0 24 24" className="size-5 fill-current">
                    <path d="M23.2 7.1a3 3 0 0 0-2.1-2.2C19.2 4.4 12 4.4 12 4.4s-7.2 0-9.1.5A3 3 0 0 0 .8 7.1 31 31 0 0 0 .3 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 9.1.5 9.1.5s7.2 0 9.1-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                  </svg>
                </span>
              </li>
              <li>
                <span className="flex size-10 items-center justify-center rounded-full bg-ivory text-charcoal">
                  <svg role="img" aria-label="Facebook" viewBox="0 0 24 24" className="size-5 fill-current">
                    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.6v3.1h2.7v8h3.2Z" />
                  </svg>
                </span>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer services" className="min-w-0 xl:col-span-2">
            <h2 className={headingClass}>Services</h2>
            <ul className="mt-4">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer studio" className="min-w-0 xl:col-span-1">
            <h2 className={headingClass}>Studio</h2>
            <ul className="mt-4">
              {[mainLinks.portfolio, mainLinks.about, mainLinks.contact, mainLinks.imageCredits].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 xl:col-span-3">
            <h2 className={headingClass}>Contact info</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-beige">
              <li>{siteConfig.name}</li>
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="break-words transition-colors hover:text-ivory">{contact.email}</a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-ivory">{contact.phone}</a>
                </li>
              )}
              <li>{siteConfig.region}</li>
              {contact.whatsappUrl && isSafeWhatsAppUrl(contact.whatsappUrl) && (
                <li>
                  <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 transition-colors hover:text-ivory">
                    WhatsApp the studio
                  </a>
                </li>
              )}
              {contact.hours && <li>{contact.hours}</li>}
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-11 items-center border border-ivory/50 px-5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-ivory hover:text-charcoal"
            >
              Book a Session
            </Link>
          </div>

          <div className="min-w-0 sm:col-span-2 xl:col-span-3">
            <h2 className={headingClass}>Our location</h2>
            <div className="mt-4 overflow-hidden border border-ivory/20">
              <iframe
                title={`Google Maps showing ${siteConfig.region}`}
                src={mapEmbedUrl}
                className="h-52 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm text-beige underline underline-offset-4 transition-colors hover:text-ivory">
              View on Google Maps
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-ivory/15 pt-6 text-sm leading-relaxed text-beige md:mt-16">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
