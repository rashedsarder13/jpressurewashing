import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="section">
      <div className="shell">
        <h1 className="h-section">Page not found</h1>
        <p className="mt-4 text-lg text-muted">That page does not exist. Head back home or give us a call.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-dark">
            Back to Home
          </Link>
          <a href={site.phoneHref} className="btn btn-outline">
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
