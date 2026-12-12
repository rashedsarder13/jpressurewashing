import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { QuoteSection } from "@/components/QuoteSection";
import { ServiceArea } from "@/components/ServiceArea";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Contact and Free Estimates",
  "Request a free pressure washing estimate in Albany, GA. Call (229) 288-0721 or send your project details to Johnson's Pressure Washing, LLC.",
  "/contact",
);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Request your free estimate"
        intro="Call us or send the details below. The more you tell us about the property, the better we can help."
        image={{ src: "/images/driveway-cleaning.jpg", alt: "Clean concrete driveway leading to a garage", position: "50% 65%" }}
        crumbs={crumbs}
        quote="#quote"
      />
      <QuoteSection />
      <ServiceArea />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
