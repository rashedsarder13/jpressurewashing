import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Pathways } from "@/components/Pathways";
import { ProjectGallery } from "@/components/ProjectGallery";
import { QuoteSection } from "@/components/QuoteSection";
import { Reviews } from "@/components/Reviews";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceArea } from "@/components/ServiceArea";
import { ServiceGrid } from "@/components/ServiceGrid";
import { TrustBar } from "@/components/TrustBar";
import { WhyChoose } from "@/components/WhyChoose";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Johnson's Pressure Washing, LLC | Pressure Washing in Albany, GA",
  "Looking for professional pressure washing in Albany, GA? Contact Johnson's Pressure Washing, LLC for residential and commercial exterior cleaning. Request an estimate today!",
  "/",
  true,
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />

      <section id="services" className="section">
        <div className="shell">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Our services" title="Pressure washing services in Albany, Georgia.">
              Exterior cleaning for homes and businesses, from the roofline down to the driveway.
            </SectionHeading>
            <Link href="/services" className="text-link shrink-0">
              All services <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <section id="our-work" className="section bg-navy-900 text-white">
        <div className="shell">
          <div className="mb-10">
            <SectionHeading eyebrow="Before and after" title="Drag to see the difference." light>
              These examples show the kind of change exterior cleaning can make on common surfaces.
            </SectionHeading>
          </div>
          <ProjectGallery />
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="#quote" className="btn btn-primary">
              Get Your Free Estimate
            </Link>
            <Link href="/our-work" className="btn btn-outline-light">
              View More Examples
            </Link>
          </div>
        </div>
      </section>

      <WhyChoose />
      <Pathways />
      <Reviews />
      <ServiceArea />
      <QuoteSection />
    </>
  );
}
