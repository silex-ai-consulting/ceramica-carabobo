import type { Metadata } from "next";
import { V1NosotrosPage, v1Metadata } from "@/components/designs/v1/V1Pages";

export const metadata: Metadata = v1Metadata.about;

export default function DesignV1NosotrosPage() {
  return <V1NosotrosPage />;
}
