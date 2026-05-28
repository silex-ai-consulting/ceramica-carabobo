import type { Metadata } from "next";
import { V1EncuentranosPage, v1Metadata } from "@/components/designs/v1/V1Pages";

export const metadata: Metadata = v1Metadata.locator;

export default function DesignV1EncuentranosPage() {
  return <V1EncuentranosPage />;
}
