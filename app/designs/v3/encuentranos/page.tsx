import type { Metadata } from "next";
import { V3EncuentranosPage, v3Metadata } from "@/components/designs/v3/V3Pages";

export const metadata: Metadata = v3Metadata.locator;

export default function DesignV3EncuentranosPage() {
  return <V3EncuentranosPage />;
}
