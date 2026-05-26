import type { Metadata } from "next";
import { PresentationHub } from "@/components/presentation/PresentationHub";

export const metadata: Metadata = {
  title: "Presentación",
  description:
    "Dashboard de presentación para abrir la referencia externa, el Diseño V1 preservado y el Diseño V2 en desarrollo."
};

export default function PresentacionPage() {
  return <PresentationHub />;
}
