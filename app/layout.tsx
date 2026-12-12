import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { existsSync } from "node:fs";
import { join } from "node:path";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileCallBar } from "@/components/MobileCallBar";
import { businessSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });
const headline = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-headline" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Pressure Washing in Albany, GA`,
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#0a1f33" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Drop the real logo at public/brand/logo.svg (or .png / .webp) and it replaces the wordmark.
  const logo = ["logo.svg", "logo.png", "logo.webp"].find((f) => existsSync(join(process.cwd(), "public", "brand", f)));
  const logoSrc = logo ? `/brand/${logo}` : undefined;

  return (
    <html lang="en-US" data-scroll-behavior="smooth" className={`${body.variable} ${headline.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-action-500 focus:px-4 focus:py-3 focus:font-bold"
        >
          Skip to content
        </a>
        <Header logoSrc={logoSrc} />
        <main id="main">{children}</main>
        <Footer logoSrc={logoSrc} />
        <MobileCallBar />
        <JsonLd data={businessSchema} />
      </body>
    </html>
  );
}
