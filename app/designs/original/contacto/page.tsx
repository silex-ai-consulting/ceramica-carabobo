import type { Metadata } from "next";
import { OriginalContactoPage, originalMetadata } from "@/components/designs/original/OriginalPages";

export const metadata: Metadata = originalMetadata.contact;

export default function OriginalDesignContactRoute() {
  return <OriginalContactoPage />;
}
