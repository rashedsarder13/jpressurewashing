import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";

// Uneven column spans give the grid a hierarchy: core services read larger.
const layout = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-7",
  "md:col-span-2 lg:col-span-5",
];

export function ServiceGrid() {
  return (
    <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-12">
      {services.map((service, i) => (
        <li key={service.slug} className={`reveal ${layout[i] ?? "lg:col-span-4"}`}>
          <Link href={`/services/${service.slug}`} className="group block h-full">
            <div className="relative h-64 overflow-hidden bg-navy-800 sm:h-72 lg:h-80">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                sizes="(min-width: 1024px) 55vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-104"
                style={{ objectPosition: service.image.position }}
              />
              {!service.confirmed && (
                <span className="absolute left-0 top-0 bg-navy-900 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                  Ask about availability
                </span>
              )}
            </div>
            <div className="border-b-2 border-line pb-5 pt-5 transition-colors group-hover:border-action-500">
              <h3 className="text-2xl sm:text-3xl">{service.name}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">{service.summary}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-brand-600">
                Service details
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
