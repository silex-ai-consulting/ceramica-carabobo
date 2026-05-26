"use client";

import { usePathname } from "next/navigation";
import { OriginalFooter } from "@/components/designs/original/OriginalFooter";
import { OriginalNavbar } from "@/components/designs/original/OriginalNavbar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/commerce/WhatsAppFloat";
import { DesignModeButton } from "@/components/presentation/DesignModeButton";
import { V2Footer } from "@/components/v2/V2Footer";
import { V2Navbar } from "@/components/v2/V2Navbar";

export function SiteChrome() {
  const pathname = usePathname();
  const isOriginal = pathname.startsWith("/designs/original");
  const isV1 = pathname.startsWith("/designs/v1");

  return (
    <>
      {isOriginal ? <OriginalNavbar /> : isV1 ? <Navbar /> : <V2Navbar />}
      <DesignModeButton />
      <WhatsAppFloat />
      {isOriginal ? <OriginalFooter /> : isV1 ? <Footer /> : <V2Footer />}
    </>
  );
}
