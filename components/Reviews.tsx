import { ArrowUpRight, Quote } from "lucide-react";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";
import { Stars } from "./Stars";

export function Reviews() {
  return (
    <section className="section bg-paper">
      <div className="shell">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow="Customer reviews" title="See what your neighbors say.">
              Read feedback from customers in their own words on Google and Facebook.
            </SectionHeading>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.maps} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                Read Google Reviews <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Visit Facebook Page
              </a>
            </div>
          </div>
          <div className="border-l-8 border-action-500 bg-white p-8 sm:p-10">
            <p className="font-display text-8xl font-bold leading-none sm:text-9xl">
              {site.rating.score}
              <span className="text-3xl text-muted sm:text-4xl"> / 5</span>
            </p>
            <div className="mt-3">
              <Stars value={Number(site.rating.score)} className="h-8 w-8" />
            </div>
            <p className="mt-3 text-lg font-semibold">Google rating from {site.rating.count} reviews</p>
          </div>
        </div>

        {reviews.length > 0 && (
          <ul className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3">
            {reviews.map((review) => (
              <li key={review.text} className="mb-6 break-inside-avoid bg-white p-7">
                <Quote className="h-7 w-7 text-brand-600" aria-hidden="true" />
                <blockquote className="mt-3 leading-relaxed">{review.text}</blockquote>
                <div className="mt-4">
                  <Stars value={review.rating} className="h-4 w-4" />
                </div>
                {review.author && <p className="mt-2 text-sm font-bold">{review.author}</p>}
                <a href={review.url} target="_blank" rel="noopener noreferrer" className="text-link mt-1 text-sm">
                  Original on {review.source}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
