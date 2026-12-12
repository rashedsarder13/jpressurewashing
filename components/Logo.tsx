import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** Uses the real logo file when one is present in public/brand, otherwise a text wordmark. */
export function Logo({ src, light = false }: { src?: string; light?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${site.name} home`}>
      {src ? (
        <Image
          src={src}
          alt=""
          width={220}
          height={64}
          className="h-12 w-auto object-contain sm:h-14"
          unoptimized={src.endsWith(".svg")}
        />
      ) : (
        <>
          <svg viewBox="0 0 48 48" className="h-10 w-10 sm:h-11 sm:w-11" aria-hidden="true">
            <rect width="48" height="48" rx="4" className={light ? "fill-white" : "fill-navy-900"} />
            <path
              d="M24 7C18 16 12 23 12 29.5a12 12 0 0 0 24 0C36 23 30 16 24 7Z"
              className={light ? "fill-navy-900" : "fill-white"}
            />
            <path d="M13 33 35 24.5v5L15.5 37Z" className="fill-action-500" />
          </svg>
          <span className={`font-display uppercase leading-none ${light ? "text-white" : "text-navy-900"}`}>
            <span className="block text-2xl font-bold tracking-tight sm:text-[1.7rem]">Johnson&rsquo;s</span>
            <span
              className={`block text-[0.7rem] font-semibold tracking-[0.14em] sm:text-xs ${light ? "text-brand-200" : "text-brand-600"}`}
            >
              Pressure Washing, LLC
            </span>
          </span>
        </>
      )}
    </Link>
  );
}
