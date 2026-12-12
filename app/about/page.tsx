import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reviews } from "@/components/Reviews";
import { ServiceArea } from "@/components/ServiceArea";
import { WhyChoose } from "@/components/WhyChoose";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About Us",
  "Johnson's Pressure Washing, LLC is an Albany, GA exterior cleaning company offering pressure washing and soft washing across Southwest Georgia.",
  "/about",
);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Local exterior cleaning for Southwest Georgia"
        intro="Johnson's Pressure Washing, LLC is a pressure washing, soft washing and exterior cleaning company based in Albany, Georgia."
        image={{ src: "/images/residential-home.jpg", alt: "New two-story home with a clean concrete driveway" }}
        crumbs={crumbs}
      />
      <section className="section">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="h-section">Built around one job: making exteriors look right.</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                We clean the outside of homes and businesses: siding, roofs, gutters, driveways, sidewalks, decks, patios and
                commercial frontage.
              </p>
              <p>
                South Georgia heat, humidity, pollen and red clay leave their mark quickly. Our work is about taking that back
                off, using a method that suits each surface.
              </p>
              <p>
                Hard surfaces such as concrete can take heat and pressure. Roofs and siding often call for a gentler soft wash.
                Tell us what you have and we will talk through the approach.
              </p>
            </div>
          </div>
          <div className="relative aspect-4/5 w-full overflow-hidden bg-navy-800">
            <Image
              src="/images/house-washing.jpg"
              alt="Technician rinsing house siding with a pressure wand"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
      <div className="border-t border-line">
        <WhyChoose />
      </div>
      <Reviews />
      <ServiceArea />
      <CtaBand />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
