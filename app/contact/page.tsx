import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { enquiryServiceOptions } from "@/data/services";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/seo";
import { isSafeWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = createMetadata({
  title: "Contact & Book a Session",
  description:
    "Enquire about wedding, pre-wedding, event, baby, maternity and family photography, or studio services, with Chithrika Digital Studio in Wanaparthy, Telangana.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const requested = typeof params.service === "string" ? params.service : undefined;
  const defaultService = enquiryServiceOptions.some((o) => o.value === requested) ? requested : undefined;
  const { contact } = siteConfig;
  const hasContact = Boolean(contact.phone || contact.email || contact.whatsappUrl || contact.address || contact.hours);

  return (
    <section data-surface="light" className="bg-ivory py-16 text-charcoal sm:py-24">
      <Container className="grid gap-14 lg:grid-cols-12">
        <Reveal aboveFold className="lg:col-span-5">
          <Eyebrow tone="light">Contact</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(3rem,7vw,6rem)] font-light leading-[0.95]">
            Let&rsquo;s begin <span className="text-bronze">the conversation.</span>
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-ink-soft">
            Tell us about the occasion, the date and what you have in mind. We serve {siteConfig.region.replace(", India", "")} and surrounding areas.
          </p>

          <div className="mt-10 border-t border-charcoal/25 pt-6">
            {hasContact ? (
              <ul className="space-y-2 text-base text-charcoal">
                {contact.phone && (
                  <li>
                    <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </li>
                )}
                {contact.whatsappUrl && isSafeWhatsAppUrl(contact.whatsappUrl) && (
                  <li>
                    <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                      WhatsApp the studio
                    </a>
                  </li>
                )}
                {contact.address && <li>{contact.address}</li>}
                {contact.hours && <li>{contact.hours}</li>}
              </ul>
            ) : (
              <p className="text-sm leading-relaxed text-ink-soft">
                The studio&rsquo;s phone, email and address will be published here once they are confirmed.
              </p>
            )}
          </div>
        </Reveal>

        <Reveal aboveFold delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="border border-charcoal/20 bg-ivory p-6 text-charcoal sm:p-10">
            <h2 className="font-display text-3xl">Send an enquiry</h2>
            <div className="mt-8">
              <EnquiryForm
                whatsappUrl={contact.whatsappUrl}
                defaultService={defaultService}
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
