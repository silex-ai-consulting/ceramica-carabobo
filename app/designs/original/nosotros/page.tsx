import type { Metadata } from "next";
import { OriginalNosotrosPage, originalMetadata } from "@/components/designs/original/OriginalPages";

export const metadata: Metadata = originalMetadata.about;

export default function OriginalDesignAboutRoute() {
  return <OriginalNosotrosPage />;
}
