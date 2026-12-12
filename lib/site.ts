/**
 * Single source of truth for business facts.
 * Anything marked CONFIRM should be checked with the owner before launch (see README).
 */
export const site = {
  name: "Johnson's Pressure Washing, LLC",
  shortName: "Johnson's Pressure Washing",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  phone: "(229) 288-0721",
  phoneHref: "tel:+12292880721",
  phoneE164: "+12292880721",
  /** CONFIRM: taken from the business's public Facebook listing as shown in web search results. */
  email: "jpressurewashing96@gmail.com",
  city: "Albany",
  state: "GA",
  stateName: "Georgia",
  region: "Southwest Georgia",
  facebook: "https://www.facebook.com/WashSouthwestGeorgia/",
  maps: "https://www.google.com/maps/search/?api=1&query=Johnson%27s+Pressure+Washing+LLC+Albany+GA",
  mapEmbed: "https://www.google.com/maps?q=Albany,+GA&z=11&output=embed",
  /** CONFIRM: supplied in the project brief. Update as the Google listing changes. */
  rating: { score: "4.9", count: 79 },
  description:
    "Residential and commercial pressure washing, soft washing and exterior cleaning in Albany, GA and Southwest Georgia.",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/our-work", label: "Our Work" },
  { href: "/contact", label: "Contact" },
] as const;

export const quoteHref = "/contact#quote";
