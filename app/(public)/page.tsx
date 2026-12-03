import { getPageCopy } from "@/lib/studio/store";
import { FinalEnquiry } from "@/components/home/FinalEnquiry";
import { Hero } from "@/components/home/Hero";
import { ServiceShowcase } from "@/components/home/ServiceShowcase";
import { StudioServices } from "@/components/home/StudioServices";
import { WeddingFeature } from "@/components/home/WeddingFeature";
import { createMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const copy = await getPageCopy("home");
  return createMetadata({
  title: copy.searchTitle,
  absoluteTitle: true,
  description:
    copy.searchDescription,
  path: "/",
});
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <WeddingFeature />
      <ServiceShowcase />
      <StudioServices />
      <FinalEnquiry />
    </>
  );
}
