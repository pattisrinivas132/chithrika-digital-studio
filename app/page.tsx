import { FinalEnquiry } from "@/components/home/FinalEnquiry";
import { Hero } from "@/components/home/Hero";
import { ServiceShowcase } from "@/components/home/ServiceShowcase";
import { StudioServices } from "@/components/home/StudioServices";
import { WeddingFeature } from "@/components/home/WeddingFeature";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "CHITHRIKA DIGITAL STUDIO | Life in Frames.",
  absoluteTitle: true,
  description:
    "Premium photography studio serving Wanaparthy, Telangana and surrounding areas: weddings, pre-wedding, events, baby and newborn, maternity and family portraits, plus passport photos, printing, framing and albums.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceShowcase />
      <WeddingFeature />
      <StudioServices />
      <FinalEnquiry />
    </>
  );
}
