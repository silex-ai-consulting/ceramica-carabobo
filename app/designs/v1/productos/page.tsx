import type { Metadata } from "next";
import { V1ProductsPage, v1Metadata } from "@/components/designs/v1/V1Pages";

export const metadata: Metadata = v1Metadata.products;

export default function DesignV1ProductsPage() {
  return <V1ProductsPage />;
}
