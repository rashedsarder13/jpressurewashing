import { ArrowUpRight } from "lucide-react";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { projects } from "@/lib/projects";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Before and After Examples",
  "Compare before and after examples of driveway, siding, concrete, storefront and deck cleaning from an Albany, GA exterior cleaning company.",
  "/our-work",
);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Our Work", path: "/our-work" },
];

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        title="What a proper cleaning changes"
        intro="Drag each slider to compare. For photos and videos of recent work, visit our Facebook page."
        image={{ src: "/images/roof-cleaning.jpg", alt: "Worker spraying down a tiled roof" }}
        crumbs={crumbs}
      />
      <section className="section">
        <div className="shell">
          <div className="mb-12 flex flex-col gap-5 border-l-8 border-action-500 bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl leading-relaxed">
              {projects.some((p) => !p.real)
                ? "Examples marked as illustrations use stock photos with simulated soiling. They show common cleaning results, not specific jobs we completed."
                : "Photos from our completed jobs."}
            </p>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-dark shrink-0">
              Our Facebook Page <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-2">
            {projects.map((project, i) => (
              <li key={project.id} className={i === 0 ? "lg:col-span-2" : ""}>
                <BeforeAfter
                  project={project}
                  sizes={i === 0 ? "(min-width: 1280px) 1216px, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
                />
                <p className="mt-4 text-sm font-bold uppercase tracking-wider text-brand-600">{project.category}</p>
                <h2 className="mt-1 text-3xl">{project.title}</h2>
                <p className="mt-2 text-muted">{project.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Want your property to be next?" />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
