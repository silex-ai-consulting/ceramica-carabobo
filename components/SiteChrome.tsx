"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { OriginalFooter } from "@/components/designs/original/OriginalFooter";
import { OriginalNavbar } from "@/components/designs/original/OriginalNavbar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/commerce/WhatsAppFloat";
import { DesignModeButton } from "@/components/presentation/DesignModeButton";
import { V3Footer } from "@/components/v3/V3Footer";
import { V3Navbar } from "@/components/v3/V3Navbar";
import { V2Footer } from "@/components/v2/V2Footer";
import { V2Navbar } from "@/components/v2/V2Navbar";

export function SiteChrome() {
  const pathname = usePathname();
  const isOriginal = pathname.startsWith("/designs/original");
  const isV1 = pathname.startsWith("/designs/v1");
  const isV3 = pathname.startsWith("/designs/v3");
  const search = useSyncExternalStore(subscribeToLocation, readLocationSearch, () => "");
  const isPreview = new URLSearchParams(search).get("preview") === "true";

  return (
    <>
      {isOriginal ? <OriginalNavbar /> : isV1 ? <Navbar /> : isV3 ? <V3Navbar /> : <V2Navbar />}
      {!isPreview ? <DesignModeButton /> : null}
      {!isPreview ? <WhatsAppFloat /> : null}
      {isOriginal ? <OriginalFooter /> : isV1 ? <Footer /> : isV3 ? <V3Footer /> : <V2Footer />}
    </>
  );
}

function subscribeToLocation() {
  return () => {};
}

function readLocationSearch() {
  if (typeof window === "undefined") {
    return "";
  }

  return window.location.search;
}
