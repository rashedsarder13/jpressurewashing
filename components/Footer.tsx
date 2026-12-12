import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { nav, quoteHref, site } from "@/lib/site";
import { services } from "@/lib/services";
import { Logo } from "./Logo";

export function Footer({ logoSrc }: { logoSrc?: string }) {
  return (
    <footer className="bg-navy-950 pb-20 text-brand-200 md:pb-0">
      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1.2fr]">
        <div>
          <Logo src={logoSrc} light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{site.description}</p>
          <Link href={quoteHref} className="btn btn-primary mt-6 min-h-11 text-sm">
            Get a Free Quote
          </Link>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 text-lg text-white">Explore</h2>
          <ul className="space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-lg text-white">Services</h2>
          <ul className="space-y-2.5 text-sm">
            {services
              .filter((s) => s.confirmed)
              .map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-white hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-lg text-white">Contact</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-3 font-display text-2xl font-bold text-white">
                <Phone className="h-5 w-5 text-action-500" aria-hidden="true" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-white">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.maps} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" /> {site.city}, {site.state} on Google Maps
              </a>
            </li>
            <li>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" /> Follow us on Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-6 text-xs md:flex-row md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Photography is representative and does not show specific Johnson&rsquo;s projects.</p>
        </div>
      </div>
    </footer>
  );
}
