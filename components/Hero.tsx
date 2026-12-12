import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Stars } from "./Stars";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[34rem] items-center overflow-hidden bg-navy-900 text-white lg:min-h-[44rem]">
      <Image
        src="/images/hero-home.jpg"
        alt="Large two-story home with clean siding, a front porch and a manicured lawn"
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        quality={55}
        className="-z-20 object-cover object-[60%_50%] lg:object-[center_35%]"
      />
      {/* Scrim for text contrast */}
      <div className="absolute inset-0 -z-10 bg-navy-950/75 lg:bg-transparent lg:bg-linear-to-r lg:from-navy-950/95 lg:from-30% lg:via-navy-950/70 lg:to-navy-950/10" />

      <div className="shell py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-200">
            <span className="h-1 w-9 bg-action-500" aria-hidden="true" />
            Pressure washing in Albany, GA
          </p>
          <h1 className="text-5xl leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.25rem]">
            Bring back the beauty of your property.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
            Professional pressure washing and exterior cleaning services in Albany, GA and surrounding Southwest Georgia
            communities.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="#quote" className="btn btn-primary">
              Get Your Free Estimate
            </Link>
            <a href={site.phoneHref} className="btn btn-outline-light">
              <Phone className="h-5 w-5" aria-hidden="true" /> Call {site.phone}
            </a>
          </div>
          <a
            href={site.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold hover:underline"
          >
            <Stars value={Number(site.rating.score)} className="h-4 w-4" />
            <span>
              {site.rating.score}-Star Google Rating | {site.rating.count} Customer Reviews
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
