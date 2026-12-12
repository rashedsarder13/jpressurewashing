import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...nav.map((n) => (n.href === "/" ? "" : n.href)),
    ...services.filter((s) => s.confirmed).map((s) => `/services/${s.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
