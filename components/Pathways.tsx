import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, House } from "lucide-react";

const paths = [
  {
    icon: House,
    title: "Residential Cleaning",
    text: "Give your home the fresh, clean appearance it deserves.",
    cta: "Request Residential Estimate",
    href: "/contact?type=residential#quote",
    image: "/images/residential-home.jpg",
    overlay: "bg-navy-950/70 group-hover:bg-navy-950/60",
    button: "btn-primary",
  },
  {
    icon: Building2,
    title: "Commercial Cleaning",
    text: "Keep your business exterior looking professional and welcoming.",
    cta: "Request Commercial Estimate",
    href: "/contact?type=commercial#quote",
    image: "/images/commercial-washing.jpg",
    overlay: "bg-brand-700/80 group-hover:bg-brand-700/70",
    button: "bg-white text-navy-900 hover:bg-brand-200",
  },
];

export function Pathways() {
  return (
    <section aria-label="Residential and commercial estimates" className="grid md:grid-cols-2">
      {paths.map(({ icon: Icon, title, text, cta, href, image, overlay, button }) => (
        <div key={title} className="group relative isolate flex min-h-[26rem] items-end overflow-hidden text-white lg:min-h-[32rem]">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="-z-20 object-cover transition-transform duration-700 group-hover:scale-104"
          />
          <div className={`absolute inset-0 -z-10 transition-colors duration-500 ${overlay}`} />
          <div className="w-full px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
            <Icon className="h-11 w-11" strokeWidth={1.4} aria-hidden="true" />
            <h2 className="mt-5 text-4xl sm:text-5xl">{title}</h2>
            <p className="mt-3 max-w-md text-lg">{text}</p>
            <Link href={href} className={`btn mt-7 ${button}`}>
              {cta} <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}
