import { Suspense } from "react";
import { ExternalLink, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { QuoteForm } from "./QuoteForm";
import { Stars } from "./Stars";

export function QuoteSection() {
  return (
    <section id="quote" className="section bg-navy-900">
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="text-white">
          <p className="eyebrow !text-brand-200">Free estimate</p>
          <h2 className="h-section">Tell us what needs cleaning.</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">
            Send a few details about your property, or call if you would rather talk it through.
          </p>

          <div className="mt-9 border-t border-white/20 pt-7">
            <p className="text-sm font-bold uppercase tracking-wider text-brand-200">Prefer to call?</p>
            <a href={site.phoneHref} className="mt-1 block font-display text-4xl font-bold sm:text-5xl">
              {site.phone}
            </a>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn btn-primary">
                <Phone className="h-5 w-5" aria-hidden="true" /> Call Now
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                <ExternalLink className="h-5 w-5" aria-hidden="true" /> Facebook
              </a>
            </div>
          </div>

          <p className="mt-9 flex flex-wrap items-center gap-3 font-semibold">
            <Stars value={Number(site.rating.score)} />
            {site.rating.score} from {site.rating.count} Google reviews
          </p>
        </div>

        <div className="min-w-0 bg-white p-6 sm:p-10">
          <Suspense fallback={<p className="py-20 text-center">Loading the form. You can also call {site.phone}.</p>}>
            <QuoteForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
