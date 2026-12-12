import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { quoteHref, site } from "@/lib/site";

export function PageHero({
  title,
  intro,
  image,
  crumbs,
  quote = quoteHref,
}: {
  title: string;
  intro: string;
  image: { src: string; alt: string; position?: string };
  crumbs: { name: string; path: string }[];
  quote?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: image.position }}
      />
      <div className="absolute inset-0 -z-10 bg-navy-950/80 lg:bg-transparent lg:bg-linear-to-r lg:from-navy-950/95 lg:from-35% lg:via-navy-950/70 lg:to-navy-950/15" />
      <div className="shell py-14 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-brand-200">
          <ol className="flex flex-wrap gap-2">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex gap-2">
                {i < crumbs.length - 1 ? (
                  <>
                    <Link href={c.path} className="underline underline-offset-4 hover:text-white">
                      {c.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                ) : (
                  <span aria-current="page">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-3xl text-4xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{intro}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={quote} className="btn btn-primary">
            Get a Free Estimate
          </Link>
          <a href={site.phoneHref} className="btn btn-outline-light">
            <Phone className="h-5 w-5" aria-hidden="true" /> Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
