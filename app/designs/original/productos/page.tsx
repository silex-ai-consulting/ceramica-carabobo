import type { Metadata } from "next";
import { OriginalProductsPage, originalMetadata } from "@/components/designs/original/OriginalPages";

export const metadata: Metadata = originalMetadata.products;

export default function OriginalDesignProductsRoute() {
  return <OriginalProductsPage />;
}
