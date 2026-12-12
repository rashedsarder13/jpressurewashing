import type { Metadata } from "next";
import { site } from "./site";
import { services } from "./services";

export function pageMeta(title: string, description: string, path: string, absolute = false): Metadata {
  const full = absolute ? title : `${title} | ${site.shortName}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.city}, ${site.state}` }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.jpg"] },
  };
}

const businessId = `${site.url}/#business`;

// No aggregateRating: Google does not allow a business to mark up reviews of itself.
export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": businessId,
  name: site.name,
  url: site.url,
  image: `${site.url}/og.jpg`,
  description: site.description,
  telephone: site.phoneE164,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.state, addressCountry: "US" },
  areaServed: [
    { "@type": "City", name: "Albany, Georgia" },
    { "@type": "AdministrativeArea", name: "Southwest Georgia" },
  ],
  sameAs: [site.facebook],
  hasMap: site.maps,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Exterior cleaning services",
    itemListElement: services
      .filter((s) => s.confirmed)
      .map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
      })),
  },
};

export const serviceSchema = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: name,
  description,
  url: `${site.url}${path}`,
  provider: { "@id": businessId },
  areaServed: { "@type": "City", name: "Albany, Georgia" },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `${site.url}${item.path}`,
  })),
});
