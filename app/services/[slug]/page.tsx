import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, pageMeta, serviceSchema } from "@/lib/seo";
import { getService, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMeta(service.metaTitle, service.metaDescription, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const quote = `/contact?service=${service.slug}#quote`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path },
  ];

  return (
    <>
      <PageHero title={service.heading} intro={service.summary} image={service.image} crumbs={crumbs} quote={quote} />

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            {!service.confirmed && (
              <p className="mb-6 border-l-4 border-action-500 bg-paper p-4 font-semibold">
                Please ask us to confirm availability before planning on this service.
              </p>
            )}
            <h2 className="text-4xl">About this service</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{service.intro}</p>
            <h3 className="mt-10 text-2xl">{service.confirmed ? "What it covers" : "What to ask about"}</h3>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {service.covers.map((item) => (
                <li key={item} className="flex items-center gap-3 border-b border-line py-3 font-medium">
                  <Check className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 bg-navy-900 p-7 text-white">
              <h3 className="text-2xl">Before you request an estimate</h3>
              <p className="mt-2 leading-relaxed text-white/85">{service.askAbout}</p>
              <Link href={quote} className="btn btn-primary mt-5">
                Request an Estimate <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-4/5 w-full overflow-hidden bg-navy-800">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: service.image.position }}
              />
            </div>
          </div>
        </div>

        <div className="shell mt-16">
          <h2 className="text-2xl">Other services</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="block border border-line px-4 py-2.5 text-sm font-semibold hover:border-navy-900"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {service.confirmed && <JsonLd data={serviceSchema(service.name, service.metaDescription, path)} />}
    </>
  );
}
