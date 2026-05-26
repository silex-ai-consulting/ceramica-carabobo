import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { WhatsAppFloat } from "@/components/commerce/WhatsAppFloat";
import { seoDefaults } from "@/data/catalog/company";

export const metadata: Metadata = {
  metadataBase: new URL("https://ceramica-carabobo.com"),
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
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
