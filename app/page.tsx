import type { Metadata } from "next";
import { site } from "@/lib/site";
import { JsonLd, webPageJsonLd } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WorkSection } from "@/components/home/WorkSection";
import { ProcessTrack } from "@/components/sections/ProcessTrack";
import { Principles } from "@/components/sections/Principles";
import { FinalCta } from "@/components/sections/FinalCta";

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/", name: title, description: site.description })} />
      <Hero />
      <Manifesto />
      <ServicesSection />
      <WorkSection />
      <ProcessTrack />
      <Principles />
      <FinalCta />
    </>
  );
}
