import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function ServiceArea() {
  return (
    <section id="service-area" className="section">
      <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow="Service area" title="Albany and Southwest Georgia.">
            Based in Albany, Georgia, and offering exterior cleaning across surrounding Southwest Georgia communities. Not sure if
            you are in range? Call and ask.
          </SectionHeading>
          <div className="mt-8 flex items-center gap-4 border-y-2 border-navy-900 py-6">
            <MapPin className="h-9 w-9 shrink-0 text-brand-600" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <p className="font-display text-3xl font-bold uppercase">Albany, GA</p>
              <p className="text-muted">Primary service location</p>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.maps} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              Directions and Business Info <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
            <a href={site.phoneHref} className="btn btn-outline">
              <Phone className="h-5 w-5" aria-hidden="true" /> Ask About Your Area
            </a>
          </div>
        </div>
        <iframe
          src={site.mapEmbed}
          title="Map of Albany, Georgia"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full border-0 bg-paper lg:h-full lg:min-h-[28rem]"
        />
      </div>
    </section>
  );
}
