import type { Metadata } from "next";
import { V3NosotrosPage, v3Metadata } from "@/components/designs/v3/V3Pages";

export const metadata: Metadata = v3Metadata.about;

export default function DesignV3NosotrosPage() {
  return <V3NosotrosPage />;
}
