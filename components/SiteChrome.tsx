"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/commerce/WhatsAppFloat";
import { DesignModeButton } from "@/components/presentation/DesignModeButton";
import { V2Footer } from "@/components/v2/V2Footer";
import { V2Navbar } from "@/components/v2/V2Navbar";

export function SiteChrome() {
  const pathname = usePathname();
  const isV1 = pathname.startsWith("/designs/v1");

  return (
    <>
      {isV1 ? <Navbar /> : <V2Navbar />}
      <DesignModeButton />
      <WhatsAppFloat />
      {isV1 ? <Footer /> : <V2Footer />}
    </>
  );
}
