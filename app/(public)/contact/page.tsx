import { getPageCopy } from "@/lib/studio/store";
import { Reveal } from "@/components/motion/RevealWrapper";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { enquiryServiceOptions } from "@/data/services";
import { getStudio } from "@/lib/studio/store";
import { createMetadata } from "@/lib/seo";
import { isSafeWhatsAppUrl } from "@/lib/whatsapp";

export async function generateMetadata() {
  const copy = await getPageCopy("contact");
  return createMetadata({
  title: copy.searchTitle,
  description:
    copy.searchDescription,
  path: "/contact",
});
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const copy = await getPageCopy("contact");
  const { profile: siteConfig } = await getStudio();
  const params = await searchParams;
  const requested = typeof params.service === "string" ? params.service : undefined;
  const defaultService = enquiryServiceOptions.some((o) => o.value === requested) ? requested : undefined;
  const { contact } = siteConfig;
  const hasContact = Boolean(contact.phone || contact.email || contact.whatsappUrl || contact.address || contact.hours);

  return (
    <section data-surface="dark" className="bg-charcoal py-16 text-ivory sm:py-24">
      <Container className="grid gap-14 lg:grid-cols-12">
        <Reveal aboveFold className="lg:col-span-5">
          <Eyebrow tone="dark">Contact</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(3rem,7vw,6rem)] font-light leading-[0.95]">{copy.heading} <span className="text-gold">{copy.accent}</span></h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-beige">{copy.intro} We serve {siteConfig.region.replace(", India", "")} and surrounding areas.</p>

          <div className="mt-10 border-t border-ivory/25 pt-6">
            {hasContact ? (
              <ul className="space-y-2 text-base text-ivory">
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
              <p className="text-sm leading-relaxed text-beige">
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
