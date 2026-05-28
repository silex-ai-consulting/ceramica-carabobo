import type { Metadata } from "next";
import { V3HomePage, v3Metadata } from "@/components/designs/v3/V3Pages";

export const metadata: Metadata = v3Metadata.home;

export default function DesignV3HomePage() {
  return <V3HomePage />;
}
