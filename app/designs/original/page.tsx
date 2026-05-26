import type { Metadata } from "next";
import { OriginalHomePage, originalMetadata } from "@/components/designs/original/OriginalPages";

export const metadata: Metadata = originalMetadata.home;

export default function OriginalDesignHomeRoute() {
  return <OriginalHomePage />;
}
