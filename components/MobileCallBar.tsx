import Link from "next/link";
import { Phone } from "lucide-react";
import { quoteHref, site } from "@/lib/site";

/** Fixed call / quote bar on phones and small tablets. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-white/15 bg-navy-950 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
      <a href={site.phoneHref} className="btn btn-primary min-h-12 px-3 text-sm">
        <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
      </a>
      <Link href={quoteHref} className="btn btn-outline-light min-h-12 px-3 text-sm">
        Free Quote
      </Link>
    </div>
  );
}
