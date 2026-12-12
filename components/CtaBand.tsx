import Link from "next/link";
import { Phone } from "lucide-react";
import { quoteHref, site } from "@/lib/site";

export function CtaBand({ title = "Ready for a cleaner property?" }: { title?: string }) {
  return (
    <section className="bg-action-500 text-navy-950">
      <div className="shell flex flex-col gap-7 py-14 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-2 text-lg font-medium">
            Rated {site.rating.score} stars from {site.rating.count} Google reviews. Estimates are free.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link href={quoteHref} className="btn btn-dark">
            Get a Free Quote
          </Link>
          <a href={site.phoneHref} className="btn btn-outline">
            <Phone className="h-5 w-5" aria-hidden="true" /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
