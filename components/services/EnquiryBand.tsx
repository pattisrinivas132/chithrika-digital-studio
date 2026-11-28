import { Reveal } from "@/components/motion/RevealWrapper";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

interface EnquiryBandProps {
  heading: string;
  body: string;
  /** Value from enquiryServiceOptions, used to pre-select the contact form. */
  service?: string;
  tone?: "dark" | "ivory" | "beige";
  secondary?: { href: string; label: string };
}

const surfaces = {
  dark: "bg-charcoal text-ivory",
  ivory: "bg-ivory text-charcoal border-t border-charcoal/15",
  beige: "bg-beige text-charcoal",
} as const;

export function EnquiryBand({ heading, body, service, tone = "dark", secondary }: EnquiryBandProps) {
  const dark = tone === "dark";
  const href = service ? `/contact?service=${encodeURIComponent(service)}` : "/contact";
  return (
    <section data-surface={dark ? "dark" : "light"} className={cn("py-24 sm:py-32", surfaces[tone])}>
      <Container>
        <Reveal className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow tone={dark ? "dark" : "light"}>Enquire</Eyebrow>
            <h2 className="mt-5 font-display text-5xl font-light leading-[0.98] sm:text-6xl lg:text-7xl">{heading}</h2>
            <p className={cn("mt-6 max-w-xl text-base leading-relaxed", dark ? "text-beige" : "text-ink-soft")}>{body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:col-span-4 md:flex-col md:items-stretch">
            <ButtonLink href={href} variant={dark ? "solid-light" : "solid"}>Enquire Now</ButtonLink>
            {secondary && (
              <ButtonLink href={secondary.href} variant={dark ? "outline-light" : "outline"}>
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
