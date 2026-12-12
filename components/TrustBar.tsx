import { ArrowUpRight, Building2, House, SearchCheck, UserCheck } from "lucide-react";
import { site } from "@/lib/site";
import { Stars } from "./Stars";

const points = [
  { icon: House, label: "Residential cleaning" },
  { icon: Building2, label: "Commercial cleaning" },
  { icon: UserCheck, label: "Professional service" },
  { icon: SearchCheck, label: "Attention to detail" },
];

export function TrustBar() {
  return (
    <section aria-label="Reputation" className="border-b border-line bg-paper">
      <div className="shell flex flex-col lg:flex-row lg:items-stretch">
        <a
          href={site.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative z-10 -mx-5 flex items-center gap-5 bg-navy-900 px-6 py-7 text-white sm:-mx-8 sm:px-8 lg:mx-0 lg:-mt-10 lg:pr-10"
        >
          <span className="font-display text-7xl font-bold leading-none">{site.rating.score}</span>
          <span>
            <Stars value={Number(site.rating.score)} />
            <span className="mt-1 block font-semibold">{site.rating.count} Google reviews</span>
            <span className="mt-1 flex items-center gap-1 text-sm text-brand-200 group-hover:underline">
              Read them on Google <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
        </a>
        <ul className="grid flex-1 grid-cols-2 gap-x-4 gap-y-5 py-7 md:grid-cols-4 lg:pl-10">
          {points.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3">
              <Icon className="h-7 w-7 shrink-0 text-brand-600" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-sm font-bold leading-tight sm:text-base">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
