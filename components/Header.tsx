"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { nav, quoteHref, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Header({ logoSrc }: { logoSrc?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu after navigating (state adjusted during render, no effect needed).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line bg-white transition-shadow ${scrolled ? "shadow-lg shadow-navy-950/10" : ""}`}
    >
      <div className="shell flex h-18 items-center justify-between gap-4 sm:h-20">
        <Logo src={logoSrc} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`border-b-3 py-2 text-[0.95rem] font-semibold transition-colors ${
                    isActive(item.href)
                      ? "border-action-500 text-navy-900"
                      : "border-transparent text-muted hover:border-line hover:text-navy-900"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={site.phoneHref} className="hidden items-center gap-2 font-display text-xl font-bold xl:flex">
            <Phone className="h-5 w-5 text-brand-600" aria-hidden="true" />
            {site.phone}
          </a>
          <Link href={quoteHref} className="btn btn-primary !hidden min-h-11 px-5 py-2 text-sm sm:!inline-flex">
            Get a Free Quote
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-sm border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-white pb-24 sm:h-[calc(100dvh-5rem)] lg:hidden"
        >
          <ul className="shell pt-2">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block py-4 font-display text-2xl font-bold uppercase ${isActive(item.href) ? "text-brand-600" : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="shell grid gap-3 py-6">
            <Link href={quoteHref} onClick={() => setOpen(false)} className="btn btn-primary">
              Get a Free Quote
            </Link>
            <a href={site.phoneHref} className="btn btn-outline">
              <Phone className="h-5 w-5" aria-hidden="true" /> Call {site.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
