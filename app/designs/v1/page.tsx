import type { Metadata } from "next";
import { V1HomePage, v1Metadata } from "@/components/designs/v1/V1Pages";

export const metadata: Metadata = v1Metadata.home;

export default function DesignV1HomePage() {
  return <V1HomePage />;
}
