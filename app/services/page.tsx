import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Pathways } from "@/components/Pathways";
import { ServiceGrid } from "@/components/ServiceGrid";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Pressure Washing Services in Albany, GA",
  "Pressure washing services in Albany, Georgia: house washing, driveway cleaning, roof, gutter, deck and commercial cleaning. Request a free estimate.",
  "/services",
);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Pressure washing services in Albany, GA"
        intro="Residential and commercial exterior cleaning across Albany and Southwest Georgia. Pick a service for details, or ask for several in one estimate."
        image={{ src: "/images/commercial-washing.jpg", alt: "Surface cleaner in use on wet pavement outside a shop" }}
        crumbs={crumbs}
      />
      <section className="section">
        <div className="shell">
          <h2 className="sr-only">All services</h2>
          <ServiceGrid />
        </div>
      </section>

      <section className="section bg-paper">
        <div className="shell grid gap-10 md:grid-cols-2">
          <div className="border-t-4 border-brand-600 pt-6">
            <h2 className="text-3xl">Pressure washing</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Uses water force, and hot water where it helps, to lift grime from hard surfaces such as concrete driveways,
              sidewalks and many patios.
            </p>
          </div>
          <div className="border-t-4 border-action-500 pt-6">
            <h2 className="text-3xl">Soft washing</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Uses low pressure and cleaning solution for surfaces that high pressure can damage, such as roofs, siding and
              painted trim.
            </p>
          </div>
        </div>
      </section>
      <Pathways />
      <CtaBand title="Not sure which service you need?" />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
