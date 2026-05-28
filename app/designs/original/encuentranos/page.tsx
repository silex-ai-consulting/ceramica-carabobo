import type { Metadata } from "next";
import { OriginalEncuentranosPage, originalMetadata } from "@/components/designs/original/OriginalPages";

export const metadata: Metadata = originalMetadata.locator;

export default function OriginalDesignLocatorRoute() {
  return <OriginalEncuentranosPage />;
}
