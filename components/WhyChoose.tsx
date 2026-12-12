import { Building2, Droplets, Flame, MessageSquareText, ScanSearch, Star } from "lucide-react";
import { site } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

const reasons = [
  {
    icon: Droplets,
    title: "Quality-focused cleaning",
    text: "Pressure washing for tough surfaces and soft washing for the ones that need a gentler touch.",
  },
  { icon: ScanSearch, title: "Attention to detail", text: "Edges, corners and trim are what make a property look finished, so they matter." },
  { icon: Building2, title: "Residential and commercial", text: "From a single driveway to a storefront and its sidewalks." },
  {
    icon: MessageSquareText,
    title: "Reliable communication",
    text: "Call or send the form, say what needs cleaning, and talk it through before any work is booked.",
  },
  { icon: Flame, title: "Professional equipment", text: "Hot water capability and industrial-strength soaps for grime that cold water leaves behind." },
  { icon: Star, title: "Customer satisfaction", text: `Rated ${site.rating.score} stars across ${site.rating.count} Google reviews.` },
];

export function WhyChoose() {
  return (
    <section className="section">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow="Why choose us" title="Clean work you can see from the street.">
            A local exterior cleaning company serving {site.city} and {site.region}.
          </SectionHeading>
          <a href={site.phoneHref} className="btn btn-dark mt-8">
            Call {site.phone}
          </a>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="reveal border-t-2 border-navy-900 py-7">
              <Icon className="h-9 w-9 text-brand-600" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-4 text-2xl">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
