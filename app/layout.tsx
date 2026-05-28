import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SiteChrome } from "@/components/SiteChrome";
import { seoDefaults } from "@/data/catalog/company";
import { buildSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(buildSiteUrl("/")),
  title: {
    default: seoDefaults.title,
    template: "%s | Cerámica Carabobo"
  },
  description: seoDefaults.description,
  keywords: seoDefaults.keywords,
  openGraph: {
    title: seoDefaults.title,
    description: seoDefaults.description,
    siteName: "Cerámica Carabobo",
    locale: "es_VE",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <SmoothScroll />
        <SiteChrome />
        {children}
      </body>
    </html>
  );
}
